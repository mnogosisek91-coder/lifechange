drop function if exists public.durak_me(text,text), public.durak_friends(), public.durak_mute(bigint,boolean), public.durak_call(text,text,bigint), public.durak_call_take(bigint), public.durak_call_done(bigint,text), public.durak_reach(uuid);
drop table if exists public.durak_calls, public.durak_mates;
alter table public.durak_rooms drop column if exists u0, drop column if exists u1;
