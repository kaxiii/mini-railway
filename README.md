# Mini RailWay

**Versión 0.40 · Simulador ferroviario de estrategia para navegador**

Mini RailWay es un juego de gestión de redes ferroviarias inspirado en Mini Metro. Diseña líneas entre ciudades, asigna trenes, organiza transbordos y adapta tu red a la demanda de pasajeros. Los mapas se basan en regiones reales, representadas mediante una cartografía esquemática con trazados horizontales, verticales y diagonales de 45°.

## Cómo jugar

1. Elige el modo Clásico o Creativo.
2. Selecciona Cercanías o Larga distancia.
3. Escoge un mapa.
4. Arrastra desde una ciudad hasta otra para construir una línea.
5. Arrastra un tren desde el depósito de la barra superior hasta la vía.
6. Amplía la red para transportar pasajeros y evitar la saturación de las estaciones.

## Modos de juego

| Característica | Clásico | Creativo |
| --- | --- | --- |
| Presupuesto | Limitado | Ilimitado |
| Ciudades iniciales | 3, incluida la capital | Todas |
| Nuevas ciudades | Cada 4 horas de juego | No requiere desbloqueo |
| Demanda de pasajeros | Sí | Sí |

En el modo Clásico, las nuevas ciudades aparecen cerca de estaciones ya desbloqueadas. La cámara se centra en ellas y un pulso visual destaca su ubicación. Una barra de progreso en el panel superior indica el tiempo restante hasta el siguiente desbloqueo. Los pasajeros viajan únicamente entre ciudades disponibles, según su demanda.

### Tipos de red

- **Cercanías:** redes metropolitanas y regionales, con un máximo de siete líneas.
- **Larga distancia:** redes nacionales e internacionales, sin límite de líneas.

## Características

- Construcción y modificación de líneas mediante arrastre, incluyendo recorridos circulares.
- Inserción de estaciones intermedias, ampliación y recorte de recorridos desde ambos extremos.
- Acoplamiento de tramos entre líneas y representación de vías paralelas.
- Paleta de doce colores: los ocupados muestran el nombre de la línea y permiten intercambiar colores.
- Trenes animados, regulación de intervalos y seguimiento individual con cámara automática.
- Paneles de estaciones, líneas y trenes con información de pasajeros, capacidad, ocupación y transbordos.
- Vista general de la red y capa de demanda.
- Estaciones cuadradas para núcleos principales y circulares de distintos grosores para otras poblaciones.
- Relleno verde, naranja, rojo o granate según la acumulación de pasajeros.
- Demanda especial en aeropuertos y puertos.
- Desplazamiento automático de cámara al construir cerca del borde de la pantalla.
- Interfaz adaptable a móviles, con controles táctiles y zoom mediante pellizco.
- Cartografía esquemática con costas, ríos, montañas y etiquetas geográficas en diversos escenarios.

## Mapas disponibles

25 escenarios: 23 de Cercanías y 2 de Larga distancia.

| Región | Cercanías |
| --- | --- |
| España | València, Barcelona, Madrid, Zaragoza, Bilbao, Castelló |
| Europa | Frankfurt, Milán, Rin-Ruhr, Londres, Marsella, Randstad, Manchester–Liverpool |
| Asia oriental | Tokio, Shanghái, Kansai, Seúl, delta del Río de las Perlas, Busan |
| Asia meridional y occidental | Yakarta, Abu Dabi–Dubái |
| África | Lagos |
| América | Río de Janeiro |

**Larga distancia:** península ibérica y Francia.

## Controles

| Acción | Control |
| --- | --- |
| Crear una línea | Arrastrar desde una ciudad |
| Ampliar o recortar una línea | Arrastrar uno de sus extremos |
| Insertar una estación | Arrastrar un tramo hacia una ciudad |
| Añadir un tren | Arrastrar desde el depósito hasta una vía |
| Consultar información | Pulsar una estación, línea o tren |
| Mover la cámara | Arrastrar el fondo |
| Zoom | Rueda del ratón o pellizco táctil |
| Pausar o reanudar | Espacio o controles superiores |
| Deshacer | Ctrl + Z / Cmd + Z |
| Cerrar panel, deseleccionar o abrir menú | Escape |

## Instalación y ejecución

No requiere instalación de dependencias ni compilación. Utiliza un navegador moderno compatible con JavaScript y SVG.

1. Descarga o clona el repositorio.
2. Mantén los archivos HTML y JS en la misma carpeta.
3. Abre `mini_railway_v40.html` en el navegador.

También puedes iniciar un servidor local opcional con Python:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/mini_railway_v40.html`.

### Publicación con GitHub Pages

1. Sube el HTML, el JS y este README a la raíz del repositorio.
2. Renombra `mini_railway_v40.html` a `index.html` si quieres que el juego abra directamente desde la portada.
3. En **Settings → Pages**, selecciona **Deploy from a branch**.
4. Selecciona la rama principal (`main`) y la carpeta `/ (root)`; guarda los cambios.
5. Abre la dirección que GitHub Pages indique una vez finalizado el despliegue.

## Estructura del proyecto

```text
Mini-RailWay/
├── mini_railway_v40.html   # Interfaz, estilos y motor de simulación
├── mini_railway_maps.js    # Escenarios, ciudades y cartografía
└── README.md              # Documentación
```

## Tecnologías

HTML5, CSS, JavaScript nativo y SVG. Los mapas están separados del motor para facilitar la incorporación de nuevos escenarios.

## Novedades de la versión 0.40

- Carga diferida de las comprobaciones geográficas para agilizar el menú inicial.
- Barra de progreso del desbloqueo de ciudades.
- Adaptación de la interfaz y controles a pantallas táctiles, verticales y horizontales.

## Estado del proyecto

Proyecto en desarrollo. La cartografía es aproximada y prioriza la jugabilidad frente a la precisión geográfica. La compatibilidad táctil y el rendimiento en dispositivos reales están pendientes de validación completa.

