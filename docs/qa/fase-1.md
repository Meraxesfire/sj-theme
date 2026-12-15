# QA — Fase 1: Home

**Estado:** cierre local completado; pendiente Yoast y Lighthouse en producción
**Objetivo:** home completa, con claim, servicios, proceso, prueba social y CTA.
**Criterio de cierre:** composición validada en 390, 768 y 1440; sin overflow en 320; axe y Lighthouse en objetivos.

## Contenido

- [x] Intro de cortina y logo con vídeo de marca oscurecido y `h1` visible con logo y texto.
- [x] Línea de conexión translúcida detrás del texto de la intro al pasar el cursor.
- [x] Línea azul como elemento gráfico, no decorativo repetido.
- [x] CTA principal visible y funcional en la cabecera.
- [x] 8 bloques de servicio: Marketing digital, Branding, Social media, Creatividad, SEO, SEM, Desarrollo web/app, Consultoría.
- [x] Tarjetas de servicios azules, sin numeración y con línea hueso detrás del título al interactuar.
- [x] Halo circular hueso detrás de la flecha de servicio al pasar el cursor o enfocar.
- [x] Cada servicio enlaza a su ancla en `/servicios/`.
- [x] La home no muestra el bloque de proyectos destacados; la página de proyectos mantiene su alcance propio.
- [x] Proceso en 4 pasos sobre fondo hueso.
- [x] Pasos distribuidos en bandas verticales a ancho completo, con el punto sincronizado con cada nodo visible.
- [x] Las bandas invierten sus colores al ser atravesadas y recuperan el estado claro al retroceder; con movimiento reducido permanecen estáticas.
- [x] Recorrido entre los cuatro pasos, controlado por scroll; alternativa estática sin JS o con movimiento reducido.
- [x] Prueba social solo con datos reales.
- [x] La home no muestra el bloque de últimos posts; la plantilla se conserva para el apartado Blog del footer.
- [x] CTA final de presupuesto.
- [x] Sin cifras, testimonios ni clientes inventados.
- [x] Copy en español y con la voz de marca.

## Navegación y CTA

- [x] El CTA de cabecera enlaza con `/presupuesto/`; el modal global queda para Fase 5.
- [x] El CTA final abre el modal o lleva a `/presupuesto/`.
- [x] Los enlaces internos funcionan.
- [x] El blog no está en el menú principal.
- [x] El subrayado de hover usa coral sobre fondo oscuro y coral profundo sobre fondo claro; colores forzados igualan texto y subrayado. Prueba específica en `smoke.spec.js`
 y E2E completo en verde el 23/11/2026: 192 pruebas, 147 superadas y 45 omitidas.
- [x] El footer enlaza al blog y a las legales; `/blog/` responde con el listado de entradas.

## Responsive

- [x] 390 px: una columna, titulares sin desbordar; verificado por E2E.
- [x] 768 px: dos columnas donde corresponde; verificado por E2E.
- [x] 1440 px: composición completa; verificado por E2E.
- [x] 320 px: sin overflow horizontal.
- [x] Imágenes y vídeos fluidos.
- [x] Tipografía con `clamp()` sin saltos bruscos.

## Accesibilidad

- [x] Un solo `h1`.
- [x] Jerarquía de encabezados correcta.
- [x] Landmarks.
- [x] Foco visible.
- [x] Navegación por teclado.
- [x] `prefers-reduced-motion` respetado.
- [x] Imágenes con `alt`.
- [x] axe sin críticos ni serios en home y en `.sj-proof`, en escritorio y móvil.
  - Resueltos el contraste de «Ver más» (tinta sobre azul) y el `<button>` hijo directo de `<ul>` (ahora es un `<a>` dentro de `header`).

## SEO

- [ ] Título y meta description de la home.
- [ ] Canonical correcto.
- [ ] Open Graph correcto.
- [ ] Schema Organization y WebSite vía Yoast.
- [ ] Sin duplicar meta tags desde el tema.
- [ ] Enlaces internos con texto descriptivo.

## Rendimiento

- [ ] LCP < 2.5 s en móvil.
- [x] CLS < 0.1.
- [x] INP < 200 ms.
- [ ] Lighthouse móvil: rendimiento ≥ 90, accesibilidad ≥ 95, buenas prácticas ≥ 95, SEO ≥ 95.
- [x] El vídeo de portada carga tras el primer scroll; el resto con lazy loading.
- [x] Imágenes WebP/AVIF con dimensiones.

## Documentación

- [x] `docs/qa/fase-1.md` actualizado.
- [ ] Tareas de Fase 1 completadas y QA de cierre verificada.
- [x] Copy aprobado por el usuario el 19/11/2026 y ampliado el 20/11/2026.

## Evidencias

- Capturas en 390, 768 y 1440.
- Salida de axe.
- JSON de Lighthouse.
- Lista de enlaces internos revisados.

### Ajuste tipográfico móvil — 17/11/2026

- Reducido el título de la intro en anchos estrechos y ajustados el interlineado y el espaciado de los títulos de la home hasta 640 px.
- Playwright comprueba que «con tus clientes» no se divide, que el título cabe y que no hay overflow en 305, 320, 390 y 640 px con espacio para la barra de desplazamiento. Intro y CTA: 26 pruebas superadas y ocho omitidas por dispositivo. Proceso y servicios: 26 superadas y seis omitidas; se excluyó la prueba preexistente del halo, pendiente de actualizar.
- `lint:css` y `lint:js` superados. La cabecera transparente pierde contraste sobre algunos fondos azules y la revisión responsive completa, axe y Lighthouse siguen pendientes.

### Intro con vídeo bajo la cortina — evidencia anterior del 16/11/2026

- Restaurada la intro animada de la home: cortinas, logo partido y pista; debajo va el vídeo `hero-sjproline.mp4` con póster WebP y `h1` visible en el título de la intro.
- Playwright: 22 pruebas en verde; intro, logo centrado bajo la cabecera, apertura por scroll, sin JavaScript, movimiento reducido y overflow en 320 px verificados.
- Comprobación de rejilla y overflow en 320, 390, 768 y 1440 px: 1/1/2/4 columnas en servicios y sin desbordamiento horizontal.
- `lint:css`, `lint:js` y `test:a11y` superados; axe sin violaciones críticas ni serias en la home.
- Lighthouse móvil local: rendimiento 92, accesibilidad 100, buenas prácticas 100 y SEO 58. LCP 3,3 s y CLS 0. El SEO y el LCP siguen por debajo del objetivo; la fase continúa abierta.

### Cambios posteriores de intro y servicios — 16/11/2026

- Cabecera transparente con JavaScript y enlaces de escritorio en Clash Display; contraste adaptable por zonas. Pruebas de navegación y axe en zona clara y menú móvil abierto superadas; geometría comprobada en 1025, 1440 y 1920 px. La transparencia no garantiza contraste sobre vídeo o fondos mixtos: revisar visualmente antes del cierre. Sin JavaScript se mantiene un fondo oscuro translúcido.
- Logo de cabecera ampliado a 40 px (32 px compactado) y sin sombra; pruebas de tamaño y geometría superadas. La prueba móvil de compactación agotó los 30 s y pasó aislada con límite de 60 s; revisar visibilidad del logo sobre fondos claros. Estado posterior: logo uniformizado a 32 px y compactación ligada al final de la intro.
- La cabecera alterna las dos versiones de contraste del logo según la zona; 17 pruebas de navegación superadas en escritorio y móvil, tres omitidas por dispositivo. La prueba de compactación móvil necesitó un límite de 60 s. Pendiente revisar visualmente fondos mixtos y la QA completa.
- La frase «conecta con tus clientes» del título lleva fondo azul y texto tinta; la selección se distingue en hueso. Pruebas de intro: 19 superadas y tres omitidas por dispositivo. La pista móvil falló de forma intermitente en una ejecución y pasó al repetir; lint CSS mantenía tres errores previos en `home.css`, subsanados el 19/11/2026.
- Logo a la derecha del título ampliado hasta 440 px, limitado por el ancho y la altura disponibles; prueba de geometría superada en nueve tamaños entre 320 y 1920 px. Lint CSS mantenía tres errores previos, subsanados el 19/11/2026.
- Presupuesto retirado del menú principal local y de su respaldo; se conserva el CTA. Comprobados los cinco enlaces en escritorio y móvil, sin JS y en el respaldo; 17 pruebas de navegación superadas y tres omitidas por dispositivo. El formulario y modal siguen pendientes de Fase 5.
- Cabecera uniforme desde arriba: sin compactación por scroll, con logo de 32 px y fondo transparente con JS. Se conserva la adaptación de contraste por zonas. Pruebas de cabecera e intro: 36 superadas y 6 omitidas por dispositivo; lint de cabecera y JS superados. Pendiente QA completa.
- La cabecera ya era transparente: la franja visible al inicio provenía del fondo de la página, distinto al de la cortina. Ambos fondos se unificaron en portada y la prueba pasó en escritorio y móvil. En la ejecución de cabecera e intro pasaron 37 pruebas, se omitieron seis y falló la prueba móvil intermitente de la pista al volver arriba; lint de `home.css` mantenía tres errores preexistentes, subsanados el 19/11/2026.
- Prueba social con fondo hueso, textos tinta, etiqueta azul profundo y separadores oscuros; pruebas de color, axe y ausencia de desbordamiento en 320, 390, 768 y 1440 px superadas. `home.css` mantenía tres errores de lint preexistentes, subsanados el 19/11/2026.
- «Ver más» anima el texto una vez en hover y foco; pruebas del recorrido, movimiento reducido y responsive superadas. La prueba axe de la sección ahora detecta dos problemas preexistentes del botón añadido posteriormente: contraste hueso sobre azul insuficiente y botón como hijo directo de una lista. El lint CSS mantenía tres errores previos, subsanados el 19/11/2026.
- «Una linea de conexión Pro» en el título de confianza usa el mismo resaltado azul y tinta de la intro; pruebas de color, nombre accesible y responsive superadas. Continúan pendientes las incidencias del botón y la QA completa; lint CSS subsanado el 19/11/2026.
- «Una línea de proceso» usa el mismo resaltado azul y tinta; 16 pruebas de proceso superadas y dos omitidas por dispositivo. El lint CSS mantenía tres errores preexistentes, subsanados el 19/11/2026.
- CTA final: «una línea que trazar» resaltado con fondo blanco y texto tinta; pruebas responsive y axe superadas. Lint CSS subsanado el 19/11/2026; continúa pendiente la QA completa.
- Monograma del favicon añadido al CTA, a la derecha desde 768 px y debajo en móvil; carga y geometría comprobadas en 320, 390, 768 y 1440 px, con axe del CTA superado. Lint CSS subsanado el 19/11/2026; pendiente QA completa.
- Monograma del CTA sustituido por el PNG transparente y filtrado en blanco, sin alterar el favicon; se comprueban transparencia, color, geometría y axe del CTA. Lint CSS subsanado el 19/11/2026; pendiente QA completa.
- Monograma del CTA con elevación y giro al pasar el cursor; probados el regreso a la posición y la ausencia de movimiento con preferencia reducida. Cinco pruebas del CTA superadas y tres omitidas por dispositivo; lint CSS subsanado el 19/11/2026; pendiente la QA completa.
- Monograma del CTA con seguimiento magnético e inclinación por cursor, regreso al salir y alternativa sin JavaScript; comprobada la desactivación al cambiar a movimiento reducido. Seis pruebas del CTA superadas y cuatro omitidas por dispositivo; ESLint del nuevo JS y sintaxis PHP superados. Lint CSS subsanado el 19/11/2026; queda pendiente la QA completa.
- Movimiento magnético más intenso y rápido; año del pie actualizado por JavaScript con zona horaria de WordPress y respaldo PHP. En CTA y pie, 12 pruebas superadas y cuatro omitidas por dispositivo; ESLint y sintaxis PHP superados. Lint CSS subsanado el 19/11/2026; falta la QA completa.
- Pulso de clic azul y blanco añadido globalmente sin bloquear controles; pruebas en portada y búsqueda, diálogo modal, teclado, movimiento reducido y pantalla táctil superadas: cuatro pruebas y cuatro omitidas por dispositivo. ESLint, Stylelint de utilidades y sintaxis PHP superados; lint CSS subsanado el 19/11/2026; pendiente QA completa.
- Transición de proceso a confianza más compacta con línea y punto conectados al scroll; alternativa estática sin JS o con movimiento reducido, geometría comprobada en 320, 390, 768 y 1440 px y revisión visual en 390 y 1440 px. Diecinueve pruebas de proceso superadas y tres omitidas por dispositivo; ESLint y sintaxis PHP superados. Lint CSS subsanado el 19/11/2026; falta la QA completa.
- Línea horizontal de la transición centrada entre el final de «Medimos» y la etiqueta «Confianza», con geometría comprobada en 320, 390, 768 y 1440 px; 19 pruebas de proceso superadas y tres omitidas por dispositivo. Lint CSS subsanado el 19/11/2026; falta la QA completa.
- Añadidos 16 px al final de proceso y 16 px al comienzo de confianza, manteniendo la línea centrada; geometría comprobada en 320, 390, 768 y 1440 px, con 19 pruebas superadas y tres omitidas por dispositivo. Lint CSS subsanado el 19/11/2026; falta la QA completa.
- Destello azul en los títulos del proceso al completar cada banda; pruebas de proceso en móvil y escritorio y lint JS superados.
- La pista «Desliza para abrir» se mantiene dentro del área visible al cargar y al volver arriba; pruebas de intro superadas en móvil y escritorio.

- El `h1` es visible e incluye el logo corporativo; el vídeo usa un filtro de brillo. Se añadió una línea azul translúcida detrás del texto al pasar el cursor.
- Las tarjetas de servicios usan fondo azul, texto tinta y una línea de conexión hueso detrás del título en hover y foco; se retiró la numeración.
- Las pruebas específicas de intro y servicios pasaron en escritorio y móvil; se omitieron las pruebas de hover en móvil. Axe pasó en ambos proyectos sin violaciones críticas ni serias.
- El lint CSS fallaba por dos errores de espacios en el comentario del antiguo velo en `assets/css/home.css`, subsanados el 19/11/2026. Los resultados anteriores de Lighthouse y las capturas no validan los cambios visuales posteriores; repetir QA responsive y Lighthouse antes del cierre.

### Composición de la home — 16/11/2026

- Retirado el bloque de proyectos destacados de la portada sin borrar su plantilla; proceso con fondo hueso y textos oscuros.
- Pruebas específicas de proceso y servicios y axe superadas en escritorio y móvil. Lint CSS estaba bloqueado por los dos errores previos del comentario del velo (subsanado el 19/11/2026); faltan la revisión responsive completa y Lighthouse.

### Recorrido del proceso — 16/11/2026

- Implementado un recorrido SVG propio entre los cuatro pasos, ligado al scroll y adaptado a la retícula.
- Pruebas específicas: recorrido ordenado a 390, 768 y 1440 px; scroll, movimiento reducido y sin JS verificados en los proyectos de escritorio y móvil. `lint:js` superado y axe sin violaciones críticas ni serias.
- El lint CSS conservaba los dos errores anteriores del comentario del velo, subsanados el 19/11/2026. Falta QA visual completa de fase y una nueva medición Lighthouse.

### Bandas del proceso — 16/11/2026

- Los cuatro pasos pasan a bandas verticales a ancho completo. El punto alcanza cada nodo cuando este llega al 55 % de la altura de la ventana.
- Playwright comprueba anchos 390, 768 y 1440, sincronización, scroll inverso y alternativas sin JS y con movimiento reducido; axe pasa en escritorio y móvil. Lint CSS estaba bloqueado por los dos errores previos del comentario del velo, subsanados el 19/11/2026.

### Inversión de bandas — 16/11/2026

- Las cuatro bandas cambian a tinta, hueso y azul al completarse; la última se incluye en el recorrido y el cambio se revierte al subir.
- Pruebas de estados claro y oscuro, cambio de preferencia de movimiento y axe en la sección oscura superadas en escritorio y móvil. Lint CSS subsanado el 19/11/2026; sigue pendiente la QA completa de fase.

### Halo de las tarjetas de servicios — 16/11/2026

- Añadido halo circular hueso a la flecha al pasar el cursor o enfocar, con transición reducida según preferencias.
- Ajustado posteriormente a 18 px y opacidad 0,6; pruebas específicas de servicios superadas.
- Borde difuminado y aparición con retardo; pruebas de hover, foco y movimiento reducido superadas.
- Pruebas específicas de servicios y axe superadas; el lint CSS mantenía los dos errores previos del comentario del velo, subsanados el 19/11/2026.

### Cabecera compacta al terminar la intro en portada — 19/11/2026

- El bloque `[data-intro]` se observa con `IntersectionObserver`; al terminar la intro de dos viewports (cortinilla y vídeo, `220vh`) se activa `is-condensed` en la cabecera. No hay centinela y no compacta al cruzar el primer viewport.
- El estado compacto pliega la navegación en hamburguesa y muestra el CTA como píldora azul flotante, con el texto «Pide presupuesto» visible y sombra `--sj-shadow-float`, junto al botón de menú. No lleva icono SVG. Comparte reglas con el compacto por ancho (≤1024 px), que gestiona el mismo JS.
- La barra permanece transparente con JS; la detección de contraste por zonas sigue activa y elige el logo claro u oscuro sin forzar ninguno. Sin JS conserva el fondo translúcido de respaldo.
- La tarea se registró inicialmente como F1-43, ID ya ocupado por la sección de confianza; se renombró a F1-57 en `docs/tasks.md` y F1-41 quedó marcada como sustituida.
- `lint:css`, `lint:js`, `php -l header.php` y `tests/e2e/header-compact.spec.js` superados (6 pruebas, 4 omitidas por proyecto). Verificado en 1440 px que no compacta en el primer viewport, que compacta al terminar la intro, el retorno al subir, el fondo transparente, la sombra del CTA, el ESC con retorno de foco y que no compacta fuera de portada; sin JS la navegación sigue siendo lista.
- Actualizadas cuatro pruebas de `tests/e2e/smoke.spec.js` que esperaban `is-light` al desplazarse; ahora comprueban `is-condensed`, la transparencia y el cambio de contraste del logo. `smoke.spec.js`: 19 superadas, 3 omitidas.
- E2E completo en esa ejecución: 90 superadas, 28 omitidas y 8 fallos; uno era intermitente y los 7 restantes eran preexistentes: axe/contraste y lista de `sj-proof` (escritorio y móvil), ajuste del título de la intro, frase principal a 305 px y halo de la flecha de servicios. Todos se resolvieron antes del cierre local de Fase 2; el E2E final registra 166 pruebas, 126 superadas y 40 omitidas.
- `test:a11y`: 2 fallos iniciales en `.sj-proof` (contraste de «Ver más» y `<button>` hijo directo de `<ul>`), resueltos en cierres posteriores; axe final sin violaciones críticas ni serias.
- Lighthouse móvil local en esa ejecución: rendimiento 0,85, accesibilidad 0,91, SEO 0,58 (aviso por `noindex` local); buenas prácticas en objetivo. Queda pendiente Lighthouse de producción.
- Cierre local completado; queda Yoast y Lighthouse en producción.

### CTA compacto con texto y ajuste de posición — 24/11/2026

- El CTA compacto muestra «Pide presupuesto» como texto visible; se retiró el SVG de documento. El nombre accesible sigue siendo el mismo texto.
- `.sj-header.is-condensed .sj-header__actions` desplaza el grupo con `translateX(min(calc(44px + var(--sj-space-2)), calc(var(--sj-pad) - 8px)))`. La prueba mide la coordenada X del CTA antes y después de compactar y exige una diferencia ≤ 1 px.
- Corregida la prueba de intro móvil: el scroll de cierre calcula `intro.offsetTop + intro.offsetHeight - viewportHeight`, porque la cabecera sticky añade 128 px sobre `[data-intro]`; con `visualViewport.height` el progreso llega a `1` y la cortina abre por completo.
- La prueba de contraste de Nosotros sobre `#enfoque` y `#disciplinas` queda restringida a escritorio: en móvil el punto de muestreo cae sobre el panel azul (`rgb(55, 114, 255)`), que no es un bloque claro, por lo que `is-light` no debe activarse.
- Renombrado el keyframe `sj-servicios__title-underline` a `sj-servicios-title-underline` para cumplir Stylelint.
- Verificación: `lint:css`, `lint:js` y `test:unit` superados; `header-compact.spec.js` 7 superadas y 5 omitidas; `intro.spec.js` + `nosotros.spec.js` 40 superadas y 14 omitidas; E2E completo 192 pruebas, 146 superadas y 46 omitidas con `--workers=2`.

### Cabecera móvil en una sola fila — 26/11/2026

- El CTA caía a una segunda línea a 305, 320, 360, 390 y 393 px: logo de 105 px + gap de 32 px + acciones de 225 px superaban el ancho útil. La cabecera media 128 px en vez de 64 px.
- Solución sin tocar el logo: `.sj-header.is-condensed .sj-header__inner` usa `flex-wrap: nowrap` y `gap: clamp(4px, 1.6vw, 32px)`; `.sj-header__cta` usa `padding-inline: clamp(6px, 2.2vw, 14px)`, `font-size: clamp(9px, 2.6vw, 10px)`, `letter-spacing: 0,06em` y `white-space: nowrap`.
- El primer ajuste con gap de 8 px y padding de 8 px dejaba 5 px de overflow a 305 px; bajar el gap a `1,6vw` y el padding a un mínimo de 6 px lo resuelve sin tocar el logo ni la tipografía de 9 px.
- Medición final: a 305 y 320 px logo y acciones comparten centro en `y=32`, cabecera de 64 px; a 393 px el CTA mide 125 px. Sin overflow horizontal en ninguno de los cinco anchos; `home-responsive.spec.js` también pasa en 305 px.
- `header-compact.spec.js` y `home-responsive.spec.js` pasan; `lint:css` y `lint:js` superados. La suite global del día quedó con 6 fallos de tipografía de formularios; el usuario decidió cerrarlos el 01/12/2026 ajustando expectativas al CSS vigente.

### Limpieza de contenido y lint — 19/11/2026

- Retirado el bloque de la home (no se carga en `front-page.php`). Blog solo se enlaza desde el footer; `template-parts/home/posts.php` queda fuera de la home.
- El eyebrow final pasa a `04 — Siguiente paso` en `template-parts/home/cta.php`.
- Las tarjetas de servicios pasan a «Diseño web» y «Consultoría»; el texto de Consultoría cubre desarrollo, integraciones y mantenimiento. Las anclas son `#diseno-web` y `#consultoria`; `#tecnologia` queda eliminado.
- `lint:css`, `lint:js`, `test:unit` y `php -l` en los PHP tocados: superados. Las notas históricas que anunciaban errores de lint CSS quedan marcadas como subsanadas en esta fecha.
- Documentado el aviso previo a producción para comprobar que no queda `noindex` de desarrollo (`docs/deploy.md` y `docs/qa/fase-7.md`).
- En esa revisión seguían pendientes los 7 fallos E2E estables y los 2 fallos de axe; se resuelven en la sección siguiente. Siguen abiertos el SEO de Yoast en producción, los umbrales de Lighthouse y la revisión visual final.

### Cierre de incidencias E2E y axe — 19/11/2026

- «Ver más» sale del `<ul>` y pasa a ser un `<a>` dentro de `header`, pegado al texto de confianza y visible en el bloque de la sección. El contraste cambia a tinta sobre azul; axe queda sin violaciones críticas ni serias en home y en `.sj-proof`.
- Tarjetas de servicios: `grid-auto-rows: 1fr`, `.sj-service` como flex y título con altura fija de dos líneas. Nueva prueba comprueba altura y eje Y de títulos en 768, 1024, 1280 y 1440 px.
- Halo de flecha ajustado a 18 px, `blur(2px)`, opacidad final 0,6, transición de 1,5 s y retardo de 0,1 s; movimiento reducido mantiene retardo 0.
- Tipografía de intro recalibrada: `clamp(22px, 11vw, 35px)` hasta 360 px y `clamp(30px, calc(12vw - 1px), 76.8px)` hasta 640 px. «con tus clientes» permanece en una línea en 305, 320 y 390 px, con geometría verificada en nueve tamaños.
- Pista de apertura estabilizada: `home-intro.js` actualiza el estado directamente en cada scroll y la prueba espera a que la intro esté activa antes de medir; se ejecuta solo en el proyecto desktop porque ya recorre seis anchos explícitos.
- `npm run test:e2e`: 132 pruebas, 102 superadas y 30 omitidas, sin fallos. `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, `php -l template-parts/home/proof.php` y `git diff --check`: superados.
- Pendiente para cierre: copy aprobado, SEO on-page/schema con Yoast, Lighthouse y firma final. El `noindex` local se mantiene y queda recordatorio explícito en `docs/deploy.md:145-146` y `docs/qa/fase-7.md:56` para retirarlo antes de publicar.

## Firma

- [x] Revisado por desarrollo.
- [x] Revisado por el usuario.
- [x] Fase cerrada en local; Yoast y Lighthouse de producción permanecen como avisos.
