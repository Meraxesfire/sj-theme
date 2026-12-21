# Plan de ejecución — sjproline.com v1

## Resumen

| Fase | Nombre | Estado | Depende de |
|---|---|---|---|
| Previa | Decisiones, inventario y documentación | Completada | — |
| 0 | Fundaciones y esqueleto del tema | Completada técnicamente | Previa |
| 1 | Home | Completada en local | 0 |
| 2 | Nosotros | Completada en local; solo F2-04 pendiente de producción | 0 |
| 3 | Servicios | Completada en local; F3-05 y Lighthouse de producción pendientes | 0 |
| 5 | Contacto y presupuesto | Adelantada en local: landing y formularios funcionando; modal global y SMTP de producción pendientes | 0 |
| 4 | Proyectos (CPT + rejilla + modal) | Implementado; CPT y proyectos cargados en producción, queda QA visual final | 0 |
| 6 | Blog y categorías | Plantillas neutras implementadas en local; contenido desde 0 pendiente | 0 |
| 7 | Migración, SEO, QA y lanzamiento | Pendiente; legales publicadas en producción con plantilla, títulos y acordeón verificados; queda QA final y SMTP | 1–6 |

**Revisión documental 25/11/2026:** fases 0–3 cerradas en local, con home, Nosotros y Servicios aprobados por el usuario. La Fase 5 se ha adelantado: `/contacto/` y `/presupuesto/` funcionan en local con tres destinatarios, MailHog y axe limpio. Última verificación: 248 pruebas E2E (199 superadas y 49 omitidas) tras las letras que caen, el formulario limpio y la corrección final de contacto —sin fases ni línea azul, con panel transparente y texto blanco con peso `400`—, el mismo formato en presupuesto con su lista lateral, los huecos de error reservados y «Desarrollo web/app» en home y Servicios, con `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` en verde. Siguen pendientes F2-04 y F3-05 —Yoast y Lighthouse en producción—, F5-02 (modal global), F5-09/F5-10 en producción, la Fase 4 definitiva y todo despliegue en cdmon. Hay un commit previo (`c73243d`) de fases 0–3 y otro (`5d62063`) que actualizó blog, formularios, proyectos y documentación; el trabajo actual de Proyectos y guías sigue sin commitear.

## Fase Previa — Decisiones, inventario y documentación

**Objetivo:** cerrar el alcance y dejar la base documental y de marca.

**Entregables:**

- Inventario histórico de la web actual (93 posts, 27 páginas, 15 categorías, 17 etiquetas usadas, 1 autor, 552 medios).
- Decisiones cerradas: CPT `proyecto`; rejilla + modal; cabecera sticky con CTA; 19 redirecciones; sin GA4; blog en footer; sin comentarios/etiquetas/autor; blog nuevo desde 0 sin migrar posts.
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

**Estado 25/11/2026:** `prototype/proyectos.html` y la maqueta local de `page-proyectos.php` muestran una lista con foco por scroll y un modal horizontal con cinco SVG ficticios marcados como maqueta. La plantilla, los datos estáticos, el CSS y el JS ya viven en el tema y la página `/proyectos/` existe en local; no hay CPT, campos ni datos reales, así que la Fase 4 definitiva sigue pendiente hasta que el usuario aporte el contenido.

**Avance 26/11/2026:** la maqueta del tema añade un rail Inicio/Lista/Contacto y un cierre compacto con botón naranja hacia `/contacto/`. La lista invierte el contraste con fondo hueso, texto tinta y acentos azules, manteniendo el hero y cierre oscuros; la imagen activa queda atenuada detrás del texto. El espacio del cierre permite centrar el último nombre; los enlaces y nodos usan las anclas de las secciones. Pendiente de revisión del usuario y no sustituye los entregables definitivos.

La maqueta simplifica el modal: título y flechas alineados, sin contador visible ni líneas o nota al pie, tarjeta sin borde ni radio, fondo translúcido y cierre azul sin círculo. La navegación entre diapositivas es suave, salvo con movimiento reducido. La rueda vertical cambia de diapositiva; el contenido se compacta para evitar scroll vertical en tamaños habituales, manteniéndolo como alternativa cuando excepcionalmente no cabe. Pendiente de revisión visual y QA de fase.

La maqueta alinea el comienzo de sus textos con Contacto y Presupuesto; en las tres páginas la cabecera de escritorio compacta antes de que el primer texto alcance su borde inferior.

**Avance 30/11/2026:** el hero de Proyectos se rehace como manifiesto tipográfico «Pensar. Crear. Conectar.» tras rechazar el usuario el conector y las miniaturas. Tres palabras se revelan con `clip-path` y siguen al puntero con `--sj-pointer-x`; sin JS y con movimiento reducido quedan completas y quietas. La lista asciende sobre el hero con un relevo sticky y parallax, y el manifiesto se desvanece según `--sj-proyectos-exit`; con movimiento reducido el hero queda estático y visible. E2E, axe, linters y suite completa en verde; revisión visual aprobada por el usuario el 30/11/2026. Los 6 fallos históricos de tipografía de formularios se cerraron el 01/12/2026 ajustando expectativas al CSS vigente.

**Estado 20/12/2026:** CPT, campos, listado, paginación y modales implementados en el tema. El usuario confirmó que el sistema de subida está instaurado, todos los proyectos están subidos y hay 4 páginas publicadas en `/proyectos/`. Queda el QA visual final en producción. Los datos vienen del Excel de snippets de SEO, no del prototipo con nombres ficticios.

**Entregables:**

- CPT `proyecto` privado e interno del tema, sin single ni archivo público (`inc/proyectos/cpt.php`).
- Meta box con título, imagen destacada, orden (`menu_order`) y las diapositivas 2 y 3 con texto e imagen (`inc/proyectos/admin.php`).
- Normalización de datos y fallback de imagen en `inc/proyectos/render.php`.
- Listado de 6 proyectos por página con `?proyectos_pagina=N` en `/proyectos/`.
- Modales `<dialog>` de tres diapositivas: portada, punto de partida y resultado, con contenido visible sin JS.
- Guía operativa en `wp-content/themes/sj-theme/GUIA-USUARIO.md` y en `docs/guia-editor.md`.

**Criterio de cierre:**

- Crear, editar y publicar proyectos funciona en wp-admin.
- El listado paginado y los modales funcionan con teclado, ESC y sin JS.
- Sin datos de maqueta ni URLs públicas de clientes.
- axe sin críticos ni serios.
- QA visual final en producción.

## Fase 5 — Contacto y presupuesto

**Objetivo:** captar solicitudes cualificadas con formularios propios.

**Estado 25/11/2026:** fase adelantada respecto a Proyectos. Las dos landing pages y sus formularios funcionan en local con envío real a MailHog, validación servidor, nonce, honeypot, trampa de tiempo, límite de frecuencia, respaldo sin JS y estados `aria-live`. Quedan pendientes el modal global (`F5-02`) y el SMTP real de producción (`F5-09`/`F5-10`).

**Entregables:**

- Formulario de contacto en `/contacto/` con plantilla `page-contacto.php` y parte `template-parts/forms/contacto.php`.
- Landing `/presupuesto/` con plantilla `page-presupuesto.php` y parte `template-parts/forms/presupuesto.php`.
- Rediseño propio de ambas landings con letras que caen desde arriba, formulario limpio y alternativa estática con movimiento reducido; la frase de conexión se resalta con fondo azul y subrayado animado de izquierda a derecha, visible sin movimiento; sin fases en ninguno y con contacto sin listado lateral ni línea azul sobre el formulario.
- Modal global de presupuesto pendiente; mientras tanto, el CTA de cabecera y los CTAs internos enlazan con `/presupuesto/`.
- Validación servidor, nonce, honeypot, trampa de tiempo y límite de frecuencia por IP+email.
- Envío de ambos formularios a `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`, configurables en `contact_emails` y `budget_emails`.
- `Reply-To`, asunto `[Web]`, estados de éxito/error con `aria-live`.
- Email de notificación HTML con identidad SJ (logo, campos, mensaje) + alternativa texto plano; mismo formato para contacto y presupuesto.
- SMTP local documentado y probado con MailHog; SMTP de producción pendiente.

**Criterio de cierre:**

- Ambos formularios envían correo real en producción.
- Funcionan sin JS y con JS.
- Errores y éxitos accesibles.
- No se guardan datos en la base de datos.
- El modal global se abre desde el CTA y los CTAs de la web, con `/presupuesto/` como respaldo.

## Fase 6 — Blog y categorías

**Objetivo:** dejar el blog nuevo con una plantilla neutra, accesible y preparada para contenido propio.

**Entregables:**

- `index.php` con hero (`Actualidad` / `Lo que mueve tu sector digital.`), filtro de categorías nativas y listado en tarjetas horizontales a ancho completo.
- `single.php` con contenido, meta, categorías, relacionados y CTA.
- `category.php` con mismo hero/filtro, categoría activa y descripción.
- `search.php` con resultados y estado vacío.
- Sin comentarios, etiquetas ni autor.
- Enlace al blog desde el footer; la home no muestra posts.

**Criterio de cierre:**

- Listado, entradas, categorías y búsqueda funcionan con las URLs previstas.
- El contenido del blog se crea desde 0; no se migran los 93 posts antiguos.
- Sin comentarios/etiquetas/autor.
- axe y Lighthouse en objetivos.

## Fase 7 — Migración, SEO, QA y lanzamiento

**Objetivo:** migrar el contenido, cerrar el SEO técnico y publicar.

**Entregables:**

- Plantilla común «Páginas legales» implementada y publicada en producción el 27/11/2026 en `/aviso-legal/`, `/politica-de-privacidad/` y `/politica-de-cookies/`, con títulos corregidos, contenido real y acordeón H2 verificado; queda el QA final de Fase 7.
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
- Las tres páginas legales usan la plantilla común y contienen textos reales revisados y actualizados.
- Backup y rollback documentados.

## Dependencias críticas

- El CPT y los campos deben estar cerrados antes de la rejilla y los modales.
- La cabecera con CTA a `/presupuesto/` debe estar antes de la home; el modal global sigue pendiente dentro de la Fase 5, adelantada antes que Fase 4. El CPT de Proyectos ya está cerrado e implementado.
- La migración del blog debe hacerse con el tema y los permalinks ya configurados.
- Las redirecciones se activan al final, después de verificar las URLs nuevas.
- El SMTP debe probarse antes del lanzamiento.

## Hitos

1. **Hito 0:** WordPress local + tema activo + documentación base.
2. **Hito 1:** Home, Nosotros y Servicios publicables.
3. **Hito 2:** Formularios de contacto y presupuesto funcionando en local; Proyectos con CPT y datos reales cargados en producción.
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
| Proyectos incompletos | Campos fijos, imagen de sustitución y validación en admin; datos reales ya cargados |
