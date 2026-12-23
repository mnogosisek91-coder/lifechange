-- Откат сертификатов: удаляет только то, что поставил LifeChange_cert_1_ustanovka.sql (выданные сертификаты и имена пропадут!)
begin;
drop function if exists public.tg_cert_due(), public.cert_check(text), public.cert_seen(), public.cert_name_set(text), public.cert_sync(), public.cert_issue(uuid), public.cert_chain(text), public.cert_days(text);
drop table if exists public.certs, public.cert_names;
commit;
