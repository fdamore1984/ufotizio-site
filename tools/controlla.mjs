// Controlli automatici del sito (GitHub Actions, .github/workflows/controlli.yml).
// Si lancia anche a mano, dalla cartella del repo: node tools/controlla.mjs
//
// Sul repo scrivono sessioni di più progetti (il sito e i giochi): qui si
// controlla che le regole di CLAUDE.md restino vere.
// - Testi in italiano e in inglese, con le stesse chiavi (testi.js).
// - Devlog: una voce a settimana per progetto, al massimo 5 punti nelle due
//   lingue, in ordine dalla più recente; le vecchie ancore puntano a voci
//   che ci sono (devlog.js).
// - Le pagine usano solo testi, pagine e progetti che esistono.
// - Niente copertine dei giochi (in home e come og:image).
// - La CSP del Worker permette gli script scritti nelle pagine e Supabase, e
//   il file principale del Worker esporta solo oggetti e funzioni (come
//   vuole Cloudflare).
// - Tutti i file JavaScript si leggono senza errori di sintassi.
// Senza dipendenze: basta Node 22.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { TESTI } from "../public/assets/testi.js";
import { DEVLOG, PROGETTI, VECCHIE_ANCORE } from "../public/assets/devlog.js";
import { PAGINE } from "../public/assets/pagine.js";

const errori = [];
const avvisi = [];
const errore = (testo) => errori.push(testo);
const avviso = (testo) => avvisi.push(testo);
const LINGUE = ["it", "en"];

// --- Testi --------------------------------------------------------------
const vuoto = (valore) => typeof valore !== "string" || valore.trim() === "";
for (const lingua of LINGUE) {
  const altra = lingua === "it" ? "en" : "it";
  for (const [chiave, valore] of Object.entries(TESTI[lingua])) {
    if (!(chiave in TESTI[altra])) errore(`testi.js: "${chiave}" c'è in ${lingua} ma non in ${altra}`);
    if (Array.isArray(valore)) {
      if (valore.length === 0 || valore.some(vuoto)) errore(`testi.js: "${chiave}" (${lingua}) ha voci vuote`);
    } else if (vuoto(valore)) {
      errore(`testi.js: "${chiave}" (${lingua}) è vuoto`);
    }
  }
}
for (const [chiave, valore] of Object.entries(TESTI.it)) {
  const inglese = TESTI.en[chiave];
  if (inglese === undefined) continue;
  if (Array.isArray(valore) !== Array.isArray(inglese)) errore(`testi.js: "${chiave}" è un elenco in una lingua sola`);
  else if (Array.isArray(valore) && valore.length !== inglese.length) errore(`testi.js: "${chiave}" ha ${valore.length} voci in it e ${inglese.length} in en`);
}
const esisteTesto = (chiave) => LINGUE.every((lingua) => chiave in TESTI[lingua]);

// --- Devlog -------------------------------------------------------------
const GIORNO = 24 * 60 * 60 * 1000;
const data = (testo) => (/^\d{4}-\d{2}-\d{2}$/.test(testo) ? new Date(testo + "T00:00:00Z") : null);
const ids = new Set();
let precedente = null;
for (const voce of DEVLOG) {
  const dove = `devlog.js: voce "${voce.id}"`;
  if (ids.has(voce.id)) errore(`${dove}: id ripetuto (una sola voce a settimana per progetto)`);
  ids.add(voce.id);
  const parti = /^(\d{4}-\d{2}-\d{2})-([a-z]+)$/.exec(voce.id ?? "");
  if (!parti) {
    errore(`${dove}: l'id va scritto "<lunedì>-<progetto>", per esempio "2026-11-23-ciccio"`);
    continue;
  }
  const lunedi = data(parti[1]);
  if (!lunedi || lunedi.getUTCDay() !== 1) errore(`${dove}: ${parti[1]} non è un lunedì`);
  if (parti[2] !== voce.progetto) errore(`${dove}: l'id finisce con "${parti[2]}" ma il progetto è "${voce.progetto}"`);
  if (!(voce.progetto in PROGETTI)) errore(`${dove}: progetto "${voce.progetto}" sconosciuto (vedi PROGETTI)`);
  const giorno = data(voce.data ?? "");
  if (!giorno) errore(`${dove}: data "${voce.data}" non valida (AAAA-MM-GG)`);
  else if (lunedi && (giorno < lunedi || giorno - lunedi > 6 * GIORNO)) errore(`${dove}: la data ${voce.data} non è nella settimana della voce`);
  if (giorno && precedente && giorno > precedente) errore(`${dove}: è sotto una voce più vecchia (in cima va la più recente)`);
  if (giorno) precedente = giorno;
  for (const lingua of LINGUE) {
    if (vuoto(voce.titolo?.[lingua])) errore(`${dove}: manca il titolo in ${lingua}`);
    const punti = voce.punti?.[lingua];
    if (!Array.isArray(punti) || punti.length === 0 || punti.some(vuoto)) {
      errore(`${dove}: mancano i punti in ${lingua}`);
      continue;
    }
    if (punti.length > 5) errore(`${dove}: ${punti.length} punti in ${lingua}, al massimo 5`);
    for (const punto of punti) if (punto.length > 300) avviso(`${dove}: un punto in ${lingua} supera i 300 caratteri (i punti vanno tenuti brevi)`);
  }
  if (voce.punti?.it?.length !== voce.punti?.en?.length) errore(`${dove}: numero di punti diverso fra italiano e inglese`);
}
const vecchie = new Set();
for (const [id, elenco] of Object.entries(VECCHIE_ANCORE)) {
  if (!ids.has(id)) errore(`devlog.js: VECCHIE_ANCORE parla della voce "${id}", che non c'è`);
  for (const vecchio of elenco) {
    if (ids.has(vecchio) || vecchie.has(vecchio)) errore(`devlog.js: l'ancora "${vecchio}" è ripetuta o è l'id di una voce`);
    vecchie.add(vecchio);
  }
}
for (const [id, progetto] of Object.entries(PROGETTI)) {
  if (!esisteTesto(progetto.nome)) errore(`devlog.js: il nome del progetto "${id}" (${progetto.nome}) non è in testi.js`);
  if (!(progetto.pagina in PAGINE)) errore(`devlog.js: la pagina del progetto "${id}" (${progetto.pagina}) non è in pagine.js`);
}

// --- Pagine -------------------------------------------------------------
for (const [id, pagina] of Object.entries(PAGINE)) {
  for (const lingua of LINGUE) if (!pagina.percorso?.[lingua]) errore(`pagine.js: "${id}" non ha l'indirizzo in ${lingua}`);
  for (const chiave of [pagina.titolo, pagina.descrizione, pagina.gioco?.nome, pagina.gioco?.intro].filter(Boolean)) {
    if (!esisteTesto(chiave)) errore(`pagine.js: "${id}" usa il testo "${chiave}", che non è in testi.js`);
  }
  if (pagina.gioco && pagina.immagine) errore(`pagine.js: "${id}" ha un'immagine, ma le pagine dei giochi non hanno og:image (CLAUDE.md)`);
}

const html = readdirSync("public").filter((nome) => nome.endsWith(".html"));
for (const nome of html) {
  const testo = readFileSync(join("public", nome), "utf8");
  for (const [, attributo, valore] of testo.matchAll(/data-(testo|testo-alt|testo-title|testo-placeholder|lista|titolo)="([^"]+)"/g)) {
    if (!esisteTesto(valore)) errore(`${nome}: data-${attributo}="${valore}" non è in testi.js`);
  }
  for (const [, valore] of testo.matchAll(/data-link="([^"]+)"/g)) {
    if (!(valore in PAGINE)) errore(`${nome}: data-link="${valore}" non è una pagina di pagine.js`);
  }
  for (const [, valore] of testo.matchAll(/data-(?:devlog|aggiornato)="([^"]+)"/g)) {
    if (!(valore in PROGETTI)) errore(`${nome}: "${valore}" non è un progetto del devlog`);
  }
}
// Le schede dei giochi in home sono link senza div dentro: basta arrivare al primo </div>.
const giochi = /<div class="games">([\s\S]*?)<\/div>/.exec(readFileSync("public/index.html", "utf8"));
if (!giochi) avviso("index.html: non trovo le schede dei giochi (div.games)");
else if (/<img\b|<picture\b/.test(giochi[1])) errore("index.html: le schede dei giochi sono di solo testo, niente copertine (CLAUDE.md)");

// --- Content-Security-Policy (src/worker.js) ------------------------------
// Gli script scritti dentro le pagine girano solo se il loro hash è nella
// CSP del Worker; Supabase deve restare fra gli indirizzi permessi.
const worker = readFileSync("src/worker.js", "utf8");
for (const nome of html) {
  const testo = readFileSync(join("public", nome), "utf8");
  for (const [, attributi = "", codice] of testo.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attributi) || /application\/ld\+json/.test(attributi)) continue;
    const hash = "'sha256-" + createHash("sha256").update(codice, "utf8").digest("base64") + "'";
    if (!worker.includes(hash)) {
      errore(`${nome}: c'è uno script scritto nella pagina che la CSP blocca. Meglio spostarlo in un file a parte; se deve restare lì, in src/worker.js va il suo hash: ${hash}`);
    }
  }
}
const supabase = /const SUPABASE_URL = "https:\/\/([^"]+)"/.exec(readFileSync("public/account/cloud.js", "utf8"))?.[1];
if (!supabase) avviso("cloud.js: non trovo SUPABASE_URL");
else if (!worker.includes(`const SUPABASE = "${supabase}"`)) errore(`src/worker.js: la CSP deve permettere ${supabase}, l'indirizzo di Supabase in public/account/cloud.js`);

// Dal file principale del Worker Cloudflare accetta solo esportazioni che
// sono oggetti o funzioni (gestori): una stringa esportata blocca l'avvio.
try {
  const moduloWorker = await import("../src/worker.js");
  for (const [nome, valore] of Object.entries(moduloWorker)) {
    if (valore === null || !["object", "function"].includes(typeof valore)) {
      errore(`src/worker.js: "${nome}" è esportato ma non è un oggetto né una funzione, e Cloudflare non avvia il Worker (togli export)`);
    }
  }
} catch (e) {
  errore(`src/worker.js: non si carica (${e.message})`);
}

// --- Sintassi dei file JavaScript ----------------------------------------
// Sono moduli: si copia ognuno in un .mjs e lo si fa leggere a Node.
const temporanea = mkdtempSync(join(tmpdir(), "controlla-"));
const cartelle = ["src", "public/assets", "public/account", "tools"];
for (const cartella of cartelle) {
  for (const nome of readdirSync(cartella).filter((n) => n.endsWith(".js") || n.endsWith(".mjs"))) {
    const copia = join(temporanea, nome.replace(/\.m?js$/, ".mjs"));
    writeFileSync(copia, readFileSync(join(cartella, nome)));
    try {
      execFileSync(process.execPath, ["--check", copia], { stdio: "pipe" });
    } catch (e) {
      errore(`${cartella}/${nome}: errore di sintassi\n${String(e.stderr).trim().split("\n").slice(0, 6).join("\n")}`);
    }
  }
}
rmSync(temporanea, { recursive: true, force: true });

// --- Esito ---------------------------------------------------------------
for (const testo of avvisi) console.log("Avviso: " + testo);
if (errori.length) {
  for (const testo of errori) console.error("Errore: " + testo);
  console.error(`\n${errori.length} ${errori.length === 1 ? "problema" : "problemi"} da sistemare.`);
  process.exit(1);
}
console.log(`Tutto a posto: ${Object.keys(TESTI.it).length} testi per lingua, ${DEVLOG.length} voci del devlog, ${html.length} pagine.`);
