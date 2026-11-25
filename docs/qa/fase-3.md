# QA — Fase 3: Servicios

**Estado:** completada en local; F3-05, rendimiento Lighthouse y SEO de producción pendientes
**Objetivo:** explicar los 8 servicios y facilitar la solicitud de presupuesto.
**Criterio de cierre:** contenido aprobado, anclas funcionales, responsive y accesible.

## Contenido

- [x] Página `/servicios/` con los 8 servicios en ocho cuadros irregulares solapados.
- [x] Anclas:
  - [x] `#marketing-digital`
  - [x] `#branding`
  - [x] `#social-media`
  - [x] `#creatividad`
  - [x] `#seo`
  - [x] `#sem`
  - [x] `#diseno-web`
  - [x] `#consultoria`
- [x] Cada cuadro muestra el título; «Saber más» abre el detalle con descripción, tres entregables y CTA a `/presupuesto/`.
- [x] Enlaces desde las tarjetas de la home y desde el footer.
- [x] Blog solo como enlace del footer; ausente en home y menú principal.
- [x] Copy en español y con la voz de marca.
- [x] Sin promesas ni cifras inventadas.
- [x] Rail lateral con tres nodos y sin índices: Servicios, Conexión y Contacto en `0/50/100 %`, con «Servicios» activo arriba.

## Apertura y conexión — 24/11/2026

- [x] No queda el bloque de título independiente: `template-parts/servicios/intro.php` no se incluye y el panel azul abre con el `h1` «Ocho maneras de conectar.».
- [x] `#servicios-conexion` muestra «Cómo se conecta.», tres estaciones Pensar/Crear/Conectar, ocho enlaces reales y una línea SVG decorativa oculta a lectores de pantalla.
- [x] Los servicios declaran `fase`; hover o foco ilumina el enlace apuntado y marca su estación, sin JS la línea y los ocho enlaces siguen visibles.
- [x] `npx playwright test tests/e2e/page-servicios.spec.js tests/e2e/nosotros.spec.js --workers=2`: 60 pruebas, 45 superadas y 15 omitidas.
- [x] Suite completa: 198 pruebas, 151 superadas y 47 omitidas; linters, PHP y `git diff --check` en verde.

## Correcciones visuales — 24/11/2026

- [x] El `h1` mantiene «Ocho» en hueso y pone «maneras de conectar.» en tinta (`rgb(11, 15, 26)`).
- [x] El padding inferior del panel azul baja a 24–40 px y el cierre se recorta con `margin-bottom` negativo sin alterar las posiciones de las tarjetas; el hueco final es de 114 px a 1440 px, 108 px a 981 px y 24–25 px a 980 px o menos.
- [x] El eyebrow de Conexión dice «Una sola línea que lo conecta todo» y la lede «Estrategia, forma y técnica en una misma línea.» usa fondo `rgb(55, 114, 255)` con texto blanco de 24 px y «línea» en `rgb(11, 15, 26)`, sin violaciones de contraste en axe.
- [x] Hover, foco y estado activo rellenan solo el enlace apuntado; la estación correspondiente marca su nodo con `.is-active`, pero no añade `::before` ni cambia título, texto o índice. En esta corrección un `::before` del enlace rellenaba `rgb(55, 114, 255)` de izquierda a derecha con texto `rgb(11, 15, 26)`, después ajustado a fondo profundo y texto hueso en F3-12; antes el `a:hover` global dejaba las letras en hueso y el fondo no era legible.
- [x] `npx playwright test tests/e2e/page-servicios.spec.js tests/e2e/nosotros.spec.js --workers=2`: 64 pruebas, 48 superadas y 16 omitidas; suite completa con 202 pruebas, 154 superadas y 48 omitidas; `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, PHP y `git diff --check` en verde.

## Ajustes finales — 24/11/2026

- [x] El remate azul baja sin mover las tarjetas: `margin-bottom: calc(-1 * clamp(96px, calc(23vw - 132px), 240px))` en escritorio y `0` a ≤980 px; hueco medido de 114 px a 1440 px, 108 px a 981 px y 24–25 px a 980 px.
- [x] El test de geometría espera `document.fonts.ready` y mide la posición sin transformar de las tarjetas; con `getBoundingClientRect` la rotación y la rejilla móvil daban lecturas erráticas de 34,8 px y 1090 px.
- [x] Hover y foco del mapa son individuales, con relleno `scaleX(0)` → `scaleX(1)` de izquierda a derecha; «línea» usa tinta dentro de la lede.
- [x] Suite completa: 204 pruebas, 156 superadas y 48 omitidas; `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, `php -l`, `git diff --check` en verde.

## Corrección de hover del mapa — 24/11/2026

- [x] Pensar, Crear y Conectar no añaden fondo cuadrado al hover: su `::before` no existe y título, texto e índice conservan `rgb(11, 15, 26)` y `rgb(36, 86, 214)`.
- [x] Solo el enlace apuntado del mapa rellena `rgb(36, 86, 214)` de izquierda a derecha y cambia su texto a `rgb(247, 247, 247)` en hover, foco y activo; el fondo se oscurece respecto a `rgb(55, 114, 255)` para que el blanco tenga contraste.
- [x] Al hacer hover en un enlace dentro de una estación, el texto de la estación no cambia y axe no reporta violaciones críticas ni serias.
- [x] Suite completa: 206 pruebas, 158 superadas y 48 omitidas; `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, `php -l`, `git diff --check` en verde.

## Umbral de cabecera en Servicios — 24/11/2026

- [x] `page-servicios.php` declara `data-header-collapse-target="#servicios-lista"` y `data-header-collapse-edge="top"` además de `data-header-collapse="1"`; `header.js` usa el borde superior del objetivo cuando el borde es `top`.
- [x] A 1440 × 900 el bloque azul empieza en y=64, justo tras la franja tinta del nav; la cabecera sigue completa en `top - 8`, se compacta en `top + 8`, con `.sj-nav` oculta y `.sj-burger` visible.
- [x] No cambian el umbral de dos viewports de portada, el de un viewport de Nosotros, el de `0,25` de plantillas genéricas ni el compacto por ancho en móvil.
- [x] Verificación en `header-compact.spec.js`: 14 pruebas, 8 superadas y 6 omitidas; suite completa con 208 pruebas, 159 superadas y 49 omitidas; `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, `php -l`, `git diff --check` en verde.

## Navegación

- [x] Las anclas llevan al bloque correcto y traen al frente el servicio solicitado.
- [x] La cabecera sticky no tapa el título del bloque al saltar (`scroll-margin-top: 96px`).
- [x] Los enlaces desde la home funcionan.
- [x] Los CTA de detalle y del cierre llevan a `/presupuesto/`.
- [x] «Saber más» abre el modal correspondiente con `aria-haspopup="dialog"` y `aria-controls`.
- [x] Hover, foco y selección por hash elevan el cuadro al frente.

## Responsive

- [x] 390 px sin overflow.
- [x] 768 px correcto.
- [x] 1440 px correcto.
- [x] 320 px sin overflow horizontal.
- [x] 1024 px correcto con las palabras del rail ocultas, como en Nosotros.
- [x] A ≤980 px los cuadros pasan a rejilla y conservan el modal.
- [x] Listas de entregables legibles.
- [x] Sin JavaScript los ocho servicios y su detalle quedan visibles.

## Accesibilidad

- [x] Un solo `h1`.
- [x] Jerarquía de encabezados por servicio.
- [x] Landmarks.
- [x] Foco visible y retorno de foco al cerrar el modal.
- [x] Modal con título accesible, cierre por botón, fondo y ESC.
- [x] Teclado en rail, cuadros y modal.
- [x] `prefers-reduced-motion`.
- [x] axe sin críticos ni serios en `tests/e2e/page-servicios.spec.js`.

## SEO

- [ ] Título y meta description configurados en Yoast en producción.
- [ ] Canonical y Open Graph verificados en producción.
- [ ] Schema de servicios si aplica.
- [x] Enlaces internos descriptivos.
- [x] Sin canibalización con la home: la home resume y `/servicios/` desarrolla entregables.

## Rendimiento

- [ ] Lighthouse móvil en objetivos en producción. Local: rendimiento `0,79` en `/servicios/` y `0,76` en la home de referencia; SEO `0,61` como aviso por `noindex` de desarrollo.
- [x] Sin imágenes innecesarias.
- [x] Sin recursos externos.
- [x] CSS y JS de Servicios se encolan solo en `/servicios/`.

## Documentación

- [x] `docs/qa/fase-3.md` actualizado.
- [x] `docs/tasks.md` con F3 completadas salvo F3-05.
- [x] Contenido aprobado por el usuario el 20/11/2026; dirección visual corregida el 23/11/2026.

## Evidencias

- `npx playwright test tests/e2e/page-servicios.spec.js`: 18 superadas y 4 omitidas en ambos proyectos.
- `npx playwright test --workers=2`: 188 pruebas, 144 superadas y 44 omitidas. `--workers=8` produce falsos fallos de timing en animaciones; `--workers=2` es la ejecución estable.
- Comprobación de ocho capas distintas, solapamiento y distribución vertical en escritorio.
- Verificación de overflow en 320, 390, 768, 1024 y 1440 px incluida en el E2E.
- Salida de axe incluida en el E2E etiquetado `@a11y`.
- Lighthouse local rerun el 23/11/2026: `/` rendimiento `0,77`, SEO `0,61` (aviso); `/servicios/` rendimiento `0,79`, SEO `0,61` (aviso). Rendimiento sigue por debajo de `0,9` y queda para Fase 7. JSON de producción pendiente.

## Firma

- [x] Revisado por desarrollo.
- [x] Revisado por el usuario.
- [x] Fase cerrada en local; F3-05 y Lighthouse de producción permanecen como avisos.
