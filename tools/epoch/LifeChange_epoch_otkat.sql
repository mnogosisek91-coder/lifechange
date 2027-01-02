-- Откат «Эпох»: искры и история не меняются. Сначала возвращаем обычную награду в submit_report.
do $do$ declare d text; begin
  select pg_get_functiondef(oid) into d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position('spark_epoch_pct' in coalesce(d, '')) > 0 then execute replace(d, 'gain := round((case when active or isr then 40 else 20 end) * public.spark_epoch_pct() / 100.0);', 'gain := case when active or isr then 40 else 20 end;'); end if;
end $do$;
drop function if exists public.epoch_get(), public.spark_epoch_sync(), public.spark_epoch_pct();
drop table if exists public.spark_epochs, public.spark_epoch_cfg;
drop index if exists public.ledger_epoch;
