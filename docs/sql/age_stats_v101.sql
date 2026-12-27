-- Mini RailWay 1.01. Estadísticas públicas agregadas por tramos de edad.
-- No devuelve teléfonos, usuarios, edades individuales ni grupos inferiores a 5 personas.
create or replace function public.get_age_statistics()
returns table(age_group text, players bigint)
language sql stable security definer set search_path = pg_catalog, public
as $$
  with ages as (
    select case
      when (u.raw_user_meta_data->>'profile_age') ~ '^(0|[1-9][0-9]?|1[01][0-9]|120)$'
      then (u.raw_user_meta_data->>'profile_age')::integer
      else null end as age
    from auth.users u
  ), bands as (
    select case
      when age between 0 and 17 then '0–17'
      when age between 18 and 24 then '18–24'
      when age between 25 and 34 then '25–34'
      when age between 35 and 44 then '35–44'
      when age between 45 and 54 then '45–54'
      when age between 55 and 64 then '55–64'
      when age between 65 and 120 then '65+'
    end as band
    from ages where age is not null
  )
  select band::text, count(*)::bigint from bands
  where band is not null group by band having count(*) >= 5 order by band;
$$;
revoke all on function public.get_age_statistics() from public;
grant execute on function public.get_age_statistics() to anon, authenticated;
notify pgrst, 'reload schema';
