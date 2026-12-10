// Classifica sotto il gioco (section[data-classifica]): i primi dieci di una
// classifica (data-classifica: il gioco, data-board: la classifica, come
// li manda il gioco con window.ufotizioCloud.submitScore) e, se il
// giocatore ha l'accesso ed è più in basso, anche la sua riga. La tabella è
// su Supabase (supabase/classifica.sql): finché non c'è, o se non risponde,
// la sezione resta nascosta. Nomi e numeri si inseriscono solo come testo.
// Si rifà al cambio di lingua e quando il gioco manda un record nuovo
// (evento ufotizio-classifica di account/cloud.js).
import { supabase, ready, userId, nomeInClassifica } from "/account/cloud.js";
import { lingua, t } from "/assets/lingua.js";

const QUANTI = 10;
const sezione = document.querySelector("[data-classifica]");
const game = sezione?.dataset.classifica;
const board = sezione?.dataset.board;

function elemento(tag, testo, classe) {
  const nodo = document.createElement(tag);
  if (testo) nodo.textContent = testo;
  if (classe) nodo.className = classe;
  return nodo;
}

function numero(valore) {
  return new Intl.NumberFormat(lingua === "it" ? "it-IT" : "en-US", { useGrouping: "always" }).format(valore);
}

// Una riga: posizione, nome, punti e ondata; quella del giocatore si vede.
function riga(dati, posto) {
  const mia = dati.user_id === userId();
  const voce = elemento("li", "", mia ? "mia" : "");
  voce.append(
    elemento("span", String(posto), "posto"),
    elemento("span", nomeInClassifica(dati.nome, dati.user_id) + (mia ? " (" + t("classifica.tu") + ")" : ""), "nome"),
    elemento("span", t("classifica.punti").replace("{punti}", numero(dati.punti)), "punti"),
    elemento("span", t("classifica.ondata").replace("{ondata}", numero(dati.ondata)), "ondata"),
  );
  return voce;
}

// I dati arrivano una volta e si riscrivono a ogni cambio di lingua; si
// rileggono quando arriva un record nuovo. Vale solo l'ultima lettura.
let dati = null;
let lettura = 0;

async function leggi() {
  const id = ++lettura;
  const { data: primi, error } = await supabase
    .from("classifica")
    .select("user_id,nome,punti,ondata")
    .eq("game", game).eq("board", board)
    .order("punti", { ascending: false })
    .order("creato", { ascending: true })
    .limit(QUANTI);
  if (error) throw error;
  // La riga del giocatore se non è fra i primi, con la sua posizione.
  let mia = null;
  const utente = userId();
  if (utente && !primi.some((r) => r.user_id === utente)) {
    const { data: sua, error: errore } = await supabase
      .from("classifica")
      .select("user_id,nome,punti,ondata")
      .eq("user_id", utente).eq("game", game).eq("board", board)
      .maybeSingle();
    if (errore) throw errore;
    if (sua) {
      const { count, error: errorePosto } = await supabase
        .from("classifica")
        .select("user_id", { count: "exact", head: true })
        .eq("game", game).eq("board", board).gt("punti", sua.punti);
      if (errorePosto) throw errorePosto;
      mia = { ...sua, posto: (count ?? 0) + 1 };
    }
  }
  if (id === lettura) dati = { primi, mia };
}

function scrivi() {
  if (!dati) return;
  for (const nodo of [...sezione.children]) if (nodo.tagName !== "H2" && !nodo.dataset.testo) nodo.remove();
  if (dati.primi.length === 0) {
    sezione.append(elemento("p", t("classifica.vuota"), "vuota"));
  } else {
    const elenco = elemento("ol", "", "righe");
    // A pari punti, stessa posizione (come la conta cloud.js).
    let posto = 0;
    dati.primi.forEach((r, indice) => {
      if (indice === 0 || r.punti !== dati.primi[indice - 1].punti) posto = indice + 1;
      elenco.append(riga(r, posto));
    });
    if (dati.mia) {
      elenco.append(elemento("li", "…", "salto"));
      elenco.append(riga(dati.mia, dati.mia.posto));
    }
    sezione.append(elenco);
  }
  if (!userId()) {
    const nota = elemento("p", "", "nota");
    const link = elemento("a", t("classifica.accedi"));
    link.href = "/account?back=" + encodeURIComponent(location.pathname);
    nota.append(link);
    sezione.append(nota);
  }
  sezione.hidden = false;
}

async function aggiorna() {
  try {
    await leggi();
    scrivi();
  } catch (e) {
    // Tabella che non c'è ancora o Supabase che non risponde: la sezione
    // resta com'era (nascosta, se non si era mai vista).
    console.warn("ufotizio: classifica non letta", e);
  }
}

if (sezione && game && board) {
  await ready;
  window.addEventListener("ufotizio-lingua", scrivi);
  window.addEventListener("ufotizio-classifica", (event) => {
    if (event.detail?.game === game && event.detail?.board === board) aggiorna();
  });
  aggiorna();
}
