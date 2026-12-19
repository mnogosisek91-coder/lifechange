-- Аватарки: картинки галереи с id на «admin…» может поставить только админ (profiles.is_admin).
-- Повторный запуск безопасен: если проверка уже стоит, скрипт ничего не меняет.
begin;
do $$
declare d text; a text := 'elsif p_kind = ''g'' then';
begin
  d := pg_get_functiondef('public.avatar_set(text,text)'::regprocedure);
  if position('admin_only' in d) > 0 then return; end if;
  if position(a in d) = 0 then raise exception 'avatar_set: шаблон не найден'; end if;
  execute replace(d, a, a || ' if p_val like ''admin%'' and not exists (select 1 from public.profiles pr where pr.id = u and pr.is_admin) then raise exception ''avatar_bad''; end if; /* admin_only */');
end $$;
-- если кто-то уже успел поставить админскую аву, а сам не админ, убираем
delete from public.avatars a where a.kind = 'g' and a.val like 'admin%'
  and not exists (select 1 from public.profiles pr where pr.id = a.user_id and pr.is_admin);
commit;
select position('admin_only' in pg_get_functiondef('public.avatar_set(text,text)'::regprocedure)) > 0 as admin_only;
