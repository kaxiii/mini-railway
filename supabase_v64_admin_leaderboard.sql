-- Mini RailWay 0.64: panel privado y clasificación mundial.
-- Ejecutar DESPUÉS de supabase_schema.sql (v0.63).

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_mini_railway_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.admin_users a where a.user_id = auth.uid()
  );
$$;
revoke all on function public.is_mini_railway_admin() from public;
grant execute on function public.is_mini_railway_admin() to authenticated;

-- El administrador solo puede leer su propia fila de autorización.
drop policy if exists "Admin sees own authorization" on public.admin_users;
create policy "Admin sees own authorization" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));
grant select on public.admin_users to authenticated;

-- Los administradores pueden consultar todas las filas; los jugadores siguen viendo solo las suyas.
drop policy if exists "Admins read all sessions" on public.game_sessions;
create policy "Admins read all sessions" on public.game_sessions
  for select to authenticated using (public.is_mini_railway_admin());
drop policy if exists "Admins read all events" on public.analytics_events;
create policy "Admins read all events" on public.analytics_events
  for select to authenticated using (public.is_mini_railway_admin());
drop policy if exists "Admins read all records" on public.map_records;
create policy "Admins read all records" on public.map_records
  for select to authenticated using (public.is_mini_railway_admin());

-- Clasificación pública: no revela correos ni UUID; usa un alias pseudónimo estable.
create or replace function public.get_world_leaderboard(p_map_id text default null, p_limit integer default 50)
returns table (
  position bigint,
  player_name text,
  map_id text,
  passengers integer,
  updated_at timestamptz
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    row_number() over (order by mr.passengers desc, mr.updated_at asc) as position,
    'Railway-' || upper(substr(md5(mr.user_id::text), 1, 6)) as player_name,
    mr.map_id,
    mr.passengers,
    mr.updated_at
  from public.map_records mr
  where mr.mode = 'classic'
    and (p_map_id is null or mr.map_id = p_map_id)
  order by mr.passengers desc, mr.updated_at asc
  limit greatest(1, least(coalesce(p_limit, 50), 100));
$$;
revoke all on function public.get_world_leaderboard(text, integer) from public;
grant execute on function public.get_world_leaderboard(text, integer) to anon, authenticated;

-- Resumen agregado del panel local. No devuelve correos, UUID ni filas individuales.
-- La llamada es pública (rol anon) para permitir abrir admin.html sin iniciar sesión.
-- IMPORTANTE: cualquier persona que conozca el proyecto y su clave pública podrá
-- consultar estos agregados. No añadas aquí datos personales ni información sensible.
create or replace function public.get_admin_dashboard()
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth, pg_temp
as $$
declare result jsonb;
begin
  select jsonb_build_object(
    'users_total', (select count(*) from auth.users),
    'users_anonymous', (select count(*) from auth.users where is_anonymous),
    'users_permanent', (select count(*) from auth.users where not is_anonymous),
    'active_30d', (select count(distinct user_id) from public.analytics_events where event_name = 'app_open' and created_at >= now() - interval '30 days'),
    'sessions_total', (select count(*) from public.game_sessions),
    'sessions_finished', (select count(*) from public.game_sessions where status = 'finished'),
    'passengers_total', (select coalesce(sum(passengers_transported),0) from public.game_sessions where status = 'finished'),
    'average_duration', (select coalesce(round(avg(duration_seconds)),0) from public.game_sessions where status = 'finished'),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d.day, 'players', d.players) order by d.day), '[]'::jsonb)
      from (select date_trunc('day', created_at)::date as day, count(distinct user_id) as players
            from public.analytics_events where event_name='app_open' and created_at >= now()-interval '30 days'
            group by 1) d),
    'popular_maps', (select coalesce(jsonb_agg(jsonb_build_object('map_id', m.map_id, 'sessions', m.sessions, 'passengers', m.passengers) order by m.sessions desc), '[]'::jsonb)
      from (select map_id, count(*) as sessions, coalesce(sum(passengers_transported),0) as passengers
            from public.game_sessions group by map_id order by count(*) desc limit 12) m),
    'outcomes', (select jsonb_build_object(
      'victory', count(*) filter (where outcome='victory'),
      'defeat', count(*) filter (where outcome='defeat'),
      'abandoned', count(*) filter (where outcome='abandoned'))
      from public.game_sessions where status in ('finished','abandoned')),
    'platforms', (select coalesce(jsonb_agg(jsonb_build_object('platform', p.platform, 'sessions', p.sessions) order by p.sessions desc), '[]'::jsonb)
      from (select platform, count(*) as sessions from public.game_sessions group by platform) p),
    'versions', (select coalesce(jsonb_agg(jsonb_build_object('version', v.app_version, 'sessions', v.sessions) order by v.app_version desc), '[]'::jsonb)
      from (select app_version, count(*) as sessions from public.game_sessions group by app_version) v)
  ) into result;
  return result;
end;
$$;
revoke all on function public.get_admin_dashboard() from public;
grant execute on function public.get_admin_dashboard() to anon, authenticated;

-- El panel local ya no requiere insertar usuarios en public.admin_users.
-- La tabla y las políticas de administración se conservan para no romper instalaciones previas.
