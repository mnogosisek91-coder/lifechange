-- 24.12.2026 «Дурак» на сервере ВЫКЛЮЧЕН: таблицы и функции на месте, доступ к ним закрыт.
-- ВКЛЮЧИТЬ обратно (выполнить эти две строки):
grant execute on function public.durak_new(text,int), public.durak_peek(text), public.durak_join(text,text), public.durak_get(text,text,int), public.durak_move(text,text,int,int), public.durak_do(text,text,text,int), public.durak_code(text) to anon, authenticated;
grant execute on function public.durak_me(text,text), public.durak_friends(), public.durak_mute(bigint,boolean), public.durak_call(text,text,bigint) to authenticated;

-- ВЫКЛЮЧИТЬ (уже выполнено 24.12.2026):
-- revoke execute on function public.durak_new(text,int), public.durak_peek(text), public.durak_join(text,text), public.durak_get(text,text,int), public.durak_move(text,text,int,int), public.durak_do(text,text,text,int), public.durak_code(text), public.durak_me(text,text), public.durak_friends(), public.durak_mute(bigint,boolean), public.durak_call(text,text,bigint) from public, anon, authenticated;
