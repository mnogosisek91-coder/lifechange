-- Аватарки: только из галереи LifeChange. Свои фото больше нельзя ни загрузить, ни поставить.
begin;
drop policy if exists "avatars_insert_own" on storage.objects;
drop policy if exists "avatars_update_own" on storage.objects;
do $$
declare d text; a text := 'elsif p_kind = ''u'' then';
begin
  d := pg_get_functiondef('public.avatar_set(text,text)'::regprocedure);
  if position(a in d) = 0 then raise exception 'avatar_set: шаблон не найден'; end if;
  if position('gallery_only' in d) > 0 then raise exception 'avatar_set: уже стоит'; end if;
  execute replace(d, a, a || ' raise exception ''avatar_bad''; /* gallery_only */');
end $$;
delete from public.avatars where kind = 'u';
commit;
select (select count(*) from pg_policies where tablename = 'objects' and policyname like 'avatars_%') as policies_left,
       position('gallery_only' in pg_get_functiondef('public.avatar_set(text,text)'::regprocedure)) > 0 as gallery_only;
