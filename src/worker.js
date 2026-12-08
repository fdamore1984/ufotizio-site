// Worker del sito: le pagine stanno in public/; i file di /assets/ e
// /account/ li serve Cloudflare senza passare di qui (run_worker_first in
// wrangler.jsonc), tutto il resto arriva qui.
import { serveGame } from "./games.js";
import { contatti } from "./contatti.js";
import { PAGINE, SITO } from "../public/assets/pagine.js";
import { FEED, feed, rendi, robots, sitemap, trova } from "./pagine.js";

// Paesi dove il sito si apre in italiano (la prima volta, vedi
// public/assets/lingua.js); negli altri si apre in inglese.
const ITALIAN_COUNTRIES = ["IT", "SM", "VA"];
const DOMINIO = new URL(SITO).host;

function linguaPaese(request) {
  const country = request.cf?.country;
  if (!country) return "";
  return ITALIAN_COUNTRIES.includes(country) ? "it" : "en";
}

async function rispondi(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  // Un solo indirizzo per i motori di ricerca: www va sul dominio principale.
  if (url.host === "www." + DOMINIO) {
    url.host = DOMINIO;
    return Response.redirect(url.toString(), 301);
  }
  if (path.startsWith("/games/")) {
    const risposta = await serveGame(request, env);
    // Il gioco si cerca dalla sua pagina, non dai file nell'iframe (le
    // immagini invece si possono trovare).
    if (/\.(html|js|wasm|pck|md|json)$/.test(path) || path.endsWith("/")) {
      const headers = new Headers(risposta.headers);
      headers.set("x-robots-tag", "noindex");
      return new Response(risposta.body, { status: risposta.status, headers });
    }
    return risposta;
  }
  if (path === "/api/lingua") {
    const lingua = linguaPaese(request) || "en";
    return Response.json({ lingua }, { headers: { "cache-control": "private, no-store" } });
  }
  if (path === "/api/contatti") return contatti(request, env);
  if (path === "/robots.txt") return robots();
  if (path === "/sitemap.xml") return sitemap();
  if (path === FEED.it || path === FEED.en) return feed(path === FEED.en ? "en" : "it");
  if (path === "/en") return Response.redirect(url.origin + "/en/" + url.search, 301);

  // Vecchi indirizzi con .html delle pagine: un solo indirizzo per pagina.
  for (const pagina of Object.values(PAGINE)) {
    const file = pagina.modello === "/" ? "/index.html" : pagina.modello + ".html";
    if (path === file) return Response.redirect(url.origin + pagina.percorso.it + url.search, 301);
  }

  const trovata = trova(path);
  if (trovata && (request.method === "GET" || request.method === "HEAD")) {
    // Senza le intestazioni della richiesta: il modello serve sempre intero.
    const modello = await env.ASSETS.fetch(new URL(trovata.pagina.modello, url.origin));
    if (modello.ok) return rendi(modello, trovata, linguaPaese(request));
  }

  // Altri indirizzi della stessa pagina, che Google trova come duplicati
  // senza canonical o come 404: con la barra finale (/devlog/, /en/contact/)
  // o col nome del modello quando è diverso dall'indirizzo (/contatti). Un
  // 301 all'indirizzo giusto.
  if (!trovata) {
    const senzaBarra = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : "";
    const alias = senzaBarra && trova(senzaBarra) ? senzaBarra
      : Object.values(PAGINE).find((pagina) => pagina.modello === path)?.percorso.it;
    if (alias) return Response.redirect(url.origin + alias + url.search, 301);
  }

  // La pagina non trovata aperta col suo nome risponde comunque 404, non 200
  // (altrimenti è un "soft 404" per i motori di ricerca).
  if (path === "/404" || path === "/404.html") {
    const pagina = await env.ASSETS.fetch(new URL("/404", url.origin));
    return new Response(pagina.body, { status: 404, headers: pagina.headers });
  }
  return env.ASSETS.fetch(request);
}

// Intestazioni di sicurezza su tutto ciò che passa dal Worker (i file di
// /assets/ e /account/ le prendono da public/_headers): il browser non
// indovina il tipo dei file, gli altri siti non vedono gli indirizzi
// completi delle pagine e non possono mettere il sito in un iframe (i giochi
// stanno in un iframe dello stesso sito, che resta permesso).
export const SICUREZZA = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
};

// Da dove le pagine possono caricare script, dati, immagini e iframe
// (Content-Security-Policy): da questo sito e dai servizi che usa, cioè il
// client di Supabase da jsDelivr e Supabase per account e salvataggi
// (public/account/cloud.js), Turnstile per il modulo Contattami, Google
// Analytics dopo il consenso (public/assets/consenso.js) e Cloudflare Web
// Analytics, se è attivo sul dominio. Il resto il browser lo blocca: un
// servizio nuovo (uno script, un'API, un video da un altro sito) va aggiunto
// qui. Gli script scritti dentro le pagine sono bloccati, tranne quello
// della presentazione in home (public/index.html), che deve girare prima che
// la pagina si veda: è permesso col suo hash. Se si cambia quello script
// cambia l'hash, e tools/controlla.mjs dice il valore nuovo da mettere qui.
// Gli stili scritti nelle pagine restano permessi ('unsafe-inline'), perché
// li usano i servizi esterni (rischio molto più basso degli script).
// Non vale per i file dei giochi (/games/), che hanno bisogno di altro
// (WebAssembly) e stanno in un iframe dello stesso sito.
const SUPABASE = "wbxgjxlhxuxrfzpihikq.supabase.co";
const SCRIPT_PRESENTAZIONE = "'sha256-ugkk0sOxcwii9UUXyUn7bUbSgALPgUv8AA5JRqlTsbk='";
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${SCRIPT_PRESENTAZIONE} https://cdn.jsdelivr.net https://challenges.cloudflare.com https://*.googletagmanager.com https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self'",
  `connect-src 'self' https://${SUPABASE} wss://${SUPABASE} https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://challenges.cloudflare.com https://cloudflareinsights.com`,
  // Il tag di Google a volte apre un iframe nascosto da googletagmanager.com.
  "frame-src 'self' https://challenges.cloudflare.com https://*.googletagmanager.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export default {
  async fetch(request, env) {
    const risposta = await rispondi(request, env);
    const headers = new Headers(risposta.headers);
    for (const [nome, valore] of Object.entries(SICUREZZA)) headers.set(nome, valore);
    const pagina = (headers.get("content-type") || "").startsWith("text/html");
    if (pagina && !new URL(request.url).pathname.startsWith("/games/")) headers.set("content-security-policy", CSP);
    // Gli altri indirizzi del Worker (per esempio *.workers.dev per le prove)
    // restano fuori dai motori di ricerca.
    const redirect = risposta.status >= 300 && risposta.status < 400;
    if (new URL(request.url).host !== DOMINIO && !redirect) headers.set("x-robots-tag", "noindex");
    return new Response(risposta.body, { status: risposta.status, statusText: risposta.statusText, headers });
  },
};
