-- LifeChange: «Актёр в жизни», этапы 2 и 3 (t1s2..t7s3, по 14 дней, только PRO: правило stage_pro уже есть). Повторный запуск безопасен.
do $do$
declare d text; a text := '|o[1-7]|k[1-4])s[23])_title$'; b text := '|o[1-7]|t[1-7]|k[1-4])s[23])_title$';
begin
  select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position(b in d) = 0 then
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'submit_report: pattern not found'; end if;
    execute replace(d, a, b);
  end if;
end $do$;
insert into public.challenge_days (challenge, days) select 't' || i || 's' || s || '_title', 14 from generate_series(1, 7) i, generate_series(2, 3) s
on conflict (challenge) do update set days = excluded.days;
with f as (select (regexp_match(pg_get_functiondef(oid), 'p_challenge !~ ''([^'']+)''\s+then raise exception ''bad_challenge'''))[1] as re from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report')
select string_agg(k || '=' || (k ~ re)::text, ' ') || ' | days: ' || (select count(*) || ' x ' || min(days) || '-' || max(days) from public.challenge_days where challenge ~ '^t[1-7](s[23])?_title$') as itog
from f, unnest(array['t1_title','t1s2_title','t7s3_title','t8s2_title','t1s4_title','c1_title','c45s3_title','d7s2_title','o7s3_title','k4s3_title','m1s2_title','v1_title','w4_title','ie1_title','x1_title']) k;
