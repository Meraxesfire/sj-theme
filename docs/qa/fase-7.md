# QA — Fase 7: Migración, SEO, QA y lanzamiento

**Estado:** pendiente
**Objetivo:** migrar el contenido, cerrar el SEO técnico y publicar.
**Criterio de cierre:** checklist completo, sin 404 no intencionados, sitemap enviado, formularios y SMTP funcionando, backup y rollback documentados.

## Migración

- [ ] Backup de la web actual.
- [ ] Exportación SQL y copia de `wp-content/`.
- [ ] WordPress nuevo limpio.
- [ ] Importación completada.
- [ ] 93 posts.
- [ ] 15 categorías.
- [ ] 1 autor.
- [ ] Metadatos Yoast verificados en una muestra.
- [ ] Imágenes destacadas verificadas.
- [ ] URLs de posts conservadas.
- [ ] Páginas antiguas borradas.
- [ ] Menús antiguos borrados.
- [ ] Widgets antiguos borrados.
- [ ] Comentarios borrados.
- [ ] Etiquetas desactivadas o borradas.
- [ ] Autor desactivado.
- [ ] Plugins antiguos borrados.
- [ ] Tema antiguo borrado.
- [ ] Sin shortcodes de Elementor.

## Contenido y medios

- [x] Aviso legal, privacidad y cookies publicadas el 27/11/2026 con la plantilla «Páginas legales» asignada, títulos corregidos y contenido real. Verificado en producción por REST (ids 28, 36 y 40; las tres con `page-legal.php`) y en HTML (`sj-legal__item`: 4, 11 y 8; un `<details open>` por página). Enlaces comprobados en home, contacto y presupuesto.
- [ ] Sin imágenes rotas.
- [ ] Sin enlaces `http://`.
- [ ] Sin enlaces a fichas de cliente antiguas.
- [ ] Medios no usados limpiados.
- [ ] Miniaturas regeneradas.
- [ ] Sin contenido mixto.
- [ ] Sin datos privados de clientes.

## SEO

- [ ] Títulos y meta descriptions.
- [ ] `/blog/` indexable en producción: título `Blog — SJProline`, meta description, canonical `/blog/` y sin `noindex`.
- [ ] Canonical.
- [ ] Open Graph.
- [ ] Schema Organization, WebSite y Article.
- [ ] 19 redirecciones 301 a `/proyectos/`.
- [ ] `/inicio/` → `/`.
- [ ] `/tag/*` → `/blog/`.
- [ ] `/author/*` → `/blog/`.
- [ ] `robots.txt` correcto.
- [ ] `sitemap_index.xml` correcto.
- [ ] Sitemap sin URLs antiguas.
- [ ] GSC verificado.
- [ ] Sitemap enviado a GSC.
- [ ] Sin GA4 en v1.
- [ ] Sin `noindex` en el HTML de producción: confirmar `WP_ENVIRONMENT_TYPE=production` y `blog_public=1` (aviso del agente antes del lanzamiento).

## Formularios y correo

- [ ] Contacto envía a `info@sjproline.com`.
- [ ] Presupuesto envía a `julio.cacela@sjproline.com`.
- [ ] SMTP configurado en producción.
- [ ] `Reply-To` correcto.
- [ ] Asunto `[Web]`.
- [ ] Sin guardar datos en la base de datos.
- [ ] Estados de éxito/error accesibles.
- [ ] Honeypot, tiempo y límite de frecuencia activos.

## Despliegue

- [ ] Backup previo.
- [ ] Tema subido.
- [ ] Tema activo.
- [ ] Permalinks.
- [ ] Menús.
- [ ] Logo y favicon.
- [ ] Páginas creadas.
- [ ] Blog asignado.
- [ ] Yoast configurado.
- [ ] SMTP probado.
- [ ] Redirecciones activas.
- [ ] `robots.txt`.
- [ ] Sitemap.
- [ ] GSC.
- [ ] Caché purgada.
- [ ] `WP_DEBUG` desactivado.
- [ ] `DISALLOW_FILE_EDIT` activo.
- [ ] Backup posterior.

## Pruebas en producción

- [ ] Home.
- [ ] Nosotros.
- [ ] Servicios y anclas.
- [ ] Proyectos y modales.
- [ ] Blog, categorías y búsqueda.
- [ ] Contacto.
- [ ] Presupuesto.
- [x] Legales: tres URLs con acordeón, títulos y enlaces verificados el 27/11/2026.
- [ ] 404.
- [ ] Menú y footer.
- [ ] CTA de presupuesto.
- [ ] 19 redirecciones.
- [ ] 93 posts.
- [ ] Sin 404 no intencionados.
- [ ] Sin errores PHP visibles.
- [ ] Sin contenido mixto.

## Accesibilidad y rendimiento

- [ ] axe sin críticos ni serios.
- [ ] Lighthouse móvil: rendimiento ≥ 90.
- [ ] Lighthouse móvil: accesibilidad ≥ 95.
- [ ] Lighthouse móvil: buenas prácticas ≥ 95.
- [ ] Lighthouse móvil: SEO ≥ 95.
- [ ] LCP < 2.5 s.
- [ ] CLS < 0.1.
- [ ] INP < 200 ms.
- [ ] Sin overflow en 320.
- [ ] Teclado en menús, modales y formularios.
- [ ] `prefers-reduced-motion`.

## Rollback

- [ ] Backup previo identificado.
- [ ] SQL y copia de `wp-content/` guardados.
- [ ] Procedimiento de restauración documentado.
- [ ] Responsable de rollback definido.
- [ ] Criterio de rollback definido.

## Documentación

- [ ] `docs/qa/fase-7.md` actualizado.
- [ ] `docs/tasks.md` con F7 completadas.
- [ ] `docs/deploy.md` actualizado.
- [ ] `docs/migracion-blog.md` actualizado.
- [ ] `docs/seo.md` actualizado.
- [ ] `docs/redirects.csv` actualizado.
- [ ] `GUIA-DEL-TEMA.md` actualizado.
- [ ] `AGENTS.md` sin contradicciones.

## Evidencias

- Verificación REST y HTML de las tres legales (27/11/2026): ids 28, 36 y 40, `page-legal.php`, títulos corregidos y 4/11/8 acordeones con uno abierto por página.
- Capturas de producción.
- JSON de Lighthouse.
- Salida de axe.
- Listado de redirecciones probadas.
- Correos recibidos.
- Backup y rollback documentados.
- Sitemap enviado a GSC.

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
- [ ] Lanzamiento aprobado.
