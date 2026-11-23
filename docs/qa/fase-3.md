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
- [x] Rail lateral con tres nodos y sin índices: Inicio, Servicios y Contacto.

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
- [ ] Revisado por el usuario.
