-- Cancellazione dell'account dal sito: il pulsante "Cancella l'account"
-- della pagina /account (public/account/pagina.js) chiama questa funzione
-- con supabase.rpc("cancella_account").
-- Non si applica da sola: va eseguita una volta nel SQL Editor di Supabase
-- (progetto wbxgjxlhxuxrfzpihikq). Finché non c'è, il pulsante risponde con
-- un errore e non cancella niente. Se cambia nel pannello, va cambiata anche
-- qui (e viceversa).
--
-- Un utente normale non può toccare auth.users, quindi la funzione gira coi
-- permessi di chi l'ha creata (security definer). Per questo cancella solo
-- l'account di chi la chiama (auth.uid()) e la possono chiamare solo gli
-- utenti con l'accesso fatto (authenticated), non i visitatori (anon).
-- search_path vuoto e nomi completi (public.saves, auth.users), come
-- consiglia Supabase per le funzioni security definer.
--
-- Prima i salvataggi, poi l'utente: sessioni e identità dell'utente in auth
-- se ne vanno con lui (on delete cascade). È tutto una transazione: se un
-- passo fallisce, non si cancella niente.

create or replace function public.cancella_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  utente uuid := auth.uid();
begin
  if utente is null then
    raise exception 'serve l''accesso';
  end if;
  delete from public.saves where user_id = utente;
  delete from auth.users where id = utente;
end;
$$;

revoke execute on function public.cancella_account() from public, anon;
grant execute on function public.cancella_account() to authenticated;
