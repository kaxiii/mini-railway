-- Mini RailWay 0.84: puestos personales por mapa.
-- Ejecutar después del esquema que crea public.map_records.
-- En caso de empate, las puntuaciones iguales comparten puesto.
create or replace function public.get_my_map_ranks()
returns table(map_id text, passengers bigint, "position" bigint)
language sql stable security definer
set search_path = pg_catalog, public
as $$
  select ranked.map_id::text, ranked.passengers::bigint, ranked."position"
  from (
    select r.user_id, r.map_id, r.passengers,
           rank() over (partition by r.map_id order by r.passengers desc)::bigint as "position"
    from public.map_records as r
    where r.mode = 'classic'
  ) as ranked
  where ranked.user_id = auth.uid() and auth.uid() is not null;
$$;
revoke all on function public.get_my_map_ranks() from public;
grant execute on function public.get_my_map_ranks() to authenticated;
