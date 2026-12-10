-- Classifiche dei giochi (Supabase, progetto wbxgjxlhxuxrfzpihikq): per ogni
-- account, gioco e classifica la partita migliore. Per ora c'è quella della
-- modalità Orda di Ciccio Massacro (game "ciccio-massacro", board "orda"):
-- a fine partita il gioco manda il punteggio con
-- window.ufotizioCloud.submitScore (public/account/cloud.js, contratto in
-- docs/web.md del gioco), la pagina del gioco mostra i primi dieci
-- (public/assets/classifica.js) e la pagina dell'account il nome in
-- classifica e i propri punteggi (public/account/pagina.js).
-- Non si applica da sola: va eseguita una volta nel SQL Editor di Supabase.
-- Finché non c'è, il gioco dice che la classifica non risponde e le pagine
-- del sito non la mostrano. Se cambia nel pannello, va cambiata anche qui
-- (e viceversa).
--
-- Colonne:
--   user_id    uuid         l'account (auth.users.id); se l'account si
--                           cancella (cancella-account.sql), le sue righe
--                           se ne vanno con lui (on delete cascade)
--   game       text         il gioco ("ciccio-massacro")
--   board      text         la classifica ("orda")
--   nome       text         il nome in classifica scelto nella pagina
--                           dell'account (null: il sito mostra "Giocatore"
--                           e un codice preso dallo user_id, mai l'email)
--   punti      integer      il punteggio della partita migliore
--   ondata     integer      l'ondata raggiunta
--   uccisioni  integer      i nemici abbattuti
--   secondi    integer      quanto è durata la partita
--   serie      integer      la serie di uccisioni più lunga
--   versione   text         la versione del gioco
--   creato     timestamptz  quando è stata giocata
--
-- Chiave primaria: (user_id, game, board), una riga per account e
-- classifica. cloud.js scrive la riga solo se il punteggio nuovo è più alto
-- di quello che c'è, e la posizione è 1 più le righe con più punti.
--
-- Sicurezza (RLS): la classifica è pubblica, la leggono tutti anche senza
-- account (nome, punti e user_id, come i profili pubblici degli esempi di
-- Supabase); ognuno scrive, cambia e cancella solo le righe col proprio
-- user_id. I punti li calcola il gioco nel browser, quindi chi ha un account
-- potrebbe mandarne di falsi: i check scartano almeno i valori impossibili,
-- e una riga si può sempre cancellare dal pannello (Table Editor).

create table public.classifica (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  game text not null check (char_length(game) between 1 and 40),
  board text not null check (char_length(board) between 1 and 40),
  nome text check (char_length(nome) between 1 and 24),
  punti integer not null check (punti between 1 and 1000000000),
  ondata integer not null default 0 check (ondata between 0 and 100000),
  uccisioni integer not null default 0 check (uccisioni between 0 and 10000000),
  secondi integer not null default 0 check (secondi between 0 and 10000000),
  serie integer not null default 0 check (serie between 0 and 10000000),
  versione text check (char_length(versione) <= 40),
  creato timestamptz not null default now(),
  primary key (user_id, game, board)
);

-- I primi di una classifica e la posizione di un punteggio.
create index classifica_punti on public.classifica (game, board, punti desc);

alter table public.classifica enable row level security;

create policy "classifica pubblica" on public.classifica
  for select
  to anon, authenticated
  using (true);

create policy "solo la propria riga (inserire)" on public.classifica
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "solo la propria riga (cambiare)" on public.classifica
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "solo la propria riga (cancellare)" on public.classifica
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Permessi espliciti (Supabase di suo li dà tutti ad anon e authenticated):
-- i visitatori leggono e basta.
revoke all on public.classifica from anon, authenticated;
grant select on public.classifica to anon, authenticated;
grant insert, update, delete on public.classifica to authenticated;
