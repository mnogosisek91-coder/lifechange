-- Откат «Дурака вдвоём»: удаляет только таблицу комнат и функции durak_*
drop function if exists public.durak_code(text);
drop function if exists public.durak_new(text,int), public.durak_peek(text), public.durak_join(text,text), public.durak_get(text,text,int), public.durak_move(text,text,int,int), public.durak_do(text,text,text,int);
drop function if exists public.durak_deal(public.durak_rooms), public.durak_view(public.durak_rooms,int), public.durak_seat(public.durak_rooms,text), public.durak_name(text);
drop table if exists public.durak_rooms;
