# Tests — sjproline.com v1

## Estrategia

TDD híbrido: primero se define el comportamiento esperado y luego se implementa lo mínimo. La pirámide se apoya en tests unitarios de PHP, integración con WordPress, E2E con Playwright, accesibilidad con axe y rendimiento con Lighthouse.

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

### Navegación y cabecera

- El menú principal tiene cinco ítems en orden (Home, Nosotros, Servicios, Contacto y Proyectos), tanto en escritorio como en móvil; el CTA independiente enlaza a `/presupuesto/`.
- Con JS la cabecera es transparente, los enlaces usan Clash Display y el texto e icono del menú se adaptan al fondo claro u oscuro detectado; las imágenes y fondos no identificables usan texto claro. El enlace activo conserva un subrayado, los colores forzados son legibles y sin JS queda una superficie oscura. La prueba comprueba que los enlaces no se solapan con el logo ni el CTA en 1025, 1440 y 1920 px.
- La detección por zonas no garantiza contraste sobre vídeo o fondos mixtos; comprobar visualmente esos casos antes de cerrar la QA.
- El logo de cabecera mide 32 px de alto en todo momento, sin sombra también sobre zonas claras.
- Se comprueba que la cabecera muestra el logo de contraste claro sobre oscuro, cambia al de contraste oscuro en la zona clara y vuelve al subir; sin JS conserva el logo claro.
- La prueba de accesibilidad de cabecera se ejecuta en fondo claro y con el menú móvil abierto; el menú móvil mantiene un fondo sólido y devuelve el foco al cerrar con ESC.
- El CTA de presupuesto enlaza con `/presupuesto/` en home, servicios, proyectos y blog; el modal global se probará en Fase 5.
- La cabecera conserva altura, espaciado, tamaño de logo y colores al desplazarse y volver arriba sobre el mismo fondo; el cambio de contraste sigue verificándose por zonas.
- Al cargar la portada, la cabecera y su interior son transparentes y el fondo de la página coincide con el de la cortina; se comprueba en escritorio y móvil.
- El menú móvil abre, cierra con ESC, atrapa el foco y lo devuelve.
- El skip link lleva al contenido.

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
- Al llegar al final del scroll, la cortina está abierta y no hay overflow horizontal.
- La pista «Desliza para abrir» queda dentro de la pantalla al cargar y al volver arriba, en 320, 390, 768 y 1440 px; al desplazarse desaparece y las cortinas se abren.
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

- La sección conserva sus 15 nombres y usa fondo hueso, textos tinta, etiqueta azul profundo y separadores oscuros. La prueba axe está pendiente de resolver el contraste y la estructura de lista del botón «Ver más».
- No hay desbordamiento en 320, 390, 768 y 1440 px.
- El título conserva su nombre accesible y resalta «una linea de conexión Pro» con fondo azul y texto tinta; la selección usa fondo hueso.
- «Ver más» desplaza su texto hacia arriba y entra desde abajo una vez al pasar el cursor o enfocarlo con teclado; no se anima con movimiento reducido.

### Servicios de la home

- Las ocho tarjetas tienen fondo azul y texto tinta, mantienen sus enlaces y no muestran numeración.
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

- La rejilla muestra los proyectos publicados en orden.
- Cada ficha abre su modal.
- El modal muestra título, necesidad, media y gráfico.
- ESC cierra el modal y devuelve el foco a la ficha.
- El modal no se abre si el proyecto está en borrador.
- Sin JS, la página muestra las fichas y la información en un fallback accesible.

### Formularios

- Contacto: envío correcto con datos válidos.
- Contacto: errores visibles con datos inválidos.
- Presupuesto: envío correcto desde el modal.
- Presupuesto: envío correcto desde `/presupuesto/`.
- Honeypot y tiempo bloquean envíos automáticos.
- El estado de éxito/error se anuncia con `aria-live`.
- El correo llega a la bandeja correcta (MailHog en local).

### Blog

- `/blog/` lista entradas con paginación.
- Una entrada conserva su URL y muestra contenido.
- Una categoría muestra sus entradas.
- La búsqueda devuelve resultados y estado vacío.
- No hay comentarios, etiquetas ni autor.

### Responsive

- 390, 768 y 1440 sin overflow.
- 320 sin overflow horizontal.
- La rejilla pasa de 3 a 2 a 1 columnas.
- La cabecera móvil muestra hamburguesa y CTA compacto.
- `tests/e2e/header-compact.spec.js`: al cruzar el primer viewport todavía no compacta; al terminar la intro de dos viewports se añade `is-condensed`, se oculta `.sj-nav`, aparecen `.sj-burger` y el SVG del CTA, el botón mantiene fondo azul y sombra, y la cabecera sigue transparente. Al volver arriba se restaura el estado. No compacta fuera de la portada. En móvil compacta desde el inicio sin overflow. Sin JS, la navegación sigue siendo lista y el CTA un enlace a `/presupuesto/`.

## Accesibilidad

- axe sin violaciones críticas ni serias en: home, nosotros, servicios, proyectos, blog, single, contacto, presupuesto, 404.
- Contraste ≥ 4.5:1 en texto normal.
- Foco visible en todos los interactivos.
- Formularios con `label` y errores asociados.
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
- 3 posts, 3 categorías y 1 página de blog.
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
