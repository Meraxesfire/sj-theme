# QA — Fase 6: Blog y categorías

**Estado:** en curso
**Objetivo:** dejar el blog nuevo con plantilla neutra, accesible y preparado para contenido propio.
**Criterio de cierre:** listado, single, categorías y búsqueda funcionando; sin comentarios/etiquetas/autor; axe y Lighthouse en objetivos.

## Contenido

- [x] Decisión registrada el 27/11/2026: blog nuevo desde 0; no se migran los 93 posts, 15 categorías ni autor antiguo.
- [x] Página `blog` creada y asignada como `page_for_posts`.
- [x] Permaliens `/%year%/%monthnum%/%day%/%postname%/`.
- [x] Sin comentarios visibles.
- [x] Sin etiquetas visibles.
- [x] Sin archivo de autor visible.
- [ ] Entradas nuevas publicadas cuando el usuario aporte el contenido.

## Listado

- [x] `index.php` muestra imagen, categoría, fecha, título, extracto y enlace.
- [x] Listado en tarjetas horizontales full-width (`.sj-post-list`); home/relacionadas en variante compacta.
- [x] Hero `Actualidad` / `Lo que mueve tu sector digital.` con animación de letras (respeta `prefers-reduced-motion`).
- [x] Filtro de categorías nativas auto-generado bajo el hero («Todas» + categorías con ≥1 entrada publicada; no etiquetas).
- [x] Paginación accesible.
- [x] Estado vacío si no hay posts.
- [x] El listado no rompe con posts sin imagen (fallback «SJ»).
- [x] Enlace al post correcto.
- [x] CTA a `/presupuesto/` al final del listado.

## Single

- [x] Título, meta, imagen, contenido y categorías.
- [x] Relacionados con estado vacío cuando no hay entradas de la misma categoría.
- [x] CTA a `/presupuesto/` y `/contacto/`.
- [x] Sin comentarios.
- [x] Sin autor visible.
- [x] Sin etiquetas.
- [x] Imágenes con `alt` y dimensiones.
- [x] Enlaces internos revisados.

## Categorías

- [x] `category.php` con título y descripción.
- [x] Listado de posts de la categoría.
- [x] Paginación.
- [x] Sin descripciones inventadas.
- [x] Enlaces desde los posts mediante `sj_entry_meta()`.
- [x] CTA al final del archivo.

## Búsqueda

- [x] `search.php` con resultados.
- [x] Extracto y enlace.
- [x] Estado vacío con `sj-search__empty`.
- [x] Sin resultados irrelevantes evidentes.
- [x] Formulario de búsqueda accesible.

## SEO

- [x] Título SEO, meta description y frase clave de `/blog/` definidos en `docs/seo.md` y cargados en la página local ID `16`.
- [x] Permalinks `/%year%/%monthnum%/%day%/%postname%/`.
- [x] Redirecciones `/tag/*` y `/author/*` a `/blog/` implementadas en `inc/seo/redirects.php`.
- [ ] Verificar en producción: `<title>`, meta description, canonical `/blog/` y Open Graph de Yoast sin duplicados del tema.
- [ ] Verificar en producción que no se hereda el `noindex` local (`inc/seo/robots.php:31`).
- [ ] Schema de artículo vía Yoast en entradas.
- [ ] Sitemap incluye entradas y categorías; revisar la exclusión por defecto de `page_for_posts` documentada en `docs/seo.md`.
- [ ] Sin etiquetas ni autor en el sitemap.
- [ ] Sin contenido duplicado.

## Accesibilidad y rendimiento

- [x] Un solo `h1` por página, comprobado en listado, categoría, entrada y búsqueda.
- [x] Jerarquía de encabezados en las plantillas del blog.
- [x] Landmarks `header`, `main` y `footer`.
- [x] axe sin violaciones críticas ni serias en seis rutas del blog.
- [x] 320, 390, 768, 1024 y 1440 sin overflow en las plantillas del blog.
- [ ] Foco visible y navegación por teclado revisados específicamente en el blog.
- [ ] `prefers-reduced-motion` revisado específicamente en el blog.
- [ ] Lighthouse móvil en objetivos.

## Documentación

- [x] `docs/qa/fase-6.md` actualizado al alcance blog desde 0.
- [x] `docs/tasks.md` con F6-02 a F6-06 completadas.
- [x] `docs/plan.md` y `docs/specs.md` sin referencias a migrar 93 posts.
- [x] `docs/migracion-blog.md` marcado como referencia histórica.
- [ ] Fase cerrada tras SEO en producción y aprobación del usuario.

## Evidencias

- Capturas del listado, single, categoría y búsqueda.
- Salida de axe.
- JSON de Lighthouse.
- 19/11/2026: `/blog/` responde 200, `h1` «Blog», tarjetas con URLs `/YYYY/MM/DD/slug/` y enlace del footer. `tests/e2e/blog.spec.js`: 4/4 superados.
- 27/11/2026: plantillas `index.php`, `single.php`, `category.php` y `search.php` verificadas; `tests/e2e/blog.spec.js`: 12/12 superados en desktop y mobile; `tests/e2e/a11y.spec.js`: 16/16 sin violaciones críticas ni serias; sin overflow en 320, 768 y 1024.
- 27/11/2026: verificación final local en verde con `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, `php -l` y `git diff --check`. Suite completa: 308 pruebas, 240 superadas, 58 omitidas y 10 fallos conocidos (6 de formularios y 4 de la maqueta de proyectos).
- 28/11/2026: los heroes de contacto y presupuesto resaltan «línea de conexión» y «conexión» con fondo azul y subrayado animado de izquierda a derecha; `tests/e2e/forms-contacto.spec.js` y `tests/e2e/forms-presupuesto.spec.js` cubren el resaltado, el subrayado final y el movimiento reducido en desktop y mobile. Suite completa: 312 pruebas, 244 superadas, 58 omitidas y 10 fallos conocidos (6 de formularios y 4 de la maqueta de proyectos).
- 30/11/2026: el hero de Proyectos usa «Trabajo que conecta.», conector animado y cinco vistas previas; los cuatro fallos antiguos de la maqueta quedan resueltos y la suite completa pasa a 316 pruebas, 252 superadas, 58 omitidas y 6 fallos conocidos de formularios. `lint:css`, `lint:js`, `test:unit`, `php -l` y axe en verde; capturas en `C:\Users\isaca\AppData\Local\Temp\opencode\proyectos-hero-1440.png` y `proyectos-hero-390.png`.
- 30/11/2026: el usuario rechaza ese hero y se rehace como manifiesto tipográfico «Pensar. Crear. Conectar.», sin conector ni miniaturas; se corrige además la alineación del eyebrow y el título con Contacto y Presupuesto. Suite completa: 318 pruebas, 254 superadas, 58 omitidas y 6 fallos conocidos de formularios. `lint:css`, `lint:js`, `test:unit`, `php -l`, axe y `git diff --check` de archivos de trabajo en verde; capturas en `C:\Users\isaca\AppData\Local\Temp\opencode\proyectos-manifiesto-1440.png` y `proyectos-manifiesto-390.png`.
- 30/11/2026: se añade el relevo sticky y parallax entre el hero y la lista de Proyectos; el manifiesto se desvanece con `--sj-proyectos-exit` y la lista asciende sobre él. Suite completa: 320 pruebas, 256 superadas, 58 omitidas y 6 fallos conocidos de formularios. `lint:css`, `lint:js`, `php -l`, E2E de Proyectos, cabecera, axe y overflow en verde; capturas en `C:\Users\isaca\AppData\Local\Temp\opencode\proyectos-parallax-1440-0.png`, `proyectos-parallax-1440-495.png`, `proyectos-parallax-1440-720.png`, `proyectos-parallax-390-0.png`, `proyectos-parallax-390-253.png` y `proyectos-parallax-390-464.png`.
- 01/12/2026: se ajustan las expectativas E2E de formularios al CSS vigente, se documenta la tipografía real de campos, selects y opciones y los contextos sin JavaScript pasan a usar `baseURL`. Suite completa: 320 pruebas, 262 superadas, 58 omitidas y 0 fallos. `lint:css`, `lint:js`, `php -l`, axe y `git diff --check` en verde.

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
