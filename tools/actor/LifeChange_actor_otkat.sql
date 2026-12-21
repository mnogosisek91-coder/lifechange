-- Откат группы «Актёр в жизни»: сервер перестаёт принимать новые отчёты t1..t7 (сданные отчёты и искры не трогаем).
do $do$ declare d text; begin
  select pg_get_functiondef(oid) into d from pg_proc where pronamespace = 'public'::regnamespace and proname = 'submit_report';
  execute replace(d, '|o[1-7]|t[1-7]|v[1-7]|', '|o[1-7]|v[1-7]|');
end $do$;
delete from public.challenge_days where challenge ~ '^t[1-7]_title$';
