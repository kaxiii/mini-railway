-- Clasificación pública: solo expone el nombre de juego o el nombre del perfil,
-- nunca el correo ni el UUID. La publicación del nombre se aplica a todos los
-- récords clásicos. Las cuentas sin nombre mantienen un alias pseudónimo.
create or replace function public.get_world_leaderboard_named(
  p_limit integer default 50,
  p_map_id text default null
)
returns table(
  "position" bigint,
  player_name text,
  map_id text,
  passengers bigint,
  updated_at timestamptz
)
language sql stable security definer
set search_path = pg_catalog, public
as $$
  select rank() over (order by r.passengers desc)::bigint as "position",
         coalesce(
           nullif(left(btrim(u.raw_user_meta_data->>'game_name'), 32), ''),
           nullif(left(btrim(u.raw_user_meta_data->>'full_name'), 80), ''),
           nullif(left(btrim(u.raw_user_meta_data->>'name'), 80), ''),
           'Railway-' || upper(left(md5(r.user_id::text), 6))
         ) as player_name,
         r.map_id::text,
         r.passengers::bigint,
         r.updated_at::timestamptz
  from public.map_records as r
  left join auth.users as u on u.id = r.user_id
  where r.mode = 'classic'
    and (p_map_id is null or r.map_id = p_map_id)
  order by r.passengers desc, r.updated_at asc nulls last, r.user_id
  limit greatest(1, least(coalesce(p_limit, 50), 100));
$$;
revoke all on function public.get_world_leaderboard_named(integer, text) from public;
grant execute on function public.get_world_leaderboard_named(integer, text) to anon, authenticated;
notify pgrst, 'reload schema';
