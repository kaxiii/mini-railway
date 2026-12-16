# Mini RailWay 0.64 — Supabase

## Orden de instalación SQL

1. En Supabase > SQL Editor, comprueba si existen `public.game_sessions`, `public.analytics_events` y `public.map_records`.
2. Si faltan, ejecuta primero `supabase_schema.sql` (esquema base 0.63).
3. Ejecuta después `supabase_v64_admin_leaderboard.sql` (migración de administración y clasificación mundial).
4. Activa **Allow anonymous sign-ins** en Authentication > Sign In / Providers. Mantén activada la opción de manual identity linking solo cuando vayas a vincular cuentas.

## Clasificación mundial

- Publica `leaderboard.html` junto a `index.html`.
- La pantalla inicial incluye el botón **Clasificación mundial**.
- El RPC `get_world_leaderboard` devuelve alias pseudónimos y récords de modo Clásico; no devuelve correos ni UUID.
- Los jugadores deben aceptar las estadísticas en la PWA para sincronizar sus récords.
- Las puntuaciones enviadas desde un navegador pueden manipularse; la clasificación es comunitaria, no un sistema antifraude competitivo.

## Panel local de administración (sin inicio de sesión)

1. En Supabase > SQL Editor, ejecuta la versión actualizada de `supabase_v64_admin_leaderboard.sql` (o vuelve a ejecutarla si ya instalaste la versión anterior).
2. Descomprime el ZIP completo y deja `admin.html` junto a `supabase-config.js`.
3. No abras el HTML haciendo doble clic: al usar módulos JavaScript, ejecútalo desde un servidor local. En la carpeta del juego abre una terminal y ejecuta `python -m http.server 8000`.
4. Abre `http://localhost:8000/admin.html`. Para detener el servidor, vuelve a la terminal y pulsa Ctrl+C.

El panel no solicita correo ni inicia sesión. La función `get_admin_dashboard()` solo devuelve estadísticas agregadas y no devuelve correos, UUID ni filas individuales. La función es invocable por el rol público `anon`: cualquier persona que conozca la URL del proyecto y su clave pública podrá consultar esos mismos agregados. No publiques datos personales ni información sensible en esa función. Las políticas RLS de las tablas y la autenticación del juego no se desactivan.

## Seguridad

- La clave `sb_publishable_...` del archivo `supabase-config.js` es pública y puede estar en GitHub Pages.
- Nunca publiques `sb_secret_...` ni `service_role`.
- RLS mantiene las filas de cada jugador privadas. El ranking usa una función `SECURITY DEFINER` que expone únicamente alias, mapa, puntuación y fecha.
- El panel local expone únicamente estadísticas agregadas a través de `get_admin_dashboard()`; los datos individuales siguen protegidos por RLS.
- La aplicación funciona localmente si Supabase o la conexión fallan.

## Rendimiento v0.64

- La búsqueda de rutas utiliza grafo cacheado y cola de prioridad.
- La geometría de vías paralelas se calcula por grupos de segmentos colineales y no se recalcula al cambiar únicamente el zoom.
- La animación de saturación limita las mutaciones DOM a unas 7 actualizaciones por segundo.
- En pantallas táctiles se aumentan tamaño de ciudades, tiradores y grosor de vías.
