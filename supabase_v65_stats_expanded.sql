-- Mini RailWay 0.65: estadísticas ampliadas para el panel sin login.
-- Ejecutar en Supabase SQL Editor DESPUÉS de supabase_schema.sql y la migración 0.64.
-- Devuelve únicamente agregados: nunca correos, UUID ni filas individuales.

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
    'generated_at', now(),
    'users_total', (select count(*) from auth.users),
    'users_anonymous', (select count(*) from auth.users where is_anonymous),
    'users_permanent', (select count(*) from auth.users where not is_anonymous),
    'users_created_7d', (select count(*) from auth.users where created_at >= now()-interval '7 days'),
    'users_created_30d', (select count(*) from auth.users where created_at >= now()-interval '30 days'),
    'active_7d', (select count(distinct user_id) from public.analytics_events where event_name='app_open' and created_at >= now()-interval '7 days'),
    'active_30d', (select count(distinct user_id) from public.analytics_events where event_name='app_open' and created_at >= now()-interval '30 days'),
    'sessions_total', (select count(*) from public.game_sessions),
    'sessions_playing', (select count(*) from public.game_sessions where status='playing'),
    'sessions_finished', (select count(*) from public.game_sessions where status='finished'),
    'sessions_abandoned', (select count(*) from public.game_sessions where status='abandoned'),
    'passengers_total', (select coalesce(sum(passengers_transported),0) from public.game_sessions where status='finished'),
    'passengers_delayed', (select coalesce(sum(delayed_passengers),0) from public.game_sessions),
    'average_duration', (select coalesce(round(avg(duration_seconds))::bigint,0) from public.game_sessions where status='finished'),
    'average_game_minutes', (select coalesce(round(avg(game_minutes))::bigint,0) from public.game_sessions where status='finished'),
    'average_passengers', (select coalesce(round(avg(passengers_transported))::bigint,0) from public.game_sessions where status='finished'),
    'total_lines_built', (select coalesce(sum(lines_built),0) from public.game_sessions),
    'total_trains', (select coalesce(sum(trains),0) from public.game_sessions),
    'total_wagons', (select coalesce(sum(wagons),0) from public.game_sessions),
    'outcomes', (select jsonb_build_object(
      'victory', count(*) filter(where outcome='victory'),
      'defeat', count(*) filter(where outcome='defeat'),
      'abandoned', count(*) filter(where outcome='abandoned'),
      'unknown', count(*) filter(where outcome is null or outcome not in ('victory','defeat','abandoned')))
      from public.game_sessions where status in ('finished','abandoned')),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day',d.day,'players',d.players,'sessions',d.sessions,'passengers',d.passengers) order by d.day),'[]'::jsonb)
      from (select date_trunc('day',coalesce(ended_at,started_at))::date day,
                   count(distinct user_id) players,count(*) sessions,
                   coalesce(sum(passengers_transported),0) passengers
            from public.game_sessions where coalesce(ended_at,started_at)>=now()-interval '30 days'
            group by 1) d),
    'popular_maps', (select coalesce(jsonb_agg(jsonb_build_object('map_id',m.map_id,'sessions',m.sessions,'players',m.players,'passengers',m.passengers,'avg_duration',m.avg_duration,'avg_lines',m.avg_lines,'avg_trains',m.avg_trains,'avg_wagons',m.avg_wagons) order by m.sessions desc),'[]'::jsonb)
      from (select map_id,count(*) sessions,count(distinct user_id) players,
                   coalesce(sum(passengers_transported),0) passengers,
                   coalesce(round(avg(duration_seconds)),0) avg_duration,
                   coalesce(round(avg(lines_built),1),0) avg_lines,
                   coalesce(round(avg(trains),1),0) avg_trains,
                   coalesce(round(avg(wagons),1),0) avg_wagons
            from public.game_sessions group by map_id order by count(*) desc limit 30) m),
    'outcomes_by_map', (select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from
      (select map_id,count(*) filter(where outcome='victory') victories,
              count(*) filter(where outcome='defeat') defeats,
              count(*) filter(where outcome='abandoned') abandoned
       from public.game_sessions where status in ('finished','abandoned') group by map_id order by count(*) desc limit 30) x),
    'modes', (select coalesce(jsonb_agg(jsonb_build_object('mode',mode,'sessions',sessions,'players',players,'passengers',passengers) order by sessions desc),'[]'::jsonb)
      from (select mode,count(*) sessions,count(distinct user_id) players,coalesce(sum(passengers_transported),0) passengers
            from public.game_sessions group by mode) m),
    'rail_types', (select coalesce(jsonb_agg(jsonb_build_object('rail_type',rail_type,'sessions',sessions) order by sessions desc),'[]'::jsonb)
      from (select rail_type,count(*) sessions from public.game_sessions group by rail_type) r),
    'platforms', (select coalesce(jsonb_agg(jsonb_build_object('platform',platform,'sessions',sessions,'players',players) order by sessions desc),'[]'::jsonb)
      from (select platform,count(*) sessions,count(distinct user_id) players from public.game_sessions group by platform) p),
    'versions', (select coalesce(jsonb_agg(jsonb_build_object('version',app_version,'sessions',sessions,'players',players) order by app_version desc),'[]'::jsonb)
      from (select app_version,count(*) sessions,count(distinct user_id) players from public.game_sessions group by app_version) v),
    'events', (select coalesce(jsonb_agg(jsonb_build_object('event',event_name,'count',n) order by n desc),'[]'::jsonb)
      from (select event_name,count(*) n from public.analytics_events group by event_name) e),
    'recent_events_30d', (select count(*) from public.analytics_events where created_at>=now()-interval '30 days')
  ) into result;
  return result;
end;
$$;
revoke all on function public.get_admin_dashboard() from public;
grant execute on function public.get_admin_dashboard() to anon, authenticated;

notify pgrst, 'reload schema';
