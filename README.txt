MINI RAILWAY 0.64 — PWA + SUPABASE + CLASIFICACIÓN MUNDIAL

ARCHIVOS
- index.html: juego principal.
- mini_railway_maps.js: mapas y cartografía.
- mini_railway_scores.json: respaldo local de récords.
- analytics.js / supabase-config.js: telemetría y sincronización personal con Supabase.
- leaderboard.html: clasificación mundial pública (solo modo Clásico).
- admin.html: panel local de estadísticas, sin inicio de sesión.
- supabase_schema.sql: esquema base v0.63 (ejecutar solo si todavía no existen las tablas base).
- supabase_v64_admin_leaderboard.sql: migración v0.64 para administración y ranking.
- admin_queries.sql: consultas SQL manuales anteriores.
- sw.js / manifest.webmanifest / iconos: PWA y caché.

ACTUALIZACIÓN DESDE 0.63
1. Conserva tu misma URL de GitHub Pages y sustituye los archivos por los del ZIP.
2. No borres localStorage ni el JSON de puntuaciones. El Service Worker v0.64 sustituye la caché antigua.
3. En Supabase, comprueba que existen public.game_sessions, public.analytics_events y public.map_records.
4. Si NO existen, ejecuta primero supabase_schema.sql.
5. Después ejecuta supabase_v64_admin_leaderboard.sql.

ABRIR PANEL ADMINISTRADOR EN LOCAL (SIN LOGIN)
1. En Supabase > SQL Editor, vuelve a ejecutar la versión actualizada de supabase_v64_admin_leaderboard.sql. Esto habilita el RPC público de estadísticas agregadas.
2. Descomprime el ZIP completo y deja admin.html junto a supabase-config.js.
3. En esa carpeta abre una terminal y ejecuta: python -m http.server 8000
4. Abre http://localhost:8000/admin.html en el navegador. No abras admin.html con doble clic (file://), porque el navegador bloquea los módulos JavaScript locales.
5. Para detener el servidor local, vuelve a la terminal y pulsa Ctrl+C.

El panel no solicita correo ni inicia sesión. El RPC solo devuelve estadísticas agregadas, sin correos, UUID ni filas individuales. Al ser público, cualquier persona que conozca la URL del proyecto y la clave pública podrá consultar esos mismos agregados. No incluyas datos personales ni sensibles en esa función. Las políticas RLS y la autenticación del juego no se desactivan. No añadas claves service_role ni sb_secret al repositorio.

CLASIFICACIÓN MUNDIAL

ARCHIVOS
- index.html: juego principal.
- mini_railway_maps.js: mapas y cartografía.
- mini_railway_scores.json: respaldo local de récords.
- analytics.js / supabase-config.js: telemetría y sincronización personal con Supabase.
- leaderboard.html: clasificación mundial pública (solo modo Clásico).
- admin.html: panel local de estadísticas, sin inicio de sesión.
- supabase_schema.sql: esquema base v0.63 (ejecutar solo si todavía no existen las tablas base).
- supabase_v64_admin_leaderboard.sql: migración v0.64 para administración y ranking.
- admin_queries.sql: consultas SQL manuales anteriores.
- sw.js / manifest.webmanifest / iconos: PWA y caché.

ACTUALIZACIÓN DESDE 0.63
1. Conserva tu misma URL de GitHub Pages y sustituye los archivos por los del ZIP.
2. No borres localStorage ni el JSON de puntuaciones. El Service Worker v0.64 sustituye la caché antigua.
3. En Supabase, comprueba que existen public.game_sessions, public.analytics_events y public.map_records.
4. Si NO existen, ejecuta primero supabase_schema.sql.
5. Después ejecuta supabase_v64_admin_leaderboard.sql.

ACTIVAR PANEL ADMINISTRADOR
1. Publica el ZIP y abre /admin.html desde la URL de GitHub Pages.
2. Introduce tu correo y solicita el enlace mágico de acceso. Abre el enlace en el mismo navegador.
3. En Supabase SQL Editor ejecuta la sentencia de autorización que aparece al final de supabase_v64_admin_leaderboard.sql, sustituyendo TU_CORREO por el correo exacto de la cuenta autorizada.
4. Recarga admin.html. Solo los usuarios incluidos en public.admin_users pueden ver el panel.
5. No añadas claves service_role ni sb_secret al repositorio.

CLASIFICACIÓN MUNDIAL
- Disponible en /leaderboard.html y desde el botón de la pantalla inicial.
- Se muestran los récords de modo Clásico guardados en public.map_records.
- El RPC get_world_leaderboard devuelve alias pseudónimos, nunca correos ni UUID.
- Los jugadores deben aceptar las estadísticas en la PWA para sincronizar sus puntuaciones.
- Las puntuaciones enviadas desde un cliente web no tienen verificación antifraude fuerte; el ranking es comunitario.

RENDIMIENTO
- La búsqueda de rutas utiliza una cola de prioridad y un grafo cacheado por topología.
- El caché de geometría de vías ya no se reconstruye al cambiar solo el zoom.
- La animación de saturación se actualiza con frecuencia limitada para reducir operaciones DOM.
- En pantallas táctiles se amplían ciudades, tiradores y vías.

IMPORTANTE
La migración SQL debe ejecutarse desde Supabase Dashboard > SQL Editor. El panel local consulta estadísticas agregadas sin login. La clasificación mundial queda activa cuando se ejecuta la migración y existen récords sincronizados.

Mini RailWay 0.65: estadísticas automáticas de partida y panel ampliado. Ejecutar supabase_v65_stats_expanded.sql.

Mini RailWay 0.66: mapa Kantō ampliado a 80 ciudades, trazado territorial octilineal (ángulos de 0°, 45° y 90°), relieve, cordilleras, ríos, lagos y costa de la bahía de Tokio.

Mini RailWay 0.67: pulsos de saturación estables sin parpadeo; precios de tren (50.000 €) y vagón (25.000 €) bajo sus iconos; locomotora orientada a la izquierda; panel de información de línea compacto.

Mini RailWay 0.68: estadísticas de ubicación aproximada voluntaria. El navegador solicita permiso de geolocalización al iniciar una partida; las coordenadas se redondean a 2 decimales (~1 km). El administrador muestra zonas agregadas, número de jugadores/partidas y mapas jugados. Ejecutar supabase_v68_approx_location.sql.

Mini RailWay 0.69: sustituye GPS por geolocalización aproximada por IP. No pide permiso del navegador ni guarda la IP; el proveedor externo recibe la IP para estimar país, región, ciudad y coordenadas redondeadas (~10 km). Admin incorpora mapa mundial y tablas agregadas por país/ciudad. Ejecutar supabase_v69_ip_location.sql.

Mini RailWay 0.70: contadores de línea en la fila del título; locomotoras con punta hacia delante; barras de ocupación proporcionales en cada vagón; indicador de saturación estable integrado en el render de estaciones; rediseño geográfico de Kantō con bahía de Tokio, costas, penínsulas, montañas, ríos, lagos y encuadre ampliado.

Mini RailWay 0.71: botón «Iniciar sesión» en la esquina superior derecha del inicio. Permite vincular la sesión anónima existente a un correo mediante el enlace de confirmación de Supabase, conservando el progreso y las estadísticas.

Mini RailWay 0.72: botón «Continuar con Google» en el diálogo de cuenta. Vincula la identidad Google a la sesión anónima existente mediante Supabase Auth linkIdentity, manteniendo user_id y progreso.

Mini RailWay 0.73: refuerzo del flujo Google OAuth: espera inicialización de Supabase, asegura sesión anónima y access token válido, renueva token próximo a caducar y usa redirectTo explícito. Requiere activar Enable Manual Linking y Anonymous Sign-ins en Supabase.

Mini RailWay 0.73.1: corrección de autenticación de la 0.73.
Acceso a cuentas existentes separado de la vinculación de invitados, retorno
explícito a /mini-railway/, perfil, cierre de sesión y copia local de récords
del invitado importable por elección. NO requiere SQL. Sigue los pasos de
SUPABASE_SETUP.md (apartado 0.73.1).

Mini RailWay 0.74 — nueva pantalla de inicio.
- Barra superior: instalación PWA, acceso de cuenta y nombre del jugador registrado.
- Tarjetas grandes de modos de juego con escenas ferroviarias vectoriales en perspectiva.
- Clasificación mundial e importación/exportación/vinculación JSON en diálogo central.
- Pie con sincronización de nube, privacidad, estadísticas, administración, tema y versión.
- Comprobación automática en segundo plano cada 5 minutos y al recuperar conexión o volver a la página.
  La nueva versión se activa y recarga cuando es seguro hacerlo desde el menú (no durante la partida ni con un diálogo de cuenta/importación abierto).
- El vínculo para escritura en JSON requiere la File System Access API; dura hasta recargar o cambiar de perfil. El diálogo mantiene disponible Importar y Exportar en otros navegadores.
- Sin cambios SQL. Se conserva la configuración de Supabase y los récords locales.
Para publicar, sustituye los archivos del repositorio de GitHub Pages por los de este paquete.
Si la versión anterior solicita confirmar la primera actualización, acéptala una vez: el nuevo comportamiento comienza con la 0.74.
