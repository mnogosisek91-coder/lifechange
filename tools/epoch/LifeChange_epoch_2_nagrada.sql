-- Награда за отчёт зависит от эпохи: 40/20 искр × доля эпохи. В Первой эпохе доля 100%, ничего не меняется. Ставить ДО включения live.
-- Если строка в submit_report уже другая, скрипт остановится с ошибкой и ничего не тронет.
do $do$
declare d text; a text := 'gain := case when active or isr then 40 else 20 end;';
begin
  select pg_get_functiondef(oid) into strict d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  if position('spark_epoch_pct' in d) > 0 then return; end if;
  if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'submit_report: pattern not found'; end if;
  execute replace(d, a, 'gain := round((case when active or isr then 40 else 20 end) * public.spark_epoch_pct() / 100.0);');
end $do$;
