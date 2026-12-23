-- «Дурак» вдвоём: вход по коду из 6 цифр. Одна функция, только чтение. Таблицы не меняются.
-- Код считается из номера стола (так же, как codeOf в durak/index.html) и работает, пока за столом есть место.
-- Откат: drop function if exists public.durak_code(text);
create or replace function public.durak_code(p_code text) returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object('room', id) from public.durak_rooms
    where p_code ~ '^[0-9]{6}$' and k1 is null and created > now() - interval '1 day'
      and lpad((('x' || left(id, 7))::bit(28)::int % 1000000)::text, 6, '0') = p_code
    order by created desc limit 1), jsonb_build_object('err', 'code')) $$;
revoke all on function public.durak_code(text) from public;
grant execute on function public.durak_code(text) to anon, authenticated;
notify pgrst, 'reload schema';
