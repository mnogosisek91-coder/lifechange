-- Откат «По моим следам». Уже выданные искры, самоцветы и PRO остаются. Потом верни cert_check из LifeChange_cert_1_ustanovka.sql (поле w исчезнет).
begin;
select cron.unschedule(jobid) from cron.job where jobname in ('cert-walk', 'cert-walk-quiet');
drop trigger if exists cert_walk_rep on public.reports;
create or replace function public.cert_check(p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('no', c.id, 'name', n.name, 'k', case when c.ch_key ~ '^(r|w)[0-9]' then null else c.ch_key end,
                            't', c.tier, 'd', c.days, 'p', c.perfect, 'on', c.finished_on)
    from public.certs c left join public.cert_names n on n.user_id = c.user_id
   where p_code ~ '^[0-9a-f]{16}$' and c.code = p_code
$$;
drop function if exists public.cert_walk_claim(), public.cert_walk_quiet(), public.cert_walk_list(), public.cert_walk_join(text), public.cert_walk_trg(), public.cert_walk_tick(uuid), public.cert_walk_spark(uuid, int, text), public.cert_walk_say(uuid, text, text, int, int);
drop table if exists public.cert_walk_msgs, public.cert_walk_own, public.cert_walks;
commit;
