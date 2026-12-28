-- «Меня не проведёшь» (c47): срок для сертификата и группа C. Повторный запуск безопасен.
insert into public.challenge_days(challenge, days) select 'c47_title', 14 where not exists (select 1 from public.challenge_days where challenge = 'c47_title');
do $do$ declare d text := pg_get_functiondef('public.challenge_group(text)'::regprocedure); begin
  if position('c47_title' in d) = 0 then execute replace(d, $q$'c45_title')$q$, $q$'c45_title', 'c47_title')$q$); end if;
end $do$;
