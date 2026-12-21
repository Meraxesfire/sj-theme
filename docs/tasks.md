# Tareas — sjproline.com v1

Estados: `pending`, `in_progress`, `completed`, `blocked`. Una sola tarea `in_progress` a la vez.

**Estado global 25/11/2026:** fases 0–3 cerradas en local; home, Nosotros y Servicios aprobados. La Fase 5 se ha adelantado y sus dos landing pages con formularios funcionan en local; la Fase 4 tiene una maqueta local en el tema con datos ficticios marcados como maqueta. Última suite: 248 pruebas, 199 superadas y 49 omitidas tras las letras que caen, el formulario limpio y la maqueta local de proyectos; `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` en verde. Quedan F2-04, F3-05, F5-02 y F5-09/F5-10 para producción, además de la Fase 4 definitiva y las fases 6–7. Hay un commit previo (`c73243d`); el trabajo actual sigue sin commitear ni desplegar.

**Estado global 30/11/2026:** las tres páginas legales están publicadas con la plantilla «Páginas legales» y F7-13 cerrada; el blog nuevo desde 0 tiene listado, entrada, categoría y búsqueda implementados en local con axe limpio; los heroes de contacto y presupuesto resaltan «línea de conexión» y «conexión» con fondo azul y subrayado animado de izquierda a derecha, visible al reducir movimiento; el hero de Proyectos es un manifiesto tipográfico «Pensar. Crear. Conectar.» sin conector ni miniaturas, con relevo sticky y parallax en el que la lista asciende sobre el hero mientras este se desvanece. Última suite 01/12/2026: 320 pruebas, 262 superadas, 58 omitidas y 0 fallos; `lint:css`, `lint:js`, `test:unit`, `php -l`, axe y `git diff --check` de los archivos de trabajo en verde. Siguen pendientes F2-04, F3-05, F5-02, F5-09/F5-10, la Fase 4 definitiva, F6-07/F6-08/F6-09 y F7-14 (SMTP). La base del trabajo útil está commiteada en `536a14e`; el trabajo posterior sigue sin commitear ni desplegar.

## Fase Previa — Decisiones, inventario y documentación

- [x] **PRE-01** Inventariar la web actual (posts, páginas, categorías, etiquetas, autor, medios).
- [x] **PRE-02** Auditar tema, plugins, Yoast, robots.txt y sitemaps.
- [x] **PRE-03** Cerrar alcance: solo posts, CPT `proyecto`, rejilla + modal, cabecera sticky, 19 redirecciones, sin GA4.
- [x] **PRE-04** Revertir el manual de marca a tema oscuro y ajustar contraste.
- [x] **PRE-05** Regenerar el PDF del manual (24 páginas).
- [x] **PRE-06** Crear `AGENTS.md`, `docs/specs.md`, `docs/plan.md`, `docs/tasks.md`.
- [x] **PRE-07** Documentar el CPT, la migración, el SEO, el despliegue y la guía del editor.
- [x] **PRE-08** Crear el prototipo de `/proyectos/` (rejilla + modal + cabecera responsive).
- [x] **PRE-09** Revisión final del usuario sobre la documentación, el manual y el prototipo; documentación y manual vigentes según `AGENTS.md`.
- [x] **PRE-10** Auditoría documental del 25/11/2026: estados de fases, umbrales de cabecera, hover del mapa, recuentos E2E y guías operativas reconciliados con el código y las decisiones aprobadas.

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
- [x] **F0-17** Resolver los assets fijos desde IDs de la biblioteca con `inc/media.php` y fallback a `assets/`; corregir la ruta de `fonts.css` en el editor. Verificado el 23/11/2026: 77 pruebas de la selección afectada, 190 de la suite completa (146 superadas, 44 omitidas) y 8 archivos PHP con `php -l` en verde.

## Fase 1 — Home

- [x] **F1-01** Definir la estructura de secciones y el copy aprobado.
- [x] **F1-02** Crear `front-page.php` con el viewport principal y el `h1` accesible.
- [x] **F1-03** Implementar bloque de servicios (8).
- [x] **F1-04** Implementar bloque de proyectos destacados (retirado de la home posteriormente en F1-20).
- [x] **F1-05** Implementar proceso en 4 pasos.
- [x] **F1-06** Implementar prueba social real.
- [x] **F1-07** Bloque de últimos posts retirado de la home; Blog solo se enlaza desde el footer y `posts.php` no se carga.
- [x] **F1-08** Implementar CTA final con enlaces a `/presupuesto/` y `/contacto/`; el modal global queda para su fase.
- [ ] **F1-09** Configurar SEO on-page y schema Organization/WebSite.
- [x] **F1-10** Ajustada la tipografía móvil de la home; E2E responsive, teclado y axe superados el 19/11/2026. Revisión visual aprobada; Lighthouse de producción sigue pendiente.
- [x] **F1-11** Actualizar `docs/qa/fase-1.md` y cerrar la fase en local; Yoast y Lighthouse de producción quedan como avisos.
- [x] **F1-12** Implementar la intro animada de la home (cortina + logo partido) con el vídeo de marca debajo, póster de respaldo, `prefers-reduced-motion` y `h1` accesible.
- [x] **F1-13** Restaurada la intro con el vídeo como capa inferior; apertura por scroll verificada.
- [x] **F1-14** Contorno azul aplicado a «línea»; verificado en `intro.spec.js` y en el E2E completo del 19/11/2026.
- [x] **F1-15** Logo corporativo transparente aplicado al título; geometría y accesibilidad verificadas en nueve tamaños.
- [x] **F1-16** Línea de conexión animada al pasar el cursor, con pruebas de intro y movimiento reducido superadas.
- [x] **F1-17** Línea translúcida con brillo situada detrás del texto; pruebas de intro superadas.
- [x] **F1-18** Tarjetas azules sin numeración y línea de conexión aplicadas; pruebas de servicios y axe superadas.
- [x] **F1-19** Línea y brillo de servicios ajustados a color hueso y pruebas superadas.
- [x] **F1-20** Proyectos retirados de la home y proceso en fondo hueso; pruebas específicas y axe superadas.
- [x] **F1-21** Recorrido animado aplicado y probado en 390, 768 y 1440 px, sin JS y con movimiento reducido.
- [x] **F1-22** Proceso en bandas a ancho completo, con recorrido sincronizado y pruebas específicas superadas.
- [x] **F1-23** Inversión reversible de bandas implementada; pruebas de recorrido y axe en estados oscuros superadas.
- [x] **F1-24** Halo circular hueso aplicado a las flechas y pruebas de servicios y axe superadas.
- [x] **F1-25** Halo reducido a 18 px y opacidad 0,6; pruebas específicas superadas.
- [x] **F1-26** Halo difuminado con aparición suave y retardo; ajustado a `blur(2px)` y 1,5 s con retardo 0,1 s.
- [x] **F1-27** Contorno azul aplicado a «conectar» y prueba específica superada.
- [x] **F1-28** Relleno sustituido por línea de conexión al pasar el cursor; pruebas específicas superadas.
- [x] **F1-29** Pista de apertura visible al cargar y al volver arriba; prueba estabilizada y superada en los nueve anchos.
- [x] **F1-30** Destello azul en los títulos al completar cada banda; pruebas de proceso y lint JS superados.
- [x] **F1-31** Título ampliado a escala de viewport y línea recuperada sobre el texto; pruebas de intro superadas.
- [x] **F1-32** Logo ampliado y alineado a la derecha en la intro; pruebas de intro superadas.
- [x] **F1-33** Logo ampliado y separado del margen derecho; geometría superada y fallo intermitente de la pista resuelto.
- [x] **F1-34** Contraste adaptado por zonas; superficie translúcida sustituida en F1-35 y cabecera verificada por E2E.
- [x] **F1-35** Cabecera transparente y navegación con tipografía display; pruebas de cabecera, geometría y lint superadas. La revisión visual final de fondos mixtos queda registrada en QA de fase.
- [x] **F1-36** Logo de cabecera ampliado y sin sombra; pruebas específicas y lint superados.
- [x] **F1-37** Logos de contraste alternados según la zona, con pruebas en escritorio y móvil y sin JS superadas.
- [x] **F1-38** Resaltado azul y texto tinta en «conecta con tus clientes»; pruebas de intro superadas.
- [x] **F1-39** Logo a la derecha del título ampliado; geometría verificada en nueve tamaños.
- [x] **F1-40** Presupuesto retirado del menú local y del respaldo; CTA conservado y navegación verificada. El formulario/modal y los menús de otros entornos se gestionan en Fase 5 y despliegue.
- [x] **F1-41** Cabecera compacta uniforme desde el inicio; sustituida por F1-57, que compacta al terminar la intro de dos viewports.
- [x] **F1-57** Cabecera compacta al terminar la intro de dos viewports en portada: hamburguesa + CTA azul flotante con el texto «Pide presupuesto», sombra, compensación de posición para evitar el salto al aparecer la hamburguesa, barra transparente con contraste por zonas y estado compartido con el compacto por ancho. Sin centinela: `IntersectionObserver` observa `[data-intro]`. Verificada en `header-compact.spec.js`, `smoke.spec.js` y E2E completo: 146 superadas y 46 omitidas el 24/11/2026. Numerada F1-57 porque F1-43 ya estaba asignada a la sección de confianza.
- [x] **F1-58** Cabecera móvil en una sola fila a 305, 320, 360, 390 y 393 px: reducido el gap compacto a `clamp(4px, 1.6vw, 32px)` y el CTA a `padding-inline: clamp(6px, 2.2vw, 14px)` con `font-size: clamp(9px, 2.6vw, 10px)` y `letter-spacing: 0,06em`, sin cambiar el logo. Verificado con `header-compact.spec.js`, `home-responsive.spec.js`, `lint:css` y `lint:js`; los 6 fallos de formularios que había ese día se cerraron el 01/12/2026 ajustando expectativas al CSS vigente en F5-18.
- [x] **F1-43** Sección de confianza en fondo hueso, texto tinta y acento azul; pruebas responsive y axe superadas.
- [x] **F1-44** Animación de «Ver más» probada con hover, foco y movimiento reducido; enlace accesible fuera de la lista y colocado junto al texto.
- [x] **F1-45** Frase del título de confianza resaltada; pruebas de color, nombre accesible y responsive superadas.
- [x] **F1-46** Resaltado de «Una línea de proceso» aplicado; pruebas de proceso en escritorio y móvil superadas.
- [x] **F1-47** Resaltado blanco aplicado al CTA; pruebas responsive y axe superadas.
- [x] **F1-48** Monograma del favicon añadido al CTA; pruebas responsive y axe superadas.
- [x] **F1-49** Monograma transparente del CTA con contorno y símbolo blancos; pruebas específicas y PHP superados.
- [x] **F1-50** Monograma del CTA con animación al pasar el cursor y movimiento reducido verificados.
- [x] **F1-51** Interacción magnética del monograma con alternativa sin JavaScript y movimiento reducido verificados.
- [x] **F1-52** Interacción magnética intensificada y año automático del pie con JavaScript y respaldo PHP verificados.
- [x] **F1-53** Pulso decorativo al hacer clic, con pruebas de ratón, teclado, táctil, diálogo y movimiento reducido superadas.
- [x] **F1-54** Separación reducida y conexión proceso-confianza con scroll y alternativa estática verificadas.
- [x] **F1-55** Línea centrada entre «Medimos» y «Confianza» y recorrido responsive verificados.
- [x] **F1-56** Añadidos 16 px a cada sección y verificados el centrado y el recorrido.
- [x] **F1-58** Tarjetas de servicios con `grid-auto-rows: 1fr`, altura uniforme y títulos alineados en eje Y en 768, 1024, 1280 y 1440 px.
- [x] **F1-59** Halo de flechas ajustado a 18 px, `blur(2px)` y transición de opacidad 1,5 s con retardo 0,1 s.
- [x] **F1-60** «Ver más» convertido en enlace accesible, fuera de la lista, con contraste tinta sobre azul y colocado junto al texto de confianza.
- [x] **F1-61** Tipografía de intro ajustada en 305–390 px; frase principal en una línea y geometría verificada en nueve tamaños.
- [x] **F1-62** E2E completo en verde: 102 superadas y 30 omitidas; `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` superados el 19/11/2026.
- [x] **F1-63** Subrayado de hover de la navegación en coral sobre fondo oscuro y coral profundo sobre fondo claro; colores forzados legibles. Verificado el 23/11/2026: prueba específica en verde, `lint:css`, `lint:js` y E2E completo con 192 pruebas, 147 superadas y 45 omitidas.

## Fase 2 — Nosotros

- [x] **F2-01** Copy y estructura definidos desde `/nosotros/`: misión, ocho disciplinas y cuatro pasos del proceso; se descartan los porcentajes no verificables.
- [x] **F2-02** `page-nosotros.php` con hero, misión, disciplinas, proceso y CTA en `template-parts/nosotros/`; equipo pendiente de personas reales con permiso.
- [x] **F2-03** CTA a `/presupuesto/` y enlace interno a `/servicios/`. No se añade enlace a `/proyectos/` desde esta página porque la plantilla llega en Fase 4.
- [x] **F2-06** Decisión documentada: cada página pública con plantilla propia y `page-generica.php` como reserva; sin textarea de Gutenberg para páginas.
- [x] **F2-07** Prototipo `prototype/nosotros.html` con dirección visual Awwwards y contenido real adaptado.
- [x] **F2-08** E2E de contenido, enlaces, 320 px y axe en verde: 9 superadas en la ejecución focal de escritorio del 20/11/2026.
- [ ] **F2-04** Pendiente de SEO on-page con Yoast y Lighthouse de producción.
- [x] **F2-05** Copy aprobado por el usuario el 19/11/2026 sin equipo ni porcentajes; el 20/11/2026 aprueba además recuperar «soluciones innovadoras» como keyword del lead. El 20/11/2026 pide cifras de ejemplo en la misión; más tarde elimina la nota visible y se conserva la condición de ejemplo solo en documentación y etiqueta accesible.
- [x] **F2-09** Umbral de cabecera declarativo por plantilla: portada 2 viewports, Nosotros `1`, Servicios borde superior de `#servicios-lista` al desaparecer la franja tinta de 64 px, genéricas/legales `0,25` y ancho ≤1024 px desde el inicio.
- [x] **F2-10** Correcciones visuales de Nosotros: línea dibujada en el hero, spacing reducido, lead con keywords, morph líquido de la misión, títulos de disciplinas alineados con la home, paso activo invertido y CTA centrado.
- [x] **F2-11** Documentación y verificación actualizadas: `lint:css`, `lint:js`, `php -l`, `git diff --check` y E2E completo en verde con 152 pruebas, 115 superadas y 37 omitidas.
- [x] **F2-12** Segunda ronda de correcciones visuales: hero sin animación de texto, lead invertido con keywords apiladas y logo final, misión con efecto líquido invertido y centrada, rail con «Enfoque» y CTA único de servicios sobre blanco.
- [x] **F2-13** Tercera ronda de correcciones visuales: hero más pequeño con contorno azul y línea ampliada, pausa del enfoque con logo negro de contraste, cabecera con logo negro sobre bloques claros, agua animada y «realidades» en minúsculas, servicios con composición editorial, y proceso con grid corregido y activo blanco. Verificación completa en verde con 156 pruebas, 118 superadas y 38 omitidas.
- [x] **F2-14** Cuarta ronda de correcciones visuales: línea del hero en 2,6 s, logo del enfoque más grande y desplazado, agua de la misión en 2,8 s con revelación retardada, gap reducido, cuatro cifras de ejemplo marcadas como pendientes de validar y CTA de servicios convertido en panel azul con CTA blanco y flecha diagonal. Verificación completa en verde con 156 pruebas, 118 superadas y 38 omitidas.
- [x] **F2-15** Quinta ronda de correcciones visuales: línea del hero dibujada desde arriba sin hover, cierre del enfoque con monograma cuadrado y centrado, revelación de la misión a 2 s, cifras unidas por un recorrido SVG, servicios con trazos/nodos y CTA de contraste invertido, «Una dirección.» resaltada y retirada de índices numéricos. Verificación completa en verde con 158 pruebas, 120 superadas y 38 omitidas.
- [x] **F2-16** Sexta ronda de correcciones: revelación de la misión a 1,5 s, texto de criterio acercado al texto animado, recorrido de cifras sin divisoria ni márgenes amplios, eliminación de la nota visible de datos de ejemplo y lede de servicios destacada sobre tarjeta blanca con borde azul profundo. Verificación completa en verde con 158 pruebas, 120 superadas y 38 omitidas.
- [x] **F2-17** Servicios de la home con descripción en hueso sobre placa tinta al 15 %, texto de Consultoría reducido a tres líneas y CTAs alineados en cada fila mediante altura mínima de tres líneas. Verificación completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-18** Séptima ronda de Nosotros: rail con enlace activo y `aria-current="location"` según la sección visible, tres iconos SVG junto al monograma del enfoque y gráfico de servicios reducido a tres trazos sin nodos circulares. Verificación completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-19** Octava ronda de Nosotros: marcadores del rail sobre la línea en vez de junto a los títulos, línea del hero de 3 px con halo de iluminación, iconos del enfoque grandes y transparentes solapando el monograma, revelación de la misión a 1 s y línea de cifras disparada al entrar en el bloque. Verificación completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-20** Novena ronda de Nosotros: hero sin recuadro visible, primer nodo del rail unificado con el comienzo y progreso exacto en cada bloque, iconos serios de trazo fino sin rotaciones, microcopia discreta para el hover de la misión y hover de contraste en los botones finales. Verificación completa en verde con 162 pruebas, 124 superadas y 38 omitidas.
- [x] **F2-21** Décima ronda de Nosotros: nodo de inicio explícito y Enfoque visible a intervalos iguales en un rail más largo, progreso desde el comienzo hasta Enfoque y trazos mucho más finos con el icono de creatividad convertido en pincel. Verificación completa en verde con 164 pruebas, 125 superadas y 39 omitidas.
- [x] **F2-22** Undécima ronda de Nosotros: el rail se desactiva por completo en el hero y al volver arriba, trazos reducidos a 0,2 con pincel de artista y párrafo de criterio movido encima del texto líquido. Verificación completa en verde con 164 pruebas, 125 superadas y 39 omitidas.
- [x] **F2-23** Duodécima ronda de correcciones visuales: cierre del enfoque sin iconos y con dos líneas finas sincronizadas con el monograma, rail oculto a ≤760 px y descripción de servicios de la home en blanco sin placa, con texto grande y CTAs alineados por `flex: 1`; el peso se ajustó después en F2-24. Verificación completa en verde con 166 pruebas, 126 superadas y 40 omitidas.
- [x] **F2-24** Decimotercera ronda de correcciones visuales: descripción de servicios en blanco fino de 24 px / 400 sin placa, monograma del enfoque centrado con el bloque final de keywords, dos líneas de 2 px en azul profundo con nodo circular de 8 px como el recorrido de proceso y gap de 24–40 px entre el párrafo de misión y su animación. Verificación completa en verde con 166 pruebas, 126 superadas y 40 omitidas.
- [x] **F2-25** Rail de Nosotros con «Inicio» como primer enlace hacia `#inicio`, nodo de comienzo con el mismo estado blanco del resto, activo en el hero y al volver arriba. Verificación completa en verde el 24/11/2026 con 198 pruebas, 151 superadas y 47 omitidas a 2 workers.
- [x] **F2-26** Corrección del menú del rail de Nosotros: bajado a 12 px del borde inferior para no solapar la línea a 1280 × 720, con prueba de geometría dedicada. Verificación completa en verde el 24/11/2026 con 202 pruebas, 154 superadas y 48 omitidas a 2 workers.

## Fase 3 — Servicios

- [x] **F3-01** Copy de los 8 servicios extraído de `inc/servicios.php` y compartido con la home; «Tecnología» pasa a «Consultoría» con ancla `#consultoria` y «Diseño web» conserva `#diseno-web`.
- [x] **F3-02** `page-servicios.php` con `template-parts/servicios/intro.php`, `cards.php` y `cta.php`; rail lateral con tres nodos y sin índices.
- [x] **F3-03** Cuadros CSS/JS vanilla con posiciones y capas irregulares; «Saber más» abre modal con descripción, tres entregables y CTA a `/presupuesto/`; fallback sin JS y `prefers-reduced-motion`.
- [x] **F3-04** Enlaces desde la tarjetas de la home y el footer. El 20/11/2026 el usuario confirma que Blog solo aparece como enlace en el footer y no en la home ni en posts.
- [ ] **F3-05** Configurar SEO on-page por servicio con Yoast en producción; en local queda como aviso por `noindex`.
- [x] **F3-06** Verificación local de anclas, teclado, axe, sin JS, overflow en 320/390/768/1024/1440 y Lighthouse configurado para `/servicios/`. Lighthouse local: rendimiento `0,79` en Servicios (`0,76` en la home de referencia) y SEO `0,61` como aviso por `noindex`; producción queda pendiente.
- [x] **F3-07** `docs/qa/fase-3.md`, `docs/specs.md`, `docs/tests.md`, `GUIA-DEL-TEMA.md` y `AGENTS.md` actualizados el 20/11/2026.
- [x] **F3-08** Rediseño de Servicios el 23/11/2026 tras el rechazo de la órbita: ocho cuadros solapados, «Saber más» con modal accesible y CTA a presupuesto, retirada de índices del rail. Etiquetas del rail agrupadas abajo como en Nosotros; el progreso interpola entre nodos y cada salto termina en su fracción exacta. Verificación local: 22 pruebas (18 superadas y 4 omitidas), suite completa con 144 superadas y 44 omitidas a 2 workers, linters y PHP en verde. Restaurado `.sj-service__text` a 24 px / 400 en la home tras detectar regresión de contraste. Ajustado el hueco azul inferior del bloque de tarjetas con un `margin-bottom` negativo responsive, sin alterar las posiciones `x/y` elegidas.
- [x] **F3-09** Nuevo inicio de Servicios el 24/11/2026: se retira el include de `intro.php`, el panel azul abre con el `h1` «Ocho maneras de conectar.», se añade `#servicios-conexion` con línea SVG y tres estaciones alimentadas por el campo `fase` de `sj_get_services()`, y el rail pasa a Servicios/Conexión/Contacto en `0/50/100 %`. Verificación completa en verde con 198 pruebas, 151 superadas y 47 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-10** Correcciones visuales de Servicios el 24/11/2026: «maneras de conectar.» en tinta, padding inferior azul reducido a 24–40 px, eyebrow «Una sola línea que lo conecta todo», lede «Estrategia, forma y técnica en una misma línea.» sobre azul eléctrico con texto blanco de 24 px y hover/foco/activo del mapa con fondo azul profundo y texto blanco. Verificación completa en verde con 202 pruebas, 154 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-11** Ajustes finales de Servicios el 24/11/2026: hueco azul recortado con `margin-bottom` negativo sin acercar las tarjetas (40–160 px en escritorio, 24 px a ≤980 px), hover/foco individual del mapa con relleno de izquierda a derecha en `--sj-color-blue` y texto `--sj-color-ink`, corregido en F3-12 a `--sj-color-blue-deep` con texto hueso, y «línea» en tinta dentro de la lede. El test de geometría espera `document.fonts.ready` para evitar mediciones antes de cargar la fuente. Verificación completa en verde con 204 pruebas, 156 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-12** Corrección de hover del mapa el 24/11/2026: se retira el fondo cuadrado añadido a Pensar, Crear y Conectar; solo los enlaces del mapa vuelven a rellenarse de izquierda a derecha con `--sj-color-blue-deep` y su texto pasa a blanco hueso en hover, foco y activo. Las estaciones conservan el color de título, texto e índice y solo actualizan su marcador con `.is-active`. El test de geometría mide la posición sin transformar de las tarjetas para evitar variaciones por rotación y rejilla móvil. Verificación completa en verde con 206 pruebas, 158 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-13** Umbral de cabecera en Servicios el 24/11/2026: al haberse eliminado el primer viewport, la cabecera ya no compacta al cumplir `innerHeight`. Tras corregir la interpretación, `data-header-collapse-target="#servicios-lista"` con `data-header-collapse-edge="top"` compacta cuando desaparece la franja tinta de 64 px del nav y el bloque azul llega al borde superior. Verificado en `header-compact.spec.js` junto a portada, Nosotros, genéricas, móvil y sin JS; suite completa con 208 pruebas, 159 superadas y 49 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-14** Renombrar «Diseño web» a «Desarrollo web/app» en `inc/servicios.php`, home y `/servicios/`, conservando el ancla `#diseno-web`; alineación de títulos, textos y CTAs verificada en `services.spec.js` y `page-servicios.spec.js`.

## Fase 4 — Proyectos

- [x] **F4-00** Prototipo visual de `/proyectos/` creado en `prototype/proyectos.html`: lista con foco por scroll, imagen entre título activo y resto, modal horizontal con cuatro slides y cinco SVG ficticios marcados como maqueta. No es contenido real ni sustituye el CPT.
- [x] **F4-01** CPT `proyecto` registrado en `inc/proyectos/cpt.php`: privado, `show_ui`, sin single ni archivo público (`public=false`, `publicly_queryable=false`, `has_archive=false`, `rewrite=false`).
- [x] **F4-02** Campos reales implementados en `inc/proyectos/admin.php` y `inc/proyectos/render.php`: título, portada y diapositivas 2/3 con texto e imagen. No se usa `inc/proyectos/campos.php` ni `register_post_meta`.
- [x] **F4-03** Sanitización aplicada en guardado: `sanitize_textarea_field` para textos y `absint` para imágenes; meta keys `_sj_slide2_text`, `_sj_slide2_image`, `_sj_slide3_text`, `_sj_slide3_image`.
- [x] **F4-04** Meta box «Contenido del proyecto (diapositivas)» con nonce `sj_proyecto_meta` y separación clara entre diapositiva 2 y 3.
- [x] **F4-05** Media uploader de WordPress en el meta box (botones Elegir/Quitar imagen y vista previa).
- [x] **F4-06** No hay ajustes de campos opcionales: el modelo definitivo usa solo los campos aprobados de 3 diapositivas.
- [x] **F4-07** `page-proyectos.php` usa `sj_proyectos_get_items()` y el CPT real; sin datos demo.
- [x] **F4-08** Modal `<dialog>` con tres diapositivas y fallback sin JS en `template-parts/proyectos/`.
- [x] **F4-09** Orden por `menu_order ASC, title ASC`, controlable desde Atributos de la página.
- [x] **F4-10** Fallback sin JS con ficha anclable; imágenes ausentes resueltas con `proyecto-placeholder.png`.
- [x] **F4-11** Crear/editar/publicar verificado en admin local con 24 proyectos sembrados; datos reales cargados en producción confirmados por el usuario.
- [ ] **F4-12** Pendiente verificación final de teclado, ESC, foco, axe y responsive sobre la versión actual.
- [x] **F4-13** `docs/proyectos.md`, `docs/qa/fase-4.md`, `docs/guia-editor.md`, `GUIA-DEL-TEMA.md` y `wp-content/themes/sj-theme/GUIA-USUARIO.md` actualizados al modelo real.
- [x] **F4-26** Paginación implementada: 6 proyectos por página, `?proyectos_pagina=N`, paginador solo si hay más de una página.
- [x] **F4-27** UI del modal limpiada: sin banda inferior, sin título duplicado en portada y sin etiquetas pequeñas redundantes.
- [x] **F4-28** Stats de Nosotros actualizadas y bloque de confianza de la home con 13 clientes reales.
- [x] **F4-14** Maqueta local de `/proyectos/` en `page-proyectos.php` con lista con foco por scroll, fichas `<dialog>`, fallback sin JS y cinco SVG ficticios marcados como maqueta; no sustituye el CPT real.
- [ ] **F4-15** `pending` — Maqueta local con cierre discreto y rail Inicio/Lista/Contacto; último nombre centrable y anclas/nodos verificados. Pendiente de revisión visual del usuario y QA completa de la Fase 4.
- [ ] **F4-16** `pending` — Cierre compactado y botón naranja de contacto implementados en local; centrado, rail y fallback verificados. Pendiente de revisión del usuario y QA completa de Fase 4.
- [ ] **F4-17** `pending` — Lista de maqueta con fondo hueso, textos oscuros, acentos azules e imagen activa atenuada; cabecera, accesibilidad e interacciones verificadas en local. Pendiente de revisión del usuario y QA completa de Fase 4.
- [ ] **F4-18** `pending` — Modal de maqueta simplificado y navegación con rueda, flechas y teclado implementada; si el contenido excepcionalmente no cabe, la rueda desplaza primero el modal hasta su límite. Pendiente de revisión visual del usuario y QA completa de Fase 4.
- [ ] **F4-19** `pending` — Modal sin borde, cierre azul sin círculo y transición suave entre diapositivas, respetando movimiento reducido. Pendiente de revisión visual del usuario y QA completa de Fase 4.
- [ ] **F4-20** `pending` — Inicio de textos alineado y cabecera compactada al alcanzar el primer texto en Proyectos, Contacto y Presupuesto. Verificado en local; pendiente de revisión visual del usuario y QA de fases 4 y 5.
- [ ] **F4-22** `pending` — Imagen activa ampliada hacia la izquierda sin mover su extremo derecho, probada en cinco anchos; pendiente de revisión visual del usuario y QA de fase.
- [ ] **F4-23** `pending` — Modal compactado sin nota de demostración ni scroll vertical en tamaños probados; se conserva como alternativa cuando el contenido no cabe. Pendiente de revisión visual y QA de fase.
- [x] **F4-24** `completed` — Hero de maqueta reescrito como manifiesto tipográfico «Pensar. Crear. Conectar.», con nota «Del criterio a la prueba. Cinco trabajos de maqueta.», etiqueta «Datos ficticios de maqueta», revelado por `clip-path` y seguimiento del puntero por `--sj-pointer-x`; sin conector, nodos ni miniaturas. E2E, axe, overflow y movimiento reducido verificados en desktop y mobile; revisión visual aprobada por el usuario el 30/11/2026.
- [x] **F4-25** `completed` — Relevo sticky y parallax entre el hero y la lista: el hero queda fijado, la lista asciende sobre él y el manifiesto se desvanece y desplaza con `--sj-proyectos-exit`; el progreso usa la posición de `#proyectos-lista` y vuelve a estado estático con movimiento reducido. E2E, axe, overflow a 320 y rail verificados en desktop y mobile; suite completa en 320 pruebas, 262 superadas, 58 omitidas y 0 fallos tras F5-18. Revisión visual aprobada por el usuario el 30/11/2026.

## Fase 5 — Contacto y presupuesto

- [x] **F5-01** Crear `page-contacto.php`, `template-parts/forms/contacto.php` y el formulario de contacto con los campos acordados.
- [ ] **F5-02** Crear el modal global de presupuesto; el CTA sigue enlazando con `/presupuesto/` como alternativa sin JS.
- [x] **F5-03** Crear `page-presupuesto.php`, `template-parts/forms/presupuesto.php` y el formulario de presupuesto con el selector de servicios de `sj_get_services()`.
- [x] **F5-04** Implementar validación servidor, nonce, honeypot y trampa de tiempo.
- [x] **F5-05** Implementar límite de frecuencia por IP+email con transients de 10 minutos.
- [x] **F5-06** Implementar envío con `wp_mail`, `Reply-To`, asunto `[Web]` y tres destinatarios por formulario.
- [x] **F5-19** `completed` - Email de notificación HTML con identidad SJ (logo, campos en tarjeta, mensaje destacado) y alternativa texto plano; mismo formato para contacto y presupuesto. Implementado en `inc/forms.php` y subido a producción el 15/12/2026; pendiente verificación de render en buzón real.
- [x] **F5-07** Implementar estados de éxito/error con `role="status"` y `aria-live="polite"`.
- [x] **F5-08** Implementar fallback sin JS mediante POST a la misma página y redirección con `?sj=ok`.
- [x] **F5-09** Configurar y probar SMTP local con MailHog y el mu-plugin `wp-content/mu-plugins/sj-mailhog.php`; SMTP de producción sigue pendiente.
- [x] **F5-10** Verificar accesibilidad, responsive y correo real en local: axe, formularios AJAX y sin JS, honeypot, subjects, tres destinatarios y `Reply-To`. El correo real en producción queda pendiente.
- [x] **F5-11** Actualizar `AGENTS.md`, `docs/plan.md`, `docs/specs.md`, `docs/tasks.md`, `docs/tests.md`, `docs/deploy.md`, `docs/guia-editor.md`, `docs/proyectos.md`, `docs/qa/fase-4.md`, `docs/qa/fase-5.md` y `GUIA-DEL-TEMA.md` con el estado local de la fase.
- [x] **F5-14** Ajustar el rediseño según la referencia compartida: letras grandes que caen desde arriba, campos de línea sin cajones, placeholders en mayúsculas sin label visible, retirada de títulos y fases de presupuesto, y gap lateral reducido; verificado con 232 pruebas, 183 superadas y 49 omitidas.
- [x] **F5-15** Quitar de contacto el listado lateral, la fase y la línea azul sobre el formulario; subir el panel con fondo transparente, líneas y placeholders blancos y texto escrito en blanco con peso `400`; verificado con 232 pruebas, 183 superadas y 49 omitidas.
- [x] **F5-16** Igualar presupuesto al formato oscuro de contacto conservando su lista lateral, reservar los huecos de error para evitar desplazamientos en eje Y y compartir tipografía entre campos, selects y opciones; verificado con 238 pruebas, 189 superadas y 49 omitidas.
- [x] **F5-17** Resaltar «línea de conexión» en contacto y «conexión» en presupuesto con fondo azul, texto tinta y subrayado de 2 px que se dibuja de izquierda a derecha; verificado con 312 pruebas, 244 superadas, 58 omitidas y 10 fallos conocidos, con el subrayado visible al reducir movimiento.
- [x] **F5-18** Cerrar los 6 fallos E2E de formularios según decisión del usuario: ajustar expectativas al CSS vigente sin tocar estilos —texto escrito blanco con peso `400` y opciones de select a `15px`—, documentar la tipografía real y hacer que los contextos sin JS usen `baseURL`. Suite completa 320/262/58/0 y `lint:js` en verde el 01/12/2026.
- [x] **F5-13** Rediseñar contacto y presupuesto con letras que caen, dirección visual diferenciada, contraste y accesibilidad conservados.
- [ ] **F5-12** Cerrar la fase tras implementar el modal global y verificar SMTP y correo real en producción.

## Fase 6 — Blog y categorías

- [x] **F6-01** Listado y paginación en `index.php`; página `blog` creada y asignada como página de entradas en local el 19/11/2026. Trabajo adelantado; la Fase 6 sigue pendiente en el estado global.
- [x] **F6-02** `completed` — `single.php` con imagen, meta, contenido, categorías, relacionados con estado vacío, navegación entre entradas y CTA a presupuesto/contacto. Sin comentarios, autor ni etiquetas.
- [x] **F6-03** `completed` — `category.php` con título, descripción de categoría, listado y paginación.
- [x] **F6-10** `completed` - Rediseño del listado blog (15/12/2026): tarjetas horizontales full-width (imagen/meta/título/extracto/CTA, fallback SJ, hover línea azul, `prefers-reduced-motion`), hero `Actualidad` / `Lo que mueve tu sector digital.` con animación de título, y filtro de categorías nativas auto-generado («Todas» + categorías con ≥1 entrada publicada; no etiquetas). Aplicado en `index.php`, `category.php`, `search.php`, `single.php` (relacionadas compactas) y home posts. Desplegado en producción (9 archivos del tema).
- [x] **F6-04** `completed` — `search.php` con formulario accesible, resultados, extracto, paginación y estado vacío.
- [x] **F6-05** `completed` — Sin comentarios visibles, sin etiquetas visibles, sin archivo de autor y redirecciones `/tag/*` y `/author/*` a `/blog/` implementadas.
- [x] **F6-06** `completed` — CTA compartido en listado y categorías, CTA propio en la entrada y enlaces internos de categoría y navegación.
- [ ] **F6-07** `pending` — Verificar en producción SEO de `/blog/`, categorías, búsqueda y entradas nuevas; alcance ajustado a blog desde 0, sin 93 posts migrados.
- [ ] **F6-08** `pending` — axe local sin críticos ni serios en seis rutas del blog y sin overflow en 320/768/1024; queda Lighthouse móvil en producción.
- [ ] **F6-09** `pending` — Cerrar `docs/qa/fase-6.md` cuando se verifique el SEO en producción y se apruebe la fase.

## Fase 7 — Migración, SEO, QA y lanzamiento

- [x] **F7-13** `completed` — Plantilla común «Páginas legales» y documentación implementadas en local; integración con tres páginas simuladas superada sin crear páginas. La plantilla detecta automáticamente los H2 del editor y los convierte en acordeón nativo; los H1 del contenido se bajan a H2 para no duplicar el H1 del título. Publicadas en producción el 27/11/2026: `/aviso-legal/` (id 28), `/politica-de-privacidad/` (id 36) y `/politica-de-cookies/` (id 40), las tres con `page-legal.php`, títulos corregidos, contenido real y acordeón verificado en HTML. Quedan el QA responsive/axe/Lighthouse de esas URLs dentro de F7-11 y la prueba de SMTP en F7-14.
- [ ] **F7-14** `pending` — SMTP real de SJ a la espera de la contraseña del buzón cdmon. Configuración por WP-admin; todavía no se ha realizado la prueba de envío sin SMTP en producción y se hará en el futuro comprobando entrega, `From`, SPF y DKIM. Queda registrado en `docs/deploy.md`, `docs/guia-editor.md` y esta lista.
- [ ] **F7-01** Exportar la base de datos con phpMyAdmin y subir tema y `wp-content/uploads/` por FTP/FileZilla, sin plugins de migración.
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
