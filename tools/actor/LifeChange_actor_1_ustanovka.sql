-- LifeChange: группа «Актёр в жизни» (t1..t7, 14 дней, этап 1 бесплатный). Повторный запуск безопасен.
do $do$
declare d text; n int; a text := '|o[1-7]|v[1-7]|'; b text := '|o[1-7]|t[1-7]|v[1-7]|';
begin
  select count(*) into n from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if n <> 1 then raise exception 'submit_report: ожидали 1 функцию, нашли %', n; end if;
  select pg_get_functiondef(oid) into d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position(b in d) = 0 then
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'submit_report: шаблон не найден'; end if;
    execute replace(d, a, b);
  end if;
end $do$;
insert into public.challenge_days (challenge, days) select 't' || i || '_title', 14 from generate_series(1, 7) i
on conflict (challenge) do update set days = excluded.days;
-- проверка: какие ключи пропускает живая функция
with f as (select (regexp_match(pg_get_functiondef(oid), 'p_challenge !~ ''([^'']+)''\s+then raise exception ''bad_challenge'''))[1] as re from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report')
select string_agg(k || '=' || (k ~ re)::text, ' ') || ' | days: ' || (select string_agg(challenge || '=' || days, ' ' order by challenge) from public.challenge_days where challenge ~ '^t[0-9]') as itog
from f, unnest(array['t1_title','t4_title','t7_title','t8_title','t1s2_title','c1_title','c46_title','o7_title','v1_title','w4_title','k4s3_title','ie1_title','x1_title']) k;
