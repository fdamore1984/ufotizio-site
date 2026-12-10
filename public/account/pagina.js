// Pagina dell'account (/account, public/account.html).
// - Senza accesso: si entra con un link via email (magic link di Supabase).
//   Il link riporta qui e poi alla pagina da cui si è partiti (?back=), o
//   resta qui se si era aperta direttamente questa pagina.
// - Con l'accesso fatto: i salvataggi che stanno sull'account, gioco per
//   gioco, con il pulsante per cancellarli, il nome in classifica e i propri
//   punteggi nelle classifiche dei giochi (tabella classifica, vedi
//   supabase/classifica.sql), e il pulsante per cancellare l'account
//   (funzione cancella_account su Supabase, vedi
//   supabase/cancella-account.sql).
// Sta in un file a parte e non nella pagina perché la CSP del Worker blocca
// gli script scritti nelle pagine (src/worker.js).
import { supabase, ready, pulisciNome, nomeInClassifica } from "/account/cloud.js";
import { lingua, t } from "/assets/lingua.js";
import { PAGINE } from "/assets/pagine.js";

// Solo pagine di questo sito: l'indirizzo si risolve come farebbe il
// browser (che per esempio legge "/\altro-sito" come "//altro-sito") e si
// tiene solo se resta su questa origine.
function stessoSito(indirizzo) {
  try {
    const url = new URL(indirizzo, location.origin);
    return url.origin === location.origin ? url.pathname + url.search + url.hash : "/";
  } catch (e) {
    return "/";
  }
}

const back = new URLSearchParams(location.search).get("back");
const accedi = document.getElementById("accedi");
const gestione = document.getElementById("gestione");
const status = document.getElementById("status");

// Il modulo di accesso funziona sempre, anche subito dopo aver cancellato
// l'account.
document.getElementById("login").addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = t("account.invio");
  const ritorno = location.origin + "/account" + (back ? "?back=" + encodeURIComponent(stessoSito(back)) : "");
  const { error } = await supabase.auth.signInWithOtp({
    email: document.getElementById("email").value,
    options: { emailRedirectTo: ritorno },
  });
  status.textContent = error ? t("account.errore") + error.message : t("account.fatto");
});

await ready;
const { data } = await supabase.auth.getSession();
const session = data.session;
if (session && back) location.replace(stessoSito(back));
else if (session) mostraGestione();

// Nome del gioco e indirizzo della sua pagina dalla cartella usata nei
// salvataggi ("ciccio-massacro"), che è anche il modello della sua pagina.
function gioco(cartella) {
  const pagina = Object.values(PAGINE).find((p) => p.gioco && p.modello === "/" + cartella);
  return pagina ? { nome: t(pagina.gioco.nome), indirizzo: pagina.percorso[lingua] } : { nome: cartella, indirizzo: null };
}

const giorno = new Intl.DateTimeFormat(lingua === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

function mostraGestione() {
  accedi.hidden = true;
  gestione.hidden = false;
  document.documentElement.dataset.titolo = "account.gestione.pagina";
  document.title = t("account.gestione.pagina");
  document.getElementById("email-account").textContent = session.user.email || "";
  document.getElementById("esci").addEventListener("click", async () => {
    await supabase.auth.signOut();
    location.replace("/account");
  });
  document.getElementById("cancella-account").addEventListener("click", cancellaAccount);
  caricaSalvataggi();
  caricaClassifiche();
}

// I salvataggi dell'account, raggruppati per gioco (le righe cancellate
// restano nella tabella per gli altri dispositivi, ma qui non contano).
async function caricaSalvataggi() {
  const elenco = document.getElementById("salvataggi");
  const esito = document.getElementById("esito-salvataggi");
  const { data: righe, error } = await supabase.from("saves").select("game,updated_at").eq("deleted", false);
  if (error) {
    console.warn("ufotizio: salvataggi non letti", error);
    esito.textContent = t("account.salvataggi.errore");
    return;
  }
  const ultimi = new Map();
  for (const riga of righe) ultimi.set(riga.game, Math.max(ultimi.get(riga.game) ?? 0, Number(riga.updated_at) || 0));
  if (ultimi.size === 0) {
    const vuoto = document.createElement("li");
    vuoto.className = "vuoto";
    vuoto.textContent = t("account.salvataggi.nessuno");
    elenco.replaceChildren(vuoto);
    return;
  }
  elenco.replaceChildren(...[...ultimi].sort(([a], [b]) => a.localeCompare(b)).map(([cartella, quando]) => {
    const { nome, indirizzo } = gioco(cartella);
    const voce = document.createElement("li");
    const testo = document.createElement("div");
    const titolo = document.createElement(indirizzo ? "a" : "strong");
    titolo.className = "nome";
    titolo.textContent = nome;
    if (indirizzo) titolo.href = indirizzo;
    testo.append(titolo);
    if (quando) {
      const data = document.createElement("span");
      data.className = "quando";
      data.textContent = t("account.salvataggi.ultimo") + " " + giorno.format(new Date(quando));
      testo.append(data);
    }
    const pulsante = document.createElement("button");
    pulsante.type = "button";
    pulsante.textContent = t("account.salvataggi.cancella");
    pulsante.setAttribute("aria-label", t("account.salvataggi.cancella") + ": " + nome);
    pulsante.addEventListener("click", () => cancellaSalvataggi(cartella, nome, pulsante));
    voce.append(testo, pulsante);
    return voce;
  }));
}

// I file restano nella tabella come cancellati (deleted, senza contenuto),
// con l'ora della cancellazione: così la cancellazione arriva anche agli
// altri dispositivi, invece di vedersi ricaricare i file che hanno ancora
// (stesso modo di removeFile in cloud.js).
async function cancellaSalvataggi(cartella, nome, pulsante) {
  if (!confirm(t("account.salvataggi.conferma").replace("{gioco}", nome))) return;
  const esito = document.getElementById("esito-salvataggi");
  pulsante.disabled = true;
  const { error } = await supabase
    .from("saves")
    .update({ text: null, deleted: true, updated_at: Date.now() })
    .eq("user_id", session.user.id)
    .eq("game", cartella)
    .eq("deleted", false);
  if (error) {
    console.warn("ufotizio: salvataggi non cancellati", error);
    esito.textContent = t("account.salvataggi.errore_cancella");
    pulsante.disabled = false;
    return;
  }
  esito.textContent = t("account.salvataggi.cancellati").replace("{gioco}", nome);
  await caricaSalvataggi();
}

// Classifiche: il nome con cui si compare (nei metadati dell'account, così
// vale anche prima della prima partita, e nelle proprie righe) e i propri
// punteggi con la posizione, ognuno col pulsante per toglierlo. Finché la
// tabella non c'è (supabase/classifica.sql) questa parte resta nascosta.
const numero = new Intl.NumberFormat(lingua === "it" ? "it-IT" : "en-US", { useGrouping: "always" });
let classificheAperte = false;

async function caricaClassifiche() {
  const { data: righe, error } = await supabase
    .from("classifica")
    .select("game,board,punti,ondata")
    .eq("user_id", session.user.id)
    .order("game").order("board");
  if (error) {
    console.warn("ufotizio: classifiche non lette", error);
    return;
  }
  const posti = await Promise.all(righe.map(async (riga) => {
    const { count, error: errore } = await supabase
      .from("classifica")
      .select("user_id", { count: "exact", head: true })
      .eq("game", riga.game).eq("board", riga.board).gt("punti", riga.punti);
    return errore ? null : (count ?? 0) + 1;
  }));
  if (!classificheAperte) {
    classificheAperte = true;
    const campo = document.getElementById("nome");
    campo.value = pulisciNome(session.user.user_metadata?.nome_classifica);
    campo.placeholder = nomeInClassifica(null, session.user.id);
    document.getElementById("nome-classifica").addEventListener("submit", salvaNome);
    document.getElementById("classifiche").hidden = false;
  }
  const elenco = document.getElementById("punteggi");
  if (righe.length === 0) {
    const vuoto = document.createElement("li");
    vuoto.className = "vuoto";
    vuoto.textContent = t("account.classifica.nessuno");
    elenco.replaceChildren(vuoto);
    return;
  }
  elenco.replaceChildren(...righe.map((riga, indice) => {
    const { nome, indirizzo } = gioco(riga.game);
    const chiave = "classifica.board." + riga.board;
    const etichetta = nome + " · " + (t(chiave) === chiave ? riga.board : t(chiave));
    const voce = document.createElement("li");
    const testo = document.createElement("div");
    const titolo = document.createElement(indirizzo ? "a" : "strong");
    titolo.className = "nome";
    titolo.textContent = etichetta;
    if (indirizzo) titolo.href = indirizzo;
    const dettagli = document.createElement("span");
    dettagli.className = "quando";
    dettagli.textContent = t(posti[indice] ? "account.classifica.record" : "account.classifica.record_senza_posto")
      .replace("{punti}", numero.format(riga.punti))
      .replace("{ondata}", numero.format(riga.ondata))
      .replace("{posto}", String(posti[indice]));
    testo.append(titolo, dettagli);
    const pulsante = document.createElement("button");
    pulsante.type = "button";
    pulsante.textContent = t("account.classifica.togli");
    pulsante.setAttribute("aria-label", t("account.classifica.togli") + ": " + etichetta);
    pulsante.addEventListener("click", () => togliPunteggio(riga, etichetta, pulsante));
    voce.append(testo, pulsante);
    return voce;
  }));
}

async function salvaNome(event) {
  event.preventDefault();
  const campo = document.getElementById("nome");
  const pulsante = event.submitter ?? event.target.querySelector("button");
  const esito = document.getElementById("esito-nome");
  const nome = pulisciNome(campo.value) || null;
  campo.value = nome ?? "";
  pulsante.disabled = true;
  // Prima l'account (lo legge cloud.js quando manda un punteggio), poi le
  // righe che ci sono già.
  const { error } = await supabase.auth.updateUser({ data: { nome_classifica: nome } });
  const { error: errore } = error
    ? { error }
    : await supabase.from("classifica").update({ nome }).eq("user_id", session.user.id);
  pulsante.disabled = false;
  if (errore) {
    console.warn("ufotizio: nome in classifica non salvato", errore);
    esito.textContent = t("account.classifica.errore");
    return;
  }
  esito.textContent = t("account.classifica.salvato");
}

async function togliPunteggio(riga, etichetta, pulsante) {
  if (!confirm(t("account.classifica.conferma").replace("{classifica}", etichetta))) return;
  const esito = document.getElementById("esito-punteggi");
  pulsante.disabled = true;
  const { error } = await supabase
    .from("classifica")
    .delete()
    .eq("user_id", session.user.id)
    .eq("game", riga.game)
    .eq("board", riga.board);
  if (error) {
    console.warn("ufotizio: punteggio non tolto", error);
    esito.textContent = t("account.classifica.errore_togli");
    pulsante.disabled = false;
    return;
  }
  esito.textContent = t("account.classifica.tolto").replace("{classifica}", etichetta);
  await caricaClassifiche();
}

async function cancellaAccount() {
  if (!confirm(t("account.cancella.conferma"))) return;
  const pulsante = document.getElementById("cancella-account");
  const esito = document.getElementById("esito-account");
  pulsante.disabled = true;
  esito.textContent = t("account.cancella.attesa");
  const { error } = await supabase.rpc("cancella_account");
  if (error) {
    console.warn("ufotizio: account non cancellato", error);
    esito.textContent = t("account.cancella.errore");
    pulsante.disabled = false;
    return;
  }
  // L'utente non c'è più: si toglie solo la sessione da questo browser.
  await supabase.auth.signOut({ scope: "local" });
  gestione.hidden = true;
  accedi.hidden = false;
  document.documentElement.dataset.titolo = "account.pagina";
  document.title = t("account.pagina");
  status.textContent = t("account.cancella.fatto");
}
