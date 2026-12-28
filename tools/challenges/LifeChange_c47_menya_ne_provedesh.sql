-- LifeChange: «Меня не проведёшь» (c47), этапы 1-3 по 14 дней. Этап 1 бесплатный, 2 и 3 только PRO. Повторный запуск безопасен.
-- Разрешает сдавать отчёты (submit_report), задаёт срок для сертификата и группу C.
do $do$
declare d text; a text := 'p_challenge !~ ''^('; b text := 'p_challenge !~ ''^(c47(s[23])?|'; p int;
begin
  select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position('c47(s[23])?|' in d) = 0 then
    p := position('bad_challenge' in d);
    -- меняем только проверку, которая стоит прямо перед bad_challenge
    if (regexp_match(d, 'p_challenge !~ ''\^\(([^'']+)\)_title\$''\s+then raise exception ''bad_challenge''')) is null then raise exception 'submit_report: pattern not found'; end if;
    p := position((regexp_match(d, '(p_challenge !~ ''\^\([^'']+\)_title\$''\s+then raise exception ''bad_challenge'')'))[1] in d);
    execute substr(d, 1, p - 1) || b || substr(d, p + length(a));
  end if;
  d := pg_get_functiondef('public.challenge_group(text)'::regprocedure);
  if position('c47_title' in d) = 0 then execute replace(d, $q$'c45_title')$q$, $q$'c45_title', 'c47_title')$q$); end if;
end $do$;
insert into public.challenge_days (challenge, days) values ('c47_title', 14), ('c47s2_title', 14), ('c47s3_title', 14) on conflict (challenge) do update set days = excluded.days;
with f as (select pg_get_functiondef(oid) as d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report'),
 r as (select d, (regexp_match(d, 'p_challenge !~ ''([^'']+)''\s+then raise exception ''bad_challenge'''))[1] as re from f)
select (select string_agg(k || '=' || (k ~ re)::text, ' ') from unnest(array['c47_title','c47s2_title','c47s3_title','c47s4_title','c48_title','c1_title','c45_title','c46_title','c39s3_title','a19_title','l1_title','ie1_title','zz_title']) k)
 || ' | group ' || public.challenge_group('c47_title') || ' | days ' || (select count(*) from public.challenge_days where challenge ~ '^c47')
 || ' | stage_pro: ' || coalesce((regexp_match(d, '(if [^;]{0,160}raise exception ''stage_pro'')'))[1], 'НЕТ') as itog from r;
