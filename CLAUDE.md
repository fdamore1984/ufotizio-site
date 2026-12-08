# Regole di lavoro per ufotizio.com

- Sito statico senza build: HTML, CSS e moduli JavaScript scritti a mano; le
  librerie esterne solo da CDN con versione fissa.
- Testi del sito in italiano e in inglese, tutti in `public/assets/testi.js`
  (quelli del devlog in `public/assets/devlog.js`), mai scritti solo in una
  lingua; documentazione, commenti e commit in italiano.
- Ogni pagina principale ha un indirizzo per lingua (`public/assets/pagine.js`)
  e il Worker la scrive già nella lingua giusta (`src/pagine.js`): una pagina
  nuova va aggiunta lì, così entra anche in sitemap, hreflang e dati
  strutturati.
- Devlog: una voce a settimana per ogni gioco e per il sito, in cima a
  `public/assets/devlog.js`, in italiano e in inglese. Se la voce della
  settimana c'è già si aggiorna quella, senza aggiungerne un'altra: al
  massimo 5 punti brevi, scritti per chi gioca, senza dettagli tecnici né
  piccole correzioni (le regole sono in cima al file).
- Niente copertine dei giochi: in home le schede dei giochi sono di solo
  testo e le pagine dei giochi non hanno `og:image`, così anche i link
  condivisi mostrano solo titolo e descrizione.
- I giochi non si toccano da qui: stanno nei loro repo e nel bucket R2. Il
  contratto fra sito e giochi per i salvataggi è `window.ufotizioCloud`
  (vedi `docs/web.md` nei repo dei giochi): se cambia, va cambiato insieme
  nei giochi e in `account/cloud.js`.
- Le pagine hanno una Content-Security-Policy (`CSP` in `src/worker.js`):
  niente script scritti dentro le pagine (vanno in file a parte) e ogni
  servizio esterno nuovo (uno script, un'API, un iframe) va aggiunto lì,
  altrimenti il browser lo blocca.
- Prima di ogni commit: `node tools/controlla.mjs`, che controlla queste
  regole (testi nelle due lingue, devlog, pagine, copertine, CSP, sintassi);
  gira anche su GitHub a ogni pull request.
- Mai segreti nel repo: solo la chiave publishable di Supabase.
