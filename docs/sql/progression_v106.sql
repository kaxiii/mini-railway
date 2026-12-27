-- Mini RailWay 1.06: desbloqueos permanentes por usuario.
-- Ejecutar una vez en Supabase SQL Editor. No modifica puntuaciones ni victorias.
create table if not exists public.map_unlocks (
  user_id uuid not null references auth.users(id) on delete cascade,
  map_id text not null,
  mode text not null check (mode in ('classic','creative')),
  created_at timestamptz not null default now(),
  primary key(user_id,map_id,mode)
);
alter table public.map_unlocks enable row level security;
revoke all on public.map_unlocks from anon, authenticated;

create or replace function public.get_my_map_unlocks()
returns table(map_id text, mode text)
language sql stable security definer set search_path = pg_catalog, public
as $$ select u.map_id,u.mode from public.map_unlocks u where u.user_id=auth.uid() $$;
revoke all on function public.get_my_map_unlocks() from public;
grant execute on function public.get_my_map_unlocks() to authenticated;

-- Se combinan los desbloqueos; no se puede borrar progreso con una sincronización antigua.
-- Como con los récords de cliente del juego, esto no proporciona antifraude.
create or replace function public.save_my_map_unlocks(p_unlocks jsonb)
returns void language plpgsql security definer set search_path = pg_catalog, public
as $$
begin
  if auth.uid() is null or p_unlocks is null or jsonb_typeof(p_unlocks)<>'array' then
    raise exception 'Solicitud de desbloqueos no válida';
  end if;
  if jsonb_array_length(p_unlocks)>1000 then
    raise exception 'Demasiados desbloqueos';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_unlocks) item
    where jsonb_typeof(item)<>'object'
       or coalesce(item->>'map_id','') !~ '^[A-Za-z0-9_-]{1,100}$'
       or coalesce(item->>'mode','') not in ('classic','creative')
  ) then raise exception 'Desbloqueo no válido'; end if;
  insert into public.map_unlocks(user_id,map_id,mode)
  select distinct auth.uid(), item->>'map_id', item->>'mode'
  from jsonb_array_elements(p_unlocks) item
  on conflict(user_id,map_id,mode) do nothing;
end;
$$;
revoke all on function public.save_my_map_unlocks(jsonb) from public;
grant execute on function public.save_my_map_unlocks(jsonb) to authenticated;
notify pgrst, 'reload schema';
