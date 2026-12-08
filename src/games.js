// I file dei giochi stanno nel bucket R2 "ufotizio-games" (binding GAMES),
// perché index.wasm supera i 25 MB che Cloudflare accetta per file statico.
// Qui si servono sotto /games/<gioco>/..., sullo stesso indirizzo del sito,
// così il gioco dentro l'iframe vede window.ufotizioCloud della pagina.

const TYPES = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  wasm: "application/wasm",
  pck: "application/octet-stream",
  png: "image/png",
  json: "application/json",
  md: "text/markdown; charset=utf-8",
};

export async function serveGame(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405 });
  }
  let key;
  try {
    key = decodeURIComponent(new URL(request.url).pathname.slice("/games/".length));
  } catch (e) {
    // Codifica sbagliata nell'indirizzo (per esempio "%E0%A4%A"): non è un file.
    return new Response("Not found", { status: 404 });
  }
  if (key === "" || key.endsWith("/")) key += "index.html";
  if (key.split("/").includes("..")) return new Response("Not found", { status: 404 });

  // Con no-cache il browser ricontrolla il file a ogni visita mandando l'ETag
  // della copia che ha: se in R2 c'è ancora quello, R2 non manda il contenuto
  // e si risponde 304, così il gioco (decine di MB) non si riscarica. Si
  // passa solo If-None-Match, così un oggetto senza corpo vuol dire sempre
  // "non cambiato".
  const etag = request.headers.get("if-none-match");
  const object = await env.GAMES.get(key, etag ? { onlyIf: new Headers({ "if-none-match": etag }) } : {});
  if (object === null) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  const ext = key.split(".").pop();
  headers.set("content-type", TYPES[ext] || headers.get("content-type") || "application/octet-stream");
  headers.set("etag", object.httpEtag);
  // Dopo un aggiornamento dei giochi si vede subito la versione nuova.
  headers.set("cache-control", "no-cache");
  if (!("body" in object)) return new Response(null, { status: 304, headers });
  headers.set("content-length", String(object.size));
  return new Response(request.method === "HEAD" ? null : object.body, { headers });
}
