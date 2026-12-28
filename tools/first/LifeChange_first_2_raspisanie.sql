-- Раз в 15 минут, и только если кому-то правда пора, зовём Edge Function first-remind. Запускать после её установки.
select cron.unschedule(jobid) from cron.job where jobname = 'first-remind';
select cron.schedule('first-remind', '*/15 * * * *', $c$
  select net.http_post(url := 'https://eknhitligfpoqmoxaect.supabase.co/functions/v1/first-remind',
    headers := jsonb_build_object('Content-Type','application/json','x-cron-secret',(select v from public.push_cfg where k='cron_secret')), body := '{}'::jsonb)
  where exists (select 1 from public.first_steps f where f.reminded_at is null and f.remind_at <= now() and f.remind_at > now() - interval '3 hours')
$c$);
