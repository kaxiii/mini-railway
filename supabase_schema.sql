-- Mini RailWay 0.63 — esquema inicial para Supabase
-- Ejecutar en Supabase Dashboard > SQL Editor.
-- Todas las filas pertenecen al usuario autenticado (también los usuarios anónimos).

create table if not exists public.game_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  map_id text not null,
  mode text not null check (mode in ('classic','creative')),
  rail_type text not null check (rail_type in ('local','long')),
  app_version text not null default '0.63',
  platform text not null default 'unknown' check (platform in ('android','ios','desktop','unknown')),
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  status text not null default 'playing' check (status in ('playing','finished','abandoned')),
  outcome text check (outcome in ('victory','defeat','abandoned') or outcome is null),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  game_minutes integer not null default 0 check (game_minutes >= 0),
  passengers_transported integer not null default 0 check (passengers_transported >= 0),
  delayed_passengers integer not null default 0 check (delayed_passengers >= 0),
  lines_built integer not null default 0 check (lines_built >= 0),
  trains integer not null default 0 check (trains >= 0),
  wagons integer not null default 0 check (wagons >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists game_sessions_user_started_idx on public.game_sessions(user_id, started_at desc);
create index if not exists game_sessions_map_idx on public.game_sessions(map_id, started_at desc);

create table if not exists public.analytics_events (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_name text not null check (event_name in ('app_open','game_started','game_finished')),
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists analytics_events_user_created_idx on public.analytics_events(user_id, created_at desc);
create index if not exists analytics_events_name_created_idx on public.analytics_events(event_name, created_at desc);

create table if not exists public.map_records (
  user_id uuid not null references auth.users(id) on delete cascade,
  map_id text not null,
  passengers integer not null default 0 check (passengers >= 0),
  mode text not null default 'classic' check (mode in ('classic','creative')),
  updated_at timestamptz not null default now(),
  primary key (user_id, map_id)
);

alter table public.game_sessions enable row level security;
alter table public.analytics_events enable row level security;
alter table public.map_records enable row level security;

grant select, insert, update on public.game_sessions to authenticated;
grant select, insert, update on public.analytics_events to authenticated;
grant select, insert, update on public.map_records to authenticated;

drop policy if exists "Players read own sessions" on public.game_sessions;
create policy "Players read own sessions" on public.game_sessions for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players insert own sessions" on public.game_sessions;
create policy "Players insert own sessions" on public.game_sessions for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players update own sessions" on public.game_sessions;
create policy "Players update own sessions" on public.game_sessions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Players read own events" on public.analytics_events;
create policy "Players read own events" on public.analytics_events for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players insert own events" on public.analytics_events;
create policy "Players insert own events" on public.analytics_events for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players update own events" on public.analytics_events;
create policy "Players update own events" on public.analytics_events for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Players read own records" on public.map_records;
create policy "Players read own records" on public.map_records for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players insert own records" on public.map_records;
create policy "Players insert own records" on public.map_records for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players update own records" on public.map_records;
create policy "Players update own records" on public.map_records for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Consultas administrativas (ejecutar desde SQL Editor; no exponerlas desde la PWA).
-- Partidas y pasajeros por mapa:
-- select map_id, count(*) as partidas, sum(passengers_transported) as pasajeros,
--        round(avg(duration_seconds)) as duracion_media_segundos
-- from public.game_sessions where status = 'finished' group by map_id order by partidas desc;
-- Usuarios únicos diarios:
-- select date_trunc('day', created_at) as dia, count(distinct user_id) as jugadores
-- from public.analytics_events where event_name = 'app_open' group by 1 order by 1 desc;
-- Plataformas:
-- select platform, count(distinct user_id) as jugadores
-- from public.game_sessions group by platform order by jugadores desc;
