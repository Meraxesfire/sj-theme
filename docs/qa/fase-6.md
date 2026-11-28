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
- [x] Paginación accesible.
- [x] Estado vacío si no hay posts.
- [x] El listado no rompe con posts sin imagen.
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

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
