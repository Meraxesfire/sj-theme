# Tests — sjproline.com v1

## Estrategia

TDD híbrido: primero se define el comportamiento esperado y luego se implementa lo mínimo. La pirámide se apoya en tests unitarios de PHP, integración con WordPress, E2E con Playwright, accesibilidad con axe y rendimiento con Lighthouse.

**Última suite 01/12/2026:** 320 pruebas, 262 superadas, 58 omitidas y 0 fallos. `lint:css`, `lint:js`, `test:unit`, `php -l`, axe y `git diff --check` de los archivos de trabajo en verde.

| Nivel | Herramienta | Qué cubre |
|---|---|---|
| Unitario PHP | PHPUnit/Pest | Campos, sanitización, gráficos, redirecciones, validación |
| Integración | PHPUnit + WordPress test suite | CPT, meta, REST, plantillas, consultas |
| E2E | Playwright | Rutas, navegación, modales, formularios, blog, responsive |
| Visual | Playwright snapshots | 390, 768, 1440 |
| Accesibilidad | axe-core + Playwright | Violaciones críticas y serias |
| Rendimiento | Lighthouse CI | Métricas móviles |
| SEO | Checks de HTML + red | `h1`, canonical, meta, sitemap, robots, 301 |

## Comandos previstos

```powershell
npm run lint:css
npm run lint:js
npm run test:unit
npm run test:e2e
npm run test:a11y
npm run lighthouse
npm run lighthouse:prod
```

Los scripts se crearon en Fase 0. `test:unit` es todavía un no-op; las suites PHP se añadirán en las fases con lógica propia.

Las ejecuciones completas con `--workers=2` son acumulativas: 188 pruebas (144 superadas, 44 omitidas) al cerrar Fase 3, 190 (146/44) tras el override de medios, 192 (147/45) tras el subrayado naranja, 192 (146/46) tras el CTA compacto con texto y el ajuste de las pruebas móviles, 198 (151/47), 202 (154/48), 204 (156/48), 206 (158/48) y 208 (159/49) el 24/11/2026 tras las correcciones finales de Servicios, 224 (175/49) el 25/11/2026 tras añadir los formularios de Contacto y Presupuesto y ampliar axe a ambas rutas, 230 (181/49) el 25/11/2026 tras el rediseño de ambos formularios y 232 (183/49) el 25/11/2026 tras las letras que caen y la retirada de fases en presupuesto, 308 (240/58) y 310 (242/58) el 27/11/2026, y 312 (244/58) el 28/11/2026 tras el subrayado animado de los dos heroes, y 316 (252/58) el 30/11/2026 tras el hero animado de Proyectos y la corrección de los cuatro fallos antiguos de la maqueta, 318 (254/58) el 30/11/2026 tras rehacer el hero como manifiesto tipográfico y alinear Proyectos con Contacto y Presupuesto, y 320 (256/58) el 30/11/2026 tras añadir el relevo sticky con parallax entre hero y lista; las cuatro primeras son del 23/11/2026.

## Tests unitarios PHP

### Proyectos

- `sj_get_project_fields()` devuelve la lista completa y estable.
- Los campos obligatorios están marcados y los opcionales también.
- `sj_sanitize_project_field()` sanitiza texto, URL, número, select y media.
- `sj_get_project_data()` devuelve los valores con defaults.
- `sj_get_chart_data()`:
  - `numero` acepta valores de texto.
  - `barras` normaliza dos valores numéricos.
  - `linea` acepta dos puntos numéricos.
  - `donut` limita el valor principal a 0–100.
  - Valores incompatibles devuelven un fallback seguro.
- `sj_get_projects()` ordena por `orden` y excluye borradores.

### Formularios

- Validación de campos obligatorios.
- Sanitización de email, teléfono, texto y textarea.
- Honeypot vacío y trampa de tiempo.
- Nonce inválido rechazado.
- Límite de frecuencia.
- Construcción del asunto y `Reply-To`.

### Redirecciones

- Las 19 rutas de cliente/portfolio devuelven 301 a `/proyectos/`.
- `/inicio/` devuelve 301 a `/`.
- `/tag/*` y `/author/*` devuelven 301 a `/blog/`.
- Las URLs de posts no se redirigen.
- Las rutas nuevas no entran en el mapa.

### SEO

- El tema no imprime `title`, `meta description` ni `canonical` duplicados.
- Yoast recibe el control de los metadatos.
- El schema de Organization/WebSite está presente.

## Tests E2E

### Páginas legales: integración con WordPress

`tests/integration/legal-template.php` comprueba que la plantilla aparece en el selector y, con tres páginas de prueba en memoria, que cada título y su contenido de bloques se muestran dentro de un único `main` y con un único `h1`. El contenido de prueba incluye un `h1` dentro del editor, dos `h2`, un `h3`, un párrafo, una lista y dos enlaces: la plantilla debe bajar el `h1` del contenido a `h2`, convertir cada `h2` en una fila `<details>` con `<summary>`, dejar abierta solo la primera y conservar el resto de bloques dentro de su sección. No crea ni modifica páginas en la base de datos. Ejecutar en local, con Docker activo y `sj-theme` activado:

```powershell
foreach ($i in 0..2) {
    docker compose run --rm -e SJ_LEGAL_FIXTURE=$i -v "${PWD}\tests:/tests:ro" wpcli wp eval-file /tests/integration/legal-template.php
    if ($LASTEXITCODE -ne 0) { break }
}
```

La prueba no sustituye la comprobación visual, responsive, sin JS, axe y Lighthouse de esas páginas antes del cierre de Fase 7. Estado en producción 27/11/2026: REST confirma que las tres páginas reales están publicadas con `page-legal.php` y títulos corregidos; el HTML genera 4, 11 y 8 filas `<details>` con un solo `open` por página, y los enlaces del footer y de los formularios están presentes en home, contacto y presupuesto.

### Navegación y cabecera

- El menú principal tiene cinco ítems en orden (Home, Nosotros, Servicios, Contacto y Proyectos), tanto en escritorio como en móvil; el CTA independiente enlaza a `/presupuesto/`.
- Con JS la cabecera es transparente, los enlaces usan Clash Display y el texto e icono del menú se adaptan al fondo claro u oscuro detectado; las imágenes y fondos no identificables usan texto claro. El enlace activo conserva un subrayado y el de hover pasa a coral (`rgb(255, 90, 54)`) sobre oscuro y coral profundo (`rgb(184, 58, 30)`) sobre claro; los colores forzados son legibles y sin JS queda una superficie oscura. La prueba comprueba que los enlaces no se solapan con el logo ni el CTA en 1025, 1440 y 1920 px.
- La detección por zonas no garantiza contraste sobre vídeo o fondos mixtos; comprobar visualmente esos casos antes de cerrar la QA.
- El logo de cabecera mide 32 px de alto en todo momento, sin sombra también sobre zonas claras.
- Se comprueba que la cabecera muestra el logo de contraste claro sobre oscuro, cambia al de contraste oscuro en la zona clara y vuelve al subir; sin JS conserva el logo claro.
- La prueba de accesibilidad de cabecera se ejecuta en fondo claro y con el menú móvil abierto; el menú móvil mantiene un fondo sólido y devuelve el foco al cerrar con ESC.
- El CTA de presupuesto enlaza con `/presupuesto/` en las páginas implementadas, incluidas Servicios, Proyectos y blog. El modal global sigue pendiente de F5-02.
- La cabecera conserva altura, espaciado, tamaño de logo y colores al desplazarse y volver arriba sobre el mismo fondo; el cambio de contraste sigue verificándose por zonas.
- Al cargar la portada, la cabecera y su interior son transparentes y el fondo de la página coincide con el de la cortina; se comprueba en escritorio y móvil.
- El menú móvil abre, cierra con ESC, atrapa el foco y lo devuelve.
- El skip link lleva al contenido.

### Nosotros

- La página usa `page-nosotros.php`, muestra un solo `h1`, el acento «ideas, marca y tecnología.», la misión real de la web actual, un único CTA de servicios y cuatro pasos del proceso.
- El hero reduce el `h1` a 112 px como máximo, anima solo la línea de fondo (`::before`) con `animation-duration` de `2.6s` y `transform-origin` superior, un grosor de `3px` vía `width`, `background: rgb(55, 114, 255)`, `border-left: 0` y `box-shadow` con `rgba(55, 114, 255, 0.55)`, y no anima el texto; así se verifica que no queda recuadro. El hover del acento no añade la clase `is-accent-hover` al hero, solo cambia el texto a `rgba(0, 0, 0, 0)` con `-webkit-text-stroke` azul y no modifica la línea; se comprueba que `::after` ya no existe.
- El rail lateral declara cinco enlaces y el primero apunta a `#inicio` con el texto «Inicio». En móvil se comprueba por `href` porque el rail está oculto. Al cargar en el hero están activos el enlace y el nodo «Inicio»; al desplazarse a `#inicio`, `#enfoque`, `#mision`, `#disciplinas` y `#proceso`, solo el enlace correspondiente gana `.is-active` y `aria-current="location"`, y al volver a `scrollY = 0` se reactivan Inicio y su nodo con `--sj-scroll` en `0`. Una prueba de escritorio pulsa `#inicio` desde el final y comprueba que `scrollY` baja a menos de 5 px. Cinco `.sj-nosotros__rail-node` viven en la línea con fracciones `0, 25, 50, 75, 100`; el nodo de inicio gana `.is-active` como los demás, no existe `.sj-nosotros__rail-dot`, los enlaces no tienen punto `::before` y el relleno se acerca a menos de `0.01` de la fracción del nodo activo tras cada salto. Una prueba de escritorio mide los cinco centros, exige huecos iguales —diferencia menor de 2 px—, separa inicio y Enfoque más de 60 px y comprueba que la línea supera 420 px de altura. Otra prueba de escritorio abre a 1280 × 720 y exige al menos 16 px entre el final de `.sj-nosotros__rail-line` y el inicio de `.sj-nosotros__rail-nav`, con el menú dentro del viewport. Una prueba de móvil exige `.sj-nosotros__rail` oculto y `.sj-nosotros__shell` con `margin-left` y `padding-top` a `0px`.
- El lead invierte el contraste a fondo hueso y texto tinta; sus tres keywords comparten color, no tienen `text-shadow` y al hacer scroll sube `--sj-lead-progress`. A un viewport de scroll el progreso ya es `1`, el sticky sigue pegado arriba y `#mision` aún está fuera del viewport, lo que verifica la pausa.
- Las keywords terminan con la misma coordenada X y tres coordenadas Y distintas; cierra el monograma `monogram-sj.png` con `filter: brightness(0)`, superior a 300 px de ancho, proporción cuadrada, X menor que 1000, centro Y próximo al centro del bloque final de keywords con diferencia menor de 2 px y transformación de desplazamiento. El contenedor `.sj-nosotros__lead-cluster` solo agrupa el monograma; `.sj-nosotros__lead-icon` no existe. Dos `.sj-nosotros__lead-rule` enmarcan las keywords: la superior queda por encima de la primera y la inferior por debajo de la última, comparten eje X y ancho con diferencia menor de 2 px, miden 2 px de alto, usan `rgb(36, 86, 214)`, muestran un `::after` circular de 8 px del mismo color, tienen `transform` de escala y su opacidad difiere menos de 0,02 de la del monograma.
- En escritorio, sobre `#enfoque` y `#disciplinas`, la cabecera gana `is-light`, muestra `logo-contraste-oscuro.png` y oculta la variante clara. En móvil esa comprobación se omite porque el punto de muestreo cae sobre el panel azul de servicios, que no es un fondo claro.
- El botón de la misión mantiene el nombre accesible «Convertimos tus ideas en realidades»; el filtro SVG se aplica solo al texto previo y la revelación es «realidades» en minúsculas. El párrafo de criterio va antes del botón en el DOM, se ve desde el inicio y queda a al menos 24 px del texto animado; el eyebrow sigue a la izquierda y el bloque centrado en X respecto a su sección. Una microcopia `.sj-nosotros__morph-hint` es visible al 72 % de opacidad antes de interactuar, queda dentro del envoltorio del botón pero fuera del nombre accesible y desaparece al enfocarlo. `is-revealed` aparece entre 0,8 y 1,6 s después del inicio del hover, con `aria-expanded="true"`; entonces `.sj-nosotros__mission-grid` también gana `.is-revealed` y el párrafo alcanza opacidad `1`. Al hacer clic `is-open` se aplica enseguida.
- Durante el hover de la misión, `feDisplacementMap` supera 5 de escala y `feTurbulence` cambia `baseFrequency` entre fotogramas, confirmando el bucle de agua de 2,8 s. Con movimiento reducido el filtro queda inactivo.
- La misión sustituye la rejilla por `.sj-nosotros__stats-path` con un SVG `pathLength="1"`; antes de llegar al bloque no tiene `is-visible` y el `stroke-dashoffset` no es cero; en cuanto entra en viewport gana `is-visible` con umbral cero del observador, el `stroke-dashoffset` pasa a cero y los cuatro `.sj-nosotros__stat` alcanzan opacidad 1. El bloque no tiene borde superior ni relleno superior, el margen máximo es 48 px y la nota visible «Ejemplo visual · sustituir por datos reales antes de publicar» queda eliminada.
- El bloque de servicios usa fondo blanco y contiene un `.sj-nosotros__services-panel` con fondo `rgb(55, 114, 255)`, tres trazos SVG y cero nodos ni círculos, título «Estrategia, forma y técnica.» en `rgb(247, 247, 247)`, lede «Del encuadre inicial a lo que se ve, se mide y se sostiene.» sobre tarjeta blanca con borde `rgb(36, 86, 214)`, texto tinta y peso 600, y un único enlace «Ver servicios» a `/servicios/` sobre CTA blanco. Al entrar en viewport gana `is-visible`; al hover el panel gana `is-cta-hover`, el CTA pasa a `rgb(11, 15, 26)` con texto hueso, el kicker a `rgb(91, 140, 255)` y la flecha a hueso con desplazamiento diagonal. No hay `.sj-nosotros__disciplina`, numeral `08` ni flecha circular.
- El contenedor del proceso usa la clase `sj-nosotros__proceso`, coloca `.sj-nosotros__process-head` a la izquierda de `.sj-nosotros__steps`, conserva `position: sticky` y pone el paso activo en fondo blanco con texto tinta. «Una dirección.» lleva fondo `rgb(55, 114, 255)` y texto `rgb(11, 15, 26)`, y no hay `.sj-nosotros__step-num`.
- Los botones finales están centrados en Y dentro del bloque azul. Al pasar el cursor, «Pide presupuesto» pasa a `rgb(247, 247, 247)` con texto `rgb(11, 15, 26)` y «Habla con nosotros» pasa a `rgb(11, 15, 26)` con texto hueso.
- Se comprueba que no aparecen los índices `01 — Misión`, `02 — Servicios` ni `03 — Proceso`, ni el `90%` del sitio actual ni «resultados garantizados»; las cifras de ejemplo solo quedan documentadas y con etiqueta accesible, sin nota visible, y «soluciones innovadoras» permanece como keyword aprobada.
- No hay overflow horizontal en 320, 768 ni 1440 px.
- axe no devuelve violaciones críticas ni serias en escritorio y móvil.

### Servicios

- `tests/e2e/page-servicios.spec.js` comprueba un único `h1` con nombre accesible «Ocho maneras de conectar.», `.sj-servicios__cards-title-accent` con el texto «maneras de conectar.» en `rgb(11, 15, 26)`, ausencia de `.sj-servicios__intro` y `#servicios-inicio`, tres `[data-rail-section]` en orden `servicios-lista`, `servicios-conexion` y `servicios-cta`, tres nodos de rail y ausencia de índices numéricos. Otra prueba espera `document.fonts.ready`, mide `.sj-servicios__cards-section` con la posición sin transformar de las tarjetas —`top + altura/2` en escritorio absoluto y `offsetTop + altura` en móvil en rejilla— y exige padding inferior ≤ 40 px, `margin-bottom` negativo y hueco de 40–160 px a 1440 y 981 px; en móvil exige margen `0` y hueco ≤ 40 px. Las palabras quedan agrupadas abajo como en Nosotros con textos «Servicios», «Conexión» y «Contacto»; arriba está activo «Servicios» y, al pulsar cada una, `--sj-scroll` termina en la fracción de su nodo y el enlace y el nodo activos coinciden.
- `#servicios-conexion` muestra el eyebrow «Una sola línea que lo conecta todo», el `h2` «Cómo se conecta.» y la lede «Estrategia, forma y técnica en una misma línea.» con fondo `rgb(55, 114, 255)`, texto blanco y `.sj-servicios__conexion-lede-accent` con «línea» en `rgb(11, 15, 26)`; también tres `[data-servicios-station]` con títulos Pensar, Crear y Conectar, un SVG decorativo con `aria-hidden="true"` y ocho `[data-servicios-map-link]` con `href` únicos. Al hacer hover o enfocar `#seo`, solo ese enlace gana `.is-active`; su `::before` pasa de `matrix(0, 0, 0, 1, 0, 0)` a `matrix(1, 0, 0, 1, 0, 0)` con fondo `rgb(36, 86, 214)` y texto `rgb(247, 247, 247)`, mientras la estación `pensar` gana `.is-active` en su marcador y conserva el color de título, texto e índice. Otra prueba hace hover sobre la estación `crear` y comprueba que su `::before` no existe y que título, texto e índice conservan `rgb(11, 15, 26)` y `rgb(36, 86, 214)`; al hacer hover en un enlace de esa estación, el enlace pasa a `rgb(247, 247, 247)` sin alterar el texto de la estación; sin JavaScript los ocho enlaces del mapa siguen visibles.
- Los ocho cuadros usan posiciones absolutas, ocho capas distintas, más de tres ejes verticales y al menos un solapamiento; el foco eleva el cuadro al frente.
- «Saber más» abre un modal con título, descripción, tres entregables y CTA a `/presupuesto/`; ESC cierra y devuelve el foco al enlace.
- `/servicios/#consultoria` selecciona Consultoría; sin JavaScript los ocho servicios y su detalle siguen visibles.
- La tarjeta con ancla `#diseno-web` se llama «Desarrollo web/app» en `/servicios/` y en la home; `services.spec.js` mide altura de tarjeta y posiciones de título, texto y CTA en cada fila a 768, 1024, 1280 y 1440 px con dispersión ≤ 1 px.
- `a[href$="/blog/"]` solo existe una vez y dentro de `.sj-footer`, tanto en `/` como en `/servicios/`.
- No hay overflow horizontal en 320, 390, 768, 1024 ni 1440 px y axe no devuelve violaciones críticas ni serias.

### Intro de la home

- El logo corporativo del título conserva su texto alternativo y sus dimensiones originales; aparece ampliado, separado del borde derecho y sin solaparse con el texto.
- El título ocupa al menos el 70 % del ancho visible sin quedar recortado en los tamaños de pantalla probados, con logo más discreto y saltos de línea adaptables.
- En anchos de 305, 320, 390 y 640 px, con espacio reservado para la barra de scroll, «con tus clientes» permanece en una sola línea y el título no se recorta ni causa desbordamiento horizontal.
- El título muestra «línea» con contorno azul y relleno transparente en navegadores compatibles.
- «Conecta con tus clientes» conserva fondo azul y texto tinta; al seleccionarse, usa fondo hueso para que se distinga la selección.
- Al pasar el cursor sobre el texto, una línea translúcida con brillo y un punto lo atraviesan por detrás; la animación se desactiva con movimiento reducido.

- Al cargar, la escena muestra cortinas y logo; el vídeo queda debajo, oculto por la cortina cerrada.
- El logo se separa en dos mitades durante la primera fase del scroll.
- Después las cortinas se abren, arrastran el logo y dejan ver el vídeo.
- Al llegar al final del scroll, la cortina está abierta y no hay overflow horizontal. El scroll de cierre calcula `intro.offsetTop + intro.offsetHeight - viewportHeight`, con `visualViewport.height` cuando está disponible, para incluir la altura de la cabecera sticky.
- La pista «Desliza para abrir» queda dentro de la pantalla al cargar y al volver arriba, en 320, 390, 768, 900 y 1440 px; al desplazarse desaparece y las cortinas se abren. La prueba espera a que la intro esté activa y se ejecuta en el proyecto desktop porque ya recorre todos los anchos.
- El logo queda centrado en el espacio visible bajo la cabecera.
- El `h1` es único y visible; el logo tiene texto alternativo y el vídeo es decorativo, va silenciado, en bucle y con `playsinline`.
- Con JS, el vídeo arranca en el primer scroll con `preload="none"`.
- Sin JS: vídeo estático, sin cortinas ni logo animado.
- `prefers-reduced-motion: reduce`: se oculta el vídeo y se muestra el póster estático.
- La intro no rompe el foco ni el orden de tabulación.

### CTA final de la home

- «Una línea que trazar» se muestra con fondo blanco y texto tinta; el título mantiene su nombre accesible, la selección usa azul y la sección pasa axe sin violaciones críticas o serias.
- El CTA no desborda en 320, 390, 768 y 1440 px.
- El monograma transparente carga correctamente, y su símbolo y contorno se muestran blancos; queda junto al contenido desde 768 px y debajo en móvil, sin solaparse ni desbordar.
- El monograma sigue los movimientos del cursor en ambas direcciones y vuelve al centro al salir; permanece estático al activar movimiento reducido. Sin JavaScript conserva la elevación al pasar el cursor.
- La interacción magnética alcanza el desplazamiento e inclinación intensificados en ambas direcciones.

### Año del pie

- El año se actualiza en portada y búsqueda, incluso con la página abierta durante un cambio de año; se comprueban zonas horarias con nombre y con desplazamiento UTC, y el respaldo PHP sin JavaScript.

### Pulso del cursor

- Un clic con ratón muestra dos anillos temporales centrados en el cursor sin bloquear la interacción, también dentro de un diálogo modal. No aparece con movimiento reducido, teclado ni pantalla táctil.

### Prueba social de la home

- La sección conserva sus 15 nombres y usa fondo hueso, textos tinta, etiqueta azul profundo y separadores oscuros. axe pasa sin violaciones críticas ni serias: «Ver más» es un enlace fuera de la lista, con texto tinta sobre azul.
- No hay desbordamiento en 320, 390, 768 y 1440 px.
- El título conserva su nombre accesible y resalta «una linea de conexión Pro» con fondo azul y texto tinta; la selección usa fondo hueso.
- «Ver más» es un enlace a `/proyectos/` con UTM, queda dentro de `header` junto al texto y antes de la lista, y se ve en el bloque visible de la sección. Desplaza su texto hacia arriba y entra desde abajo una vez al pasar el cursor o enfocarlo con teclado; no se anima con movimiento reducido.

### Servicios de la home

- Las ocho tarjetas tienen fondo azul, títulos en tinta (`rgb(11, 15, 26)`) y descripción en blanco (`rgb(255, 255, 255)`) sin placa de fondo (`rgba(0, 0, 0, 0)`), con `24px` y peso `400`; mantienen sus enlaces y no muestran numeración. Todas miden lo mismo en cada fila; los títulos y los CTAs comparten eje Y en 768, 1024, 1280 y 1440 px gracias a `flex: 1` en `.sj-service__text`. El texto de Consultoría sigue siendo «Asesoramiento, asistencia, soporte y mantenimiento. La parte invisible que hace que todo funcione.».
- Al pasar el cursor o enfocar una tarjeta, la línea de conexión de color hueso atraviesa el título por detrás; se desactiva con movimiento reducido.
- El foco de teclado conserva un contorno visible sobre el fondo azul.
- El título de servicios conserva su nombre accesible completo y muestra «conectar» con interior transparente y contorno azul en navegadores compatibles; al pasar el cursor, una línea y un punto blancos con brillo la cruzan por detrás sin rellenarla. Con movimiento reducido no se anima; en navegadores sin contorno de texto conserva el color normal.
- Al pasar el cursor o enfocar la tarjeta, la flecha se desplaza y muestra un halo circular hueso de 18 px, opacidad 0,6 y desenfoque de 2 px; aparece con 0,1 s de retardo y una transición de 1,5 s. Con movimiento reducido no hay retardo y las transiciones son prácticamente instantáneas.

### Proceso de la home

- El título conserva su nombre accesible y resalta «Una línea de proceso» en azul y tinta; la selección real se distingue en hueso.

- La home no incluye el bloque de proyectos destacados y conserva los cuatro pasos del proceso.
- Al completar una banda, su título recibe un destello azul y vuelve a hueso; al retroceder y cruzar de nuevo se reinicia. Sin movimiento o con colores forzados permanece legible sin el efecto.
- El proceso presenta fondo hueso, texto tinta y numeración azul profundo en escritorio y móvil.
- Las cuatro bandas ocupan el ancho del viewport a 390, 768 y 1440 px; la línea recorre los nodos en orden, alcanza cada nodo visible con el scroll y se recalcula al cambiar el ancho.
- La conexión hacia confianza parte de la misma línea, su tramo horizontal se centra entre el final de «Medimos» y la etiqueta «Confianza» y su punto llega al extremo; avanza y retrocede con el scroll. Se comprueba el incremento de 16 px en cada sección y la ausencia de desbordamiento en 320, 390, 768 y 1440 px, y la línea estática sin JavaScript o con movimiento reducido.
- Cada banda invierte sus colores solo cuando el punto alcanza su borde inferior; al retroceder se restablece. La última banda también se completa y axe comprueba el estado oscuro.
- Con movimiento reducido o sin JavaScript se conservan los cuatro pasos y la presentación estática sin el recorrido animado.

### Proyectos

- `tests/e2e/page-proyectos.spec.js`: cinco fichas de maqueta, `aria-haspopup`/`aria-controls`, recorrido con teclado, ESC, retorno de foco, fallback sin JS, overflow de 320 a 1440 px y axe con el modal abierto.
- Verifica el `h1` «Pensar. Crear. Conectar.», la nota «Del criterio a la prueba. Cinco trabajos de maqueta.» y la etiqueta «Datos ficticios de maqueta». Comprueba tres `.sj-proyectos__word` con `.sj-proyectos__word-reveal`, animación `sj-proyectos-word-in`, `clip-path` inicial sobre la tercera palabra y variación de `--sj-pointer-x` al mover el puntero. Confirma que no existen `.sj-proyectos__connector`, `.sj-proyectos__hero-thumb` ni `.sj-proyectos__hero-node`, y que con movimiento reducido las palabras quedan completas, sin animación, sin `clip-path` y sin transformación; también comprueba ausencia de overflow a 320 y 390 px.
- Comprueba el relevo sticky: el hero queda en `position: sticky`, la lista sube más de 300 px con el scroll, `--sj-proyectos-exit` avanza hacia `1` y la opacidad del manifiesto baja; con movimiento reducido exige posición estática, sin transformación y opacidad `1`.
- Comprueba la alineación del título y las flechas, el fondo translúcido, la ausencia de marcos y nota final y el contador solo accesible. Prueba que todos los modales y diapositivas caben sin scroll vertical en 320 × 568, 390 × 844, 768 × 768, 900 × 500 y 1440 × 900; conserva el scroll si el contenido excepcionalmente no cabe. En escritorio prueba la rueda en ventana baja, ambos sentidos, movimientos pequeños, reapertura y zoom con Ctrl; también conserva la navegación por botones y teclado.
- Comprueba el modal sin borde, el cierre azul sin círculo y su área de 44 px, el comportamiento suave configurado, su desactivación con movimiento reducido y las pulsaciones rápidas. En escritorio también verifica una posición intermedia de la transición; en WebKit móvil comprueba el destino sin depender de posiciones intermedias.
- Verifica fondo hueso a todo el ancho de la lista, acentos azules, nombre activo tinta e imagen atenuada, enlace sin JS, contraste de la cabecera sobre la lista y de vuelta al hero, y axe sobre la sección clara.
- El nombre activo conserva el color tinta sobre la imagen sin modo de mezcla; se comprueba también con colores forzados.
- Mide que la imagen activa se prolonga hacia la izquierda sin mover el borde derecho, se cruza con el nombre y no genera overflow a 320, 390, 768, 1024 y 1440 px.
- Comprueba que el último nombre puede alcanzar el centro y activarse con alturas de viewport hasta 1400 px y menos de 200 px de scroll sobrante; los tres enlaces del rail llegan a sus secciones y a sus nodos 0/50/100 %, considerando el máximo scroll cuando no se puede alinear el ancla final. También verifica el botón naranja de contacto, su enlace sin JS y la visibilidad responsive del rail.
- La rejilla muestra los proyectos publicados en orden.
- Cada ficha abre su modal.
- El modal muestra título, necesidad, media y gráfico.
- ESC cierra el modal y devuelve el foco a la ficha.
- El modal no se abre si el proyecto está en borrador.
- Sin JS, la página muestra las fichas y la información en un fallback accesible.

### Formularios

- `tests/e2e/forms-contacto.spec.js` y `tests/e2e/forms-presupuesto.spec.js`: render completo, validación de campos obligatorios y envío AJAX en escritorio y móvil.
- Contacto y presupuesto: errores visibles junto al campo con `aria-describedby` y `aria-invalid`.
- Presupuesto: envío correcto desde `/presupuesto/`; el envío desde el modal queda pendiente de `F5-02`.
- Respaldo sin JS verificado por POST directo: ambos formularios redirigen con `?sj=ok` y muestran «Mensaje enviado. Te responderemos pronto.»
- Honeypot verificado: un POST con `sj_website=bot` devuelve «No se pudo enviar el mensaje.» y no envía correo.
- El estado de éxito/error se anuncia con `role="status"` y `aria-live="polite"`.
- MailHog recibe los dos formularios con asunto `[Web]`, los tres destinatarios y `Reply-To` con el email del remitente.
- Notificación al propietario: cuerpo HTML con identidad SJ (logo absoluto, campos en tarjeta, mensaje destacado) + `AltBody` texto plano; mismo formato para contacto y presupuesto (solo cambian campos/etiquetas). Verificación manual en buzón real pendiente (15/12/2026).
- `tests/e2e/a11y.spec.js` amplía axe a `/contacto/` y `/presupuesto/` en escritorio y móvil, sin violaciones críticas ni serias.
- Contacto y presupuesto comprueban el `aria-label` del `h1` y 35/27 `.sj-form-title__char` respectivamente, con animationName `sj-letter-drop` y retrasos calculados distintos.
- Contacto resalta «línea de conexión» y presupuesto resalta «conexión» con un único `.sj-form-title__highlight` de fondo `rgb(55, 114, 255)` y texto `rgb(11, 15, 26)`; ambos comprueban animationName `sj-form-title-underline` y `backgroundSize` final `100% 2px`. Con movimiento reducido, el subrayado queda en `100% 2px` y la animación se detiene en ambos formularios.
- Contacto no declara `[data-sj-phase]`, `.sj-form-hero__aside`, `.sj-form-panel__head` ni el seudoelemento de línea azul; usa panel transparente, padding inferior del hero de `24px`, bordes `rgba(255, 255, 255, 0.68)`, texto y placeholder `rgb(255, 255, 255)`, texto escrito con peso `400` y placeholder en mayúsculas.
- Presupuesto comparte escenario tinta y panel transparente con contacto: bordes `rgba(255, 255, 255, 0.68)`, texto y placeholder `rgb(255, 255, 255)`, texto escrito con peso `400`, placeholders `SERVICIO *`, `EMPRESA` y `CUÉNTANOS EL PROYECTO *`, sin `h2` de formulario y sin declarar `[data-sj-phase]` ni `[data-sj-step]`.
- El listado lateral de presupuesto queda a `8px` del subtítulo; contacto no tiene listado lateral.
- En `/presupuesto/`, el input y el select comparten `fontFamily`, `fontSize`, `fontWeight`, `lineHeight` y `letterSpacing`; las opciones conservan familia y peso y usan `15px` para legibilidad, con fondo blanco y texto tinta.
- En ambos formularios, las posiciones documento de los campos no cambian al enfocar un campo vacío, escribir o mostrar el error; `.sj-form__error` se crea al inicializar y reserva `40px` de altura.
- Con `prefers-reduced-motion: reduce`, la caída de letras y los mensajes quedan en `none`.

### Medios fijos

- `tests/e2e/smoke.spec.js` comprueba que cabecera, intro, CTA, pie, favicon y Nosotros usan rutas de `assets/` o `/wp-content/uploads/`, y conservan `width`, `height`, `alt` y `fetchpriority` donde aplica.
- En local, donde los IDs 6693–6700 no existen, `sj_media()` y `sj_media_url()` caen a los archivos del tema sin necesidad de configurar `wp-config.php`. Si el adjunto existe pero su archivo no es legible, también se usa el respaldo.
- `intro.spec.js`, `home-cta.spec.js`, `nosotros.spec.js` y `smoke.spec.js` aceptan tanto el nombre del archivo local como una ruta de biblioteca, de modo que las pruebas siguen siendo válidas con los IDs reales en producción.

### Blog

- `/blog/` lista entradas con paginación y CTA; prueba E2E en `tests/e2e/blog.spec.js`.
- Listado en tarjetas horizontales full-width (`.sj-post-list`) en blog/categoría/búsqueda; home y relacionadas usan `.sj-post-list--compact`. Fallback «SJ» cuando no hay imagen.
- Hero blog/categoría: eyebrow `Actualidad` + H1 `Lo que mueve tu sector digital.` con animación de letras (`sj_render_split_title`), desactivada con `prefers-reduced-motion`.
- Filtro de categorías nativas auto-generado bajo el hero (enlaces a `/category/{slug}/`, «Todas» a `/blog/`, activa con `aria-current`); no etiquetas.
- Una entrada conserva su URL y muestra un solo `h1`, meta, categoría, contenido, relacionados con estado vacío y CTA.
- Una categoría muestra su título, descripción/filtro activo, entradas y paginación.
- La búsqueda devuelve resultados, extracto y estado vacío accesible.
- No hay comentarios, etiquetas ni autor.
- Las seis rutas del blog se incluyen en `tests/e2e/a11y.spec.js`.
- Sin overflow en 320, 768 y 1024 en las cuatro plantillas del blog.

### Responsive

- 390, 768 y 1440 sin overflow.
- 320 sin overflow horizontal.
- La rejilla pasa de 3 a 2 a 1 columnas.
- La cabecera móvil muestra hamburguesa y CTA compacto con el texto «Pide presupuesto» visible, sin SVG.
- `tests/e2e/header-compact.spec.js`: al cruzar el primer viewport todavía no compacta; al terminar la intro de dos viewports se añade `is-condensed`, se oculta `.sj-nav`, aparecen `.sj-burger` y el texto «Pide presupuesto», el botón mantiene fondo azul, ancho mayor que 44 px, alto ≥ 44 px y sombra, y la cabecera sigue transparente. La coordenada X del CTA no varía más de 1 px respecto al estado inicial. Al volver arriba se restaura el estado.
- En `/nosotros/`, el contenedor declara `data-header-collapse="1"` y la cabecera compacta al pasar el primer viewport; en `page-generica.php` declara `0,25`. En `/servicios/`, el contenedor declara `data-header-collapse-target="#servicios-lista"` y `data-header-collapse-edge="top"`; la prueba toma `top` del bloque azul (~64 px, el final de la franja tinta del nav), comprueba que es menor que el viewport, no compacta en `top - 8` y compacta en `top + 8`. En móvil compacta desde el inicio sin overflow. Sin JS, la navegación sigue siendo lista y el CTA un enlace a `/presupuesto/`.
- En Contacto, Proyectos y Presupuesto se comparan las posiciones iniciales del primer texto y del título a 320, 390, 768, 1024, 1025 y 1440 px. En escritorio se comprueba la compactación al llegar el texto al borde inferior de la cabecera y la recuperación al retroceder, también con alturas de 600 y 1400 px; si no hay suficiente recorrido para que el texto alcance la cabecera, el menú permanece desplegado. Sin JS se conserva el menú y su fondo oscuro.
- En 305, 320, 360, 390 y 393 px, `header-compact.spec.js` compara el centro vertical de `.sj-brand` y `.sj-header__actions`, exige `.sj-header__inner` de hasta 64 px y sin overflow horizontal; este último ancho también lo cubre `home-responsive.spec.js`.

## Accesibilidad

- axe sin violaciones críticas ni serias en: home, nosotros, servicios, proyectos, blog, categoría, entrada, búsqueda con resultados, búsqueda sin resultados, contacto, presupuesto y 404.
- Contraste ≥ 4.5:1 en texto normal.
- Foco visible en todos los interactivos.
- Formularios con `label` oculto para lectores de pantalla, `placeholder` en mayúsculas y errores asociados.
- Modales con `<dialog>` y foco nativo.
- `prefers-reduced-motion` desactiva animaciones.
- Vídeos de contenido con controles; el vídeo decorativo de portada va silenciado, sin controles y con póster.

## Rendimiento

- Lighthouse móvil en las rutas principales.
- Objetivos: rendimiento ≥ 90, accesibilidad ≥ 95, buenas prácticas ≥ 95, SEO ≥ 95.
- LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- JS < 30 KB gzip; CSS crítico < 20 KB gzip.
- Imágenes WebP/AVIF con dimensiones y `srcset`.

## SEO técnico

- Una sola `h1` por página.
- Títulos y descripciones únicos.
- Canonical correcto.
- `robots.txt` permite el sitio público y bloquea admin.
- `sitemap_index.xml` incluye páginas, posts y categorías.
- 19 redirecciones 301 verificadas con `curl` o navegador.
- Sin enlaces internos rotos.
- Sin contenido mixto (`http://`).

## Datos de prueba

- 16 proyectos de ejemplo con campos completos y opcionales.
- 3 proyectos con campos opcionales vacíos.
- 1 proyecto con vídeo en el modal.
- 1 proyecto con `donut` y valor 0–100.
- 1 proyecto con `linea` y dos valores numéricos.
- 1 post local de prueba (`Hello world!`), 1 categoría local (`Uncategorized`) y 1 página de blog.
- Formularios con casos válidos, inválidos, honeypot y tiempo.

## Integración continua

- Linters en cada push.
- Tests unitarios y E2E en cada pull request.
- axe y Lighthouse en las rutas principales.
- Snapshot visual en 390, 768 y 1440.
- No se mergea con tests rojos.

## Registro de pruebas

Cada fase actualiza `docs/qa/fase-N.md` con:

- Fecha.
- Entorno (local/producción).
- Comandos ejecutados.
- Resultados.
- Incidencias y decisiones.
- Capturas o enlaces si aplica.
