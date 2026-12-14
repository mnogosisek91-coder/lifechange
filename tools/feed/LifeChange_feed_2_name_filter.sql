-- Лента: запрет мата и служебных имён (админ, модератор, LifeChange) в имени для ленты
do $$
declare d text; a text := 'raise exception ''feed_name_short''; end if;';
begin
  d := pg_get_functiondef('public.feed_settings_set(boolean,text)'::regprocedure);
  if position(a in d) = 0 then raise exception 'feed_settings_set: шаблон не найден'; end if;
  if position('feed_name_bad' in d) > 0 then raise exception 'feed_settings_set: фильтр уже стоит'; end if;
  execute replace(d, a, a || ' if n <> '''' and lower(regexp_replace(n, ''[[:space:]._*0-9-]'', '''', ''g'')) ~ ''(ху[йяеёию]|пизд|еба[нлтш]|ёб|ебл[аоия]|бля|сук[аи]|мудак|муда[кч]|пид[оа]р|гандон|залуп|шлюх|admin|админ|модер|moder|lifechange|лайфчендж|support|поддержк|qotoq|jalab|fuck|shit|bitch)'' then raise exception ''feed_name_bad''; end if;');
end $$;
