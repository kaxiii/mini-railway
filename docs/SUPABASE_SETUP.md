## Versión 1.01: edades

Ejecuta `docs/sql/age_stats_v101.sql` en Supabase SQL Editor. Crea una función pública que devuelve exclusivamente recuentos agrupados por edad declarada, sin teléfonos ni identidades, y omite grupos inferiores a cinco personas. El panel de administración es público según el diseño anterior. Teléfono y edad son opcionales y se guardan como metadatos de usuario; la edad no se incrementa automáticamente. No se modifican ni eliminan registros existentes.

## Versión 0.99: estrellas dinámicas

Se utiliza la función `get_map_score_averages()` incluida en `docs/sql/stars_v098.sql`. Si ya ejecutaste la migración de 0.98, no necesitas SQL nuevo. Las estrellas se calculan a partir de los récords clásicos y la media vigente; la tabla de estrellas históricas deja de utilizarse y no se borra.

## Versión 0.98: medias y estrellas

Ejecuta `docs/sql/stars_v098.sql` en Supabase SQL Editor después de instalar las tablas base. Proporciona la media agregada por mapa y guarda el máximo de estrellas por usuario. El cálculo depende de las partidas sincronizadas, que incluyen los valores suministrados por el cliente; no proporciona verificación antifraude. Sin la migración la sincronización de estrellas y las medias mundiales no estarán disponibles.

# Mini RailWay 0.89 — archivos organizados

Los scripts SQL se encuentran en `docs/sql/` y la configuración del cliente en `assets/js/supabase-config.js`. Mantén todas las carpetas al publicar. No hay migración nueva; para clasificación son necesarios los scripts anteriores si aún no están instalados. Las partidas abandonadas futuras no actualizan récords y guardan cero como puntuación de sesión.

# Mini RailWay 0.85 — nombres de clasificación

Ejecuta `leaderboard_names_v085.sql` en SQL Editor. Si no se ha instalado previamente la función de puestos personales, ejecuta `personal_rank_v084.sql` corregido. El nuevo RPC publica el nombre para el juego o el nombre del perfil, y no devuelve correos ni UUID. La clasificación requiere esta migración; hasta instalarla no cargará. Los puestos personales y la cuenta utilizan la función anterior.

# Mini RailWay 0.84 — posición personal

Ejecuta `personal_rank_v084.sql` después de crear `public.map_records`, y publica todos los archivos. La función solo devuelve filas correspondientes a `auth.uid()`; los empates comparten posición. No modifica las tablas existentes. Si no está instalada o no hay conexión, el juego indica que la posición no está disponible.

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
- Las estadísticas de partida se sincronizan automáticamente en instalaciones nuevas; el jugador puede desactivar la sincronización desde Privacidad y sincronización.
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

## Mini RailWay 0.65 — estadísticas ampliadas

1. Ejecuta `supabase_v65_stats_expanded.sql` en Supabase SQL Editor.
2. Publica el ZIP completo en GitHub Pages.
3. En instalaciones nuevas, la sincronización de estadísticas de partidas se activa automáticamente y se muestra un aviso informativo con opción de desactivarla. Una elección previa de desactivación se respeta.
4. El panel `admin.html` muestra agregados de usuarios, actividad, sesiones, resultados, pasajeros, retrasos, líneas, trenes, vagones, mapas, modos, tipos de vía, plataformas, versiones y eventos.

Aviso de privacidad: antes de desplegar esta configuración, revisa la base jurídica, la información de privacidad y los derechos de oposición aplicables a tu uso y jurisdicción. La clave pública de Supabase y la función RPC hacen que los agregados expuestos por el panel sean consultables por cualquiera que conozca el endpoint.

## Mini RailWay 0.66 — mapa Kantō

Se amplió el escenario Kantō con 80 ciudades y nodos regionales, coordenadas organizadas en una retícula para facilitar alineaciones, y relieve/costas/ríos representados con geometría ortogonal y diagonal de 45 grados. No requiere migración SQL.

## Mini RailWay 0.67 — ajustes de interfaz

No requiere migración SQL. Los trenes cuestan 50.000 € y los vagones 25.000 €. Los precios aparecen bajo sus iconos, la locomotora apunta a la izquierda, los avisos de saturación permanecen estables y el panel de información de línea ocupa menos altura.

## Mini RailWay 0.68 — ubicación aproximada

Ejecuta `supabase_v68_approx_location.sql` en Supabase SQL Editor. El navegador pedirá permiso de ubicación al iniciar una partida. Si el usuario lo deniega o el navegador no ofrece geolocalización, el juego sigue funcionando y no se guardan coordenadas. Las coordenadas se redondean en el cliente a 2 decimales (aprox. 1 km). El panel admin solo muestra agrupaciones con recuentos y mapas; no expone UUID ni registros individuales.

## Mini RailWay 0.69 — ubicación aproximada por IP

Ejecuta `supabase_v69_ip_location.sql` en Supabase SQL Editor. Se elimina el uso de `navigator.geolocation`; no se solicita permiso de ubicación. Al iniciar una partida se consulta ipwho.is para estimar país, región, ciudad y coordenadas aproximadas. El proveedor recibe la IP pública para realizar la estimación; Mini RailWay no la almacena. Se guardan únicamente los campos geográficos devueltos y coordenadas redondeadas a 1 decimal (~10 km). Si falla el proveedor, la partida se sincroniza sin ubicación. El panel `admin.html` añade mapa mundial y agregados por país/ciudad.

## Mini RailWay 0.70 — interfaz y mapa Kantō

No requiere migración SQL. Los contadores de estaciones/pasajeros/trenes aparecen a la derecha del nombre y recorrido de la línea. Las locomotoras apuntan en el sentido de marcha, los vagones muestran barras de ocupación proporcionales y el aviso de saturación se dibuja de forma estable dentro del SVG de estaciones. El mapa de Kantō se ha redibujado con una bahía de Tokio más detallada, costa octilineal, península de Bōsō, península de Miura, cordilleras, ríos y lagos; el encuadre se amplía para incluir el relieve.

## Mini RailWay 0.71 — acceso de cuenta

El menú de inicio incorpora «Iniciar sesión». La función vincula la sesión anónima actual a una dirección de correo mediante `supabase.auth.updateUser({ email })`; Supabase envía el correo de confirmación según la configuración del proyecto. Así se conserva el mismo usuario y sus estadísticas. Comprueba en Supabase Authentication que Email esté habilitado y que las URL de redirección/confirmación incluyan el dominio de GitHub Pages.

## Mini RailWay 0.72 — acceso con Google

En Supabase: Authentication → Sign In / Providers → Google, activa el proveedor e introduce el OAuth Client ID y Client Secret de Google Cloud. En Google Cloud configura la URL de callback que muestra Supabase (normalmente `https://<project-ref>.supabase.co/auth/v1/callback`). En Supabase → Authentication → URL Configuration añade la URL de GitHub Pages (`https://kaxiii.github.io/mini-railway/`) a Redirect URLs y configura Site URL. El botón utiliza `supabase.auth.linkIdentity({ provider: 'google' })` para vincular Google con la sesión anónima actual, sin crear deliberadamente otro jugador. La vinculación requiere que Identity Linking esté habilitado en Supabase y que Google esté configurado.

## Mini RailWay 0.73 — corrección OAuth Google

La vinculación ahora espera a Supabase, comprueba que exista una sesión y un access token, renueva la sesión si está a punto de caducar y luego inicia `linkIdentity` con retorno a la URL actual. En el Dashboard de Supabase activa también **Authentication → Sign In / Providers (o Authentication → Settings) → User Signups / Allow manual linking / Enable Manual Linking** (la etiqueta puede variar). Comprueba que **Anonymous sign-ins** está habilitado, porque el jugador empieza con una cuenta anónima. Mantén Google activado y la URL `https://kaxiii.github.io/mini-railway/` en Redirect URLs. La opción de manual linking es una configuración del proyecto Supabase, no una opción de `createClient`.

## Mini RailWay 0.73.1 — corrección de acceso y registro

Esta actualización está basada en la versión 0.73 y no requiere migración SQL.

1. En Supabase > Authentication > URL Configuration, establece Site URL en
   https://kaxiii.github.io/mini-railway/
   y añade esa misma URL exacta a Redirect URLs. Elimina la URL raíz
   https://kaxiii.github.io/ de Redirect URLs si no hay otra aplicación que la necesite.
2. En Authentication > Sign In / Providers, comprueba Email, Google y Anonymous
   sign-ins. Activa Allow manual linking para convertir invitados en cuentas.
3. En Google Cloud conserva la aplicación web con origen JavaScript
   https://kaxiii.github.io y el URI de retorno OAuth
   https://hlidtdkoemhfhgtqfhvl.supabase.co/auth/v1/callback.
   No cambies las credenciales ni publiques el Client Secret.
4. Si personalizaste los correos de Supabase, comprueba que los enlaces usen
   la variable de confirmación de Supabase ({{ .ConfirmationURL }}) o respeten
   RedirectTo; no deben apuntar directamente a la raíz del dominio.
5. Sustituye todos los archivos de GitHub Pages por estos. Usa el botón de
   actualización del juego si la PWA conserva la versión anterior.
6. Solicita un enlace de correo nuevo y ábrelo en el mismo navegador y perfil
   desde el que lo solicitaste (PKCE). Los enlaces anteriores que apuntaban
   al dominio raíz no se corrigen retroactivamente.

### Flujos de cuenta

- Entrar en mi cuenta: Google usa signInWithOAuth; el correo usa
  signInWithOtp con shouldCreateUser=false. Google también puede crear una
  cuenta nueva, pero para convertir un invitado se recomienda Vincular invitado.
- Vincular invitado: Google usa linkIdentity; el correo usa updateUser con
  emailRedirectTo. Cuando funciona, conserva el mismo user_id y su historial.
- Si la identidad ya pertenece a otro usuario, elige Entrar en mi cuenta.
  No borres usuarios de Supabase. Se conserva una copia local de los mejores
  récords del invitado y se ofrece importarlos desde Mi cuenta. La importación
  no mueve sesiones antiguas, y toma la puntuación máxima por mapa.
- Mi cuenta muestra la identidad autenticada y permite cerrar sesión. Los
  registros locales se separan por usuario y las lecturas en la nube filtran
  por el identificador de la cuenta activa. Los récords locales antiguos
  se conservan al migrar; no borres los datos del navegador.
- Si la sincronización está desactivada, el acceso a la cuenta sigue disponible.
  Para importar o sincronizar récords en Supabase debe estar activada.

### Verificación recomendada

Prueba primero en tu navegador con una cuenta ya registrada: acceso Google,
acceso correo, retorno correcto, perfil y cierre de sesión. Luego prueba
vinculación desde un invitado con una cuenta de prueba nueva. El retorno
OAuth y la entrega real de correos dependen de la configuración del proyecto;
no han sido ejecutados contra el servicio de producción en esta entrega.

## Mini RailWay 0.74 — nuevo inicio

No requiere ejecutar SQL ni modificar OAuth o la configuración existente de Supabase. Se mantienen los flujos de autenticación de la 0.73.1. Publica los archivos del paquete en la misma ruta de GitHub Pages.

## Mini RailWay 0.75 — interfaz y nuevos mapas

No requiere ejecutar migraciones SQL ni modificar OAuth o la configuración de Supabase. Los nuevos mapas usan los identificadores `vladivostok` y `mumbai`, admitidos por las columnas de texto existentes para sesiones, eventos y récords. Sustituye los archivos del repositorio por este paquete; el service worker instalará la nueva versión cuando sea seguro.

## Mini RailWay 0.76

Georgia utiliza el identificador de mapa `georgia` y queda disponible en las tablas y funciones existentes. Esta versión no necesita nuevas migraciones SQL ni cambios en OAuth o Supabase.

## Mini RailWay 0.77

Baréin se identifica como `bahrain` en sesiones, récords y clasificación. Francia conserva `france`; sus récords anteriores siguen siendo compatibles. No se necesitan migraciones SQL ni cambios en OAuth o Supabase.

## Mini RailWay 0.78

El nuevo mapa nacional utiliza el identificador `italy`; Kantō y la Península Ibérica conservan `tokyo` y `spain`. No hay cambios en SQL ni en la configuración de autenticación.

## Mini RailWay 0.78.1

Corrección visual del selector y del fondo de los mapas. No necesita nuevas migraciones SQL ni cambios en OAuth o Supabase.

## Mini RailWay 0.79 — clasificación y desbloqueos

La clasificación publicada devolvía PGRST202 (no existe `public.get_world_leaderboard(p_limit, p_map_id)` en la caché). En el proyecto del juego, ejecuta `fix_leaderboard_v79.sql` en SQL Editor después de confirmar que existe `public.map_records`; este archivo crea la función limitada con alias pseudónimos, concede su ejecución para la clasificación pública y solicita una actualización de caché. No ejecuta migraciones de estadísticas ni elimina datos. Si falta `map_records`, primero se necesita `supabase_schema.sql`.

Las victorias de Clásico se almacenan en el perfil local y se recuperan desde las propias partidas de `game_sessions` que tengan `mode=classic` y `outcome=victory`. El récord por sí solo no prueba una victoria. La recuperación de victorias y la subida de récords requieren que la sincronización esté activa y que las políticas existentes permitan al usuario leer sus partidas y guardar sus récords. Los JSON anteriores siguen admitidos; las nuevas exportaciones incluyen una lista opcional `wins`.

## Mini RailWay 0.80

Delhi usa el identificador `delhi` en partidas, récords y clasificación. Esta versión no necesita migraciones SQL nuevas. El archivo fix_leaderboard_v79.sql incluido conserva la corrección de comillas en la columna `position`; solo debes ejecutarlo si aún no aplicaste esa reparación de la clasificación.


### Desbloqueos permanentes (1.06)

Ejecuta `docs/sql/progression_v106.sql` en el editor SQL de Supabase para habilitar la sincronización de desbloqueos. Sin esta migración se conservan únicamente en el dispositivo y en las copias JSON.
