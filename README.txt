VERSIÓN 1.02 — ETIQUETAS E INICIO VARIABLE

Los nombres de las ciudades se dibujan por debajo de sus símbolos y por detrás de todas las estaciones; durante la saturación se mantienen bajo el aro de aviso. No interceptan los gestos del mapa y conservan la escala al hacer zoom.

La capital (primera ciudad del mapa) sigue apareciendo siempre. En modo Clásico, las otras dos estaciones iniciales se eligen aleatoriamente dentro de bandas de distancia, procurando que estén más repartidas y que dos líneas iniciales de conexión dejen 100.000 € para operar. Si un mapa futuro no permite cumplir ese límite se usa la alternativa disponible. En Creativo permanecen disponibles todas las estaciones. El sistema posterior de desbloqueo conserva su radio basado en el árbol mínimo del mapa.

No se requiere SQL adicional respecto a 1.01. Se actualiza la caché PWA a v102.

VERSIÓN 1.01 — PERFIL, EDADES, EXPRÉS Y ESTRELLAS

IMPORTANTE: ejecuta docs/sql/age_stats_v101.sql en Supabase SQL Editor y publica todos los archivos. Añade estadísticas de edad por tramos al panel público de administración; los grupos de menos de cinco personas se ocultan. La edad es declarada y no se actualiza automáticamente con los años. La función devuelve únicamente tramos y recuentos, no teléfonos ni datos individuales.

Al finalizar, se ofrece a los jugadores sin cuenta vincular su perfil. Los récords se guardan en el dispositivo y se sincronizan con la nube cuando existe cuenta y está activada la sincronización. En el caso de entrar a una cuenta existente, Mi cuenta permite importar los récords locales del invitado.

En Mi cuenta se puede guardar opcionalmente teléfono y edad; se puede borrar cualquier campo. Son metadatos de la cuenta en Supabase. Se informa antes de guardar de que la edad puede formar parte de estadísticas agregadas. Los datos no aparecen en la clasificación y el teléfono no aparece en administración.

Las tarjetas de estadísticas personales mantienen el mismo alto y alinean las cifras. Las estrellas vacías se representan en gris; al finalizar aparecen una a una y respetan el ajuste de movimiento reducido. Las estrellas continúan siendo dinámicas según la media actual.

Los trenes exprés atienden estaciones cuadradas, aeropuertos y puertos; sigue siendo necesario que la línea tenga dos estaciones cuadradas distintas. La ruta, las paradas y los extremos del servicio tienen en cuenta aeropuertos y puertos.

VERSIÓN 1.00 — IDIOMAS

Selector de idioma con banderas junto a Mi cuenta: español, inglés y chino simplificado. La elección se guarda en el navegador y se aplica al juego, perfil, clasificación y administración. La traducción funciona sin servicios de traducción externos; se conserva el nombre original de ciudades, mapas y jugadores. Algunos mensajes dinámicos poco frecuentes y el texto geográfico del mapa pueden permanecer en español. Se actualiza la caché PWA a v100. No requiere SQL adicional respecto a 0.99.

VERSIÓN 0.99 — ESTRELLAS DINÁMICAS Y TARJETAS

Las estrellas de cada mapa y del perfil se calculan continuamente comparando el récord clásico con la media mundial actual. Los umbrales siguen siendo 80 %, 110 % y 180 %. Pueden subir o bajar cuando cambian las medias; también se aplican a récords antiguos. Se actualizan al abrir mapas, tras sincronizar partidas, al recuperar conexión y cada 60 segundos mientras la pantalla está visible. Sin conexión se usa la última media guardada; si no existe, la referencia provisional de 15.000 puntos.

La fila de estrellas ocupa el ancho de la tarjeta, el borde dorado mantiene el mismo grosor que los demás bordes y se conserva la posición mundial visible durante su actualización. No requiere SQL adicional respecto a 0.98: si no se instaló, sigue siendo necesaria la función get_map_score_averages de docs/sql/stars_v098.sql. La tabla histórica de estrellas de 0.98 ya no se usa y no se modifica ni elimina.

VERSIÓN 0.98 — ESTRELLAS, PERFIL Y AVISO DE SATURACIÓN

IMPORTANTE: ejecuta docs/sql/stars_v098.sql en Supabase SQL Editor y publica todos los archivos. Crea una función pública de medias agregadas y un registro privado de estrellas por cuenta. Sin esta migración no se consultan las medias mundiales ni se sincronizan las estrellas entre dispositivos.

Cada partida clásica ganada o perdida se compara con la media mundial del mismo mapa, calculada a partir de partidas clásicas terminadas (se excluyen abandonadas y creativas). La media se fija al empezar la partida; sin registros se usa 15.000. Una puntuación positiva alcanza 1, 2 o 3 estrellas a partir del 80 %, 110 % y 180 % de la media. Se conserva el máximo de cada mapa. Las estrellas ya ganadas no disminuyen si la media cambia. Las partidas creativas y abandonadas no otorgan estrellas.

Sin conexión o sin la función SQL se usa la última media guardada; si no existe se usan 15.000 como referencia provisional. Al reconectar se sincroniza el máximo local si el jugador acepta la sincronización. Los récords antiguos no generan estrellas retroactivamente porque no conocemos la media que existía al conseguirlos. El JSON de récords incluye estrellas opcionales y sigue aceptando versiones anteriores.

Mi cuenta incluye un gráfico de resultados y el total de estrellas de sus mapas. Se muestran las partidas abandonadas y en curso por separado cuando existen. Cuando quedan cinco segundos de saturación, el mapa vuelve a centrarse en la estación, además del aviso original.

VERSIÓN 0.97 — TARIFAS POR DISTANCIA, TRENES EXPRÉS Y MAPA TÁCTIL

La tarifa por pasajero se cobra una vez al llegar al destino: 8 € + 1 € por km aproximado en línea recta entre origen y destino (redondeado al euro), usando las coordenadas del juego. Un transbordo o un rodeo no aumenta la tarifa. La multa por retraso es el 10 % del billete, redondeada al euro.

Nuevo tren exprés (E) en el depósito: 50.000 €, con la misma capacidad que un tren normal. Solo admite líneas con al menos dos estaciones cuadradas distintas. Circula por la vía existente, sin parar en estaciones circulares; en líneas abiertas opera entre la primera y la última estación cuadrada, y en circuitos completa el recorrido. Pueden coexistir trenes normales y exprés en la misma línea. La búsqueda de rutas distingue ambos servicios. Las modificaciones que dejen una línea activa con exprés y menos de dos estaciones cuadradas se bloquean; se permite eliminar toda la línea.

En móvil, arrastra el fondo del mapa con un dedo para desplazarlo, y usa dos dedos para hacer zoom. Se conservan el arrastre de estaciones/vías y la compra por arrastre de trenes y vagones.

No requiere migraciones SQL nuevas. Conserva todos los archivos y carpetas al publicar; se actualiza la caché PWA a v97.

VERSIÓN 0.96 — INDICADOR DE SATURACIÓN

El aro es más pequeño, con el tiempo en la parte superior y el nombre de la ciudad por encima.

VERSIÓN 0.95 — ACTUALIZACIÓN AUTOMÁTICA

La comprobación de versiones funciona aunque el juego termine de cargar después del evento load.

VERSIÓN 0.94 — RÉCORD Y SATURACIÓN

La cuenta muestra el mapa de la mayor puntuación; el indicador de saturación representa el tiempo restante.

VERSIÓN 0.93 — EVITAR AUTOINTERSECCIONES EN LAS LÍNEAS

Al ampliar, intercalar o ajustar un tramo, se impide que una línea se cruce o solape consigo misma.

VERSIÓN 0.92 — BORDE DORADO PARA MAPAS GANADOS

Las tarjetas de los mapas ganados muestran un borde dorado cuando el modo Creativo está desbloqueado.

VERSIÓN 0.91 — LARGA DISTANCIA, SÃO LUÍS Y MELBOURNE

En Larga distancia cada tren aporta 200 plazas y cada vagón 200 plazas. Las estaciones aparecen cada 6 horas de juego, un 50 % más que las 4 horas de Cercanías. La espera final tras la última estación conserva 4 horas; la barra y los indicadores se ajustan a cada fase y tipo de red. Cercanías conserva 100 plazas por tren y 120 por vagón. Añadidos São Luís y Melbourne. Se incluyen asimismo los mapas individuales entregados desde la versión 0.90. No se necesita SQL adicional respecto a 0.85.

Referencias geográficas: https://geoftp.ibge.gov.br/cartas_e_mapas/mapas_municipais/estimativas_populacionais/2017/MA/sao_luis_2017_v1.pdf ; https://www.bom.gov.au/water/nwa/2024/melbourne/regiondescription/geographicinformation.shtml

VERSIÓN 0.90 — DESCUBRIMIENTO AUTOMÁTICO DE MAPAS

El selector descubre archivos .js de localmaps/ y maps/ a través del listado del servidor o de la API pública del repositorio GitHub Pages (rama predeterminada). localmaps corresponde a Cercanías y maps a Larga distancia. Si el servidor no ofrece listado o no hay conexión, se utiliza la última lista descargada o la lista incluida. Los mapas detectados se guardan en la caché tras cargarse. Los archivos deben registrar escenarios en scenarios y pueden declarar region, country y flag; si no indican región se muestran en Otros mapas.

En GitHub Pages, si la rama de publicación es distinta de la predeterminada o el repositorio es privado, el listado automático puede no estar disponible. Para actualizar la lista de respaldo ejecuta python3 tools/update_maps.py antes de publicar; sube todos los archivos modificados. Los archivos de mapas deben ser confiables, ya que el navegador ejecuta su código JavaScript.

VERSIÓN 0.89 — PARTIDAS ABANDONADAS Y NUEVOS MAPAS

Las partidas abandonadas se registran como abandonadas, con puntuación cero, y no actualizan récords ni clasificación. Los récords anteriores no se eliminan. Honolulu (toda Oʻahu) está en Cercanías / Sudeste asiático y Oceanía; Montréal y Cancún, en Cercanías / América. La geografía es esquemática.

Estructura: páginas y service worker en la raíz; assets/js, assets/css y assets/icons para recursos compartidos; data para el respaldo; localmaps y maps para escenarios; docs/sql para SQL y docs para instrucciones. Publica el contenido completo conservando rutas. No se requiere SQL adicional respecto a 0.85.

Fuentes: https://hidot.hawaii.gov/highways/files/2025/02/Appendix-B-The-Island-of-Oahu-20241224.pdf ; https://www.quebec.ca/gouvernement/portrait-quebec/geographie-territoire/regions-administratives/montreal ; https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Earth_from_Space_Cancun_Mexico

VERSIÓN 0.88 — PUESTO EN RECUADRO, MOMBASA Y ODESA

La posición mundial aparece en un recuadro cuadrado junto a la puntuación al terminar la partida, a una escala similar. Los mapas de Mombasa (África) y Odesa (Europa oriental) se añaden a Cercanías. Sus costas, estuarios y ubicaciones son esquemáticos. Sube las carpetas localmaps/ y maps/ completas; no hay SQL adicional respecto a 0.85.

Referencias geográficas: https://www.mombasa.go.ke/wp-content/uploads/2018/07/Mombasa-MCASP-Booklet-20th-May-1.pdf ; https://omr.gov.ua/images/File/DODATKI2013/strategia_eng.pdf ; https://www.fao.org/4/ac574e/AC574E03.htm

VERSIÓN 0.87 — VAGONES, PUERTO MORESBY Y CLASIFICACIÓN

Cada vagón sigue la vía y gira en curvas independientemente de la locomotora, también cuando el tren cambia de sentido. Al acercar el vagón arrastrado a un tren, la vista previa adopta su orientación. Puerto Moresby se encuentra en Cercanías / Sudeste asiático y Oceanía; el mapa es una interpretación esquemática de 54 estaciones y parajes. La clasificación incluye resumen, mediana, récords por mapa, distribución de puntuaciones y mejores registros, calculados únicamente a partir de las filas mostradas. No requiere SQL nuevo respecto a 0.85; continúa necesitando leaderboard_names_v085.sql si aún no se ha instalado.

Referencias geográficas: https://www.waterpng.com.pg/images/ADB_Projects/A2.3%20RP%20Port%20Moresby%20WSS%20.pdf ; https://www.awm.gov.au/collection/C2727896 ; https://pngembassy.org/prov2.html

VERSIÓN 0.86 — MAPAS SEPARADOS Y AUCKLAND

Cada escenario de Cercanías está en localmaps/ y cada escenario de país en maps/. El registro y la geografía de cada mapa viven en su propio archivo. Al publicar, sube los directorios completos sin cambiar sus nombres; el service worker guarda los mapas para uso sin conexión. Se añade Auckland a Cercanías, dentro de Sudeste asiático y Oceanía. Es una interpretación geográfica esquemática. El fantasma del vagón sigue el puntero y el puesto está alineado con la puntuación. No se requiere SQL adicional respecto a la versión 0.85.

Referencias de Auckland: https://teara.govt.nz/en/auckland-region ; https://teara.govt.nz/en/auckland-region/page-1 ; https://www.health.govt.nz/system/files/2022-12/supplementary_maps_-_indicative_allocation_of_stores_across_new_zealand.pdf

VERSIÓN 0.85 — BATUMI, POSICIONES Y NOMBRES PÚBLICOS

El mapa de Batumi y Ayaria se incluye en Cercanías / Europa oriental. Sus accidentes geográficos y posiciones son esquemáticos. Las tarjetas muestran el puesto junto al récord; Mi cuenta muestra cuántos mapas tienen primer puesto o top 3 (incluye empates). Para la clasificación con nombres ejecuta leaderboard_names_v085.sql en Supabase SQL Editor; si aún no instalaste los puestos personales, ejecuta también personal_rank_v084.sql. La clasificación hace público el nombre para el juego o, si falta, el nombre del perfil; sin nombre usa un alias. Publica todos los archivos y actualiza la PWA.

Referencias geográficas: https://visitajara.com/public/en/about-ajara ; https://airnav.ge/storage/files/doc/climatologiclsummary2010-2014.pdf ; https://georgianencyclopedia.ge/ka/form_eng/206 .

VERSIÓN 0.84 — CLASIFICACIÓN PERSONAL Y CÓDIGO ORGANIZADO

Ejecuta personal_rank_v084.sql en el editor SQL de Supabase para habilitar las posiciones personales por mapa. La función devuelve exclusivamente los puestos de la cuenta autenticada; las puntuaciones empatadas comparten puesto. Después publica todos los archivos del paquete en la misma carpeta. El selector y la pantalla de resultado muestran la posición del récord sincronizado; sin conexión, sincronización o función SQL muestran que el puesto no está disponible. Las partidas creativas no cuentan para la clasificación. El panel de administración utiliza gráficas circulares para resultados, actividad, modos y tipo de ferrocarril.

VERSIÓN 0.83 — DESHACER TRAMOS, CUENTA Y ADMINISTRACIÓN

Deshacer retira el último tramo construido que siga disponible sin revertir el tiempo ni las estadísticas. Mi cuenta abre una página con datos de perfil y estadísticas de partidas sincronizadas. El nombre para el juego se guarda en los metadatos de la cuenta; la clasificación puede seguir utilizando un alias del servidor. Administración añade gráficas de resultados por mapa, pasajeros, países y modos. No requiere migraciones SQL nuevas; se mantienen los requisitos previos de Supabase.

VERSIÓN 0.82 — VÍAS, CONTROLES Y VIENA–BRATISLAVA

Las vías son ligeramente más finas en mapas grandes al acercar. Los controles para estirar las líneas aumentan con el tamaño de las ciudades. Se añade Viena–Bratislava a cercanías y a la clasificación. No requiere migraciones SQL nuevas.

VERSIÓN 0.81 — VÍAS PARALELAS Y NUEVA YORK

Las vías compartidas mantienen su orden al girar y aumentan de grosor al acercarse en mapas grandes. Se añade Nueva York a cercanías y a la clasificación; la región Asia occidental pasa a llamarse Oriente Medio. No requiere migraciones SQL nuevas.

VERSIÓN 0.80.1 — CORRECCIÓN DE ZOOM Y TRAZADO

En mapas grandes, las estaciones aumentan de tamaño al acercar; la vista lejana se mantiene. La vista previa del trazado usa el mismo grosor que las vías, incluyendo al cambiar el zoom. Se conserva el área amplia de selección de las líneas. No requiere cambios SQL.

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

Mini RailWay 0.75 — tarjetas, nuevos mapas y locomotoras.
- Las tres tarjetas secundarias del menú (Clasificación mundial, Estadísticas e Importación y JSON) incorporan ilustraciones vectoriales propias. Estadísticas pasa del pie de página a esta fila.
- Cercanías y Larga distancia utilizan tarjetas grandes ilustradas en perspectiva como las de Clásico y Creativo, con layouts urbanos e interurbanos diferentes.
- Vladivostok (60 estaciones) y Mumbai (94 estaciones) están en Cercanías. Incluyen estaciones metropolitanas, aeropuertos y puertos; las costas, islas, ríos, lagos y montañas tienen trazados esquemáticos octilineales. Los emplazamientos se han adaptado a la cuadrícula del juego, no son coordenadas cartográficas exactas.
- Los dos mapas están integrados en las estadísticas de mapas, el registro de récords, el filtro de clasificación mundial y la telemetría existente.
- La locomotora durante la circulación y al arrastrarla usa la misma silueta curva y proporciones del icono del depósito, orientada en el sentido de marcha. Se mantienen los colores de línea y las barras de ocupación.
- Sin cambios SQL ni de configuración de autenticación. Se mantienen los récords locales, la sincronización y la actualización automática de la versión anterior.

Referencias geográficas para los nuevos diseños esquemáticos (sin reutilizar imágenes de estas fuentes):
Vladivostok: UNEP/NOWPAP, figuras 13 y 14 sobre las bahías de Amur y Ussuri:
https://cearac.nowpap.org/nowpap/wp-content/uploads/2023/12/mt11-Annex07.pdf
Mumbai: Brihanmumbai Municipal Corporation, evaluación de vulnerabilidad climática, figura 1B:
https://mcgm.gov.in/irj/go/km/docs/documents/Environment/Climate/VULNERABILITY%20ASSESSMENT%20REPORT%20-%20MCAP.pdf

Mini RailWay 0.76 — vías, noche, importes enteros y Georgia.
- Las vías que comparten trazado quedan juntas al variar el zoom; en los giros los tramos se unen por el extremo real de cada vía. Los tramos que circulan en sentido contrario mantienen su orden.
- El mapa nocturno usa un fondo gris medio, con agua y relieve adaptados a ese contraste.
- Los ingresos, gastos, devoluciones, multas, saldos y etiquetas se calculan y muestran como euros enteros. Cada operación se redondea al euro más próximo; por ejemplo, una multa de 1,8 € pasa a 2 €.
- Georgia (el país) se incorpora a Larga distancia con 77 estaciones, aeropuertos y puertos. Los territorios vecinos se muestran en gris. El dibujo es esquemático y no sirve como representación cartográfica precisa.
- Integrado en estadísticas, récords y clasificación. Sin SQL nuevo ni cambios en la configuración de Supabase.
Referencia geográfica utilizada: https://www.un.org/geospatial/sites/default/files/files/documents/2020/Apr/georgia_3780_r6_sep15_120.pdf

Mini RailWay 0.77 — selector de mapas, Francia y Baréin.
- Tarjetas más compactas con el nombre sobre la línea de color, récord en la parte inferior y dos caras: usa ⓘ para ver el número de estaciones principales, grandes, medias y pequeñas; ↶ vuelve al mapa. Ambos lados permiten comenzar la partida.
- La vía que cruza el fondo y la de la tarjeta usan el mismo ancho, color y patrón. La lista conserva el desplazamiento táctil y con teclado, oculta la barra horizontal y ofrece flechas en los extremos.
- Francia redibujada con silueta y países vecinos, Córcega, mar Mediterráneo, canal de la Mancha, ríos, Pirineos, Alpes y Macizo Central. Incluye 55 estaciones.
- Nuevo mapa nacional de Baréin: isla principal, Muharraq, Sitra, Hawar, Umm an Nasan, regiones vecinas, 46 estaciones y enlaces costeros esquemáticos. Se encuentra en Larga distancia.
- Costas, fronteras y accidentes usan líneas de 0°, 45° y 90°. Los mapas son interpretaciones esquemáticas y algunas estaciones costeras se han desplazado para mantenerlas en tierra.
- Récords, filtros de clasificación, estadísticas, autenticación y actualización automática se mantienen; no se necesita SQL adicional.
Fuentes geográficas consultadas para orientar los diseños originales: Institut national de l'information géographique et forestière (Francia), https://www.ign.fr/publications-de-l-ign/Education/Ressources/fonds_de_cartes/carte_fluviale_5400k_Sans_Toponyme.pdf y Naciones Unidas (Baréin), https://www.un.org/geospatial/sites/www.un.org.geospatial/files/files/documents/2020/May/bahrain_3868_r1_nov03.pdf

Mini RailWay 0.78 — selección, zoom y mapas nacionales.
- En el paso de elegir mapa se ocultan los accesos inferiores a clasificación, estadísticas e importación; vuelven a mostrarse en los pasos anteriores.
- La línea de cada fila y el nombre se muestran entre la vista del mapa y el récord. El reverso sigue mostrando el número de estaciones por tipo y ambos lados permiten jugar.
- Las flechas laterales solo se muestran en la dirección donde quedan mapas por ver; se recalculan al desplazarse y al cambiar el tamaño de la ventana. Los carruseles mantienen el desplazamiento táctil y con teclado, sin barra visible.
- En mapas de gran extensión, los símbolos de ciudades aumentan progresivamente en pantalla al alejar el zoom; la selección de estaciones y los controles de extremo usan el mismo tamaño visual.
- Kantō: nueva costa de la bahía de Tokio abierta al canal de Uraga, penínsulas de Bōsō y Miura, relieve y ríos, con 80 estaciones.
- Península Ibérica: costa atlántica y mediterránea, relieve, ríos, Francia, Marruecos, Portugal, España y Ceuta con trazado octilineal; se conservan las 117 estaciones y los récords del mapa.
- Italia es un nuevo mapa nacional de larga distancia con 80 estaciones, Alpes, Apeninos, Sicilia, Cerdeña y vecinos; incluido en estadísticas y clasificación.
- Los mapas son esquemáticos: algunas localidades se han desplazado para mantenerlas en tierra y legibles. Costas, fronteras y accidentes usan líneas horizontales, verticales y diagonales de 45°.
- No requiere migraciones SQL ni cambios de autenticación; se conservan los identificadores y récords de Kantō y Península Ibérica.
Referencias geográficas: https://www.city.tateyama.chiba.jp/files/300393355.pdf ; https://www.miteco.gob.es/es/costas/temas/proteccion-costa/conociendo-litoral/zonas-litorales-espanolas/clasificacion-geografica/costa-cantabrica-galicia.html ; https://www.labelthediagram.com/italy-physical-map/

Mini RailWay 0.78.1 — corrección de parpadeo.
- Corrige una oscilación de medición del carrusel cuando las tarjetas ocupaban menos que la fila: ocultar las flechas ampliaba la lista y la medición volvía a activar las flechas en un ciclo.
- El fondo geográfico permanece montado al actualizar los elementos de la partida; las ciudades, vías y trenes se siguen actualizando normalmente.
- Se mantienen los mapas, los récords, las cuentas y la configuración de la versión 0.78. No necesita nuevas migraciones SQL.
- Para instalar, reemplaza los archivos de GitHub Pages por los de este paquete; la actualización automática se aplica al volver al menú, cuando sea seguro.

Mini RailWay 0.79 — clasificación, victorias, Nápoles y selección de líneas.

CLASIFICACIÓN MUNDIAL: el sitio publicado devolvía PGRST202 porque no existía en el esquema la función pública get_world_leaderboard. Para repararla, abre Supabase > SQL Editor, crea una consulta, pega el contenido de fix_leaderboard_v79.sql y ejecútalo. El script necesita la tabla public.map_records instalada previamente por supabase_schema.sql y devuelve únicamente alias pseudónimos y puntuaciones. Se concede ejecución pública de esta función para permitir la clasificación mundial; no se publican correos ni UUID. La página ahora informa cuando falta la función, hay error de red o no hay puntuaciones, y deja de depender de una biblioteca externa para consultar la clasificación. Si no existen registros en la nube, la tabla seguirá vacía hasta que se sincronicen puntuaciones.

- Los récords locales más altos de Clásico se reintentan al conectar y periódicamente cuando la nube está activa; los récords de la nube se integran en bloque sin recargar cada tarjeta individualmente.
- El número del récord es más grande y la palabra Récord aparece debajo.
- Nápoles cuenta con 78 estaciones, Vesubio, golfo de Nápoles, península de Sorrento, costa amalfitana e islas de Ischia, Procida y Capri. Costas, relieve y ríos son trazados originales esquemáticos a 0°, 45° y 90°; algunas estaciones se ajustan para mantenerlas en tierra.
- Cada mapa de Creativo requiere haber ganado ese mapa en Clásico. Una derrota o puntuación, por alta que sea, no equivalen a una victoria. El bloqueo se verifica en la tarjeta y al iniciar el mapa. Las victorias se guardan por perfil en el navegador; si la sincronización está activa se recuperan también de partidas clásicas con outcome=victory guardadas en game_sessions. Los registros antiguos que solo contengan puntuación y no una victoria no permiten saber si se ganó y no se desbloquean automáticamente. La exportación JSON incorpora wins sin invalidar los JSON anteriores.
- Los extremos y las vías tienen una zona de selección más amplia, adaptada a zoom y tacto; la pulsación central de una estación conserva su función.
- Al finalizar, se captura el resultado antes de iniciar operaciones de red para que abrir otra partida no cambie el mapa o puntuación enviados. Se mantienen los récords y cuentas existentes.
- Se ha probado la lógica con dobles de navegador/red; probar en navegador real tras publicar y ejecutar la corrección SQL.
Fuente geográfica de referencia: https://sit.cittametropolitana.na.it/documenti/CITTA_METROPOLITANA.pdf

Mini RailWay 0.80 — tamaño de ciudades al acercar y Delhi.
- En mapas de gran extensión, la vista lejana mantiene el tamaño de las ciudades de la 0.79. Al acercarse, el tamaño visible deja de encogerse y aumenta gradualmente hasta un mínimo legible en pantalla (adaptado a ratón y pantalla táctil).
- La zona de selección de cada ciudad y los extremos de las líneas usan el mismo escalado. El tamaño se recalcula también cuando cambia el tamaño de la ventana.
- Nuevo mapa de Delhi en Cercanías: Nueva Delhi, Delhi antigua, Gurugram, Noida, Ghaziabad, Faridabad y otros lugares del área metropolitana, con 116 estaciones, el aeropuerto Indira Gandhi, ríos Yamuna e Hindon, canales y relieve de Aravalli. Incluido en estadísticas, récords y clasificación.
- Trazado original esquemático con vías fluviales y relieve a 0°, 45° y 90°; algunas posiciones se ajustan para facilitar la lectura. Creativo se desbloquea al ganar el mapa en Clásico, como en los demás mapas.
- No requiere migraciones SQL nuevas. Se conserva en este paquete el archivo fix_leaderboard_v79.sql corregido, por si aún no se ha ejecutado la reparación anterior.
- El escalado y la selección se probaron en simulaciones de tamaños de pantalla y zoom; queda pendiente la comprobación visual en navegador real.
Referencias geográficas: https://www.nidm.mha.gov.in/PDF/pubs/Yamuna_2025.pdf ; https://ncrpb.nic.in/pdf_files/05modified_ch01introduction.pdf
