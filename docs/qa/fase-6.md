# QA — Fase 6: Blog y categorías

**Estado:** pendiente
**Objetivo:** conservar el blog y su SEO con una plantilla neutra.
**Criterio de cierre:** 93 posts visibles con su URL, categorías y búsqueda funcionando, sin comentarios/etiquetas/autor, axe y Lighthouse en objetivos.

## Contenido

- [ ] 93 posts importados.
- [ ] URLs `/YYYY/MM/DD/slug/` conservadas.
- [ ] 15 categorías.
- [ ] 1 autor.
- [ ] Imagen destacada en los posts migrados.
- [ ] Extracto en los posts migrados.
- [ ] Contenido sin shortcodes de Elementor.
- [ ] Sin comentarios visibles.
- [ ] Sin etiquetas visibles.
- [ ] Sin archivo de autor visible.

## Listado

- [x] `index.php` muestra imagen, categoría, fecha, título, extracto y enlace.
- [x] Paginación accesible.
- [x] Estado vacío si no hay posts.
- [x] El listado no rompe con posts sin imagen.
- [x] Enlace al post correcto.

## Single

- [ ] Título, meta, imagen, contenido y categorías.
- [ ] Relacionados.
- [ ] CTA.
- [ ] Sin comentarios.
- [ ] Sin autor visible.
- [ ] Sin etiquetas.
- [ ] Imágenes con `alt` y dimensiones.
- [ ] Enlaces internos revisados.

## Categorías

- [ ] `category.php` con título y descripción.
- [ ] Listado de posts de la categoría.
- [ ] Paginación.
- [ ] Sin descripciones inventadas.
- [ ] Enlaces desde los posts.

## Búsqueda

- [ ] `search.php` con resultados.
- [ ] Extracto y enlace.
- [ ] Estado vacío.
- [ ] Sin resultados irrelevantes evidentes.
- [ ] Formulario de búsqueda accesible.

## SEO

- [x] Título SEO, meta description y frase clave de `/blog/` definidos en `docs/seo.md` y cargados en la página local ID `16`.
- [x] Permalinks `/%year%/%monthnum%/%day%/%postname%/`.
- [x] Redirecciones `/tag/*` y `/author/*` a `/blog/` implementadas en `inc/seo/redirects.php`.
- [ ] Verificar en producción: `<title>`, meta description, canonical `/blog/` y Open Graph de Yoast sin duplicados del tema.
- [ ] Verificar en producción que no se hereda el `noindex` local (`inc/seo/robots.php:31`).
- [ ] Schema de artículo vía Yoast en entradas.
- [ ] Sitemap incluye posts y categorías; revisar la exclusión por defecto de `page_for_posts` documentada en `docs/seo.md`.
- [ ] Sin etiquetas ni autor en el sitemap.
- [ ] Sin contenido duplicado.

## Accesibilidad y rendimiento

- [ ] Un solo `h1` por página.
- [ ] Jerarquía de encabezados.
- [ ] Landmarks.
- [ ] Foco visible.
- [ ] Teclado.
- [ ] `prefers-reduced-motion`.
- [ ] axe sin críticos ni serios.
- [ ] Lighthouse móvil en objetivos.
- [ ] 390, 768 y 1440 correctos.
- [ ] 320 sin overflow.

## Documentación

- [ ] `docs/qa/fase-6.md` actualizado.
- [ ] `docs/tasks.md` con F6 completadas.
- [ ] `docs/migracion-blog.md` coherente.

## Evidencias

- Capturas del listado, single, categoría y búsqueda.
- Recuento de posts, categorías y autor.
- Salida de axe.
- JSON de Lighthouse.
- Prueba de URLs de 10 posts.
- 19/11/2026: `/blog/` responde 200, `h1` «Blog», tarjetas con URLs `/YYYY/MM/DD/slug/` y enlace del footer. `tests/e2e/blog.spec.js`: 4/4 superados.

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
