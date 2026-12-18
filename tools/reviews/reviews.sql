-- LifeChange: отзывы участников (с модерацией). Выполнить целиком в Supabase -> SQL Editor.
-- Отзыв может оставить только тот, у кого отчёты минимум за 3 разных дня. Отзывы админов на сайте не показываются.
begin;
create table if not exists public.reviews (
  id bigserial primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 600),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  approved_at timestamptz
);
alter table public.reviews enable row level security;

create or replace function public.review_days(u uuid) returns int language sql stable security definer set search_path to 'public'
as $f$ select count(distinct day)::int from public.reports where user_id = u $f$;
revoke all on function public.review_days(uuid) from public, anon, authenticated;

-- оставить / изменить свой отзыв (после правки снова на модерацию)
create or replace function public.review_submit(p_rating int, p_body text) returns jsonb
 language plpgsql security definer set search_path to 'public'
as $f$
declare u uuid := auth.uid(); b text := btrim(coalesce(p_body, ''));
begin
  if u is null then raise exception 'not_auth'; end if;
  if public.review_days(u) < 3 then raise exception 'review_need_days'; end if;
  if p_rating is null or p_rating < 1 or p_rating > 5 then raise exception 'review_bad_rating'; end if;
  if char_length(b) < 10 then raise exception 'review_too_short'; end if;
  b := left(b, 600);
  insert into public.reviews (user_id, rating, body) values (u, p_rating, b)
  on conflict (user_id) do update set rating = excluded.rating, body = excluded.body, status = 'pending', updated_at = now(), approved_at = null;
  return jsonb_build_object('ok', true, 'status', 'pending');
end $f$;

create or replace function public.review_mine() returns jsonb
 language sql stable security definer set search_path to 'public'
as $f$
  select jsonb_build_object('days', public.review_days(auth.uid()),
    'review', (select jsonb_build_object('rating', r.rating, 'body', r.body, 'status', r.status) from public.reviews r where r.user_id = auth.uid()))
$f$;

-- одобренные отзывы для всех (без админов)
create or replace function public.review_list() returns jsonb
 language sql stable security definer set search_path to 'public'
as $f$
  select coalesce(jsonb_agg(x order by x.at desc), '[]'::jsonb) from (
    select r.id, r.rating, r.body, coalesce(r.approved_at, r.updated_at) as at,
           coalesce(nullif(p.name, ''), 'Участник') as name, public.avatar_of(r.user_id) as av, public.review_days(r.user_id) as days
      from public.reviews r join public.profiles p on p.id = r.user_id
     where r.status = 'approved' and not coalesce(p.is_admin, false)
     order by coalesce(r.approved_at, r.updated_at) desc limit 30) x
$f$;

create or replace function public.review_admin_list() returns jsonb
 language plpgsql stable security definer set search_path to 'public'
as $f$
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and is_admin) then raise exception 'not_admin'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'rating', r.rating, 'body', r.body, 'status', r.status, 'at', r.updated_at,
      'name', coalesce(nullif(p.name, ''), 'Участник'), 'days', public.review_days(r.user_id), 'admin', coalesce(p.is_admin, false))
      order by (r.status = 'pending') desc, r.updated_at desc)
    from public.reviews r join public.profiles p on p.id = r.user_id), '[]'::jsonb);
end $f$;

create or replace function public.review_admin_set(p_id bigint, p_status text) returns boolean
 language plpgsql security definer set search_path to 'public'
as $f$
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and is_admin) then raise exception 'not_admin'; end if;
  if p_status not in ('approved','rejected','pending') then raise exception 'bad_status'; end if;
  update public.reviews set status = p_status, approved_at = case when p_status = 'approved' then now() else null end where id = p_id;
  return found;
end $f$;

revoke all on function public.review_submit(int, text) from public, anon;
revoke all on function public.review_mine() from public, anon;
revoke all on function public.review_admin_list() from public, anon;
revoke all on function public.review_admin_set(bigint, text) from public, anon;
grant execute on function public.review_submit(int, text) to authenticated;
grant execute on function public.review_mine() to authenticated;
grant execute on function public.review_admin_list() to authenticated;
grant execute on function public.review_admin_set(bigint, text) to authenticated;
grant execute on function public.review_list() to anon, authenticated;
commit;
