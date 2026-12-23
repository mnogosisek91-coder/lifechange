-- LifeChange: удаление аккаунта самим пользователем (требование Google Play). Вызывается только из Edge Function account-delete (service_role).
-- Удаляет пользователя и всё, что к нему привязано, одной транзакцией. Администратора удалить нельзя.
-- Факт оплаты остаётся обезличенным в paid_orders_archive (без имени, почты и id пользователя).
-- Откат: drop function public.account_wipe(uuid); (таблицу архива не удалять, если в ней есть строки)
begin;
create table if not exists public.paid_orders_archive (
  order_id text primary key, plan text, amount numeric, click_trans_id text, click_paydoc_id text, paid_at timestamptz, archived_at timestamptz not null default now());
alter table public.paid_orders_archive enable row level security;
revoke all on public.paid_orders_archive from anon, authenticated;

create or replace function public.account_wipe(u uuid) returns void
language plpgsql security definer set search_path = public as $$
declare cl bigint; r text; nx bigint;
begin
  if u is null or not exists (select 1 from auth.users where id = u) then raise exception 'no_user'; end if;
  if exists (select 1 from public.profiles where id = u and is_admin) then raise exception 'admin_account'; end if;
  -- клан: лидерство передаётся по тем же правилам, что в gclan_leave; пустой клан удаляется
  select clan_id, role into cl, r from public.g_clan_members where user_id = u;
  if cl is not null then
    perform 1 from public.g_clans where id = cl for update;
    delete from public.g_clan_members where user_id = u;
    if not exists (select 1 from public.g_clan_members where clan_id = cl) then delete from public.g_clans where id = cl;
    elsif r = 'leader' then
      select id into nx from public.g_clan_members where clan_id = cl order by array_position(array['leader','elder','guard','warrior','chick'], role), don desc, id limit 1;
      update public.g_clan_members set role = 'leader' where id = nx;
    end if;
  end if;
  insert into public.paid_orders_archive (order_id, plan, amount, click_trans_id, click_paydoc_id, paid_at)
    select id::text, plan::text, amount, click_trans_id::text, click_paydoc_id::text, paid_at from public.click_orders where user_id = u and paid_at is not null on conflict do nothing;
  -- таблицы без внешнего ключа на пользователя
  delete from public.push_log where user_id = u;
  delete from public.g_raid_mem where user_id = u;
  delete from public.g_raid_part where user_id = u;
  delete from public.g_raid_tok where user_id = u;
  delete from public.g_raid_bank where user_id = u;
  update public.g_raid set opened_by = null where opened_by = u;
  update public.g_clan_inv set by_user = null where by_user = u;
  update public.g_gifts set by_user = null where by_user = u;
  update public.activation_codes set used_by = null where used_by = u;
  update public.mod_log set target = null where target = u;
  -- записи, которые при удалении пользователя остались бы с его именем и телефоном
  delete from public.support_messages where user_id = u;
  update public.psy_bookings set name = 'Аккаунт удалён', phone = '-', topic = null where user_id = u;
  delete from public.profiles where id = u;
  delete from auth.users where id = u;   -- остальное удаляется каскадом
end $$;
revoke all on function public.account_wipe(uuid) from public, anon, authenticated;
grant execute on function public.account_wipe(uuid) to service_role;
commit;
