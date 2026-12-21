# Especificaciones — sjproline.com v1

## 1. Objetivo

Reconstruir `sjproline.com` con una identidad propia, un tema WordPress clásico y una experiencia rápida, accesible y orientada a la conversión. La web debe transmitir criterio, capacidad técnica y resultados, y facilitar el contacto y la solicitud de presupuesto.

## 2. Alcance

### Dentro de v1

- Home, Nosotros, Servicios, Proyectos, Blog, Contacto, Presupuesto y legales.
- Tema propio `sj-theme`, sin constructor.
- CPT privado `proyecto` para las fichas de cliente.
- Rejilla de proyectos con modal accesible.
- Cabecera sticky con CTA de presupuesto que enlaza a `/presupuesto/`; modal global previsto en Fase 5.
- Dos formularios propios: contacto y presupuesto.
- Blog nuevo desde 0 con plantilla neutra; no se migran los 93 posts antiguos ni sus 15 categorías.
- 19 redirecciones 301 de fichas de cliente y portfolio a `/proyectos/`.
- SEO técnico con Yoast, sitemap, robots, canonical y schema.
- Accesibilidad WCAG 2.2 AA y rendimiento Lighthouse móvil ≥ 90.

### Fuera de v1

- Multiidioma.
- GA4 y píxeles de terceros.
- Comentarios, etiquetas y archivos de autor.
- Páginas públicas por cliente.
- Tienda, área privada, login de clientes.
- Blog editorial avanzado (se decide cuando haya contenido propio publicado).
- Page builders y plugins de campos (ACF incluido).
- Captcha externo.
- Carruseles automáticos, vídeos de fondo con autoplay y sonido.

## 3. Públicos y tareas

| Público | Necesidad | Tarea principal |
|---|---|---|
| Pyme que busca agencia | Confiar en el criterio y la capacidad | Ver servicios, proyectos y proceso; pedir presupuesto |
| Responsable de marketing | Entender el enfoque y los resultados | Leer casos, servicios y blog; contactar |
| Cliente existente | Resolver una duda o ampliar un servicio | Contactar por el formulario |
| Visitante orgánico | Encontrar una respuesta concreta | Llegar a un post o servicio y navegar al CTA |

## 4. Arquitectura de información

| Ruta | Tipo | Plantilla | Notas |
|---|---|---|---|
| `/` | Página de inicio | `front-page.php` | Home canónica |
| `/nosotros/` | Página | `page-nosotros.php` | Hero, enfoque, misión, servicios, proceso y CTA |
| `/servicios/` | Página | `page-servicios.php` (Fase 3) | 8 bloques de servicio con anclas |
| `/proyectos/` | Página | `page-proyectos.php` (maqueta local; Fase 4 real pendiente) | Lista de nombres + modales de maqueta |
| `/blog/` | Página de entradas | `index.php` (`home.php` no existe) | Listado neutro |
| `/contacto/` | Página | `page-contacto.php` | Formulario de contacto implementado en Fase 5 |
| `/presupuesto/` | Página | `page-presupuesto.php` | Landing con formulario; modal global pendiente dentro de Fase 5 |
| `/aviso-legal/` | Página | `page-legal.php` | Título y contenido editables en WordPress |
| `/politica-de-privacidad/` | Página | `page-legal.php` | Título y contenido editables en WordPress |
| `/politica-de-cookies/` | Página | `page-legal.php` | Título y contenido editables en WordPress |
| Páginas simples nuevas | Página | `page-generica.php` | Plantilla de reserva elegible en el editor |
| `/YYYY/MM/DD/slug/` | Entrada | `single.php` | URL heredada, se conserva |
| `/category/{slug}/` | Archivo | `category.php` | 15 categorías |
| `/search/` | Búsqueda | `search.php` | Búsqueda interna |
| `/404` | Error | `404.php` | Página no encontrada |

- `/inicio/` redirige 301 a `/`.
- `/portfolio/`, `/portfolio-marketing-digital/`, `/portfolio-proyectos-web/` y las 16 fichas de cliente redirigen 301 a `/proyectos/`.
- `/tag/*` y `/author/*` redirigen 301 a `/blog/`.
- No se crean archivos públicos de `proyecto`.

## 5. Modelo de contenido

### Páginas

- Las páginas públicas usan plantillas del tema; salvo las legales, su contenido lo mantiene desarrollo.
- Las tres páginas legales comparten la plantilla seleccionable «Páginas legales» (`page-legal.php`): el título y el contenido de cada una se editan en WordPress y se muestran con el procesamiento de contenido de WordPress. La plantilla proporciona la estructura y un único `h1`.
- `page-generica.php` es la plantilla de reserva para páginas simples; no usa el contenido del editor.
- Gutenberg se usa para entradas y páginas legales; bloques permitidos: párrafo, título, imagen, lista, cita, columnas, botón, separador, grupo, HTML personalizado solo para el editor de confianza.
- Cada página tiene un `h1` único y una jerarquía de encabezados correcta.

### Entradas

- 93 entradas con su URL original.
- 15 categorías; sin etiquetas, autor ni comentarios.
- Imagen destacada, extracto y contenido migrados.
- Metadatos Yoast migrados (título, descripción, canonical, OG, schema).
- Enlaces internos de los posts se revisan y se actualizan a las nuevas rutas cuando proceda.

### Proyectos

- CPT `proyecto` interno del tema, privado, sin single ni archivo público.
- El contenido se gestiona en wp-admin: título, imagen de portada y diapositivas 2 ("Punto de partida") y 3 ("El resultado") con texto e imagen.
- La página `/proyectos/` consulta proyectos publicados y los ordena por `menu_order` y título.
- Paginación automática de 6 proyectos por página con `?proyectos_pagina=N`.
- Sin fallback demo; si falta una imagen se usa `assets/img/proyecto-placeholder.png`.
- Detalle en `docs/proyectos.md` y guía operativa en `wp-content/themes/sj-theme/GUIA-USUARIO.md`.

### Navegación

- Menú principal: HOME · NOSOTROS · SERVICIOS · CONTACTO · PROYECTOS.
- Blog en el footer.
- El año del aviso del footer se actualiza automáticamente en todas las páginas según la zona horaria de WordPress; debe mostrarse también sin JavaScript.
- CTA de cabecera: «Pide presupuesto» → `/presupuesto/`; modal global previsto en Fase 5.
- No hay un ítem de «PRESUPUESTO» en el menú: el CTA de cabecera da acceso al formulario, con `/presupuesto/` como alternativa sin JS.

## 6. Componentes y comportamiento

### Cabecera

- Sticky y transparente con JavaScript; sin JavaScript, fondo oscuro para mantener legible la navegación.
- Al inicio de la portada, el fondo de la página visible bajo la cabecera transparente coincide con el de la cortina, sin una franja de otro tono.
- La navegación de escritorio usa la tipografía de títulos y adapta su color al fondo detectado por zonas, sin garantizar el contraste sobre imágenes o fondos mixtos.
- Logo sin sombra: versión de contraste claro sobre fondos oscuros y de contraste oscuro sobre fondos claros, usando la misma detección por zonas de la navegación. Sin JS se muestra la versión clara sobre la superficie oscura.
- Navegación principal y CTA.
- En portada, al terminar la intro de dos viewports (cortinilla y vídeo, `220vh`) la cabecera pasa a estado compacto: navegación plegada en hamburguesa y CTA azul flotante con el texto «Pide presupuesto» a su lado; la barra permanece transparente y mantiene la detección de contraste por zonas. Al volver arriba recupera la navegación completa.
- En el resto de páginas el umbral se declara con `data-header-collapse`: Nosotros `1` y plantillas genéricas/legales `0,25`. Servicios añade `data-header-collapse-target="#servicios-lista"` con `data-header-collapse-edge="top"`: compacta cuando la franja tinta de 64 px que se ve detrás del nav deja de verse y el bloque azul llega al borde superior, no al cumplir un viewport. A ≤1024 px la cabecera sigue compacta desde el inicio. El CTA permanece visible en todos los estados.
- Contacto, Proyectos y Presupuesto alinean el primer texto y el inicio de su título mediante el mismo espacio superior responsive. En escritorio, su cabecera se compacta cuando el primer texto alcanza el borde inferior de la cabecera; al retroceder vuelve a desplegarse. Sin JS se conserva la navegación con su fondo de respaldo.
- El color de texto y logo sigue adaptándose al fondo detectado por zonas tanto en estado normal como en compacto; no se fuerza la variante clara ni se añade un fondo sólido.
- En móvil y en estado compacto: hamburguesa + CTA compacto tipo píldora con el texto visible «Pide presupuesto», fondo azul y sombra sutil (`--sj-shadow-float`). El texto es el nombre accesible y no se usa SVG. El grupo se desplaza a la derecha con `translateX(min(44px + var(--sj-space-2), var(--sj-pad) - 8px))` para compensar la hamburguesa sin crear un salto al compactar. Para que logo, hamburguesa y CTA permanezcan en una sola fila hasta 305 px, el contenedor compacto usa `flex-wrap: nowrap` y `gap: clamp(4px, 1.6vw, 32px)`, y el CTA ajusta `padding-inline: clamp(6px, 2.2vw, 14px)`, `font-size: clamp(9px, 2.6vw, 10px)` y `letter-spacing: 0,06em`; el logo conserva su altura de 32 px.
- El menú móvil es un panel accesible: `aria-expanded`, `aria-controls`, foco atrapado, ESC, retorno de foco y bloqueo de scroll.
- Sin JS: el menú principal se muestra como lista de enlaces y el CTA sigue siendo un enlace a `/presupuesto/`.

### CTA de presupuesto

- Botón relleno en azul con texto oscuro o claro según contraste.
- Enlaza con `/presupuesto/` desde cualquier página; funciona sin JavaScript.
- El modal global `<dialog id="sj-budget-modal">` con el formulario sigue pendiente dentro de Fase 5; mientras tanto, `/presupuesto/` es la alternativa accesible y sin JavaScript.

### Home

**Estado de Fase 1, Fase 2, Fase 3, Fase 4 y Fase 5 local:** cierre local completado y revisado el 30/11/2026, con expectativas E2E reconciliadas el 01/12/2026. La home, Nosotros, Servicios, Contacto, Presupuesto y Proyectos están implementadas; `lint:css`, `lint:js`, `test:unit`, `php -l` y axe pasan en local. La suite completa tiene 320 pruebas, 262 superadas, 58 omitidas y 0 fallos a 2 workers, incluidas las letras que caen, el resaltado y subrayado animado de ambos heroes, el manifiesto tipográfico del hero de Proyectos, el relevo sticky con parallax entre hero y lista, el formulario limpio, la tipografía real de campos, selects y opciones y la estabilidad de los campos al validar. Lighthouse local marca SEO como aviso por `noindex` y rendimiento por debajo del objetivo también en la home de referencia. Quedan pendientes F2-04 y F3-05 —SEO on-page con Yoast y Lighthouse móvil en producción—, F5-02 (modal global), F5-09/F5-10 en producción y el QA visual/producción de Proyectos (el usuario confirmó que el CPT y los proyectos ya están cargados en producción).

- Intro animada de apertura con cortina y logo; debajo, el vídeo de marca y un `h1` visible con el logo corporativo y «La línea que te conecta con tus clientes». La palabra «línea» lleva contorno azul cuando el navegador lo permite; «conecta con tus clientes» usa fondo azul y texto tinta. El claim general de marca sigue siendo «Traza la línea».
- El vídeo se oscurece mediante CSS. El texto de la intro muestra una línea azul translúcida con punto y brillo detrás de las letras al pasar el cursor; sin animación con movimiento reducido.
- Servicios: 8 bloques (Marketing digital, Branding, Social media, Creatividad, SEO, SEM, Desarrollo web/app, Consultoría). Las tarjetas tienen fondo azul, títulos en tinta y descripción en blanco puro sin placa de fondo, con `24px` y peso `400` para cumplir contraste AA como texto grande; no llevan numeración. `.sj-service__text` crece con `flex: 1` para que los CTAs de cada fila compartan eje Y sin reservar un número fijo de líneas. El texto de Consultoría es «Desarrollo, integraciones y mantenimiento. La parte invisible que hace que todo funcione.». Al pasar el cursor o enfocarlas aparece detrás del título una línea de conexión translúcida en color hueso y un halo circular hueso detrás de la flecha. La animación de la línea se desactiva con movimiento reducido. Los anclas son `#diseno-web` y `#consultoria`; `#tecnologia` queda eliminado.
- La home no muestra bloque de proyectos destacados; la página de proyectos mantiene su alcance propio.
- Proceso: 4 pasos en bandas verticales a ancho completo sobre fondo hueso, con textos oscuros y acentos azules. El título resalta «Una línea de proceso» con fondo azul y texto tinta. Una línea y un punto recorren los pasos en orden con el scroll; al terminar de atravesar cada banda, esta pasa a fondo tinta con texto hueso y acentos azules, y recupera su estado al retroceder. Sin JavaScript o con movimiento reducido se conserva la presentación estática.
- La línea del proceso continúa por una conexión vertical y horizontal hacia confianza, con menor separación entre ambas secciones. Se dibuja con el scroll y queda visible y estática sin JavaScript o con movimiento reducido.
- Prueba social: fondo hueso, textos tinta, acento azul profundo y separadores oscuros; «una linea de conexión Pro» en el título lleva fondo azul y texto tinta. Solo datos y clientes reales, nada inventado.
- Blog solo aparece como enlace en el footer: ni la home ni los posts enlazan a `/blog/` desde el cuerpo ni desde el menú principal. `template-parts/home/posts.php` queda fuera de la home.
- CTA final de presupuesto: «una línea que trazar» en el título lleva fondo blanco y texto tinta sobre el fondo azul de la sección; el monograma sin fondo, con símbolo y contorno blancos, acompaña al contenido a la derecha y se sitúa debajo en móvil.
- El monograma sigue al cursor con un desplazamiento e inclinación suaves; sin JavaScript conserva la reacción anterior al hover y permanece estático con movimiento reducido o en dispositivos sin hover.
- Al hacer clic con el ratón, un pulso temporal de anillos azul y blanco aparece en el punto de interacción sin sustituir el cursor ni bloquear controles; se desactiva con movimiento reducido y en dispositivos táctiles.

### Nosotros

- Hero, enfoque, misión, servicios, proceso y CTA; sin bloque de equipo.
- El contenido toma como base la página actual de `/nosotros/`, sin duplicar párrafos y con la voz de marca.
- El hero reduce la tipografía del `h1` y dibuja en 2,6 s desde el borde superior hacia abajo una línea de 3 px con halo azul difuso de iluminación, sin que el hover altere su recorrido. El `::before` es solo la línea: fondo azul, sin borde ni caja visible, para que no aparezca un recuadro. Al pasar el cursor por «ideas, marca y tecnología.», el texto cambia a contorno azul sobre interior transparente en lugar de subrayarse.
- El lead invierte el contraste a fondo hueso y texto tinta y usa «soluciones innovadoras», «estrategia» y «creatividad» con el mismo color, sin desenfoque ni brillo. Al hacer scroll, las palabras normales se desvanecen y las tres keywords se apilan justificadas a la izquierda, centradas en el eje Y del viewport; la animación termina antes de que el bloque suelte la posición fija para mantener una pausa. Al completarse aparece bajo «innovadoras» el monograma cuadrado `monogram-sj.png`, teñido de tinta, con ancho de hasta 320 px, centrado en Y con el bloque final de keywords apiladas y desplazado un 25 % a la izquierda, sin desplazamiento vertical adicional. No se usan iconos decorativos alrededor del monograma. En su lugar, dos líneas horizontales de 2 px en azul profundo enmarcan el bloque de keywords apiladas: quedan justo por encima de la primera y por debajo de la última, comparten el mismo eje X, ancho y grosor, terminan en un nodo circular de 8 px del mismo color, y aparecen creciendo desde la izquierda con la misma opacidad y momento que el monograma, sin assets nuevos.
- La tipografía inicial del lead es un 10–15 % más pequeña que en la versión anterior y el `h1` del hero un 15 % menor que en la versión anterior.
- La misión mantiene el nombre accesible «Convertimos tus ideas en realidades», deja el eyebrow a la izquierda y coloca el párrafo de criterio «No prometemos ruido. Definimos el punto de partida, trazamos la línea y construimos con criterio hasta que la idea se puede ver, medir y sostener.» sobre el texto animado, visible desde el inicio y separado por un gap de 24–40 px. Una microcopia discreta dentro del envoltorio del botón —«Pasa el cursor» con hover, «Toca para revelar» sin hover— indica la interacción con hueso al 72 % de opacidad, sin formar parte del nombre accesible, y se desvanece en la primera interacción. El efecto líquido late en bucle durante 2,8 s sobre «Convertimos tus ideas en…» mientras dura el hover, el foco o el clic; la revelación de «realidades» en minúsculas se retrasa 1 s para acompasar el agua y entonces el párrafo de criterio gana énfasis.
- Debajo del párrafo de misión se muestra un recorrido de línea con cuatro nodos de datos de ejemplo («50+», «120+», «35», «92%»), dibujado en cuanto el bloque entra en viewport —con umbral cero del observador, sin esperar a que una parte considerable esté visible— y con aparición escalonada. El bloque no lleva línea divisoria ni nota visible; mantiene una etiqueta accesible de datos pendientes de validar. No son cifras verificadas y deben reemplazarse por datos reales antes del lanzamiento.
- El rail lateral empieza con «Inicio», que apunta a `#inicio`, y sigue con «Enfoque», «Misión», «Disciplinas» y «Proceso». Solo el enlace de la sección visible gana `.is-active` y `aria-current="location"`; en el hero están activos el enlace y el nodo de inicio, y al volver arriba después de recorrer la página vuelven a activarse. Cinco marcadores `.sj-nosotros__rail-node` se distribuyen a intervalos iguales en `0 %`, `25 %`, `50 %`, `75 %` y `100 %`: el primero marca el comienzo con el mismo estado blanco que el resto, la línea mide `min(58vh, 520px)` y no hay punto móvil duplicado. El relleno arranca en `0` con `section.offsetTop` del inicio y interpola hasta Enfoque y los demás nodos, así que al pulsar un nombre el progreso para exactamente en su marcador. No hay puntos junto a los títulos. El bloque de etiquetas queda a 12 px del borde inferior (`--sj-space-3`) para no solapar la línea en viewports de 720 px de alto. El rail se oculta por completo a `<= 760 px` y el contenido ocupa todo el ancho sin compensación de altura.
- La cabecera detecta el fondo claro del enfoque y de servicios con un punto de muestreo a 120 px, fuera del rail lateral, y muestra `logo-contraste-oscuro.png` sobre esas zonas.
- El bloque de servicios sustituye el listado de ocho disciplinas por un panel azul `--sj-color-blue` sobre la sección blanca, con tres trazos SVG sin nodos ni esferas que se dibujan al entrar en viewport, el título «Estrategia, forma y técnica.» en hueso y una lede destacada sobre tarjeta blanca con borde azul profundo, texto tinta y peso 600. Un único CTA blanco con flecha diagonal: «Explora el detalle» → «Ver servicios», enlazado a `/servicios/`. Al hover o foco del CTA, el panel acentúa el gráfico y el botón invierte a fondo tinta, texto hueso, kicker azul claro y flecha hueso. No se usa numeral `08` ni flecha circular.
- El proceso se titula «Cuatro pasos. Una dirección.», con «Una dirección.» resaltada en azul y texto tinta como los resaltados de la home. Mantiene el título fijo a la izquierda y muestra el paso activo con fondo blanco y texto tinta, sin numeraciones en los pasos.
- Las etiquetas de misión, servicios y proceso no llevan índices numéricos; solo el texto que las define.
- Los botones finales del CTA quedan centrados en Y dentro del bloque azul. «Pide presupuesto» invierte a fondo hueso y texto tinta al hover o foco; «Habla con nosotros» pasa a fondo tinta, texto hueso y borde tinta.
- Las cifras del sitio actual siguen fuera hasta que el usuario confirme su origen verificable; las de la misión son ejemplos documentados y con etiqueta accesible, sin nota visible en la interfaz.
- Dirección visual: tipografía cinética y recorrido scroll con inspiración de Awwwards y del lead de Zoco; sin copiar piezas concretas.

### Servicios

- Página con tres bloques visuales: un primer bloque azul que abre con el `h1` «Ocho maneras de conectar.», con «Ocho» en hueso y «maneras de conectar.» en tinta, y los ocho cuadros irregulares solapados; el remate inferior del bloque se recorta con 24–40 px de padding y un `margin-bottom` negativo que deja 40–160 px de hueco en escritorio sin acercar las tarjetas (24 px a ≤980 px). El segundo bloque hueso «Cómo se conecta.» usa el eyebrow «Una sola línea que lo conecta todo» y la lede «Estrategia, forma y técnica en una misma línea.» sobre fondo azul eléctrico `--sj-color-blue` con texto blanco de 24 px y «línea» en tinta, además de tres estaciones unidas por una línea SVG. El tercer bloque es el CTA de contacto como en la home y Nosotros. No queda un hero-título independiente con el `h1` «Servicios».
- Anclas de servicio (`#marketing-digital`, `#branding`, `#social-media`, `#creatividad`, `#seo`, `#sem`, `#diseno-web`, `#consultoria`). No se usa `#tecnologia`. Cada servicio declara una fase `pensar`, `crear` o `conectar`: el mapa genera ocho enlaces reales agrupados en `Pensar` (Marketing digital, SEO, Consultoría), `Crear` (Branding, Creatividad, Desarrollo web/app) y `Conectar` (Social media, SEM). Hover, foco y estado activo iluminan el enlace apuntado: el `::before` del enlace rellena su fondo de `--sj-color-blue-deep` de izquierda a derecha con texto `--sj-color-bone`, y la estación correspondiente marca su nodo con `.is-active`. Las estaciones Pensar, Crear y Conectar no añaden fondo `::before` ni cambian el color de título, texto o índice; el relleno pertenece solo al enlace del mapa apuntado. Sin JS la línea y los ocho enlaces quedan visibles y navegables.
- Cada servicio: título visible; «Saber más» abre un `<dialog>` con descripción, tres entregables y CTA a `/presupuesto/`. Sin JS el detalle permanece visible dentro del propio cuadro.
- Rail lateral copiado del de Nosotros con tres nodos y sin índices: Servicios, Conexión y Contacto, en `0/50/100 %`; las palabras se agrupan abajo y, al pulsarlas, el progreso para en la fracción exacta del nodo. El nodo y el enlace activos siguen la sección visible; arriba está activo «Servicios».
- Cuadros construidos con CSS y JS vanilla: posiciones, rotaciones y capas distintas por servicio; hover, foco o hash los traen al frente y muestran «Saber más». El modal se cierra con botón, fondo y ESC, devuelve el foco y mantiene `aria-haspopup`/`aria-controls`. A ≤980 px pasan a rejilla; con movimiento reducido se eliminan las transiciones.
- Enlaces internos desde las tarjetas de la home y desde el footer. Blog solo se enlaza desde el footer.

### Proyectos

- El hero de la maqueta usa el `h1` «Pensar. Crear. Conectar.», la nota «Del criterio a la prueba. Cinco trabajos de maqueta.» y la etiqueta «Datos ficticios de maqueta». Tres palabras se revelan con `clip-path` y siguen al puntero con `--sj-pointer-x`, sin conector, nodos ni miniaturas; con movimiento reducido y sin JS quedan completas y quietas.
- El hero queda fijado con `position: sticky` y la lista asciende sobre él; el manifiesto se desvanece y desplaza según `--sj-proyectos-exit`, calculado con la posición de `#proyectos-lista`. Con movimiento reducido el hero vuelve a `position: static`, sin transformación y con opacidad total.
- En la maqueta, la sección de lista ocupa todo el ancho disponible con fondo hueso, nombres en tinta y gris oscuro, y acentos azul profundo. El nombre activo se oscurece y la imagen se muestra atenuada detrás del texto para mantener su legibilidad; el hero y el cierre conservan el fondo oscuro.
- La imagen activa se prolonga hacia la izquierda para cruzar una mayor parte del nombre, conservando su extremo derecho y adaptándose al ancho de pantalla.
- La maqueta local incorpora un rail lateral con Inicio (`#proyectos-inicio`), Lista (`#proyectos-lista`) y Contacto (`#proyectos-contacto`), en nodos 0 %, 50 % y 100 %. Al desplazarse o pulsar un enlace, el nodo y el texto activos corresponden al ancla alcanzada; si el final de la página impide alinear el ancla con el margen superior, Contacto alcanza su nodo al llegar al máximo scroll. El rail se oculta a 760 px o menos.
- Tras la lista hay un cierre discreto con «¿Tienes un proyecto en mente?» y un botón naranja «Contacta con nosotros» hacia `/contacto/`, también sin JS. Su altura se adapta al viewport con espacio reducido y permite que el último nombre alcance el centro sin cambiar el criterio de selección por proximidad.
- En el modal de maqueta, las flechas sin círculos se alinean con el título; la tarjeta no tiene borde ni esquinas redondeadas, usa fondo oscuro translúcido y no presenta líneas, contador visible ni nota de demostración al pie. El cierre es un aspa azul sin círculo. El estado de la diapositiva se anuncia a lectores de pantalla. Las flechas, el teclado y la rueda vertical recorren las diapositivas con transición suave, salvo con movimiento reducido. El modal se compacta para evitar scroll vertical en los tamaños probados; excepcionalmente, si el contenido no cabe, permite desplazarlo antes de cambiar de diapositiva con la rueda.
- La interacción visual (manifiesto, relevo, rail y cierre) se conserva, pero los datos son reales: vienen del CPT y ya no hay etiqueta de maqueta ni datos ficticios.
- La lista usa proyectos publicados del CPT; se muestran 6 por página y el paginador aparece solo si hay más de una página.
- Cada ficha muestra el nombre y la imagen de portada; si falta imagen, se usa el placeholder del tema.
- Cada ficha abre un modal con 3 diapositivas: portada, Punto de partida y El resultado.
- No hay URLs públicas de clientes ni páginas individuales por proyecto.
- Sin fallback demo: si no hay proyectos publicados, no se muestran fichas.
- Los modales se renderizan en la página de proyectos, no en todas las páginas.

### Blog

- Listado: hero con eyebrow `Actualidad` y H1 `Lo que mueve tu sector digital.` (animación de título como en formularios, desactivada con `prefers-reduced-motion`), filtro de categorías nativas y listado en tarjetas horizontales a ancho completo (imagen, categoría, fecha, título, extracto y CTA «Leer entrada»).
- Filtro de categorías generado automáticamente (`Entradas → Categorías`), no etiquetas: «Todas» enlaza a `/blog/`; solo aparecen categorías con al menos 1 entrada publicada; al crear/asignar una categoría nueva publicada aparece sola.
- Paginación accesible.
- Single: título, meta, imagen, contenido, categorías, relacionados (tarjetas compactas) y CTA.
- Categorías: mismo hero/filtro con categoría activa marcada y descripción/nombre de categoría.
- Búsqueda: resultados con extracto y enlace.
- Sin comentarios, etiquetas ni autor.
- La plantilla editorial definitiva se decide cuando haya contenido propio publicado.

### Contacto

- Formulario de contacto con los campos acordados en `/contacto/`.
- Datos enviados a `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.
- Funciona sin JS mediante POST a la misma página; con JS valida en cliente y envía por `fetch`.
- Mensajes de éxito y error con `aria-live`.
- Email de notificación al propietario en HTML con identidad SJ (logo, campos en tarjeta, mensaje destacado) + alternativa texto plano; mismo formato que presupuesto.

### Presupuesto

- Landing con el formulario de presupuesto en `/presupuesto/`; el modal pendiente reutilizará este formulario.
- Datos enviados a `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.
- El modal global pendiente se abrirá desde el CTA de cabecera y desde los CTAs de la web; hasta entonces todos enlazan con `/presupuesto/`.
- No se guardan datos en la base de datos.
- Email de notificación al propietario en HTML con identidad SJ (logo, campos en tarjeta, mensaje destacado) + alternativa texto plano; mismo formato que contacto.

### Legales

- Plantilla común seleccionable en cada página; el editor puede modificar y publicar el título y el contenido sin tocar código. Los textos son independientes por página.
- Aviso legal, privacidad y cookies con contenido real y actualizado.
- Enlaces desde el footer y desde los formularios.
- Sin banner de cookies si no se instalan cookies de terceros; si se instala analítica, se revisa.

### 404 y búsqueda

- 404 con mensaje de marca y enlaces útiles.
- Búsqueda con resultados y estado vacío.

## 7. Formularios

### Contacto

| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre | texto | sí |
| Email | email | sí |
| Teléfono | tel | no |
| Asunto | texto | sí |
| Mensaje | textarea | sí |
| Acepto la política de privacidad | checkbox | sí |

### Presupuesto

| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre | texto | sí |
| Empresa | texto | no |
| Email | email | sí |
| Teléfono | tel | no |
| Servicio | select | sí |
| Presupuesto estimado | select | no |
| Plazo | select | no |
| Descripción | textarea | sí |
| Acepto la política de privacidad | checkbox | sí |

### Dirección visual

- Cada landing tiene un solo `h1` con `aria-label` y una capa visual dividida en letras `.sj-form-title__char`; la animación `sj-letter-drop` las hace caer desde arriba con retrasos y derivas laterales deterministas. Contacto dice «Hablemos de tu próxima línea de conexión.» y resalta «línea de conexión»; presupuesto dice «Pongamos la conexión en marcha.» y resalta «conexión».
- En ambos títulos la frase resaltada usa fondo `--sj-color-blue`, texto `--sj-color-ink` y un subrayado de 2 px que se dibuja de izquierda a derecha con `sj-form-title-underline`; con `prefers-reduced-motion` el subrayado queda visible desde el inicio y la animación se desactiva.
- Contacto y presupuesto comparten escenario tinta y panel transparente; en ambos los campos son transparentes con borde inferior fino, sin título dentro del panel ni labels visibles, y el `placeholder` en mayúsculas indica cada campo.
- En ambos no hay fase ni línea azul sobre el formulario: las líneas y placeholders son blancos y el texto escrito aparece en blanco con peso `400`. Contacto no tiene listado lateral.
- El subtítulo lateral y su lista de presupuesto quedan separados por 8 px.
- El input y el select comparten familia, tamaño, peso e interlineado; las opciones mantienen familia y peso y usan `15px` para que el desplegable se lea; conservan fondo blanco y texto tinta.
- Los mensajes de error reservan su hueco con `.sj-form__error` de altura fija de 40 px para que enfocar, escribir o validar no desplace los campos.
- Ningún formulario declara `[data-sj-phase]`, `[data-sj-step]`, fases, pasos ni contadores.
- Las animaciones usan `transform`, nunca `opacity`, para no degradar el contraste durante la transición; con `prefers-reduced-motion: reduce` todo queda estático.

### Reglas

- Nonce, honeypot, trampa de tiempo y límite de frecuencia.
- Sanitización y validación en servidor.
- Tres destinatarios por formulario, configurables en `sj_theme_settings` (`contact_emails`, `budget_emails`).
- `Reply-To` con el email del usuario.
- Asunto con prefijo `[Web]`.
- Sin persistencia en base de datos.
- SMTP configurado en producción.
- Sin captcha externo en v1.

## 8. SEO

- Yoast SEO para títulos, descripciones, canonical, OG y schema.
- Una sola `h1` por página.
- URLs limpias y estables.
- Sitemap XML de Yoast.
- `robots.txt` que permite el sitio público y bloquea admin.
- 19 redirecciones 301 a `/proyectos/`.
- Redirecciones de etiquetas y autor a `/blog/`.
- Enlaces internos revisados.
- Imágenes con `alt` descriptivo.
- Datos estructurados de Organization y WebSite vía Yoast.
- Sin GA4 en v1.
- GSC: acceso del usuario mediante invitación del jefe.

## 9. Accesibilidad

- WCAG 2.2 AA.
- Contraste ≥ 4.5:1 en texto normal y ≥ 3:1 en texto grande.
- Foco visible y orden de tabulación lógico.
- Skip link al contenido.
- Landmarks y encabezados correctos.
- Formularios con `label` oculto para lectores de pantalla, `placeholder` en mayúsculas, `aria-describedby`, errores claros y `aria-live`.
- Modales con `<dialog>`, foco nativo, ESC y retorno de foco.
- Menú móvil con foco atrapado y ESC.
- `prefers-reduced-motion` respetado.
- Sin autoplay con sonido.
- Vídeos con controles y subtítulos cuando haya voz.

## 10. Rendimiento

- LCP < 2.5 s, CLS < 0.1, INP < 200 ms en móvil.
- JS < 30 KB gzip; CSS crítico < 20 KB gzip.
- Sin jQuery ni librerías externas.
- Fuentes autoalojadas, `font-display: swap`, precarga de las dos principales.
- Imágenes WebP/AVIF, `srcset`, dimensiones y lazy loading salvo hero.
- Cache y compresión en producción.
- Lighthouse móvil: rendimiento ≥ 90, accesibilidad ≥ 95, buenas prácticas ≥ 95, SEO ≥ 95.

## 11. Seguridad

- Escapado en salida y sanitización en entrada.
- Nonces y capacidades.
- Sin acceso directo a archivos PHP.
- Sin credenciales en el repositorio.
- Sin `eval` ni código remoto.
- Edición de archivos y XML-RPC desactivados si no se usan.
- Backups antes de actualizar.
- Formularios con límite de frecuencia y honeypot.

## 12. Responsive

- Anchos de verificación: 320, 390, 768, 1024, 1440.
- Sin overflow horizontal en 320 px.
- Rejilla de proyectos: 3/2/1 columnas.
- Cabecera: escritorio con nav completa; móvil con hamburguesa y CTA compacto.
- Tipografía fluida con `clamp()`.
- Imágenes y vídeos fluidos.

## 13. Criterios de aceptación globales

- [ ] Todas las rutas de la sección 4 existen y responden.
- [ ] El tema se activa sin errores PHP.
- [ ] El menú principal y el footer funcionan con teclado y sin JS.
- [x] El CTA de presupuesto enlaza con `/presupuesto/` en todas las páginas.
- [ ] El modal global de presupuesto sigue pendiente dentro de Fase 5 (`F5-02`).
- [ ] Los dos formularios envían correo y muestran estados de éxito/error.
- [ ] La rejilla de proyectos y los modales funcionan con teclado, ESC y sin JS (fallback).
- [ ] Los 93 posts conservan su URL y su contenido.
- [ ] Las 19 redirecciones 301 funcionan.
- [ ] `robots.txt` y `sitemap_index.xml` son correctos.
- [ ] No hay violaciones críticas ni serias de axe.
- [ ] Lighthouse móvil cumple los umbrales.
- [ ] No hay overflow horizontal en 320 px.
- [ ] La documentación está actualizada.

## 14. Dependencias

- WordPress estable.
- Yoast SEO.
- WP Mail SMTP o equivalente.
- Docker para local.
- Node/npm para linters y tests.
- Playwright, axe y Lighthouse.
- PHPUnit/Pest.

## 15. Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Pérdida de metadatos Yoast en la migración | SEO | Migración manual con SQL y `wp-content/`; verificar 93 posts y metadatos |
| Imágenes con `http://` o enlaces antiguos | Contenido mixto, SEO | Búsqueda/reemplazo a `https://` y revisión de enlaces |
| Hosting sin WP-CLI | Operaciones manuales | Documentar pasos y usar FTP/FileZilla |
| Plugins antiguos que rompen el clon | Migración | Limpiar plugins y tema tras el clonado |
| Contraste insuficiente en tema oscuro | Accesibilidad | Tokens con contraste verificado y auditoría axe |
| Proyectos con datos incompletos | Diseño | Campos obligatorios y validación en admin |
| Redirecciones mal configuradas | SEO | CSV único y pruebas con `curl`/navegador |
