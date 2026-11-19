# Tareas — sjproline.com v1

Estados: `pending`, `in_progress`, `completed`, `blocked`. Una sola tarea `in_progress` a la vez.

## Fase Previa — Decisiones, inventario y documentación

- [x] **PRE-01** Inventariar la web actual (posts, páginas, categorías, etiquetas, autor, medios).
- [x] **PRE-02** Auditar tema, plugins, Yoast, robots.txt y sitemaps.
- [x] **PRE-03** Cerrar alcance: solo posts, CPT `proyecto`, rejilla + modal, cabecera sticky, 19 redirecciones, sin GA4.
- [x] **PRE-04** Revertir el manual de marca a tema oscuro y ajustar contraste.
- [x] **PRE-05** Regenerar el PDF del manual (24 páginas).
- [x] **PRE-06** Crear `AGENTS.md`, `docs/specs.md`, `docs/plan.md`, `docs/tasks.md`.
- [x] **PRE-07** Documentar el CPT, la migración, el SEO, el despliegue y la guía del editor.
- [x] **PRE-08** Crear el prototipo de `/proyectos/` (rejilla + modal + cabecera responsive).
- [ ] **PRE-09** Revisión final del usuario sobre la documentación, el manual y el prototipo.

## Fase 0 — Fundaciones y esqueleto del tema

- [x] **F0-01** Crear `docker-compose.yml` (WordPress + MariaDB + WP-CLI).
- [x] **F0-02** Crear `package.json` con linters, Playwright, axe y Lighthouse.
- [x] **F0-03** Crear `wp-content/themes/sj-theme/` con archivos mínimos.
- [x] **F0-04** Implementar `functions.php`: soportes, menús, assets, text domain.
- [x] **F0-05** Crear `theme.json` con paleta, tipografía y espaciado del manual.
- [x] **F0-06** Autoalojar fuentes y configurar `font-display: swap`.
- [x] **F0-07** Crear tokens CSS y estilos base.
- [x] **F0-08** Crear `header.php` con logo, menú, CTA y skip link.
- [x] **F0-09** Crear `footer.php` con navegación, blog, legal y contacto.
- [x] **F0-10** Crear `index.php`, `404.php` y `search.php` mínimos.
- [x] **F0-11** Implementar menú móvil accesible.
- [x] **F0-12** Implementar cabecera sticky con estado compacto.
- [x] **F0-13** Crear página de ajustes globales del tema.
- [x] **F0-14** Configurar `robots.txt` de desarrollo y `noindex` en local.
- [x] **F0-15** Verificar 390, 768 y 1440; axe y Lighthouse base.
- [x] **F0-16** Actualizar `docs/qa/fase-0.md` y cerrar la fase.

## Fase 1 — Home

- [ ] **F1-01** Definir la estructura de secciones y el copy aprobado.
- [x] **F1-02** Crear `front-page.php` con el viewport principal y el `h1` accesible.
- [x] **F1-03** Implementar bloque de servicios (8).
- [x] **F1-04** Implementar bloque de proyectos destacados (retirado de la home posteriormente en F1-20).
- [x] **F1-05** Implementar proceso en 4 pasos.
- [x] **F1-06** Implementar prueba social real.
- [x] **F1-07** Implementar últimos 3 posts.
- [x] **F1-08** Implementar CTA final con enlaces a `/presupuesto/` y `/contacto/`; el modal global queda para su fase.
- [ ] **F1-09** Configurar SEO on-page y schema Organization/WebSite.
- [ ] **F1-10** `pending` Ajustada la tipografía móvil de la home y comprobada la intro; pendientes revisión responsive completa, teclado, axe y Lighthouse.
- [ ] **F1-11** Actualizar `docs/qa/fase-1.md` y cerrar la fase.
- [x] **F1-12** Implementar la intro animada de la home (cortina + logo partido) con el vídeo de marca debajo, póster de respaldo, `prefers-reduced-motion` y `h1` accesible.
- [x] **F1-13** `completed` Restaurada la intro con el vídeo como capa inferior; apertura por scroll verificada.
- [ ] **F1-14** `blocked` Contorno azul aplicado a «línea» y pruebas de la intro superadas; pendiente resolver los errores preexistentes de lint CSS y completar la QA de fase.
- [ ] **F1-15** `blocked` Logo corporativo transparente aplicado al título y pruebas de la intro superadas; pendientes lint CSS y QA completa de fase.
- [ ] **F1-16** `blocked` Línea de conexión animada al pasar el cursor, con pruebas de intro y movimiento reducido superadas; pendientes lint CSS y QA completa de fase.
- [ ] **F1-17** `blocked` Línea translúcida con brillo situada detrás del texto; pruebas de intro superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-18** `blocked` Tarjetas azules sin numeración y línea de conexión aplicadas; pruebas de servicios y accesibilidad superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-19** `blocked` Línea y brillo de servicios ajustados a color hueso y pruebas superadas; pendientes lint CSS y QA completa de fase.
- [ ] **F1-20** `blocked` Proyectos retirados de la home y proceso en fondo hueso; pruebas específicas y axe superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-21** `blocked` Recorrido animado aplicado y probado en 390, 768 y 1440 px, sin JS y con movimiento reducido; pendientes lint CSS y QA completa de fase.
- [ ] **F1-22** `blocked` Proceso en bandas a ancho completo, con recorrido sincronizado y pruebas específicas superadas; pendientes lint CSS y QA completa de fase.
- [ ] **F1-23** `blocked` Inversión reversible de bandas implementada; pruebas de recorrido y axe en estados oscuros superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-24** `blocked` Halo circular hueso aplicado a las flechas y pruebas de servicios y axe superadas; pendientes lint CSS y QA completa de fase.
- [ ] **F1-25** `blocked` Halo reducido a 18 px y opacidad 0,6; pruebas específicas superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-26** `blocked` Halo difuminado con aparición suave y retardo; pruebas específicas superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-27** `blocked` Contorno azul aplicado a «conectar» y prueba específica superada; pendientes lint CSS y QA completa de fase.
- [ ] **F1-28** `blocked` Relleno sustituido por línea de conexión al pasar el cursor; pruebas específicas superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-29** `blocked` Pista de apertura visible al cargar y al volver arriba; pruebas de intro y lint JS superados, pendientes lint CSS y QA completa de fase.
- [ ] **F1-30** `blocked` Destello azul en los títulos al completar cada banda; pruebas de proceso y lint JS superados, pendientes lint CSS y QA completa de fase.
- [ ] **F1-31** `blocked` Título ampliado a escala de viewport y línea recuperada sobre el texto; pruebas de intro y lint JS superados, pendientes lint CSS y QA completa de fase.
- [ ] **F1-32** `blocked` Logo ampliado y alineado a la derecha en la intro; pruebas de intro superadas, pendientes lint CSS y QA completa de fase.
- [ ] **F1-33** `blocked` Logo ampliado y separado del margen derecho; prueba de geometría superada, pendientes fallo intermitente de la pista móvil, lint CSS y QA completa de fase.
- [ ] **F1-34** `blocked` Contraste adaptado por zonas; la superficie translúcida se sustituyó en F1-35. Pendientes lint CSS global y QA completa de fase.
- [ ] **F1-35** `blocked` Cabecera transparente y navegación con tipografía display; pruebas de cabecera, geometría y lint de archivos afectados superados. Pendientes contraste visual sobre vídeo y fondos mixtos, lint CSS global y QA completa de fase.
- [ ] **F1-36** `blocked` Logo de cabecera ampliado y sin sombra; pruebas específicas y lint de su CSS superados. Pendientes revisión visual sobre fondos claros y QA completa de fase.
- [ ] **F1-37** `blocked` Logos de contraste alternados según la zona, con pruebas en escritorio y móvil, sin JS y lint de archivos afectados superados. Pendientes revisión visual sobre fondos mixtos y QA completa de fase.
- [ ] **F1-38** `blocked` Resaltado azul y texto tinta en «conecta con tus clientes»; pruebas de intro y lint JS superados. Pendientes lint CSS preexistente y QA completa de fase.
- [ ] **F1-39** `blocked` Logo a la derecha del título ampliado; geometría verificada en nueve tamaños. Pendientes lint CSS preexistente y QA completa de fase.
- [ ] **F1-40** `blocked` Presupuesto retirado del menú local y del respaldo; CTA conservado y pruebas de navegación superadas. Pendientes formulario y modal de Fase 5, QA completa y actualización manual de los menús de otros entornos.
- [ ] **F1-41** `blocked` Cabecera con tamaño compacto uniforme desde el inicio, manteniendo contraste por zonas; pruebas de cabecera e intro y lint de archivos afectados superados. Sustituida por F1-57: ahora el tamaño cambia al terminar la intro de dos viewports. Pendiente QA completa de fase.
- [ ] **F1-42** `blocked` Fondo de la portada y cortina unificados bajo la cabecera transparente; prueba en escritorio y móvil superada. Pendientes lint CSS preexistente, pista móvil intermitente y QA completa.
- [ ] **F1-57** `blocked` Cabecera compacta al terminar la intro de dos viewports en portada: hamburguesa + CTA azul flotante con icono de documento y sombra, barra transparente con contraste por zonas y estado compartido con el compacto por ancho. Sin centinela: `IntersectionObserver` observa `[data-intro]`. `lint:css`, `lint:js`, `php -l`, `header-compact.spec.js` y `smoke.spec.js` superados; actualizadas las pruebas de smoke que asumían `is-light` al desplazarse. E2E completo: 90 superadas, 28 omitidas y 7 fallos estables preexistentes ajenos a la cabecera (más uno intermitente de la pista de intro que pasó al repetir); axe y Lighthouse siguen fuera de umbral por incidencias de la home. La tarea se numeró F1-57 porque F1-43 ya estaba asignada a la sección de confianza.
- [ ] **F1-43** `blocked` Sección de confianza en fondo hueso, texto tinta y acento azul; pruebas responsive y axe superadas. Pendientes lint CSS preexistente y QA completa.
- [ ] **F1-44** `blocked` Animación de «Ver más» probada con hover, foco y movimiento reducido. Pendientes problemas existentes de contraste y estructura del botón, lint CSS y QA completa.
- [ ] **F1-45** `blocked` Frase del título de confianza resaltada; pruebas de color, nombre accesible y responsive superadas. Pendientes incidencias de accesibilidad existentes del botón, lint CSS y QA completa.
- [ ] **F1-46** `blocked` Resaltado de «Una línea de proceso» aplicado; pruebas de proceso en escritorio y móvil superadas. Pendientes lint CSS preexistente y QA completa.
- [ ] **F1-47** `blocked` Resaltado blanco aplicado al CTA; pruebas responsive y axe superadas. Pendientes lint CSS preexistente y QA completa.
- [ ] **F1-48** `blocked` Monograma del favicon añadido al CTA; pruebas responsive y axe superadas. Pendientes lint CSS preexistente y QA completa.
- [ ] **F1-49** `blocked` Monograma transparente del CTA con contorno y símbolo blancos; pruebas específicas y PHP superados. Pendientes lint CSS preexistente y QA completa.
- [ ] **F1-50** `blocked` Monograma del CTA con animación al pasar el cursor y movimiento reducido verificados; pendientes lint CSS preexistente y QA completa.
- [ ] **F1-51** `blocked` Interacción magnética del monograma con alternativa sin JavaScript y movimiento reducido verificados; pendientes lint CSS preexistente y QA completa.
- [ ] **F1-52** `blocked` Interacción magnética intensificada y año automático del pie con JavaScript y respaldo PHP verificados; pendientes lint CSS preexistente y QA completa.
- [ ] **F1-53** `blocked` Pulso decorativo al hacer clic, con pruebas de ratón, teclado, táctil, diálogo y movimiento reducido; pendiente QA completa y lint CSS global preexistente.
- [ ] **F1-54** `blocked` Separación reducida y conexión proceso-confianza con scroll y alternativa estática verificadas; pendientes lint CSS preexistente y QA completa.
- [ ] **F1-55** `blocked` Línea centrada entre «Medimos» y «Confianza» y recorrido responsive verificados; pendientes lint CSS preexistente y QA completa.
- [ ] **F1-56** `blocked` Añadidos 16 px a cada sección y verificados el centrado y el recorrido; pendientes lint CSS preexistente y QA completa.

## Fase 2 — Nosotros

- [ ] **F2-01** Definir copy y estructura.
- [ ] **F2-02** Implementar hero, historia, valores, equipo y proceso.
- [ ] **F2-03** Añadir CTA y enlaces internos.
- [ ] **F2-04** Verificar responsive, accesibilidad y SEO.
- [ ] **F2-05** Actualizar `docs/qa/fase-2.md` y cerrar la fase.

## Fase 3 — Servicios

- [ ] **F3-01** Definir copy de los 8 servicios.
- [ ] **F3-02** Implementar la página `/servicios/` con anclas.
- [ ] **F3-03** Añadir entregables y CTA por servicio.
- [ ] **F3-04** Enlazar desde home, footer y posts.
- [ ] **F3-05** Configurar SEO on-page por servicio.
- [ ] **F3-06** Verificar responsive, accesibilidad y Lighthouse.
- [ ] **F3-07** Actualizar `docs/qa/fase-3.md` y cerrar la fase.

## Fase 4 — Proyectos

- [ ] **F4-01** Registrar el CPT `proyecto` privado.
- [ ] **F4-02** Crear `inc/proyectos/campos.php` con la lista única de campos.
- [ ] **F4-03** Registrar meta con `register_post_meta` y sanitización.
- [ ] **F4-04** Crear meta boxes generados desde `campos.php`.
- [ ] **F4-05** Implementar media uploader en admin.
- [ ] **F4-06** Crear ajustes para campos opcionales.
- [ ] **F4-07** Implementar `page-proyectos.php` con la rejilla.
- [ ] **F4-08** Implementar los modales `<dialog>` y el render de gráficos.
- [ ] **F4-09** Implementar orden por campo `orden`.
- [ ] **F4-10** Implementar fallback sin JS.
- [ ] **F4-11** Probar crear, editar y publicar proyectos.
- [ ] **F4-12** Verificar teclado, ESC, foco, axe y responsive.
- [ ] **F4-13** Actualizar `docs/proyectos.md` y `docs/qa/fase-4.md`.

## Fase 5 — Contacto y presupuesto

- [ ] **F5-01** Crear `page-contacto.php` y el formulario de contacto.
- [ ] **F5-02** Crear el modal global de presupuesto.
- [ ] **F5-03** Crear `page-presupuesto.php` con el mismo formulario.
- [ ] **F5-04** Implementar validación, nonce, honeypot y tiempo.
- [ ] **F5-05** Implementar límite de frecuencia.
- [ ] **F5-06** Implementar envío con `wp_mail` y `Reply-To`.
- [ ] **F5-07** Implementar estados de éxito/error con `aria-live`.
- [ ] **F5-08** Implementar fallback sin JS.
- [ ] **F5-09** Configurar y probar SMTP.
- [ ] **F5-10** Verificar accesibilidad, responsive y correo real.
- [ ] **F5-11** Actualizar `docs/qa/fase-5.md` y cerrar la fase.

## Fase 6 — Blog y categorías

- [ ] **F6-01** Crear `home.php`/`index.php` con listado y paginación.
- [ ] **F6-02** Crear `single.php` con contenido, meta y relacionados.
- [ ] **F6-03** Crear `category.php` con título y descripción.
- [ ] **F6-04** Crear `search.php` con resultados y estado vacío.
- [ ] **F6-05** Desactivar comentarios, etiquetas y autor.
- [ ] **F6-06** Añadir CTA y enlaces internos.
- [ ] **F6-07** Verificar 93 posts, categorías, búsqueda y SEO.
- [ ] **F6-08** Verificar accesibilidad y Lighthouse.
- [ ] **F6-09** Actualizar `docs/qa/fase-6.md` y cerrar la fase.

## Fase 7 — Migración, SEO, QA y lanzamiento

- [ ] **F7-01** Clonar la web actual con All-in-One WP Migration.
- [ ] **F7-02** Limpiar páginas, plugins, tema y contenido no migrado.
- [ ] **F7-03** Verificar 93 posts, 15 categorías, autor y metadatos Yoast.
- [ ] **F7-04** Corregir imágenes y enlaces `http://`.
- [ ] **F7-05** Activar las 19 redirecciones 301 y las reglas de tags/autor.
- [ ] **F7-06** Revisar `robots.txt`, sitemap, canonical, OG y schema.
- [ ] **F7-07** Configurar GSC con el usuario invitado.
- [ ] **F7-08** Backup previo al despliegue.
- [ ] **F7-09** Subir el tema y configurar el sitio en cdmon.
- [ ] **F7-10** Probar formularios, SMTP, menús, modales y redirecciones en producción.
- [ ] **F7-11** Ejecutar QA final y Lighthouse en producción.
- [ ] **F7-12** Documentar rollback y cerrar la fase.
