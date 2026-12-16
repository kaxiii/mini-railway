-- Mini RailWay — consultas administrativas
-- Ejecutar solo desde Supabase Dashboard > SQL Editor.
-- No publiques estas consultas detrás de una clave secreta en el frontend.

-- 1) Jugadores registrados en Auth, separando anónimos y cuentas permanentes.
select
  count(*) filter (where is_anonymous) as jugadores_anonimos,
  count(*) filter (where not is_anonymous) as cuentas_permanentes,
  count(*) as total_jugadores
from auth.users;

-- 2) Jugadores activos por día (identificador pseudónimo de Supabase).
select date_trunc('day', created_at)::date as dia,
       count(distinct user_id) as jugadores
from public.analytics_events
where event_name = 'app_open'
group by 1
order by 1 desc;

-- 3) Mapas más jugados.
select map_id, count(*) as partidas,
       count(distinct user_id) as jugadores,
       sum(passengers_transported) as pasajeros_transportados,
       round(avg(duration_seconds)) as duracion_media_segundos
from public.game_sessions
group by map_id
order by partidas desc;

-- 4) Resultados por mapa.
select map_id,
       count(*) filter (where outcome = 'victory') as victorias,
       count(*) filter (where outcome = 'defeat') as derrotas,
       count(*) filter (where outcome = 'abandoned') as abandonos
from public.game_sessions
where status in ('finished','abandoned')
group by map_id
order by (count(*) filter (where outcome = 'victory')) desc;

-- 5) Uso por plataforma y versión.
select platform, app_version,
       count(distinct user_id) as jugadores,
       count(*) as partidas
from public.game_sessions
group by platform, app_version
order by app_version desc, jugadores desc;

-- 6) Pasajeros transportados por día.
select date_trunc('day', coalesce(ended_at, started_at))::date as dia,
       sum(passengers_transported) as pasajeros
from public.game_sessions
where status = 'finished'
group by 1
order by 1 desc;
