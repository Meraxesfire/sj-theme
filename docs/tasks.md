# Tareas ÔÇö sjproline.com v1

Estados: `pending`, `in_progress`, `completed`, `blocked`. Una sola tarea `in_progress` a la vez.

**Estado global 25/11/2026:** fases 0ÔÇô3 cerradas en local; home, Nosotros y Servicios aprobados. La Fase 5 se ha adelantado y sus dos landing pages con formularios funcionan en local; la Fase 4 tiene una maqueta local en el tema con datos ficticios marcados como maqueta. ├Ültima suite: 248 pruebas, 199 superadas y 49 omitidas tras las letras que caen, el formulario limpio y la maqueta local de proyectos; `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` en verde. Quedan F2-04, F3-05, F5-02 y F5-09/F5-10 para producci├│n, adem├ís de la Fase 4 definitiva y las fases 6ÔÇô7. Hay un commit previo (`c73243d`); el trabajo actual sigue sin commitear ni desplegar.

**Estado global 30/11/2026:** las tres p├íginas legales est├ín publicadas con la plantilla ┬½P├íginas legales┬╗ y F7-13 cerrada; el blog nuevo desde 0 tiene listado, entrada, categor├¡a y b├║squeda implementados en local con axe limpio; los heroes de contacto y presupuesto resaltan ┬½l├¡nea de conexi├│n┬╗ y ┬½conexi├│n┬╗ con fondo azul y subrayado animado de izquierda a derecha, visible al reducir movimiento; el hero de Proyectos es un manifiesto tipogr├ífico ┬½Pensar. Crear. Conectar.┬╗ sin conector ni miniaturas, con relevo sticky y parallax en el que la lista asciende sobre el hero mientras este se desvanece. ├Ültima suite 01/12/2026: 320 pruebas, 262 superadas, 58 omitidas y 0 fallos; `lint:css`, `lint:js`, `test:unit`, `php -l`, axe y `git diff --check` de los archivos de trabajo en verde. Siguen pendientes F2-04, F3-05, F5-02, F5-09/F5-10, la Fase 4 definitiva, F6-07/F6-08/F6-09 y F7-14 (SMTP). La base del trabajo ├║til est├í commiteada en `536a14e`; el trabajo posterior sigue sin commitear ni desplegar.

## Fase Previa ÔÇö Decisiones, inventario y documentaci├│n

- [x] **PRE-01** Inventariar la web actual (posts, p├íginas, categor├¡as, etiquetas, autor, medios).
- [x] **PRE-02** Auditar tema, plugins, Yoast, robots.txt y sitemaps.
- [x] **PRE-03** Cerrar alcance: solo posts, CPT `proyecto`, rejilla + modal, cabecera sticky, 19 redirecciones, sin GA4.
- [x] **PRE-04** Revertir el manual de marca a tema oscuro y ajustar contraste.
- [x] **PRE-05** Regenerar el PDF del manual (24 p├íginas).
- [x] **PRE-06** Crear `AGENTS.md`, `docs/specs.md`, `docs/plan.md`, `docs/tasks.md`.
- [x] **PRE-07** Documentar el CPT, la migraci├│n, el SEO, el despliegue y la gu├¡a del editor.
- [x] **PRE-08** Crear el prototipo de `/proyectos/` (rejilla + modal + cabecera responsive).
- [x] **PRE-09** Revisi├│n final del usuario sobre la documentaci├│n, el manual y el prototipo; documentaci├│n y manual vigentes seg├║n `AGENTS.md`.
- [x] **PRE-10** Auditor├¡a documental del 25/11/2026: estados de fases, umbrales de cabecera, hover del mapa, recuentos E2E y gu├¡as operativas reconciliados con el c├│digo y las decisiones aprobadas.

## Fase 0 ÔÇö Fundaciones y esqueleto del tema

- [x] **F0-01** Crear `docker-compose.yml` (WordPress + MariaDB + WP-CLI).
- [x] **F0-02** Crear `package.json` con linters, Playwright, axe y Lighthouse.
- [x] **F0-03** Crear `wp-content/themes/sj-theme/` con archivos m├¡nimos.
- [x] **F0-04** Implementar `functions.php`: soportes, men├║s, assets, text domain.
- [x] **F0-05** Crear `theme.json` con paleta, tipograf├¡a y espaciado del manual.
- [x] **F0-06** Autoalojar fuentes y configurar `font-display: swap`.
- [x] **F0-07** Crear tokens CSS y estilos base.
- [x] **F0-08** Crear `header.php` con logo, men├║, CTA y skip link.
- [x] **F0-09** Crear `footer.php` con navegaci├│n, blog, legal y contacto.
- [x] **F0-10** Crear `index.php`, `404.php` y `search.php` m├¡nimos.
- [x] **F0-11** Implementar men├║ m├│vil accesible.
- [x] **F0-12** Implementar cabecera sticky con estado compacto.
- [x] **F0-13** Crear p├ígina de ajustes globales del tema.
- [x] **F0-14** Configurar `robots.txt` de desarrollo y `noindex` en local.
- [x] **F0-15** Verificar 390, 768 y 1440; axe y Lighthouse base.
- [x] **F0-16** Actualizar `docs/qa/fase-0.md` y cerrar la fase.
- [x] **F0-17** Resolver los assets fijos desde IDs de la biblioteca con `inc/media.php` y fallback a `assets/`; corregir la ruta de `fonts.css` en el editor. Verificado el 23/11/2026: 77 pruebas de la selecci├│n afectada, 190 de la suite completa (146 superadas, 44 omitidas) y 8 archivos PHP con `php -l` en verde.

## Fase 1 ÔÇö Home

- [x] **F1-01** Definir la estructura de secciones y el copy aprobado.
- [x] **F1-02** Crear `front-page.php` con el viewport principal y el `h1` accesible.
- [x] **F1-03** Implementar bloque de servicios (8).
- [x] **F1-04** Implementar bloque de proyectos destacados (retirado de la home posteriormente en F1-20).
- [x] **F1-05** Implementar proceso en 4 pasos.
- [x] **F1-06** Implementar prueba social real.
- [x] **F1-07** Bloque de ├║ltimos posts retirado de la home; Blog solo se enlaza desde el footer y `posts.php` no se carga.
- [x] **F1-08** Implementar CTA final con enlaces a `/presupuesto/` y `/contacto/`; el modal global queda para su fase.
- [ ] **F1-09** Configurar SEO on-page y schema Organization/WebSite.
- [x] **F1-10** Ajustada la tipograf├¡a m├│vil de la home; E2E responsive, teclado y axe superados el 19/11/2026. Revisi├│n visual aprobada; Lighthouse de producci├│n sigue pendiente.
- [x] **F1-11** Actualizar `docs/qa/fase-1.md` y cerrar la fase en local; Yoast y Lighthouse de producci├│n quedan como avisos.
- [x] **F1-12** Implementar la intro animada de la home (cortina + logo partido) con el v├¡deo de marca debajo, p├│ster de respaldo, `prefers-reduced-motion` y `h1` accesible.
- [x] **F1-13** Restaurada la intro con el v├¡deo como capa inferior; apertura por scroll verificada.
- [x] **F1-14** Contorno azul aplicado a ┬½l├¡nea┬╗; verificado en `intro.spec.js` y en el E2E completo del 19/11/2026.
- [x] **F1-15** Logo corporativo transparente aplicado al t├¡tulo; geometr├¡a y accesibilidad verificadas en nueve tama├▒os.
- [x] **F1-16** L├¡nea de conexi├│n animada al pasar el cursor, con pruebas de intro y movimiento reducido superadas.
- [x] **F1-17** L├¡nea transl├║cida con brillo situada detr├ís del texto; pruebas de intro superadas.
- [x] **F1-18** Tarjetas azules sin numeraci├│n y l├¡nea de conexi├│n aplicadas; pruebas de servicios y axe superadas.
- [x] **F1-19** L├¡nea y brillo de servicios ajustados a color hueso y pruebas superadas.
- [x] **F1-20** Proyectos retirados de la home y proceso en fondo hueso; pruebas espec├¡ficas y axe superadas.
- [x] **F1-21** Recorrido animado aplicado y probado en 390, 768 y 1440 px, sin JS y con movimiento reducido.
- [x] **F1-22** Proceso en bandas a ancho completo, con recorrido sincronizado y pruebas espec├¡ficas superadas.
- [x] **F1-23** Inversi├│n reversible de bandas implementada; pruebas de recorrido y axe en estados oscuros superadas.
- [x] **F1-24** Halo circular hueso aplicado a las flechas y pruebas de servicios y axe superadas.
- [x] **F1-25** Halo reducido a 18 px y opacidad 0,6; pruebas espec├¡ficas superadas.
- [x] **F1-26** Halo difuminado con aparici├│n suave y retardo; ajustado a `blur(2px)` y 1,5 s con retardo 0,1 s.
- [x] **F1-27** Contorno azul aplicado a ┬½conectar┬╗ y prueba espec├¡fica superada.
- [x] **F1-28** Relleno sustituido por l├¡nea de conexi├│n al pasar el cursor; pruebas espec├¡ficas superadas.
- [x] **F1-29** Pista de apertura visible al cargar y al volver arriba; prueba estabilizada y superada en los nueve anchos.
- [x] **F1-30** Destello azul en los t├¡tulos al completar cada banda; pruebas de proceso y lint JS superados.
- [x] **F1-31** T├¡tulo ampliado a escala de viewport y l├¡nea recuperada sobre el texto; pruebas de intro superadas.
- [x] **F1-32** Logo ampliado y alineado a la derecha en la intro; pruebas de intro superadas.
- [x] **F1-33** Logo ampliado y separado del margen derecho; geometr├¡a superada y fallo intermitente de la pista resuelto.
- [x] **F1-34** Contraste adaptado por zonas; superficie transl├║cida sustituida en F1-35 y cabecera verificada por E2E.
- [x] **F1-35** Cabecera transparente y navegaci├│n con tipograf├¡a display; pruebas de cabecera, geometr├¡a y lint superadas. La revisi├│n visual final de fondos mixtos queda registrada en QA de fase.
- [x] **F1-36** Logo de cabecera ampliado y sin sombra; pruebas espec├¡ficas y lint superados.
- [x] **F1-37** Logos de contraste alternados seg├║n la zona, con pruebas en escritorio y m├│vil y sin JS superadas.
- [x] **F1-38** Resaltado azul y texto tinta en ┬½conecta con tus clientes┬╗; pruebas de intro superadas.
- [x] **F1-39** Logo a la derecha del t├¡tulo ampliado; geometr├¡a verificada en nueve tama├▒os.
- [x] **F1-40** Presupuesto retirado del men├║ local y del respaldo; CTA conservado y navegaci├│n verificada. El formulario/modal y los men├║s de otros entornos se gestionan en Fase 5 y despliegue.
- [x] **F1-41** Cabecera compacta uniforme desde el inicio; sustituida por F1-57, que compacta al terminar la intro de dos viewports.
- [x] **F1-57** Cabecera compacta al terminar la intro de dos viewports en portada: hamburguesa + CTA azul flotante con el texto ┬½Pide presupuesto┬╗, sombra, compensaci├│n de posici├│n para evitar el salto al aparecer la hamburguesa, barra transparente con contraste por zonas y estado compartido con el compacto por ancho. Sin centinela: `IntersectionObserver` observa `[data-intro]`. Verificada en `header-compact.spec.js`, `smoke.spec.js` y E2E completo: 146 superadas y 46 omitidas el 24/11/2026. Numerada F1-57 porque F1-43 ya estaba asignada a la secci├│n de confianza.
- [x] **F1-58** Cabecera m├│vil en una sola fila a 305, 320, 360, 390 y 393 px: reducido el gap compacto a `clamp(4px, 1.6vw, 32px)` y el CTA a `padding-inline: clamp(6px, 2.2vw, 14px)` con `font-size: clamp(9px, 2.6vw, 10px)` y `letter-spacing: 0,06em`, sin cambiar el logo. Verificado con `header-compact.spec.js`, `home-responsive.spec.js`, `lint:css` y `lint:js`; los 6 fallos de formularios que hab├¡a ese d├¡a se cerraron el 01/12/2026 ajustando expectativas al CSS vigente en F5-18.
- [x] **F1-43** Secci├│n de confianza en fondo hueso, texto tinta y acento azul; pruebas responsive y axe superadas.
- [x] **F1-44** Animaci├│n de ┬½Ver m├ís┬╗ probada con hover, foco y movimiento reducido; enlace accesible fuera de la lista y colocado junto al texto.
- [x] **F1-45** Frase del t├¡tulo de confianza resaltada; pruebas de color, nombre accesible y responsive superadas.
- [x] **F1-46** Resaltado de ┬½Una l├¡nea de proceso┬╗ aplicado; pruebas de proceso en escritorio y m├│vil superadas.
- [x] **F1-47** Resaltado blanco aplicado al CTA; pruebas responsive y axe superadas.
- [x] **F1-48** Monograma del favicon a├▒adido al CTA; pruebas responsive y axe superadas.
- [x] **F1-49** Monograma transparente del CTA con contorno y s├¡mbolo blancos; pruebas espec├¡ficas y PHP superados.
- [x] **F1-50** Monograma del CTA con animaci├│n al pasar el cursor y movimiento reducido verificados.
- [x] **F1-51** Interacci├│n magn├®tica del monograma con alternativa sin JavaScript y movimiento reducido verificados.
- [x] **F1-52** Interacci├│n magn├®tica intensificada y a├▒o autom├ítico del pie con JavaScript y respaldo PHP verificados.
- [x] **F1-53** Pulso decorativo al hacer clic, con pruebas de rat├│n, teclado, t├íctil, di├ílogo y movimiento reducido superadas.
- [x] **F1-54** Separaci├│n reducida y conexi├│n proceso-confianza con scroll y alternativa est├ítica verificadas.
- [x] **F1-55** L├¡nea centrada entre ┬½Medimos┬╗ y ┬½Confianza┬╗ y recorrido responsive verificados.
- [x] **F1-56** A├▒adidos 16 px a cada secci├│n y verificados el centrado y el recorrido.
- [x] **F1-58** Tarjetas de servicios con `grid-auto-rows: 1fr`, altura uniforme y t├¡tulos alineados en eje Y en 768, 1024, 1280 y 1440 px.
- [x] **F1-59** Halo de flechas ajustado a 18 px, `blur(2px)` y transici├│n de opacidad 1,5 s con retardo 0,1 s.
- [x] **F1-60** ┬½Ver m├ís┬╗ convertido en enlace accesible, fuera de la lista, con contraste tinta sobre azul y colocado junto al texto de confianza.
- [x] **F1-61** Tipograf├¡a de intro ajustada en 305ÔÇô390 px; frase principal en una l├¡nea y geometr├¡a verificada en nueve tama├▒os.
- [x] **F1-62** E2E completo en verde: 102 superadas y 30 omitidas; `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` superados el 19/11/2026.
- [x] **F1-63** Subrayado de hover de la navegaci├│n en coral sobre fondo oscuro y coral profundo sobre fondo claro; colores forzados legibles. Verificado el 23/11/2026: prueba espec├¡fica en verde, `lint:css`, `lint:js` y E2E completo con 192 pruebas, 147 superadas y 45 omitidas.

## Fase 2 ÔÇö Nosotros

- [x] **F2-01** Copy y estructura definidos desde `/nosotros/`: misi├│n, ocho disciplinas y cuatro pasos del proceso; se descartan los porcentajes no verificables.
- [x] **F2-02** `page-nosotros.php` con hero, misi├│n, disciplinas, proceso y CTA en `template-parts/nosotros/`; equipo pendiente de personas reales con permiso.
- [x] **F2-03** CTA a `/presupuesto/` y enlace interno a `/servicios/`. No se a├▒ade enlace a `/proyectos/` desde esta p├ígina porque la plantilla llega en Fase 4.
- [x] **F2-06** Decisi├│n documentada: cada p├ígina p├║blica con plantilla propia y `page-generica.php` como reserva; sin textarea de Gutenberg para p├íginas.
- [x] **F2-07** Prototipo `prototype/nosotros.html` con direcci├│n visual Awwwards y contenido real adaptado.
- [x] **F2-08** E2E de contenido, enlaces, 320 px y axe en verde: 9 superadas en la ejecuci├│n focal de escritorio del 20/11/2026.
- [ ] **F2-04** Pendiente de SEO on-page con Yoast y Lighthouse de producci├│n.
- [x] **F2-05** Copy aprobado por el usuario el 19/11/2026 sin equipo ni porcentajes; el 20/11/2026 aprueba adem├ís recuperar ┬½soluciones innovadoras┬╗ como keyword del lead. El 20/11/2026 pide cifras de ejemplo en la misi├│n; m├ís tarde elimina la nota visible y se conserva la condici├│n de ejemplo solo en documentaci├│n y etiqueta accesible.
- [x] **F2-09** Umbral de cabecera declarativo por plantilla: portada 2 viewports, Nosotros `1`, Servicios borde superior de `#servicios-lista` al desaparecer la franja tinta de 64 px, gen├®ricas/legales `0,25` y ancho Ôëñ1024 px desde el inicio.
- [x] **F2-10** Correcciones visuales de Nosotros: l├¡nea dibujada en el hero, spacing reducido, lead con keywords, morph l├¡quido de la misi├│n, t├¡tulos de disciplinas alineados con la home, paso activo invertido y CTA centrado.
- [x] **F2-11** Documentaci├│n y verificaci├│n actualizadas: `lint:css`, `lint:js`, `php -l`, `git diff --check` y E2E completo en verde con 152 pruebas, 115 superadas y 37 omitidas.
- [x] **F2-12** Segunda ronda de correcciones visuales: hero sin animaci├│n de texto, lead invertido con keywords apiladas y logo final, misi├│n con efecto l├¡quido invertido y centrada, rail con ┬½Enfoque┬╗ y CTA ├║nico de servicios sobre blanco.
- [x] **F2-13** Tercera ronda de correcciones visuales: hero m├ís peque├▒o con contorno azul y l├¡nea ampliada, pausa del enfoque con logo negro de contraste, cabecera con logo negro sobre bloques claros, agua animada y ┬½realidades┬╗ en min├║sculas, servicios con composici├│n editorial, y proceso con grid corregido y activo blanco. Verificaci├│n completa en verde con 156 pruebas, 118 superadas y 38 omitidas.
- [x] **F2-14** Cuarta ronda de correcciones visuales: l├¡nea del hero en 2,6 s, logo del enfoque m├ís grande y desplazado, agua de la misi├│n en 2,8 s con revelaci├│n retardada, gap reducido, cuatro cifras de ejemplo marcadas como pendientes de validar y CTA de servicios convertido en panel azul con CTA blanco y flecha diagonal. Verificaci├│n completa en verde con 156 pruebas, 118 superadas y 38 omitidas.
- [x] **F2-15** Quinta ronda de correcciones visuales: l├¡nea del hero dibujada desde arriba sin hover, cierre del enfoque con monograma cuadrado y centrado, revelaci├│n de la misi├│n a 2 s, cifras unidas por un recorrido SVG, servicios con trazos/nodos y CTA de contraste invertido, ┬½Una direcci├│n.┬╗ resaltada y retirada de ├¡ndices num├®ricos. Verificaci├│n completa en verde con 158 pruebas, 120 superadas y 38 omitidas.
- [x] **F2-16** Sexta ronda de correcciones: revelaci├│n de la misi├│n a 1,5 s, texto de criterio acercado al texto animado, recorrido de cifras sin divisoria ni m├írgenes amplios, eliminaci├│n de la nota visible de datos de ejemplo y lede de servicios destacada sobre tarjeta blanca con borde azul profundo. Verificaci├│n completa en verde con 158 pruebas, 120 superadas y 38 omitidas.
- [x] **F2-17** Servicios de la home con descripci├│n en hueso sobre placa tinta al 15 %, texto de Consultor├¡a reducido a tres l├¡neas y CTAs alineados en cada fila mediante altura m├¡nima de tres l├¡neas. Verificaci├│n completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-18** S├®ptima ronda de Nosotros: rail con enlace activo y `aria-current="location"` seg├║n la secci├│n visible, tres iconos SVG junto al monograma del enfoque y gr├ífico de servicios reducido a tres trazos sin nodos circulares. Verificaci├│n completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-19** Octava ronda de Nosotros: marcadores del rail sobre la l├¡nea en vez de junto a los t├¡tulos, l├¡nea del hero de 3 px con halo de iluminaci├│n, iconos del enfoque grandes y transparentes solapando el monograma, revelaci├│n de la misi├│n a 1 s y l├¡nea de cifras disparada al entrar en el bloque. Verificaci├│n completa en verde con 160 pruebas, 122 superadas y 38 omitidas.
- [x] **F2-20** Novena ronda de Nosotros: hero sin recuadro visible, primer nodo del rail unificado con el comienzo y progreso exacto en cada bloque, iconos serios de trazo fino sin rotaciones, microcopia discreta para el hover de la misi├│n y hover de contraste en los botones finales. Verificaci├│n completa en verde con 162 pruebas, 124 superadas y 38 omitidas.
- [x] **F2-21** D├®cima ronda de Nosotros: nodo de inicio expl├¡cito y Enfoque visible a intervalos iguales en un rail m├ís largo, progreso desde el comienzo hasta Enfoque y trazos mucho m├ís finos con el icono de creatividad convertido en pincel. Verificaci├│n completa en verde con 164 pruebas, 125 superadas y 39 omitidas.
- [x] **F2-22** Und├®cima ronda de Nosotros: el rail se desactiva por completo en el hero y al volver arriba, trazos reducidos a 0,2 con pincel de artista y p├írrafo de criterio movido encima del texto l├¡quido. Verificaci├│n completa en verde con 164 pruebas, 125 superadas y 39 omitidas.
- [x] **F2-23** Duod├®cima ronda de correcciones visuales: cierre del enfoque sin iconos y con dos l├¡neas finas sincronizadas con el monograma, rail oculto a Ôëñ760 px y descripci├│n de servicios de la home en blanco sin placa, con texto grande y CTAs alineados por `flex: 1`; el peso se ajust├│ despu├®s en F2-24. Verificaci├│n completa en verde con 166 pruebas, 126 superadas y 40 omitidas.
- [x] **F2-24** Decimotercera ronda de correcciones visuales: descripci├│n de servicios en blanco fino de 24 px / 400 sin placa, monograma del enfoque centrado con el bloque final de keywords, dos l├¡neas de 2 px en azul profundo con nodo circular de 8 px como el recorrido de proceso y gap de 24ÔÇô40 px entre el p├írrafo de misi├│n y su animaci├│n. Verificaci├│n completa en verde con 166 pruebas, 126 superadas y 40 omitidas.
- [x] **F2-25** Rail de Nosotros con ┬½Inicio┬╗ como primer enlace hacia `#inicio`, nodo de comienzo con el mismo estado blanco del resto, activo en el hero y al volver arriba. Verificaci├│n completa en verde el 24/11/2026 con 198 pruebas, 151 superadas y 47 omitidas a 2 workers.
- [x] **F2-26** Correcci├│n del men├║ del rail de Nosotros: bajado a 12 px del borde inferior para no solapar la l├¡nea a 1280 ├ù 720, con prueba de geometr├¡a dedicada. Verificaci├│n completa en verde el 24/11/2026 con 202 pruebas, 154 superadas y 48 omitidas a 2 workers.

## Fase 3 ÔÇö Servicios

- [x] **F3-01** Copy de los 8 servicios extra├¡do de `inc/servicios.php` y compartido con la home; ┬½Tecnolog├¡a┬╗ pasa a ┬½Consultor├¡a┬╗ con ancla `#consultoria` y ┬½Dise├▒o web┬╗ conserva `#diseno-web`.
- [x] **F3-02** `page-servicios.php` con `template-parts/servicios/intro.php`, `cards.php` y `cta.php`; rail lateral con tres nodos y sin ├¡ndices.
- [x] **F3-03** Cuadros CSS/JS vanilla con posiciones y capas irregulares; ┬½Saber m├ís┬╗ abre modal con descripci├│n, tres entregables y CTA a `/presupuesto/`; fallback sin JS y `prefers-reduced-motion`.
- [x] **F3-04** Enlaces desde la tarjetas de la home y el footer. El 20/11/2026 el usuario confirma que Blog solo aparece como enlace en el footer y no en la home ni en posts.
- [ ] **F3-05** Configurar SEO on-page por servicio con Yoast en producci├│n; en local queda como aviso por `noindex`.
- [x] **F3-06** Verificaci├│n local de anclas, teclado, axe, sin JS, overflow en 320/390/768/1024/1440 y Lighthouse configurado para `/servicios/`. Lighthouse local: rendimiento `0,79` en Servicios (`0,76` en la home de referencia) y SEO `0,61` como aviso por `noindex`; producci├│n queda pendiente.
- [x] **F3-07** `docs/qa/fase-3.md`, `docs/specs.md`, `docs/tests.md`, `GUIA-DEL-TEMA.md` y `AGENTS.md` actualizados el 20/11/2026.
- [x] **F3-08** Redise├▒o de Servicios el 23/11/2026 tras el rechazo de la ├│rbita: ocho cuadros solapados, ┬½Saber m├ís┬╗ con modal accesible y CTA a presupuesto, retirada de ├¡ndices del rail. Etiquetas del rail agrupadas abajo como en Nosotros; el progreso interpola entre nodos y cada salto termina en su fracci├│n exacta. Verificaci├│n local: 22 pruebas (18 superadas y 4 omitidas), suite completa con 144 superadas y 44 omitidas a 2 workers, linters y PHP en verde. Restaurado `.sj-service__text` a 24 px / 400 en la home tras detectar regresi├│n de contraste. Ajustado el hueco azul inferior del bloque de tarjetas con un `margin-bottom` negativo responsive, sin alterar las posiciones `x/y` elegidas.
- [x] **F3-09** Nuevo inicio de Servicios el 24/11/2026: se retira el include de `intro.php`, el panel azul abre con el `h1` ┬½Ocho maneras de conectar.┬╗, se a├▒ade `#servicios-conexion` con l├¡nea SVG y tres estaciones alimentadas por el campo `fase` de `sj_get_services()`, y el rail pasa a Servicios/Conexi├│n/Contacto en `0/50/100 %`. Verificaci├│n completa en verde con 198 pruebas, 151 superadas y 47 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-10** Correcciones visuales de Servicios el 24/11/2026: ┬½maneras de conectar.┬╗ en tinta, padding inferior azul reducido a 24ÔÇô40 px, eyebrow ┬½Una sola l├¡nea que lo conecta todo┬╗, lede ┬½Estrategia, forma y t├®cnica en una misma l├¡nea.┬╗ sobre azul el├®ctrico con texto blanco de 24 px y hover/foco/activo del mapa con fondo azul profundo y texto blanco. Verificaci├│n completa en verde con 202 pruebas, 154 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-11** Ajustes finales de Servicios el 24/11/2026: hueco azul recortado con `margin-bottom` negativo sin acercar las tarjetas (40ÔÇô160 px en escritorio, 24 px a Ôëñ980 px), hover/foco individual del mapa con relleno de izquierda a derecha en `--sj-color-blue` y texto `--sj-color-ink`, corregido en F3-12 a `--sj-color-blue-deep` con texto hueso, y ┬½l├¡nea┬╗ en tinta dentro de la lede. El test de geometr├¡a espera `document.fonts.ready` para evitar mediciones antes de cargar la fuente. Verificaci├│n completa en verde con 204 pruebas, 156 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-12** Correcci├│n de hover del mapa el 24/11/2026: se retira el fondo cuadrado a├▒adido a Pensar, Crear y Conectar; solo los enlaces del mapa vuelven a rellenarse de izquierda a derecha con `--sj-color-blue-deep` y su texto pasa a blanco hueso en hover, foco y activo. Las estaciones conservan el color de t├¡tulo, texto e ├¡ndice y solo actualizan su marcador con `.is-active`. El test de geometr├¡a mide la posici├│n sin transformar de las tarjetas para evitar variaciones por rotaci├│n y rejilla m├│vil. Verificaci├│n completa en verde con 206 pruebas, 158 superadas y 48 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-13** Umbral de cabecera en Servicios el 24/11/2026: al haberse eliminado el primer viewport, la cabecera ya no compacta al cumplir `innerHeight`. Tras corregir la interpretaci├│n, `data-header-collapse-target="#servicios-lista"` con `data-header-collapse-edge="top"` compacta cuando desaparece la franja tinta de 64 px del nav y el bloque azul llega al borde superior. Verificado en `header-compact.spec.js` junto a portada, Nosotros, gen├®ricas, m├│vil y sin JS; suite completa con 208 pruebas, 159 superadas y 49 omitidas a 2 workers, linters, PHP y `git diff --check`.
- [x] **F3-14** Renombrar ┬½Dise├▒o web┬╗ a ┬½Desarrollo web/app┬╗ en `inc/servicios.php`, home y `/servicios/`, conservando el ancla `#diseno-web`; alineaci├│n de t├¡tulos, textos y CTAs verificada en `services.spec.js` y `page-servicios.spec.js`.

## Fase 4 ÔÇö Proyectos

- [x] **F4-00** Prototipo visual de `/proyectos/` creado en `prototype/proyectos.html`: lista con foco por scroll, imagen entre t├¡tulo activo y resto, modal horizontal con cuatro slides y cinco SVG ficticios marcados como maqueta. No es contenido real ni sustituye el CPT.
- [x] **F4-01** CPT `proyecto` registrado en `inc/proyectos/cpt.php`: privado, `show_ui`, sin single ni archivo p├║blico (`public=false`, `publicly_queryable=false`, `has_archive=false`, `rewrite=false`).
- [x] **F4-02** Campos reales implementados en `inc/proyectos/admin.php` y `inc/proyectos/render.php`: t├¡tulo, portada y diapositivas 2/3 con texto e imagen. No se usa `inc/proyectos/campos.php` ni `register_post_meta`.
- [x] **F4-03** Sanitizaci├│n aplicada en guardado: `sanitize_textarea_field` para textos y `absint` para im├ígenes; meta keys `_sj_slide2_text`, `_sj_slide2_image`, `_sj_slide3_text`, `_sj_slide3_image`.
- [x] **F4-04** Meta box ┬½Contenido del proyecto (diapositivas)┬╗ con nonce `sj_proyecto_meta` y separaci├│n clara entre diapositiva 2 y 3.
- [x] **F4-05** Media uploader de WordPress en el meta box (botones Elegir/Quitar imagen y vista previa).
- [x] **F4-06** No hay ajustes de campos opcionales: el modelo definitivo usa solo los campos aprobados de 3 diapositivas.
- [x] **F4-07** `page-proyectos.php` usa `sj_proyectos_get_items()` y el CPT real; sin datos demo.
- [x] **F4-08** Modal `<dialog>` con tres diapositivas y fallback sin JS en `template-parts/proyectos/`.
- [x] **F4-09** Orden por `menu_order ASC, title ASC`, controlable desde Atributos de la p├ígina.
- [x] **F4-10** Fallback sin JS con ficha anclable; im├ígenes ausentes resueltas con `proyecto-placeholder.png`.
- [x] **F4-11** Crear/editar/publicar verificado en admin local con 24 proyectos sembrados; datos reales cargados en producci├│n confirmados por el usuario.
- [ ] **F4-12** Pendiente verificaci├│n final de teclado, ESC, foco, axe y responsive sobre la versi├│n actual.
- [x] **F4-13** `docs/proyectos.md`, `docs/qa/fase-4.md`, `docs/guia-editor.md`, `GUIA-DEL-TEMA.md` y `wp-content/themes/sj-theme/GUIA-USUARIO.md` actualizados al modelo real.
- [x] **F4-26** Paginaci├│n implementada: 6 proyectos por p├ígina, `?proyectos_pagina=N`, paginador solo si hay m├ís de una p├ígina.
- [x] **F4-27** UI del modal limpiada: sin banda inferior, sin t├¡tulo duplicado en portada y sin etiquetas peque├▒as redundantes.
- [x] **F4-28** Stats de Nosotros actualizadas y bloque de confianza de la home con 13 clientes reales.
- [x] **F4-14** Maqueta local de `/proyectos/` en `page-proyectos.php` con lista con foco por scroll, fichas `<dialog>`, fallback sin JS y cinco SVG ficticios marcados como maqueta; no sustituye el CPT real.
- [ ] **F4-15** `pending` ÔÇö Maqueta local con cierre discreto y rail Inicio/Lista/Contacto; ├║ltimo nombre centrable y anclas/nodos verificados. Pendiente de revisi├│n visual del usuario y QA completa de la Fase 4.
- [ ] **F4-16** `pending` ÔÇö Cierre compactado y bot├│n naranja de contacto implementados en local; centrado, rail y fallback verificados. Pendiente de revisi├│n del usuario y QA completa de Fase 4.
- [ ] **F4-17** `pending` ÔÇö Lista de maqueta con fondo hueso, textos oscuros, acentos azules e imagen activa atenuada; cabecera, accesibilidad e interacciones verificadas en local. Pendiente de revisi├│n del usuario y QA completa de Fase 4.
- [ ] **F4-18** `pending` ÔÇö Modal de maqueta simplificado y navegaci├│n con rueda, flechas y teclado implementada; si el contenido excepcionalmente no cabe, la rueda desplaza primero el modal hasta su l├¡mite. Pendiente de revisi├│n visual del usuario y QA completa de Fase 4.
- [ ] **F4-19** `pending` ÔÇö Modal sin borde, cierre azul sin c├¡rculo y transici├│n suave entre diapositivas, respetando movimiento reducido. Pendiente de revisi├│n visual del usuario y QA completa de Fase 4.
- [ ] **F4-20** `pending` ÔÇö Inicio de textos alineado y cabecera compactada al alcanzar el primer texto en Proyectos, Contacto y Presupuesto. Verificado en local; pendiente de revisi├│n visual del usuario y QA de fases 4 y 5.
- [ ] **F4-22** `pending` ÔÇö Imagen activa ampliada hacia la izquierda sin mover su extremo derecho, probada en cinco anchos; pendiente de revisi├│n visual del usuario y QA de fase.
- [ ] **F4-23** `pending` ÔÇö Modal compactado sin nota de demostraci├│n ni scroll vertical en tama├▒os probados; se conserva como alternativa cuando el contenido no cabe. Pendiente de revisi├│n visual y QA de fase.
- [x] **F4-24** `completed` ÔÇö Hero de maqueta reescrito como manifiesto tipogr├ífico ┬½Pensar. Crear. Conectar.┬╗, con nota ┬½Del criterio a la prueba. Cinco trabajos de maqueta.┬╗, etiqueta ┬½Datos ficticios de maqueta┬╗, revelado por `clip-path` y seguimiento del puntero por `--sj-pointer-x`; sin conector, nodos ni miniaturas. E2E, axe, overflow y movimiento reducido verificados en desktop y mobile; revisi├│n visual aprobada por el usuario el 30/11/2026.
- [x] **F4-25** `completed` ÔÇö Relevo sticky y parallax entre el hero y la lista: el hero queda fijado, la lista asciende sobre ├®l y el manifiesto se desvanece y desplaza con `--sj-proyectos-exit`; el progreso usa la posici├│n de `#proyectos-lista` y vuelve a estado est├ítico con movimiento reducido. E2E, axe, overflow a 320 y rail verificados en desktop y mobile; suite completa en 320 pruebas, 262 superadas, 58 omitidas y 0 fallos tras F5-18. Revisi├│n visual aprobada por el usuario el 30/11/2026.

## Fase 5 ÔÇö Contacto y presupuesto

- [x] **F5-01** Crear `page-contacto.php`, `template-parts/forms/contacto.php` y el formulario de contacto con los campos acordados.
- [ ] **F5-02** Crear el modal global de presupuesto; el CTA sigue enlazando con `/presupuesto/` como alternativa sin JS.
- [x] **F5-03** Crear `page-presupuesto.php`, `template-parts/forms/presupuesto.php` y el formulario de presupuesto con el selector de servicios de `sj_get_services()`.
- [x] **F5-04** Implementar validaci├│n servidor, nonce, honeypot y trampa de tiempo.
- [x] **F5-05** Implementar l├¡mite de frecuencia por IP+email con transients de 10 minutos.
- [x] **F5-06** Implementar env├¡o con `wp_mail`, `Reply-To`, asunto `[Web]` y tres destinatarios por formulario.
- [x] **F5-19** `completed` - Email de notificaci├│n HTML con identidad SJ (logo, campos en tarjeta, mensaje destacado) y alternativa texto plano; mismo formato para contacto y presupuesto. Implementado en `inc/forms.php` y subido a producci├│n el 15/12/2026; pendiente verificaci├│n de render en buz├│n real.
- [x] **F5-07** Implementar estados de ├®xito/error con `role="status"` y `aria-live="polite"`.
- [x] **F5-08** Implementar fallback sin JS mediante POST a la misma p├ígina y redirecci├│n con `?sj=ok`.
- [x] **F5-09** Configurar y probar SMTP local con MailHog y el mu-plugin `wp-content/mu-plugins/sj-mailhog.php`; SMTP de producci├│n sigue pendiente.
- [x] **F5-10** Verificar accesibilidad, responsive y correo real en local: axe, formularios AJAX y sin JS, honeypot, subjects, tres destinatarios y `Reply-To`. El correo real en producci├│n queda pendiente.
- [x] **F5-11** Actualizar `AGENTS.md`, `docs/plan.md`, `docs/specs.md`, `docs/tasks.md`, `docs/tests.md`, `docs/deploy.md`, `docs/guia-editor.md`, `docs/proyectos.md`, `docs/qa/fase-4.md`, `docs/qa/fase-5.md` y `GUIA-DEL-TEMA.md` con el estado local de la fase.
- [x] **F5-14** Ajustar el redise├▒o seg├║n la referencia compartida: letras grandes que caen desde arriba, campos de l├¡nea sin cajones, placeholders en may├║sculas sin label visible, retirada de t├¡tulos y fases de presupuesto, y gap lateral reducido; verificado con 232 pruebas, 183 superadas y 49 omitidas.
- [x] **F5-15** Quitar de contacto el listado lateral, la fase y la l├¡nea azul sobre el formulario; subir el panel con fondo transparente, l├¡neas y placeholders blancos y texto escrito en blanco con peso `400`; verificado con 232 pruebas, 183 superadas y 49 omitidas.
- [x] **F5-16** Igualar presupuesto al formato oscuro de contacto conservando su lista lateral, reservar los huecos de error para evitar desplazamientos en eje Y y compartir tipograf├¡a entre campos, selects y opciones; verificado con 238 pruebas, 189 superadas y 49 omitidas.
- [x] **F5-17** Resaltar ┬½l├¡nea de conexi├│n┬╗ en contacto y ┬½conexi├│n┬╗ en presupuesto con fondo azul, texto tinta y subrayado de 2 px que se dibuja de izquierda a derecha; verificado con 312 pruebas, 244 superadas, 58 omitidas y 10 fallos conocidos, con el subrayado visible al reducir movimiento.
- [x] **F5-18** Cerrar los 6 fallos E2E de formularios seg├║n decisi├│n del usuario: ajustar expectativas al CSS vigente sin tocar estilos ÔÇötexto escrito blanco con peso `400` y opciones de select a `15px`ÔÇö, documentar la tipograf├¡a real y hacer que los contextos sin JS usen `baseURL`. Suite completa 320/262/58/0 y `lint:js` en verde el 01/12/2026.
- [x] **F5-13** Redise├▒ar contacto y presupuesto con letras que caen, direcci├│n visual diferenciada, contraste y accesibilidad conservados.
- [ ] **F5-12** Cerrar la fase tras implementar el modal global y verificar SMTP y correo real en producci├│n.

## Fase 6 ÔÇö Blog y categor├¡as

- [x] **F6-01** Listado y paginaci├│n en `index.php`; p├ígina `blog` creada y asignada como p├ígina de entradas en local el 19/11/2026. Trabajo adelantado; la Fase 6 sigue pendiente en el estado global.
- [x] **F6-02** `completed` ÔÇö `single.php` con imagen, meta, contenido, categor├¡as, relacionados con estado vac├¡o, navegaci├│n entre entradas y CTA a presupuesto/contacto. Sin comentarios, autor ni etiquetas.
- [x] **F6-03** `completed` ÔÇö `category.php` con t├¡tulo, descripci├│n de categor├¡a, listado y paginaci├│n.
- [x] **F6-10** `completed` - Redise├▒o del listado blog (15/12/2026): tarjetas horizontales full-width (imagen/meta/t├¡tulo/extracto/CTA, fallback SJ, hover l├¡nea azul, `prefers-reduced-motion`), hero `Actualidad` / `Lo que mueve tu sector digital.` con animaci├│n de t├¡tulo, y filtro de categor├¡as nativas auto-generado (┬½Todas┬╗ + categor├¡as con ÔëÑ1 entrada publicada; no etiquetas). Aplicado en `index.php`, `category.php`, `search.php`, `single.php` (relacionadas compactas) y home posts. Desplegado en producci├│n (9 archivos del tema).
- [x] **F6-04** `completed` ÔÇö `search.php` con formulario accesible, resultados, extracto, paginaci├│n y estado vac├¡o.
- [x] **F6-05** `completed` ÔÇö Sin comentarios visibles, sin etiquetas visibles, sin archivo de autor y redirecciones `/tag/*` y `/author/*` a `/blog/` implementadas.
- [x] **F6-06** `completed` ÔÇö CTA compartido en listado y categor├¡as, CTA propio en la entrada y enlaces internos de categor├¡a y navegaci├│n.
- [ ] **F6-07** `pending` ÔÇö Verificar en producci├│n SEO de `/blog/`, categor├¡as, b├║squeda y entradas nuevas; alcance ajustado a blog desde 0, sin 93 posts migrados.
- [ ] **F6-08** `pending` ÔÇö axe local sin cr├¡ticos ni serios en seis rutas del blog y sin overflow en 320/768/1024; queda Lighthouse m├│vil en producci├│n.
- [ ] **F6-09** `pending` ÔÇö Cerrar `docs/qa/fase-6.md` cuando se verifique el SEO en producci├│n y se apruebe la fase.

## GEO - Generative Engine Optimization

- [x] **G0-01** docs/geo.md creado con principios, checklist y criterio de aceptacion.
- [x] **G0-02** Referencia GEO añadida en docs/seo.md.
- [x] **G4-00** Base tecnica: inc/seo/schema.php añade ItemList/Service en /servicios/ (solo produccion, sin duplicar schema de Yoast).
- [x] **G1-01** Copy de Home ajustado en local: propuesta de valor explicita (agencia de marketing digital en España) y prueba social contextualizada.
- [x] **G1-02** Copy de Nosotros ajustado en local: entidad/alcance ES, publico (marcas y pymes) y stats no validadas sustituidas por capacidades verificables.
- [x] **G1-03** Contacto/footer ajustados en local: definicion de servicio, mail publico visible y tagline de marca en footer.
- [ ] **G2-01** Aprobar plantilla de copy por servicio (que es, para quien, problema, entregables, resultado sin cifras).
- [ ] **G2-02** Aplicar plantilla a los 8 servicios (requiere copy aprobado).
- [ ] **G2-03** Definir FAQ real visible en Servicios.
- [ ] **G2-04** Añadir FAQPage JSON-LD solo si la FAQ es visible y aprobada.
- [ ] **G4-01** Validar schema Yoast en produccion (sin duplicados).
- [ ] **G4-02** Extender inc/seo/schema.php con ContactPage/AboutPage segun huecos reales de Yoast.
## Fase 7 ÔÇö Migraci├│n, SEO, QA y lanzamiento

- [x] **F7-13** `completed` ÔÇö Plantilla com├║n ┬½P├íginas legales┬╗ y documentaci├│n implementadas en local; integraci├│n con tres p├íginas simuladas superada sin crear p├íginas. La plantilla detecta autom├íticamente los H2 del editor y los convierte en acorde├│n nativo; los H1 del contenido se bajan a H2 para no duplicar el H1 del t├¡tulo. Publicadas en producci├│n el 27/11/2026: `/aviso-legal/` (id 28), `/politica-de-privacidad/` (id 36) y `/politica-de-cookies/` (id 40), las tres con `page-legal.php`, t├¡tulos corregidos, contenido real y acorde├│n verificado en HTML. Quedan el QA responsive/axe/Lighthouse de esas URLs dentro de F7-11 y la prueba de SMTP en F7-14.
- [ ] **F7-14** `pending` ÔÇö SMTP real de SJ a la espera de la contrase├▒a del buz├│n cdmon. Configuraci├│n por WP-admin; todav├¡a no se ha realizado la prueba de env├¡o sin SMTP en producci├│n y se har├í en el futuro comprobando entrega, `From`, SPF y DKIM. Queda registrado en `docs/deploy.md`, `docs/guia-editor.md` y esta lista.
- [ ] **F7-01** Exportar la base de datos con phpMyAdmin y subir tema y `wp-content/uploads/` por FTP/FileZilla, sin plugins de migraci├│n.
- [ ] **F7-02** Limpiar p├íginas, plugins, tema y contenido no migrado.
- [ ] **F7-03** Verificar 93 posts, 15 categor├¡as, autor y metadatos Yoast.
- [ ] **F7-04** Corregir im├ígenes y enlaces `http://`.
- [ ] **F7-05** Activar las 19 redirecciones 301 y las reglas de tags/autor.
- [ ] **F7-06** Revisar `robots.txt`, sitemap, canonical, OG y schema.
- [ ] **F7-07** Configurar GSC con el usuario invitado.
- [ ] **F7-08** Backup previo al despliegue.
- [ ] **F7-09** Subir el tema y configurar el sitio en cdmon.
- [ ] **F7-10** Probar formularios, SMTP, men├║s, modales y redirecciones en producci├│n.
- [ ] **F7-11** Ejecutar QA final y Lighthouse en producci├│n.
- [ ] **F7-12** Documentar rollback y cerrar la fase.
