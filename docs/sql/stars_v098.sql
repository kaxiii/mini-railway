-- Mini RailWay 0.98. Ejecutar una vez en Supabase SQL Editor.
-- La media incluye partidas clásicas terminadas, ganadas o perdidas; excluye abandonos y creativas.
create or replace function public.get_map_score_averages()
returns table(map_id text, average_score double precision, games bigint)
language sql stable security definer set search_path = pg_catalog, public
as $$
  select s.map_id::text, avg(s.passengers_transported)::double precision, count(*)::bigint
  from public.game_sessions s
  where s.mode = 'classic' and s.outcome in ('victory','defeat')
    and s.passengers_transported is not null and s.map_id is not null
  group by s.map_id;
$$;
revoke all on function public.get_map_score_averages() from public;
grant execute on function public.get_map_score_averages() to anon, authenticated;

create table if not exists public.map_stars (
  user_id uuid not null references auth.users(id) on delete cascade,
  map_id text not null,
  stars smallint not null check (stars between 1 and 3),
  updated_at timestamptz not null default now(),
  primary key(user_id,map_id)
);
alter table public.map_stars enable row level security;
revoke all on public.map_stars from anon, authenticated;

create or replace function public.get_my_map_stars()
returns table(map_id text, stars smallint)
language sql stable security definer set search_path = pg_catalog, public
as $$ select s.map_id, s.stars from public.map_stars s where s.user_id=auth.uid() $$;
revoke all on function public.get_my_map_stars() from public;
grant execute on function public.get_my_map_stars() to authenticated;

-- Similar a las puntuaciones de la aplicación, las estrellas proceden del cliente
-- y no son una medida antifraude. Nunca se reduce el máximo alcanzado.
create or replace function public.save_my_map_stars(p_map_id text, p_stars integer)
returns void language plpgsql security definer set search_path = pg_catalog, public
as $$
begin
  if auth.uid() is null or p_map_id is null or length(p_map_id) not between 1 and 100
     or p_stars is null or p_stars not between 1 and 3 then
    raise exception 'Datos de estrellas no válidos';
  end if;
  insert into public.map_stars(user_id,map_id,stars) values(auth.uid(),p_map_id,p_stars)
  on conflict(user_id,map_id) do update set stars=greatest(public.map_stars.stars,excluded.stars), updated_at=now();
end;
$$;
revoke all on function public.save_my_map_stars(text, integer) from public;
grant execute on function public.save_my_map_stars(text, integer) to authenticated;
notify pgrst, 'reload schema';
