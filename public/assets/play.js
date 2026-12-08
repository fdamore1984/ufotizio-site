// Pagina di un gioco: il gioco si scarica nell'iframe solo quando si preme
// Gioca (o Schermo intero), così chi legge soltanto la pagina non scarica
// decine di MB. E parte solo quando si sa se il giocatore ha fatto l'accesso,
// così trova subito i salvataggi dell'account e la lingua del sito
// (window.ufotizioCloud, vedi account/cloud.js).
import { ready } from "/account/cloud.js";
import { lingua, t } from "/assets/lingua.js";

const game = document.querySelector("script[data-game]").dataset.game;
const frame = document.getElementById("game");
const gioca = document.getElementById("gioca");

let avviato = null;
function avvia() {
  avviato ??= (async () => {
    gioca.disabled = true;
    await ready;
    gioca.remove();
    frame.src = "/games/" + game + "/index.html";
  })();
  return avviato;
}
gioca.addEventListener("click", avvia);
frame.addEventListener("load", () => frame.focus());

// Le ultime voci del devlog (data-devlog) le scrive il Worker nella lingua
// dell'indirizzo. Se la lingua la cambia il gioco, senza ricaricare la
// pagina, si riprendono dalla stessa pagina nella lingua nuova.
const novita = document.querySelector("[data-devlog]");
window.addEventListener("ufotizio-lingua", async () => {
  if (!novita || novita.lang === lingua) return;
  try {
    const risposta = await fetch(location.pathname);
    if (!risposta.ok) return;
    const nuove = new DOMParser().parseFromString(await risposta.text(), "text/html").querySelector("[data-devlog]");
    if (nuove?.lang === lingua) {
      novita.innerHTML = nuove.innerHTML;
      novita.lang = lingua;
    }
  } catch (e) { /* restano le voci di prima */ }
});

await ready;
const hint = document.getElementById("hint");
const showHint = () => {
  hint.textContent = t(window.ufotizioCloud.signedIn() ? "gioco.account" : "gioco.browser");
};
showHint();
window.addEventListener("ufotizio-lingua", showHint);

// Schermo intero, sempre in orizzontale: i giochi sono fatti per lo schermo
// largo. Dove si può (Chrome ed Edge su Android) lo schermo intero è quello
// del browser e l'orientamento si blocca in orizzontale; altrove (iPhone,
// che non fa lo schermo intero degli elementi, o se il blocco non riesce)
// il gioco riempie la pagina e, col telefono in verticale, si ruota da
// solo (CSS, body.full). Con la Keyboard Lock (Chrome, Edge) Esc arriva al
// gioco (per uscire si tiene premuto Esc).
const body = document.body;

async function enterFullscreen() {
  avvia();
  body.classList.add("full");
  try {
    await document.documentElement.requestFullscreen({ navigationUI: "hide" });
  } catch (e) { /* non supportato: resta lo schermo intero della pagina */ }
  try { await screen.orientation.lock("landscape"); } catch (e) { /* non supportato: ruota il CSS */ }
  try { await navigator.keyboard?.lock(["Escape"]); } catch (e) { /* non supportato */ }
  frame.focus();
}

async function exitFullscreen() {
  body.classList.remove("full");
  try { screen.orientation.unlock(); } catch (e) { /* non supportato */ }
  if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
  frame.focus();
}

document.getElementById("fullscreen").addEventListener("click", enterFullscreen);
document.getElementById("exit-fullscreen").addEventListener("click", exitFullscreen);
// Uscita dallo schermo intero del browser (Esc tenuto, gesto Indietro).
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && body.classList.contains("full")) exitFullscreen();
});
