# ufotizio.com

Sito dei giochi di fdamore1984: un **Cloudflare Worker** con le pagine statiche,
account e salvataggi su **Supabase**, file dei giochi su **Cloudflare R2**.

| File | Cosa fa |
|---|---|
| `wrangler.jsonc` | Configurazione del Worker: pagine in `public/` (tutto passa prima dal Worker, tranne `/assets/` e `/account/`), pagina `404.html`, bucket R2 `ufotizio-games` col nome `GAMES` |
| `src/worker.js`, `src/games.js` | Serve `/games/<gioco>/...` dal bucket R2 (`index.wasm` supera i 25 MB per file statico), con 304 quando il browser ha già il file, `/api/lingua` (la lingua del paese da cui ci si collega), `robots.txt`, `sitemap.xml` e i feed RSS del devlog (`/devlog.xml`, `/en/devlog.xml`); manda `www.ufotizio.com` su `ufotizio.com` (301) e tiene fuori dai motori di ricerca gli altri indirizzi del Worker (`*.workers.dev`) e i file dei giochi; mette le intestazioni di sicurezza, con la Content-Security-Policy delle pagine (`CSP`: script, dati e iframe solo dal sito e dai servizi che usa) |
| `src/pagine.js` | Scrive ogni pagina nella lingua del suo indirizzo partendo dal modello in `public/`: testi, titolo, meta description, canonical, hreflang, Open Graph (senza immagine per le pagine dei giochi), dati strutturati JSON-LD (`VideoGame`, `Blog`, `WebSite`), voci del devlog (anche le ultime di ogni gioco nella sua pagina e la data dell'ultima sotto i giochi in home); genera la sitemap e i feed RSS |
| `public/assets/pagine.js` | Le pagine e i loro indirizzi: `/` e `/en/`, `/ciccio-massacro` e `/en/cheech-carnage`, `/gobelino` e `/en/gobelino`, `/devlog` e `/en/devlog` |
| `public/assets/fonts/` | Il font Fredoka (variabile, alfabeti latin e latin-ext) con la sua licenza OFL: sta sul sito e non su Google Fonts, così l'IP di chi visita non arriva a Google prima del consenso |
| `public/assets/testi.js`, `public/assets/devlog.js` | Tutti i testi del sito e le voci del devlog, in italiano e in inglese |
| `public/assets/lingua.js` | Lingua nel browser: la prima volta dal paese (italiano per Italia, San Marino e Vaticano), poi quella scelta col pulsante IT / EN; chi arriva su una pagina nell'altra lingua passa a quella giusta (i motori di ricerca no); i giochi usano la stessa lingua e, se la cambiano, cambia anche l'indirizzo |
| `public/index.html` | Home con i giochi e le ultime novità: Ufotizio saluta da un fumetto, sotto ci sono i giochi e poi Fabrizio si presenta (`public/assets/fabrizio.webp`), con la presentazione che si nasconde e si riapre dalla pillola "Chi ha creato Ufotizio?" |
| `public/devlog.html` | Devlog dei giochi e del sito: una voce a settimana per gioco (le regole sono in cima a `public/assets/devlog.js`) |
| `public/404.html` | Pagina non trovata |
| `public/assets/style.css` | Tema del sito preso dal logo: verdi, contorni neri spessi, ombre piene, carattere Fredoka (servito dal sito, `public/assets/fonts/`) |
| `public/assets/ufotizio.png`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` | Logo di Ufotizio (i tre UFO verdi) e le sue icone per il browser e per iPhone |
| `public/contatti.html`, `public/assets/contatti.js`, `src/contatti.js` | Pagina Contattami (`/contattami`, `/en/contact`): il modulo manda nome, email e messaggio a `POST /api/contatti`; il Worker controlla origine, campo esca, limite di invii per IP, verifica umana con Cloudflare Turnstile e campi, e gira il messaggio come email di solo testo con Resend (l'indirizzo di destinazione non arriva mai nella pagina) |
| `public/privacy.html` | Privacy e cookie; il banner del consenso a Google Analytics è `public/assets/consenso.js` |
| `public/account.html`, `public/account/pagina.js` | Pagina dell'account (`/account`): accesso con link via email (magic link di Supabase), che riporta solo a pagine dello stesso sito (`?back=`); con l'accesso fatto mostra i salvataggi gioco per gioco, con il pulsante per cancellarli, il nome in classifica (nei metadati dell'account, `nome_classifica`) e i propri punteggi nelle classifiche, ognuno col pulsante per toglierlo, e il pulsante per cancellare l'account |
| `public/_headers` | Intestazioni di sicurezza (nosniff, Referrer-Policy, niente iframe da altri siti) dei file di `/assets/` e `/account/` e cache lunga dei font; per il resto le mette `src/worker.js` (`SICUREZZA` e `CSP`) |
| `public/ciccio-massacro.html`, `public/gobelino.html` | Pagina di un gioco: il gioco in un iframe, che si scarica solo col pulsante Gioca, il pulsante Schermo intero (`public/assets/play.js`), cosa si può fare nel gioco, la classifica (solo Ciccio Massacro, `public/assets/classifica.js`) e le sue ultime voci del devlog |
| `public/account/cloud.js` | Client Supabase, intestazione (Accedi, oppure l'icona del profilo con email, Gestisci l'account ed Esci) e `window.ufotizioCloud` per i salvataggi, la lingua e le classifiche dei giochi (`submitScore`; contratto in `docs/web.md` nei repo dei giochi) |
| `supabase/saves.sql` | Tabella `saves` dei salvataggi e la sua regola RLS (ognuno vede e scrive solo i propri file), come sono su Supabase: va tenuto allineato al pannello |
| `supabase/classifica.sql` | Tabella `classifica` (per ogni account, gioco e classifica la partita migliore, per ora la modalità Orda di Ciccio Massacro) con le sue regole RLS: la leggono tutti, ognuno scrive solo la propria riga; le righe se ne vanno con l'account. Va eseguita una volta nel SQL Editor di Supabase: finché non c'è il gioco dice che la classifica non risponde e le pagine non la mostrano |
| `public/assets/classifica.js` | Sotto il gioco i primi dieci della classifica (e la riga di chi ha l'accesso, se è più in basso), col nome scelto nella pagina dell'account o "Giocatore" con un codice preso dall'account, mai l'email; si aggiorna quando il gioco manda un record nuovo |
| `supabase/cancella-account.sql` | Funzione `cancella_account` che usa il pulsante "Cancella l'account": cancella i salvataggi e l'utente di chi la chiama, e solo quello; va eseguita una volta nel SQL Editor di Supabase |
| `public/assets/itch.js` | Sotto il gioco una descrizione brevissima nella lingua del sito, le immagini e il link a itch.io: da `store/itch/` del repo del gioco (sezione "Sito ufotizio.com"), caricato in R2 sotto `<gioco>/itch/` |
| `tools/carica-giochi.sh` | Carica nel bucket R2 l'export Web di un gioco e la sua pagina itch.io |
| `tools/controlla.mjs`, `.github/workflows/controlli.yml` | Controlli automatici a ogni pull request e a ogni push su `main` (si lanciano anche a mano con `node tools/controlla.mjs`): testi uguali nelle due lingue, regole del devlog (una voce a settimana per progetto, al massimo 5 punti, in ordine), pagine che usano solo testi e progetti esistenti, niente copertine dei giochi, sintassi dei file JavaScript |

## Configurazione

- **Supabase**: tabella `saves` con RLS (SQL in `docs/web.md` dei giochi e in
  `supabase/saves.sql`), funzione `cancella_account` (`supabase/cancella-account.sql`,
  senza il pulsante "Cancella l'account" risponde con un errore) e tabella
  `classifica` con RLS (`supabase/classifica.sql`, senza la classifica dei
  giochi non c'è);
  in *Authentication → URL Configuration* Site URL `https://ufotizio.com` e
  Redirect URLs `https://ufotizio.com/**`, `https://www.ufotizio.com/**` e
  `https://ufotizio-site.fabriziodamore1984.workers.dev/**` per le prove (mai
  `*.workers.dev` generico: accetterebbe Worker di chiunque). URL del progetto e chiave publishable stanno in
  `public/account/cloud.js` (sono pubbliche). Le email di accesso (magic
  link) partono con **Resend**, impostato in *Authentication → Emails → SMTP
  Settings* (host `smtp.resend.com`, porta 465, utente `resend`, password una
  chiave API di Resend di solo invio dedicata a Supabase, mittente su
  `ufotizio.com`): il servizio email predefinito di Supabase scrive solo ai
  membri del team del progetto e ha un limite di poche email all'ora, quindi
  i visitatori non ricevevano il link. Con l'SMTP proprio il limite orario si
  regola in *Authentication → Rate Limits*. Il piano gratuito di Resend (100
  email al giorno, 3.000 al mese) è condiviso con il modulo Contattami.
- **Cloudflare Worker** `ufotizio-site`: collegato a questo repo, deploy
  con `npx wrangler deploy` a ogni push su `main`; il bucket R2 è collegato
  da `wrangler.jsonc` (deve esistere prima del deploy); domini
  `ufotizio.com` e `www.ufotizio.com`. Ogni push su un altro branch diventa
  un'anteprima con `npx wrangler preview`, che non eredita il bucket R2:
  per questo `wrangler.jsonc` lo ripete nel blocco `previews` (senza, la
  build dell'anteprima fallisce con "missing a `previews` block"). Le
  anteprime non hanno i segreti di Resend e Turnstile: lì il modulo
  Contattami non invia.
- **Modulo Contattami**: le email partono con **Resend** (la posta del
  dominio resta su Aruba, quindi niente Cloudflare Email Routing). Su Resend
  il dominio `ufotizio.com` è verificato con i record DNS che indica, tutti su
  sottodomini (`send.ufotizio.com`, `resend._domainkey.ufotizio.com`); la
  chiave API (solo invio) va nel Worker come segreto `RESEND_API_KEY`. Serve
  anche un widget *Turnstile* per `ufotizio.com` (modalità Managed): la chiave
  del sito va in `CHIAVE_TURNSTILE` di `public/assets/contatti.js`, il segreto
  nel Worker come `TURNSTILE_SECRET`. Senza questi pezzi il modulo resta
  disattivato e `/api/contatti` risponde 503.
- **Motori di ricerca**: `ufotizio.com` verificato in Google Search Console e
  in Bing Webmaster Tools, con la sitemap `https://ufotizio.com/sitemap.xml`.
- **R2**: bucket `ufotizio-games` con una cartella per gioco
  (`ciccio-massacro/`, `gobelino/`), ognuna con l'export Web del gioco.

## Aggiornare un gioco

Si esporta il preset "Web" del gioco (o si scarica l'artefatto `web` della
CI) e si carica con `tools/carica-giochi.sh`, passando anche il repo del gioco
per aggiornare la pagina itch.io mostrata sotto il gioco:

```bash
tools/carica-giochi.sh ciccio-massacro ../ciccio-massacro/build/web ../ciccio-massacro
```

A schermo intero il gioco va sempre in orizzontale: su Android si blocca
l'orientamento, su iPhone (niente schermo intero degli elementi) la pagina
ruota il gioco col CSS se il telefono è in verticale.
