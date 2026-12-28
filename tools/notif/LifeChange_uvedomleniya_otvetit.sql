-- Кнопка «Ответить» в уведомлении: показывается, если can_reply = true (личные письма от Султана). Открывает чат поддержки.
alter table public.user_notifications add column if not exists can_reply boolean not null default false;
update public.user_notifications set can_reply = true where id = 173 and title = 'Дилобар, как вам LifeChange?';
select json_build_object('col', has_column_privilege('authenticated','public.user_notifications','can_reply','SELECT'),
  'rls', (select relrowsecurity from pg_class where oid = 'public.user_notifications'::regclass),
  'on', (select json_agg(json_build_array(id, title)) from public.user_notifications where can_reply)) as r;
