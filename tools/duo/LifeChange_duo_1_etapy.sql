-- LifeChange: «Вдвоём» (v1..v7) и «Для двоих 18+» (w1..w4). Этап 1 всех 11 челленджей бесплатно, этапы 2 и 3 (14 дней) только PRO.
-- Пара одна на челлендж (хранится по ключу этапа 1) и действует на всех его этапах. Бонус +20/+40 один раз в день на пару. Повторный запуск безопасен.
create or replace function public.duo_base(p text) returns text language sql immutable as $f$ select regexp_replace(coalesce(p, ''), 's[23]_title$', '_title') $f$;
create or replace function public.duo_key_pro(p text) returns boolean language sql immutable as $f$ select coalesce(p, '') ~ '^(v[1-7]|w[1-4])s[23]_title$' $f$;
do $do$
declare r record; d text; n int;
begin
  for r in select * from (values
    ('submit_report', '|t[1-7]|k[1-4])s[23])_title$', '|t[1-7]|v[1-7]|w[1-4]|k[1-4])s[23])_title$', 1),
    ('submit_report', 'p_challenge !~ ''^w[1-4]_title$''', 'p_challenge !~ ''^w[1-4](s[23])?_title$''', 1),
    ('submit_report', 'p_challenge ~ ''^w[1-4]_title$''', 'p_challenge ~ ''^w[1-4](s[23])?_title$''', 1),
    ('submit_report', 'первый челлендж группы бесплатно, остальные PRO;', 'этап 1 бесплатно, этапы 2 и 3 PRO;', 1),
    ('submit_report', ' if p_challenge ~ ''^(v[2-7]|w[2-4])_title$'' and not active and not pr.is_admin then raise exception ''duo_pro''; end if;', '', 1),
    ('duo_bonus', 'where ch = p_ch and ended_at', 'where ch = public.duo_base(p_ch) and ended_at', 1),
    ('duo_bonus', ' and challenge = p_ch and day = d', ' and public.duo_base(challenge) = p.ch and day = d', 2),
    ('duo_state', 'r.challenge = p.ch', 'public.duo_base(r.challenge) = p.ch', 3)
  ) as t(fn, a, b, cnt) loop
    select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = r.fn;
    n := (length(d) - length(replace(d, r.a, ''))) / length(r.a);
    if n = 0 and (r.b = '' or position(r.b in d) > 0) then continue; end if; -- уже применено
    if n <> r.cnt then raise exception '%: ожидал % совпадений, нашёл %: %', r.fn, r.cnt, n, r.a; end if;
    execute replace(d, r.a, r.b);
  end loop;
end $do$;
insert into public.challenge_days (challenge, days) select k || 's' || s || '_title', 14 from unnest(array['v1','v2','v3','v4','v5','v6','v7','w1','w2','w3','w4']) k, generate_series(2, 3) s
on conflict (challenge) do update set days = excluded.days;
with f as (select (regexp_match(pg_get_functiondef(oid), 'p_challenge !~ ''([^'']+)''\s+then raise exception ''bad_challenge'''))[1] as re, prosrc from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report')
select string_agg(k || '=' || (k ~ re)::text, ' ') || ' | days: ' || (select count(*) || ' x ' || min(days) || '-' || max(days) from public.challenge_days where challenge ~ '^[vw][1-7]s[23]_title$') || ' | duo_pro: ' || (position('duo_pro' in max(prosrc)) > 0)::text as itog
from f, unnest(array['v1_title','v1s2_title','v7s3_title','v8s2_title','w4s3_title','w5s2_title','v1s4_title','t1s2_title','c1_title','c45s3_title','k4s3_title','a19_title']) k;
