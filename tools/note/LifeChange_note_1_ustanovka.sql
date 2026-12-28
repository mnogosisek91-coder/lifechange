-- LifeChange: отчёт текстом или голосом для челленджей, где отчёт и так запись (c46, c47 и его этапы). Повторный запуск безопасен.
-- Фото для остальных челленджей остаётся обязательным: обычный submit_report без файла по-прежнему отвечает no_file.
alter table public.reports add column if not exists note text;
do $do$
declare d text;
  a text := 'and not pr.is_admin and p_file_path is null then raise exception ''no_file''';
  b text := 'and not pr.is_admin and p_file_path is null and not (p_challenge ~ ''^(c46|c47(s[23])?)_title$'' and coalesce(current_setting(''lc.note'', true), '''') = ''1'') then raise exception ''no_file''';
begin
  select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position('lc.note' in d) = 0 then
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'submit_report: pattern not found'; end if;
    execute replace(d, a, b);
  end if;
  select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'admin_overview';
  if position('r.note' in d) = 0 then
    a := 'r.file_path, r.created_at';
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'admin_overview: pattern not found'; end if;
    execute replace(d, a, 'r.file_path, r.note, r.created_at');
  end if;
end $do$;
create or replace function public.submit_report_text(p_challenge text, p_note text) returns jsonb
language plpgsql security definer set search_path = public as $f$
declare u uuid := auth.uid(); n text := btrim(regexp_replace(coalesce(p_note, ''), '\s+', ' ', 'g')); r jsonb;
begin
  if u is null then raise exception 'not_auth'; end if;
  if coalesce(p_challenge, '') !~ '^(c46|c47(s[23])?)_title$' then raise exception 'bad_challenge'; end if;
  if length(n) < 20 or array_length(string_to_array(n, ' '), 1) < 3 or n ~ '(.)\1{7,}' then raise exception 'note_short'; end if;
  n := left(n, 600);
  if exists (select 1 from public.reports where user_id = u and note is not null and lower(note) = lower(n) and day <> public.tz_today()) then raise exception 'note_dup'; end if;
  perform set_config('lc.note', '1', true);
  r := public.submit_report(p_challenge, null, null, null); -- все проверки, искры и лимиты там же
  perform set_config('lc.note', '', true);
  update public.reports set note = n where user_id = u and challenge = p_challenge and day = public.tz_today();
  return r;
end $f$;
revoke all on function public.submit_report_text(text, text) from public, anon;
grant execute on function public.submit_report_text(text, text) to authenticated;
select 'submit_report ' || (select position('lc.note' in prosrc) > 0 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report')::text
  || ' | admin ' || (select position('r.note' in prosrc) > 0 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'admin_overview')::text
  || ' | user ' || has_function_privilege('authenticated', 'public.submit_report_text(text,text)', 'execute')::text || ' | anon ' || has_function_privilege('anon', 'public.submit_report_text(text,text)', 'execute')::text
  || ' | rls ' || (select relrowsecurity from pg_class where oid = 'public.reports'::regclass)::text as itog;
