# Marca — SJProline

Fuente principal: `brand/manual-de-marca-sjproline.html` y `brand/SJProline-Manual-de-Marca-v1.0.pdf`.

## Idea y voz

- **Idea rectora:** «La línea que conecta».
- **Claim:** «Traza la línea».
- **Personalidad:** criterio, precisión, oficio, cercanía sin ruido.
- **Voz:** directa, concreta, humana; sin jerga vacía, sin superlativos, sin signos de exclamación.
- **Evitar:** «soluciones innovadoras», «sinergias», «líderes del sector», promesas sin datos.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--sj-color-blue` | `#3772FF` | Azul ProLine; rellenos, líneas, acentos grandes |
| `--sj-color-blue-deep` | `#2456D6` | Azul profundo; fondos y estados |
| `--sj-color-blue-text` | `#5B8CFF` | Texto azul pequeño sobre fondo oscuro (AA) |
| `--sj-color-coral` | `#FF5A36` | Acento coral; máximo 5% de la superficie |
| `--sj-color-coral-deep` | `#B83A1E` | Coral profundo; estados y detalles |
| `--sj-color-ink` | `#0B0F1A` | Fondo principal, texto sobre claro |
| `--sj-color-ink-2` | `#101625` | Superficie de tarjetas |
| `--sj-color-ink-3` | `#151B2A` | Superficie elevada / hover |
| `--sj-color-bone` | `#F7F7F7` | Texto principal sobre oscuro |
| `--sj-color-white` | `#FFFFFF` | Blanco puro; solo cuando aporta |
| `--sj-color-muted` | `#9AA3B2` | Texto secundario sobre oscuro |
| `--sj-color-line` | `rgba(255,255,255,.10)` | Bordes y separadores sobre oscuro |
| `--sj-color-line-strong` | `rgba(255,255,255,.22)` | Bordes interactivos |

### Reglas de color

- El azul `#3772FF` no se usa para texto pequeño sobre `#101625` (4.31:1). Para texto pequeño sobre oscuro, usar `#5B8CFF`.
- El coral no se usa como fondo de bloques grandes ni como texto pequeño sobre oscuro.
- No se usan degradados genéricos, blobs ni sombras de color como decoración genérica. Excepción: brillo difuso y translúcido de la línea de conexión en la intro y las tarjetas de servicios de la home.
- El blanco puro se reserva para piezas concretas; el fondo base es tinta.

## Tipografía

| Rol | Fuente | Archivos |
|---|---|---|
| Display | Clash Display | `clash-display-normal-400/500/600/700.woff2` |
| Texto | Satoshi | `satoshi-normal-400/500/700.woff2` |
| Etiquetas | JetBrains Mono | `jetbrains-mono-normal-400/500.ttf` |
| Acento editorial | Instrument Serif Italic | `instrument-serif-italic-400.ttf` |

- Display: titulares grandes, tracking negativo, máximo 2–3 líneas.
- Texto: 17–20 px base, línea 1.6.
- Etiquetas: 10–12 px, mayúsculas, tracking amplio.
- Instrument Serif Italic: solo para citas o acentos editoriales; no para párrafos largos.
- Autoalojadas, `font-display: swap`, precarga de Clash Display 600 y Satoshi 400.

## Espaciado y retícula

- Base: 8 px.
- Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Ancho máximo: 1280 px.
- Retícula: 12 columnas, gutter 24 px.
- Márgenes: 72 px escritorio, 40 px tablet, 20 px móvil.
- Secciones: `clamp(64px, 9vw, 140px)`.

## Radios y bordes

- Radios: 8, 12, 16, 20, 24, 999 px.
- Bordes: 1 px; sobre oscuro, `--sj-color-line`.
- Tarjetas: 16–20 px.
- Botones y píldoras: 999 px.
- Sin bordes dobles ni sombras duras.

## Componentes

### Cabecera

- Con JavaScript la cabecera es transparente y los enlaces de escritorio usan Clash Display. El color del texto y del icono se adapta al fondo detectado por zonas; sobre imágenes o fondos no identificables se usa la variante clara. No se aplica inversión por píxel y no se garantiza el contraste sobre vídeo o fondos mixtos. El enlace activo se distingue con subrayado, el panel móvil conserva su fondo oscuro sólido y sin JavaScript la cabecera usa un fondo oscuro translúcido.
- Estado compacto: en portada, al terminar la intro de dos viewports (cortinilla y vídeo), la navegación se pliega en hamburguesa y el CTA queda a su lado como píldora azul flotante, con icono de documento y sombra `--sj-shadow-float`. La barra permanece transparente y la detección de contraste por zonas sigue activa, sin forzar el logo claro. Fuera de portada, el estado compacto solo responde al ancho (≤1024 px). El icono del CTA compacto es un documento con esquina doblada y dos líneas, trazo `currentColor`, sin librerías externas.

### Botones

- **Primario:** fondo azul, texto oscuro (`#0B0F1A`) para contraste 4.57:1; hover azul profundo con texto blanco.
- **Secundario:** borde `--sj-color-line-strong`, fondo transparente, texto hueso; hover azul.
- **Coral:** solo para un CTA puntual; texto oscuro.
- Altura mínima 44 px; foco visible; sin iconos decorativos sin `aria-hidden`.

### Etiquetas

- Fondo azul con texto oscuro o fondo transparente con borde.
- Sin etiquetas de colores aleatorios.

### Tarjetas

- Fondo `--sj-color-ink-2`, borde `--sj-color-line`, radio 16–20 px.
- Título display, texto muted, CTA al pie.
- Hover: borde más claro, sin desplazamientos bruscos.
- En el título de servicios de la home, «conectar» lleva interior transparente y contorno azul corporativo; al pasar el cursor una línea blanca difusa con un punto la cruza por detrás. Con movimiento reducido o en dispositivos sin hover se omite la animación; si el navegador no admite contorno de texto, conserva el color normal.
- Excepción: las tarjetas de servicios de la home usan fondo azul, texto tinta, una línea de conexión translúcida detrás del título y un halo circular de 18 px, opacidad 0,6 y borde difuminado detrás de la flecha al interactuar, ambos de color hueso. El halo aparece suavemente con un pequeño retardo. Sin animación de la línea ni retardo del halo con movimiento reducido.

### Intro de la home

- En el título, «conecta con tus clientes» lleva fondo `--sj-color-blue` y texto `--sj-color-ink`, como la selección general. Al seleccionar esa frase, el fondo pasa a hueso para que la selección se distinga.

### Proceso de la home

- En el título de la sección, «Una línea de proceso» lleva fondo azul y texto tinta, como los resaltados de la intro y de confianza.
- Cuatro bandas verticales a ancho completo, con fondo hueso, texto tinta y numeración azul profundo; separadores oscuros suaves y nodos azules. Una línea de recorrido azul y un punto con halo conectan los pasos al desplazarse. Al completar cada banda, esta cambia a fondo tinta, texto hueso y numeración azul claro; el cambio se revierte al subir. Sin JS o con movimiento reducido se mantienen las bandas claras y estáticas.
- Al completarse cada banda, un destello azul recorre su título de izquierda a derecha y deja el texto en hueso. Se omite con movimiento reducido y colores forzados o si el navegador no admite el recorte de fondo al texto.

### Prueba social de la home

- Fondo hueso, título, descripción y nombres en tinta; etiqueta y línea en azul profundo. Los separadores de clientes usan tinta translúcida.
- El fragmento «una linea de conexión Pro» del título se resalta con el mismo fondo azul y texto tinta de la intro; su selección real se distingue en hueso.

### CTA final de la home

- En el título, «una línea que trazar» lleva fondo blanco y texto tinta sobre la sección azul.

### Formularios

- Fondo tinta, borde `--sj-color-line-strong`, radio 12 px.
- `label` visible; placeholder no sustituye al label.
- Error en coral con texto claro; éxito en azul.
- Foco visible y mensajes con `aria-live`.

### Modales

- `<dialog>` nativo, fondo `--sj-color-ink-2`, borde `--sj-color-line`, radio 20 px.
- Título display, cierre visible, ESC y retorno de foco.
- En móvil, ocupan el ancho disponible con márgenes de 16 px.

## Logo

- **Sobre oscuro:** `logo-sjproline-dark.png` (wordmark claro).
- **Sobre claro:** `logo-sjproline-light.png` (wordmark azul).
- **Cabecera:** `logo-contraste-claro.png` sobre oscuro y `logo-contraste-oscuro.png` sobre claro; se alternan con la detección por zonas, sin sombra.
- **Monograma:** `monogram-sj.png` para favicon, avatares y piezas pequeñas.
- **Espacio de respeto:** mínimo la altura de la «S» alrededor del logo.
- **No:** deformar, rotar, recolorear, añadir sombras, cambiar proporciones, poner sobre fondos de bajo contraste.

## Imágenes

- Reales, con criterio editorial; nada de stock genérico.
- Alto contraste, encuadres limpios, luz natural.
- Sin collages, sin marcos, sin filtros de color.
- `alt` descriptivo; dimensiones y `srcset`.
- WebP/AVIF; lazy loading salvo hero.

## Movimiento

- Transiciones de 160–240 ms; entradas de 400 ms.
- Easing: `cubic-bezier(.2,.7,.2,1)`.
- Sin parallax de fondos y sin carruseles automáticos.
- La intro de la home es una excepción controlada: cortina y logo partido
  accionados por scroll, con salida por scroll y fallback estático.
- Debajo de la cortina va el vídeo de marca, silenciado, en bucle, con
  `playsinline`, `preload="none"` y póster estático como respaldo. Arranca en
  el primer scroll, cuando empieza la apertura.
- `prefers-reduced-motion`: desactivar transformaciones, animaciones no esenciales
  y el vídeo de portada; se muestra el póster.

## Do / Don't

| Do | Don't |
|---|---|
| Usar la línea azul como hilo visual | Llenar la pantalla de líneas |
| Dejar aire y jerarquía | Saturar con tarjetas y badges |
| Texto concreto y verificable | Promesas genéricas |
| Coral en un solo acento | Coral como fondo dominante |
| Fotos reales | Stock genérico |
| Contraste AA | Azul pequeño sobre tinta |
