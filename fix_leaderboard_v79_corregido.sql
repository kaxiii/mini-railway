-- Mini RailWay 0.79: restaura únicamente la función pública de clasificación.
-- Ejecutar en Supabase Dashboard > SQL Editor, en el proyecto del juego.
-- Necesita la tabla public.map_records de supabase_schema.sql.
-- Se publican solo alias pseudónimos y puntuaciones, sin correo ni UUID.
create or replace function public.get_world_leaderboard(p_map_id text default null, p_limit integer default 50)
returns table ("position" bigint, player_name text, map_id text, passengers integer, updated_at timestamptz)
language sql stable security definer set search_path = public, pg_temp
as $$
 select row_number() over (order by mr.passengers desc, mr.updated_at asc, mr.user_id) as "position",
        'Railway-' || upper(substr(md5(mr.user_id::text), 1, 6)) as player_name,
        mr.map_id, mr.passengers, mr.updated_at
 from public.map_records as mr
 where mr.mode = 'classic' and (p_map_id is null or mr.map_id = p_map_id)
 order by mr.passengers desc, mr.updated_at asc, mr.user_id
 limit greatest(1, least(coalesce(p_limit, 50), 100));
$$;
revoke all on function public.get_world_leaderboard(text, integer) from public;
grant execute on function public.get_world_leaderboard(text, integer) to anon, authenticated;
notify pgrst, 'reload schema';
