-- Запускать после установки Edge Function cert-walk. Раз в 10 минут, только если есть что отправить; «второй день без отчёта» — в 18:00 Ташкента.
select cron.unschedule(jobid) from cron.job where jobname in ('cert-walk', 'cert-walk-quiet');
select cron.schedule('cert-walk-quiet', '0 13 * * *', 'select public.cert_walk_quiet()');
select cron.schedule('cert-walk', '*/10 * * * *', $c$
  select net.http_post(url := 'https://eknhitligfpoqmoxaect.supabase.co/functions/v1/cert-walk',
    headers := jsonb_build_object('Content-Type','application/json','x-cron-secret',(select v from public.push_cfg where k='cron_secret')), body := '{}'::jsonb)
  where exists (select 1 from public.cert_walk_msgs m where m.sent_at is null and m.created_at > now() - interval '24 hours')
    and extract(hour from now() at time zone 'Asia/Tashkent') between 8 and 21
$c$);
