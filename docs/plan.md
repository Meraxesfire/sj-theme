# Plan de ejecución — sjproline.com v1

## Resumen

| Fase | Nombre | Estado | Depende de |
|---|---|---|---|
| Previa | Decisiones, inventario y documentación | Completada | — |
| 0 | Fundaciones y esqueleto del tema | Completada técnicamente | Previa |
| 1 | Home | Completada en local | 0 |
| 2 | Nosotros | Completada en local; solo F2-04 pendiente de producción | 0 |
| 3 | Servicios | Completada en local; F3-05 y Lighthouse de producción pendientes | 0 |
| 4 | Proyectos (CPT + rejilla + modal) | Pendiente | 0 |
| 5 | Contacto y presupuesto | Pendiente | 0 |
| 6 | Blog y categorías | Pendiente; F6-01 avanzado en local | 0 |
| 7 | Migración, SEO, QA y lanzamiento | Pendiente | 1–6 |

**Revisión documental 25/11/2026:** fases 0–3 cerradas en local, con home, Nosotros y Servicios aprobados por el usuario. Última verificación: 208 pruebas E2E (159 superadas y 49 omitidas), linters, PHP y `git diff --check` en verde. Siguen pendientes F2-04 y F3-05 —Yoast y Lighthouse en producción—, las fases 4–7 y todo despliegue en cdmon. Sin commit ni publicación.

## Fase Previa — Decisiones, inventario y documentación

**Objetivo:** cerrar el alcance y dejar la base documental y de marca.

**Entregables:**

- Inventario de la web actual (93 posts, 27 páginas, 15 categorías, 17 etiquetas usadas, 1 autor, 552 medios).
- Decisiones cerradas: solo se migran posts; CPT `proyecto`; rejilla + modal; cabecera sticky con CTA; 19 redirecciones; sin GA4; blog en footer; sin comentarios/etiquetas/autor.
- Manual de marca en oscuro y PDF de 24 páginas.
- `AGENTS.md`, `GUIA-DEL-TEMA.md` y `docs/*`.

**Criterio de cierre:** documentación revisada y aprobada por el usuario.

## Fase 0 — Fundaciones y esqueleto del tema

**Objetivo:** tener WordPress local, el tema activo y la base visual y técnica.

**Entregables:**

- `docker-compose.yml` con WordPress, MariaDB y WP-CLI.
- `package.json` con linters, Playwright, axe y Lighthouse.
- `wp-content/themes/sj-theme/` con `style.css`, `functions.php`, `theme.json`, `index.php`, `header.php`, `footer.php`, `404.php`, `search.php`.
- Tokens de marca, tipografía autoalojada, reset, layout, utilidades, botones, formularios base.
- Menús `primary` y `footer`; custom logo; soporte de `title-tag`, `post-thumbnails`, `html5`, `responsive-embeds`, `editor-styles`, `align-wide`.
- Skip link, landmarks, foco visible, `prefers-reduced-motion`.
- Página de ajustes del tema para opciones globales.

**Criterio de cierre:**

- `docker compose up -d` levanta el sitio.
- El tema se activa sin errores.
- Home mínima, 404 y búsqueda renderizan.
- Menú y footer funcionan con teclado y sin JS.
- Lighthouse base documentado.

## Fase 1 — Home

**Objetivo:** construir la página de inicio completa y convertirla en la carta de presentación.

**Entregables:**

- Intro animada con vídeo de marca oscurecido, título y logo visibles, efecto de línea y CTA en cabecera.
- Bloques de servicios (8): tarjetas azules sin numeración con línea de conexión al interactuar.
- Sin bloque de proyectos destacados en la home; la página de proyectos sigue en Fase 4.
- Proceso en 4 bandas verticales a ancho completo sobre fondo hueso y recorrido ligado al scroll.
- Prueba social real.
- Sin bloque de últimos posts en la home; Blog solo se enlaza desde el footer y `template-parts/home/posts.php` no se carga.
- CTA final.
- SEO on-page y schema Organization/WebSite vía Yoast.

**Criterio de cierre:**

- Composición validada en 390, 768 y 1440.
- Sin overflow en 320.
- axe sin críticos ni serios.
- Lighthouse móvil en objetivos.

## Fase 2 — Nosotros

**Objetivo:** explicar quién es SJProline y por qué confiar.

**Entregables:**

- `page-nosotros.php` con hero, enfoque, misión, servicios, proceso y CTA; sin bloque de equipo.
- Contenido real tomado de la web actual; sin cifras ni testimonios inventados.
- Cabecera con umbral declarativo: portada 2 viewports, Nosotros 1, Servicios al desaparecer la franja tinta de 64 px del nav y genéricas/legales 0,25; a ≤1024 px sigue compacta desde el inicio.
- Rail lateral con «Enfoque» y CTA único a `/servicios/`; se retira el enlace a proyectos de esta página.
- Prototipo `prototype/nosotros.html` con dirección visual Awwwards para aprobación.

**Criterio de cierre:** contenido aprobado, responsive y accesible en local; F2-04 queda para producción (Yoast y Lighthouse).

## Fase 3 — Servicios

**Objetivo:** explicar los 8 servicios y facilitar la solicitud de presupuesto.

**Entregables:**

- Página `/servicios/` con tres bloques visuales: título único, ocho cuadros irregulares solapados y CTA final.
- Anclas: `#marketing-digital`, `#branding`, `#social-media`, `#creatividad`, `#seo`, `#sem`, `#diseno-web`, `#consultoria`.
- Cada servicio muestra título y un «Saber más» que abre un modal con descripción, tres entregables y CTA a `/presupuesto/`.
- Rail lateral con tres nodos y sin índices, como en Nosotros.
- Enlaces desde la home y el footer; Blog solo aparece como enlace en el footer.
- SEO on-page por servicio en producción.

**Criterio de cierre:** contenido aprobado, anclas funcionales, responsive y accesible en local; SEO y Lighthouse de producción pendientes.

## Fase 4 — Proyectos

**Objetivo:** mostrar los trabajos reales sin exponer URLs de clientes.

**Entregables:**

- CPT `proyecto` privado.
- Campos en `inc/proyectos/campos.php`.
- Admin con meta boxes generados desde la misma lista.
- Ajustes para activar/desactivar campos opcionales.
- Rejilla responsive en `/proyectos/`.
- Modales `<dialog>` con título, necesidad, media, gráfico, logo y enlace externo opcional.
- Orden por campo `orden`.
- Fallback sin JS.

**Criterio de cierre:**

- Crear, editar y publicar proyectos funciona.
- La rejilla y los modales funcionan con teclado, ESC y sin JS.
- Los campos opcionales se activan desde ajustes.
- axe sin críticos ni serios.

## Fase 5 — Contacto y presupuesto

**Objetivo:** captar solicitudes cualificadas con formularios propios.

**Entregables:**

- Formulario de contacto en `/contacto/`.
- Modal global de presupuesto y landing `/presupuesto/`.
- Validación servidor, nonce, honeypot, trampa de tiempo y límite de frecuencia.
- Envío a `info@sjproline.com` y `julio.cacela@sjproline.com`.
- `Reply-To`, asunto `[Web]`, estados de éxito/error con `aria-live`.
- SMTP documentado y probado.

**Criterio de cierre:**

- Ambos formularios envían correo real.
- Funcionan sin JS y con JS.
- Errores y éxitos accesibles.
- No se guardan datos en la base de datos.

## Fase 6 — Blog y categorías

**Objetivo:** conservar el blog y su SEO con una plantilla neutra.

**Entregables:**

- `home.php`/`index.php` con listado, paginación y extractos.
- `single.php` con contenido, meta, categorías, relacionados y CTA.
- `category.php` con título y descripción.
- `search.php` con resultados y estado vacío.
- Sin comentarios, etiquetas ni autor.
- Enlace al blog desde el footer; la home no muestra posts.

**Criterio de cierre:**

- 93 posts visibles con su URL.
- Categorías y búsqueda funcionan.
- Sin comentarios/etiquetas/autor.
- axe y Lighthouse en objetivos.

## Fase 7 — Migración, SEO, QA y lanzamiento

**Objetivo:** migrar el contenido, cerrar el SEO técnico y publicar.

**Entregables:**

- Migración manual: SQL por phpMyAdmin, tema y `wp-content/uploads/` por FTP/FileZilla, sin plugins de migración.
- 93 posts, 15 categorías, autor y metadatos Yoast verificados.
- Imágenes y enlaces `http://` corregidos.
- 19 redirecciones 301 y reglas de etiquetas/autor.
- `robots.txt`, sitemap, canonical, OG y schema revisados.
- GSC verificado con el usuario invitado.
- Backup, despliegue en cdmon, pruebas post-subida.
- QA final de la fase.

**Criterio de cierre:**

- Checklist de `docs/qa/fase-7.md` completo.
- Sin errores 404 no intencionados.
- Sitemap enviado y sin bloqueos.
- Formularios y SMTP funcionando en producción.
- Backup y rollback documentados.

## Dependencias críticas

- El CPT y los campos deben estar cerrados antes de la rejilla y los modales.
- La cabecera con CTA a `/presupuesto/` debe estar antes de la home; el modal global se implementa en Fase 5.
- La migración del blog debe hacerse con el tema y los permalinks ya configurados.
- Las redirecciones se activan al final, después de verificar las URLs nuevas.
- El SMTP debe probarse antes del lanzamiento.

## Hitos

1. **Hito 0:** WordPress local + tema activo + documentación base.
2. **Hito 1:** Home, Nosotros y Servicios publicables.
3. **Hito 2:** Proyectos y formularios funcionando.
4. **Hito 3:** Blog migrado y SEO técnico cerrado.
5. **Hito 4:** Lanzamiento en cdmon con backup y QA final.

## Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Pérdida de metadatos Yoast | Clonar la web completa; verificar 93 posts y metadatos |
| Plugins antiguos rompen el clon | Limpiar plugins y tema después del clonado |
| Imágenes `http://` | Búsqueda/reemplazo y revisión de contenido |
| Hosting sin WP-CLI | Pasos manuales documentados y FTP |
| Redirecciones mal probadas | CSV único y pruebas con `curl`/navegador |
| Formularios sin SMTP | Probar antes del lanzamiento y documentar el fallback |
| Proyectos incompletos | Campos obligatorios y validación en admin |
