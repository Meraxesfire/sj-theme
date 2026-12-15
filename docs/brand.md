# Marca — SJProline

Fuente principal: `brand/manual-de-marca-sjproline.html` y `brand/SJProline-Manual-de-Marca-v1.0.pdf`.

## Idea y voz

- **Idea rectora:** «La línea que conecta».
- **Claim:** «Traza la línea».
- **Personalidad:** criterio, precisión, oficio, cercanía sin ruido.
- **Voz:** directa, concreta, humana; sin jerga vacía, sin superlativos, sin signos de exclamación.
- **Evitar:** «sinergias», «líderes del sector», promesas sin datos.
- **Excepción aprobada:** «soluciones innovadoras» se usa solo como keyword destacada en el lead de Nosotros, aprobada el 20/11/2026; no se generaliza al resto de la web.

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
- El blanco puro se reserva para piezas concretas; el fondo base es tinta. Excepción: el bloque de servicios de Nosotros usa fondo blanco para invertir el contraste.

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

- Con JavaScript la cabecera es transparente y los enlaces de escritorio usan Clash Display. El color del texto y del icono se adapta al fondo detectado por zonas; sobre imágenes o fondos no identificables se usa la variante clara. No se aplica inversión por píxel y no se garantiza el contraste sobre vídeo o fondos mixtos. El enlace activo se distingue con subrayado y el subrayado de hover usa `--sj-color-coral` sobre fondo oscuro y `--sj-color-coral-deep` sobre fondo claro; el panel móvil conserva su fondo oscuro sólido y sin JavaScript la cabecera usa un fondo oscuro translúcido.
- Estado compacto: en portada, al terminar la intro de dos viewports (cortinilla y vídeo), la navegación se pliega en hamburguesa y el CTA queda a su lado como píldora azul flotante, con el texto visible «Pide presupuesto» y sombra `--sj-shadow-float`. La barra permanece transparente y la detección de contraste por zonas sigue activa, sin forzar el logo claro. Nosotros usa `data-header-collapse="1"`, Servicios compacta al desaparecer la franja tinta de 64 px del nav con `data-header-collapse-target="#servicios-lista"` y `data-header-collapse-edge="top"` y las plantillas genéricas/legales usan `0,25`; a ≤1024 px el estado compacto sigue respondiendo solo al ancho. El grupo de acciones se desplaza a la derecha para compensar la aparición de la hamburguesa sin desplazar el CTA; no se usa icono SVG. En móvil estrecho el CTA reduce el padding y la tipografía con `clamp()` y el gap baja a `clamp(4px, 1.6vw, 32px)`, sin tocar el tamaño del logo.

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
- Excepción: las tarjetas de servicios de la home usan fondo azul, títulos en tinta y descripción en blanco puro sin placa de fondo, con 24 px y peso 400 para contraste AA como texto grande; `.sj-service__text` crece con `flex: 1` para alinear los CTAs de cada fila. Detrás del título aparece una línea de conexión translúcida y, al interactuar, un halo circular de 18 px, opacidad 0,6 y borde difuminado detrás de la flecha, ambos de color hueso. El halo aparece suavemente con un pequeño retardo. Sin animación de la línea ni retardo del halo con movimiento reducido.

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

### Nosotros

- El hero reduce su tipografía, no anima el texto y dibuja en 2,6 s desde arriba hacia abajo una línea de 3 px con halo azul difuso de iluminación; el `::before` es solo esa línea, sin borde ni caja visible, y el hover del acento no altera su recorrido. «ideas, marca y tecnología.» se reserva en azul claro (`--sj-color-blue-text`) y al pasar el cursor cambia a contorno azul con interior transparente, sin subrayados.
- El enfoque invierte el contraste con fondo hueso y texto tinta. Las keywords «soluciones innovadoras», «estrategia» y «creatividad» comparten `--sj-color-blue-deep`, sin text-shadow, y se apilan a la izquierda en el centro vertical del viewport. La progresión termina antes de soltar el sticky para dejar una pausa; el cierre es el monograma cuadrado `monogram-sj.png`, decorativo, con `alt=""` y `aria-hidden="true"`, teñido de tinta, hasta 320 px de ancho, centrado en Y con el bloque final de keywords apiladas y desplazado un 25 % a la izquierda, sin desplazamiento vertical adicional. Los antiguos iconos SVG del contenedor decorativo se retiran por completo. El cierre se resuelve con dos líneas horizontales de 2 px en azul profundo que enmarcan las keywords apiladas por encima y por debajo, con el mismo ancho, eje X y grosor, terminadas en un nodo circular de 8 px del mismo color, que crecen con `scaleX` desde la izquierda y comparten la opacidad del monograma. La cabecera sigue usando `logo-contraste-oscuro.png` sobre las zonas claras.
- La misión mantiene la composición centrada en X pero deja el eyebrow a la izquierda y sitúa el párrafo de criterio «No prometemos ruido. Definimos el punto de partida, trazamos la línea y construimos con criterio hasta que la idea se puede ver, medir y sostener.» justo encima del texto animado, visible desde el inicio. Una microcopia mono en hueso al 72 %, dentro del envoltorio del botón y con `aria-hidden`, sugiere «Pasa el cursor» o «Toca para revelar» según el dispositivo y desaparece en la primera interacción. El filtro líquido late en bucle durante 2,8 s sobre «Convertimos tus ideas en…» mientras dura la interacción; la revelación es «realidades» en minúsculas y llega 1 s después del inicio del agua, momento en que el párrafo superior gana énfasis. Debajo se muestra un recorrido de línea con cuatro nodos de ejemplo, dibujado en cuanto el bloque entra en viewport, sin divisor ni nota visible y con etiqueta accesible de datos pendientes de validar.
- El rail lateral enumera Inicio, Enfoque, Misión, Disciplinas y Proceso; a ≤1024 px los títulos se ocultan y a ≤760 px el rail se oculta por completo. Cinco marcadores viven sobre la línea en `0/25/50/75/100 %`: el primero marca el comienzo con el mismo estado blanco que los demás, la línea es más larga y el progreso arranca en cero y para justo en el nodo del bloque pulsado. En el hero están activos el enlace y el nodo «Inicio», y al volver arriba se reactivan. El activo pasa a hueso con halo azul; en escritorio el enlace correspondiente usa `aria-current="location"`. El bloque de etiquetas baja hasta 12 px del borde inferior para no solapar la línea a 1280 × 720. No se añaden puntos a los títulos.
- Servicios sustituye la línea con nodos por un panel `--sj-color-blue` sobre la sección blanca, con tres trazos SVG sin nodos ni esferas que aparecen al entrar en viewport: «Estrategia, forma y técnica.» en hueso, lede en tinta y CTA blanco «Ver servicios» con flecha diagonal.
 Al hover o foco, el botón pasa a fondo tinta, texto hueso, kicker azul claro y flecha hueso. No se usa numeral `08`, círculo ni el listado de ocho disciplinas.
- La página de Servicios abre directamente en el panel azul con el `h1` «Ocho maneras de conectar.», con «Ocho» en hueso y «maneras de conectar.» en tinta, recorta el padding inferior azul a 24–40 px y compensa el sobrante con un `margin-bottom` negativo sin mover las tarjetas. Sigue con un bloque hueso «Cómo se conecta.» cuyo eyebrow dice «Una sola línea que lo conecta todo» y cuya lede «Estrategia, forma y técnica en una misma línea.» va sobre `--sj-color-blue` con texto blanco de 24 px y «línea» en tinta. El bloque dibuja una línea azul de 2 px con tres estaciones —Pensar, Crear y Conectar— y ocho enlaces reales a las tarjetas; hover, foco y estado activo rellenan solo el enlace apuntado con `--sj-color-blue-deep` de izquierda a derecha y texto blanco hueso; la estación correspondiente marca su nodo con `.is-active`, pero no añade fondo `::before` ni cambia el color de título, texto o índice, sin stock, cifras ni carruseles. El rail usa tres nodos sin índices —Servicios, Conexión y Contacto— en `0/50/100 %`, con «Servicios» activo arriba.
- El proceso mantiene el título fijo a la izquierda, resalta «Una dirección.» en azul con texto tinta y el paso activo pasa a fondo blanco con texto tinta; no hay numeraciones en los pasos. Las etiquetas de misión, servicios y proceso tampoco llevan índices.

### Proyectos (maqueta local)

- El hero es un manifiesto tipográfico con el `h1` «Pensar. Crear. Conectar.», la nota «Del criterio a la prueba. Cinco trabajos de maqueta.» y la etiqueta «Datos ficticios de maqueta». Tres palabras se revelan con `clip-path` y siguen al puntero mediante `--sj-pointer-x`; sin conector, nodos ni miniaturas. El hero queda fijado y la lista asciende sobre él; el manifiesto se desvanece y desplaza con `--sj-proyectos-exit`, calculado desde la posición de `#proyectos-lista`. Con movimiento reducido quedan completas, quietas, sin recorte y con el hero estático.
- La lista contrasta con el hero y el cierre oscuros: fondo hueso, nombres gris oscuro que pasan a tinta al activarse, numeración y etiqueta en azul profundo. La imagen activa queda al 25 % de opacidad detrás del texto para mantenerlo legible.

### Formularios

- Contacto y presupuesto comparten escenario tinta y panel transparente; en ambos el campo es transparente con una sola línea inferior y no hay cajones ni radios.
- Sin `label` visible: el `placeholder` en mayúsculas indica cada campo y el `label` `.sj-sr-only` solo existe para lectores de pantalla.
- Sin título dentro del panel: la sección y el `form` se nombran con `aria-label`.
- Error en coral con texto claro; éxito en azul.
- Foco visible y mensajes con `aria-live`.
- Contacto: escenario tinta sin listado lateral, fase ni línea azul sobre el formulario; el `h1` se forma letra a letra con `sj-letter-drop` y resalta «línea de conexión» con fondo azul, texto tinta y subrayado de 2 px que se dibuja de izquierda a derecha; el panel es transparente, las líneas y placeholders son blancos y el texto escrito va en blanco con peso `400`.
- Presupuesto: mismo escenario tinta, panel transparente, título de letras que caen y texto blanco con peso `400` que contacto; resalta «conexión» con el mismo fondo azul, texto tinta y subrayado animado; conserva su subtítulo lateral con la lista a 8 px.
- El subrayado de ambos heroes queda dibujado al cargar con `prefers-reduced-motion`, sin animación.
- Ninguno de los dos usa fases, pasos ni contadores.
- El input y el select comparten familia, tamaño, peso e interlineado; las opciones conservan familia y peso y usan `15px` para leerse, con fondo blanco y texto tinta.
- Los mensajes de error reservan su hueco desde el inicio con `.sj-form__error` de altura fija de 40 px, sin desplazar los campos al validar.
- Las letras caen con retrasos y desplazamientos laterales discretos, solo con `transform` y sin `opacity`, para mantener el contraste AA; el movimiento reducido desactiva títulos y mensajes.

### Modales

- `<dialog>` nativo, fondo `--sj-color-ink-2`, borde `--sj-color-line`, radio 20 px.
- Título display, cierre visible, ESC y retorno de foco.
- En móvil, ocupan el ancho disponible con márgenes de 16 px.

## Logo

- **Sobre oscuro:** `logo-sjproline-dark.png` (wordmark claro).
- **Sobre claro:** `logo-sjproline-light.png` (wordmark azul).
- **Cabecera:** `logo-contraste-claro.png` sobre oscuro y `logo-contraste-oscuro.png` sobre claro; se alternan con la detección por zonas, sin sombra.
- **Monograma:** `monogram-sj.png` para favicon, avatares y piezas pequeñas.
- **En Nosotros:** el cierre decorativo del lead usa `monogram-sj.png` (`623 × 623`, `alt=""`, `aria-hidden="true"` y `filter: brightness(0)`), centrado con el bloque final de keywords. `logo-contraste-oscuro.png` solo se usa en la cabecera sobre fondo claro.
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
- Sin parallax de fondos y sin carruseles automáticos. La lista de Proyectos asciende sobre el hero fijado y lo desvanece; es un relevo de contenido, no un fondo animado.
- La intro de la home es una excepción controlada: cortina y logo partido
  accionados por scroll, con salida por scroll y fallback estático.
- Debajo de la cortina va el vídeo de marca, silenciado, en bucle, con
  `playsinline`, `preload="none"` y póster estático como respaldo. Arranca en
  el primer scroll, cuando empieza la apertura.
- En Proyectos, el hero queda fijado con `position: sticky`, la lista asciende sobre él y el manifiesto se desvanece y desplaza con `--sj-proyectos-exit`; el progreso depende de la posición de `#proyectos-lista` y con movimiento reducido el hero vuelve a `position: static`, sin transformación y con opacidad `1`.
- En Nosotros, el hero dibuja su línea de fondo en 2,6 s desde arriba sin caja visible ni respuesta al hover del acento. El lead desvanece el resto de palabras, apila las tres keywords centradas en Y, mantiene una pausa y revela el monograma al final; el párrafo de criterio de la misión se lee antes del botón desde el inicio con un gap de 24–40 px, la pista de hover se desvanece al interactuar y el filtro SVG late en bucle durante 2,8 s sobre la frase inicial; «realidades» aparece 1 s después al hover, foco o clic y el párrafo superior gana énfasis. La línea de cifras se dibuja en cuanto el bloque entra en viewport, la lede de servicios destaca sobre tarjeta blanca con borde azul profundo y el CTA invierte sus colores y desplaza la flecha diagonal al interactuar. Los botones finales también invierten su contraste al hover o foco.
- `prefers-reduced-motion`: desactivar transformaciones, animaciones no esenciales,
  el morph y el vídeo de portada; se muestra el póster y los textos completos.

## Do / Don't

| Do | Don't |
|---|---|
| Usar la línea azul como hilo visual | Llenar la pantalla de líneas |
| Dejar aire y jerarquía | Saturar con tarjetas y badges |
| Texto concreto y verificable | Promesas genéricas |
| Coral en un solo acento | Coral como fondo dominante |
| Fotos reales | Stock genérico |
| Contraste AA | Azul pequeño sobre tinta |
