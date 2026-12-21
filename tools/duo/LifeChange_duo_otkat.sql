-- Откат LifeChange_duo_1_etapy.sql
do $do$
declare r record; d text;
begin
  for r in select * from (values
    ('submit_report', '|t[1-7]|v[1-7]|w[1-4]|k[1-4])s[23])_title$', '|t[1-7]|k[1-4])s[23])_title$'),
    ('submit_report', '^w[1-4](s[23])?_title$', '^w[1-4]_title$'),
    ('submit_report', 'этап 1 бесплатно, этапы 2 и 3 PRO; 18+ только после подтверждения возраста */', 'первый челлендж группы бесплатно, остальные PRO; 18+ только после подтверждения возраста */ if p_challenge ~ ''^(v[2-7]|w[2-4])_title$'' and not active and not pr.is_admin then raise exception ''duo_pro''; end if;'),
    ('duo_bonus', 'where ch = public.duo_base(p_ch) and ended_at', 'where ch = p_ch and ended_at'),
    ('duo_bonus', ' and public.duo_base(challenge) = p.ch and day = d', ' and challenge = p_ch and day = d'),
    ('duo_state', 'public.duo_base(r.challenge) = p.ch', 'r.challenge = p.ch')
  ) as t(fn, a, b) loop
    select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = r.fn;
    if position(r.a in d) > 0 then execute replace(d, r.a, r.b); end if;
  end loop;
end $do$;
create or replace function public.duo_key_pro(p text) returns boolean language sql immutable as $f$ select coalesce(p, '') ~ '^(v[2-7]|w[2-4])_title$' $f$;
delete from public.challenge_days where challenge ~ '^(v[1-7]|w[1-4])s[23]_title$';
drop function if exists public.duo_base(text);
