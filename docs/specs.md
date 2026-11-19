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
- Migración de los 93 posts, 15 categorías, autor y metadatos Yoast.
- 19 redirecciones 301 de fichas de cliente y portfolio a `/proyectos/`.
- SEO técnico con Yoast, sitemap, robots, canonical y schema.
- Accesibilidad WCAG 2.2 AA y rendimiento Lighthouse móvil ≥ 90.

### Fuera de v1

- Multiidioma.
- GA4 y píxeles de terceros.
- Comentarios, etiquetas y archivos de autor.
- Páginas públicas por cliente.
- Tienda, área privada, login de clientes.
- Blog editorial avanzado (se decide después de la migración).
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
| `/nosotros/` | Página | `page.php` | Historia, valores, equipo, proceso |
| `/servicios/` | Página | `page.php` | 8 bloques de servicio con anclas |
| `/proyectos/` | Página | `page.php` hasta Fase 4; `page-proyectos.php` prevista | Rejilla + modales |
| `/blog/` | Página de entradas | `index.php` (`home.php` no existe) | Listado neutro |
| `/contacto/` | Página | `page.php` hasta nueva plantilla; `page-contacto.php` prevista | Formulario de contacto |
| `/presupuesto/` | Página | `page.php` hasta Fase 5; `page-presupuesto.php` prevista | Landing con formulario; modal global previsto en Fase 5 |
| `/aviso-legal/` | Página | `page.php` | Legal |
| `/politica-de-privacidad/` | Página | `page.php` | Legal |
| `/politica-de-cookies/` | Página | `page.php` | Legal |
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

- Contenido Gutenberg con bloques permitidos: párrafo, título, imagen, lista, cita, columnas, botón, separador, grupo, HTML personalizado solo para el editor de confianza.
- Cada página tiene un `h1` único y una jerarquía de encabezados correcta.
- Las plantillas del tema se asignan cuando corresponde; el resto es contenido editable.

### Entradas

- 93 entradas con su URL original.
- 15 categorías; sin etiquetas, autor ni comentarios.
- Imagen destacada, extracto y contenido migrados.
- Metadatos Yoast migrados (título, descripción, canonical, OG, schema).
- Enlaces internos de los posts se revisan y se actualizan a las nuevas rutas cuando proceda.

### Proyectos

- CPT `proyecto`, privado, sin single ni archivo público.
- Campos definidos en `inc/proyectos/campos.php`.
- La página `/proyectos/` consulta los proyectos publicados y los ordena por el campo `orden`.
- Cada ficha muestra la imagen destacada en la rejilla y abre un modal con la información completa.
- Detalle en `docs/proyectos.md`.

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
- En portada, al terminar la intro de dos viewports (cortinilla y vídeo, `220vh`) la cabecera pasa a estado compacto: navegación plegada en hamburguesa y CTA azul flotante de icono a su lado; la barra permanece transparente y mantiene la detección de contraste por zonas. Al volver arriba recupera la navegación completa. En el resto de páginas el estado compacto depende solo del ancho (≤1024 px). El CTA permanece visible en ambos estados.
- El color de texto y logo sigue adaptándose al fondo detectado por zonas tanto en estado normal como en compacto; no se fuerza la variante clara ni se añade un fondo sólido.
- En móvil y en estado compacto: hamburguesa + CTA compacto tipo píldora con icono SVG de documento, fondo azul y sombra sutil (`--sj-shadow-float`). El nombre accesible del CTA es el texto «Pide presupuesto», oculto visualmente pero presente en el DOM.
- El menú móvil es un panel accesible: `aria-expanded`, `aria-controls`, foco atrapado, ESC, retorno de foco y bloqueo de scroll.
- Sin JS: el menú principal se muestra como lista de enlaces y el CTA sigue siendo un enlace a `/presupuesto/`.

### CTA de presupuesto

- Botón relleno en azul con texto oscuro o claro según contraste.
- Enlaza con `/presupuesto/` desde cualquier página; funciona sin JavaScript.
- El modal global `<dialog id="sj-budget-modal">` con el formulario está previsto para Fase 5.

### Home

**Estado de la Fase 1:** en curso. La estructura principal, la intro de dos viewports y la cabecera compacta al terminar la intro están implementadas; `lint:css`, `lint:js`, `test:unit` y `php -l` pasan. Siguen pendientes la aprobación del copy, el SEO, la revisión responsive y de teclado, los dos fallos de axe y los umbrales de Lighthouse. El E2E completo deja 7 fallos estables preexistentes ajenos a la cabecera y una prueba intermitente de la pista de intro que pasó al repetir.

- Intro animada de apertura con cortina y logo; debajo, el vídeo de marca y un `h1` visible con el logo corporativo y «La línea que te conecta con tus clientes». La palabra «línea» lleva contorno azul cuando el navegador lo permite; «conecta con tus clientes» usa fondo azul y texto tinta. El claim general de marca sigue siendo «Traza la línea».
- El vídeo se oscurece mediante CSS. El texto de la intro muestra una línea azul translúcida con punto y brillo detrás de las letras al pasar el cursor; sin animación con movimiento reducido.
- Servicios: 8 bloques (Marketing digital, Branding, Social media, Creatividad, SEO, SEM, Diseño web, Tecnología). Las tarjetas tienen fondo azul, texto oscuro y no llevan numeración; al pasar el cursor o enfocarlas aparece detrás del título una línea de conexión translúcida en color hueso y un halo circular hueso detrás de la flecha. La animación de la línea se desactiva con movimiento reducido.
- La home no muestra bloque de proyectos destacados; la página de proyectos mantiene su alcance propio.
- Proceso: 4 pasos en bandas verticales a ancho completo sobre fondo hueso, con textos oscuros y acentos azules. El título resalta «Una línea de proceso» con fondo azul y texto tinta. Una línea y un punto recorren los pasos en orden con el scroll; al terminar de atravesar cada banda, esta pasa a fondo tinta con texto hueso y acentos azules, y recupera su estado al retroceder. Sin JavaScript o con movimiento reducido se conserva la presentación estática.
- La línea del proceso continúa por una conexión vertical y horizontal hacia confianza, con menor separación entre ambas secciones. Se dibuja con el scroll y queda visible y estática sin JavaScript o con movimiento reducido.
- Prueba social: fondo hueso, textos tinta, acento azul profundo y separadores oscuros; «una linea de conexión Pro» en el título lleva fondo azul y texto tinta. Solo datos y clientes reales, nada inventado.
- Últimos posts: 3 entradas.
- CTA final de presupuesto: «una línea que trazar» en el título lleva fondo blanco y texto tinta sobre el fondo azul de la sección; el monograma sin fondo, con símbolo y contorno blancos, acompaña al contenido a la derecha y se sitúa debajo en móvil.
- El monograma sigue al cursor con un desplazamiento e inclinación suaves; sin JavaScript conserva la reacción anterior al hover y permanece estático con movimiento reducido o en dispositivos sin hover.
- Al hacer clic con el ratón, un pulso temporal de anillos azul y blanco aparece en el punto de interacción sin sustituir el cursor ni bloquear controles; se desactiva con movimiento reducido y en dispositivos táctiles.

### Nosotros

- Hero, historia, valores, equipo, proceso y CTA.
- Sin cifras inventadas; las cifras deben ser verificables o no publicarse.

### Servicios

- Una página con 8 bloques y anclas (`#marketing-digital`, `#branding`, `#social-media`, `#creatividad`, `#seo`, `#sem`, `#diseno-web`, `#tecnologia`).
- Cada bloque: título, descripción, entregables y CTA.
- Enlaces internos desde la home y el footer.

### Proyectos

- Rejilla responsive: 3 columnas en 1440, 2 en 768, 1 en 390.
- Cada ficha es un `<button>` con imagen destacada, nombre del cliente y sector/año.
- El botón abre el modal correspondiente con `aria-haspopup="dialog"` y `aria-controls`.
- El modal muestra: título, necesidad, media (imagen o vídeo), gráfico de resultados, logo opcional y enlace externo opcional.
- Sin URLs públicas de clientes en el sitio.
- Los modales se renderizan en la página de proyectos, no en todas las páginas.

### Blog

- Listado neutro: imagen, categoría, fecha, título, extracto y enlace.
- Paginación accesible.
- Single: título, meta, imagen, contenido, categorías, relacionados y CTA.
- Categorías: archivo con título y descripción.
- Búsqueda: resultados con extracto y enlace.
- Sin comentarios, etiquetas ni autor.
- La plantilla editorial definitiva se decide después de la migración.

### Contacto

- Formulario de contacto con los campos acordados.
- Datos enviados a `info@sjproline.com`.
- Funciona sin JS; con JS valida en cliente y envía por `fetch`.
- Mensajes de éxito y error con `aria-live`.

### Presupuesto

- Landing con el formulario de presupuesto; el modal previsto reutilizará este formulario en Fase 5.
- Datos enviados a `julio.cacela@sjproline.com`.
- El modal global previsto se abrirá desde el CTA de cabecera y desde los CTAs de la web.
- No se guardan datos en la base de datos.

### Legales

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

### Reglas

- Nonce, honeypot, trampa de tiempo y límite de frecuencia.
- Sanitización y validación en servidor.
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
- Formularios con `label`, `aria-describedby`, errores claros y `aria-live`.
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
- [ ] El modal global de presupuesto se implementa en Fase 5.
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
| Pérdida de metadatos Yoast en la migración | SEO | Clonar la web completa con All-in-One; verificar 93 posts y metadatos |
| Imágenes con `http://` o enlaces antiguos | Contenido mixto, SEO | Búsqueda/reemplazo a `https://` y revisión de enlaces |
| Hosting sin WP-CLI | Operaciones manuales | Documentar pasos y usar FTP/FileZilla |
| Plugins antiguos que rompen el clon | Migración | Limpiar plugins y tema tras el clonado |
| Contraste insuficiente en tema oscuro | Accesibilidad | Tokens con contraste verificado y auditoría axe |
| Proyectos con datos incompletos | Diseño | Campos obligatorios y validación en admin |
| Redirecciones mal configuradas | SEO | CSV único y pruebas con `curl`/navegador |
