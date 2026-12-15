# Guía del tema `sj-theme`

Manual operativo del tema clásico de SJProline. Describe cómo está construido, cómo se instala, cómo se configura y cómo se mantiene. Para el contrato de trabajo, ver `AGENTS.md`; para el alcance, `docs/specs.md`; para el plan, `docs/plan.md`.

## 1. Qué es `sj-theme`

Tema WordPress clásico, propio, sin constructor. Implementa la base del tema, la home, la navegación, Nosotros, Servicios, Contacto, Presupuesto y una plantilla común para páginas legales; incluye la maqueta local de proyectos y un listado de blog neutro. No usa Divi, Elementor, WPBakery, ACF ni page builders. Las páginas usan plantillas del tema; Gutenberg se usa para entradas y para el título y contenido de las páginas legales.

- Text domain: `sj-theme`.
- Prefijo PHP: `sj_` para funciones, `SJ_` para constantes, `sj_` para hooks.
- Prefijo CSS: `sj-`.
- Sin jQuery ni librerías externas.
- PHP ≥ 8.2.

## 2. Requisitos y entorno

| Pieza | Versión |
|---|---|
| WordPress | Estable |
| PHP | ≥ 8.2 |
| MariaDB | 10.11 en local |
| Node | ≥ 20 |
| Docker | Para local |
| Yoast SEO | Plugin obligatorio |
| WP Mail SMTP | Plugin obligatorio en producción |

- Local: `http://localhost:8080`.
- Staging: subdominio de cdmon.
- Producción: `https://www.sjproline.com`.
- El agente no tiene acceso al hosting; entrega código e instrucciones.

## 3. Estructura del tema

```
sj-theme/
├── style.css
├── functions.php
├── theme.json
├── index.php
├── front-page.php
├── page.php
├── page-nosotros.php
├── page-servicios.php
├── page-proyectos.php   # Maqueta local; Fase 4 real pendiente
├── page-contacto.php    # Fase 5 implementada
├── page-presupuesto.php # Fase 5 implementada
├── page-legal.php       # Plantilla común de páginas legales
├── single.php
├── archive.php
├── category.php
├── search.php
├── 404.php
├── header.php
├── footer.php
├── inc/
│   ├── setup.php
│   ├── media.php
│   ├── servicios.php
│   ├── proyectos-demo.php
│   ├── assets.php
│   ├── menus.php
│   ├── template-tags.php
│   ├── settings.php
│   ├── forms.php
│   ├── security.php
│   ├── proyectos/
│   │   ├── post-type.php
│   │   ├── campos.php
│   │   ├── meta.php
│   │   ├── admin.php
│   │   ├── query.php
│   │   └── render.php
│   └── seo/
│       ├── redirects.php
│       ├── robots.php
│       └── schema.php
├── template-parts/
│   ├── header/
│   ├── footer/
│   ├── home/
│   │   ├── intro.php
│   │   ├── services.php
│   │   ├── projects.php
│   │   ├── process.php
│   │   ├── proof.php
│   │   ├── posts.php
│   │   └── cta.php
│   ├── components/
│   ├── servicios/
│   │   ├── intro.php (sin incluir)
│   │   ├── cards.php
│   │   ├── conexion.php
│   │   └── cta.php
│   ├── proyectos/
│   │   ├── hero.php
│   │   ├── lista.php
│   │   ├── cta.php
│   │   ├── dialog.php
│   │   └── ficha.php
│   └── forms/
│       ├── contacto.php
│       └── presupuesto.php
├── assets/
│   ├── css/
│   │   ├── home.css
│   │   ├── nosotros.css
│   │   ├── servicios.css
│   │   ├── proyectos.css
│   │   ├── forms.css
│   │   ├── legal.css
│   │   ├── blog.css
│   │   └── …
│   ├── js/
│   │   ├── home-intro.js
│   │   ├── nosotros.js
│   │   ├── servicios.js
│   │   ├── proyectos.js
│   │   ├── forms.js
│   │   └── …
│   ├── video/
│   │   └── hero-sjproline.mp4
│   ├── fonts/
│   └── img/
└── languages/
```

- `functions.php` solo carga `inc/` y define constantes; no mete lógica de negocio.
- Cada archivo de `inc/` tiene una responsabilidad.
- Las plantillas llaman a funciones y partes; no duplican markup.
- `/proyectos/` usa datos estáticos de `inc/proyectos-demo.php` hasta que exista el CPT; no son contenido real.

## 4. Instalación local

1. Clonar el repositorio.
2. Crear `docker-compose.yml` con WordPress, MariaDB y WP-CLI.
3. `docker compose up -d`.
4. Instalar WordPress con WP-CLI.
5. Activar `sj-theme`.
6. Instalar Yoast y WP Mail SMTP.
7. MailHog queda configurado por `wp-content/mu-plugins/sj-mailhog.php` cuando el entorno es local; comprueba los mensajes en `http://localhost:8025`.
8. Importar contenido de prueba si hace falta.

```powershell
docker compose up -d
docker compose run --rm wpcli wp core install --url=http://localhost:8080 --title="SJProline" --admin_user=<usuario> --admin_password=<password> --admin_email=<email>
docker compose run --rm wpcli wp theme activate sj-theme
docker compose run --rm wpcli wp plugin install wordpress-seo wp-mail-smtp --activate
```

- MailHog UI: `http://localhost:8025`.
- `WP_DEBUG` y `WP_DEBUG_LOG` activos en local.
- No usar la base de datos de producción en local.

## 5. Activación y configuración inicial

1. **Apariencia → Temas → Activar `sj-theme`**.
2. **Ajustes → Enlaces permanentes:** `/%year%/%monthnum%/%day%/%postname%/`.
3. **Apariencia → Personalizar → Identidad del sitio:** favicon y datos del sitio. Los dos logos de cabecera son archivos fijos del tema, como se explica en la sección 7.
4. **Apariencia → Menús:** crear los menús y asignarlos a las ubicaciones «Menú principal» y «Menú del footer». No existe un menú «de hamburguesa» independiente: el panel móvil vuelve a imprimir la misma ubicación `primary`. Tampoco hay que desactivar ningún menú superior del tema; la barra gris que se ve con la sesión iniciada es la barra de administración de WordPress y no aparece para los visitantes.
5. **Ajustes → Lectura:** asignar la página de posts a `blog`.
6. **Ajustes del tema:** correos de contacto y presupuesto, campos opcionales.
7. **Yoast:** configurar títulos, descripciones, canonical, OG y schema.
8. **SMTP:** configurar y probar.
9. **Redirecciones:** activar al final.

## 6. Menús y navegación

### Editar los enlaces en WordPress

1. Entra en el administrador del entorno que quieras modificar: en local,
   `http://localhost:8080/wp-admin/`; en la web publicada, el administrador de
   esa instalación.
2. Ve a **Apariencia → Menús** y selecciona el menú que quieras editar. Si aún
   no existe, crea uno y dale un nombre reconocible, por ejemplo «Principal».
3. Añade páginas desde el panel de páginas o usa un enlace personalizado.
   Despliega cada elemento para cambiar su etiqueta o quitarlo; arrástralo
   para cambiar el orden.
4. Asigna el menú a **Menú principal** (ubicación `primary`) o **Menú del
   footer** (`footer`) y pulsa **Guardar menú**. También puedes comprobar las
   asignaciones en la pestaña **Gestionar ubicaciones**.
5. Abre la web y verifica los enlaces. El mismo menú principal se muestra en
   escritorio y móvil; no hace falta editar dos listas independientes.

El orden previsto para el menú principal es HOME · NOSOTROS · SERVICIOS ·
CONTACTO · PROYECTOS. No se añade Presupuesto al menú: el botón de cabecera
da acceso al formulario. El blog va en el footer, junto a legales, contacto y redes si existen. La
implementación actual muestra **un solo nivel**: los submenús que se creen en
WordPress no se mostrarán. Sin JavaScript la navegación aparece como lista.

El botón **«Pide presupuesto»** de la cabecera es independiente del menú.
Su texto y enlace están en `header.php`, también para su
versión móvil; no se editan desde Apariencia → Menús. El enlace apunta a
`/presupuesto/` como alternativa sin JavaScript y se usa para abrir el modal
cuando esté disponible. La página `/presupuesto/` ya existe y el enlace conduce al formulario; el modal global sigue pendiente.

### Cabecera compacta: hamburguesa y CTA flotante

En portada, la intro ocupa dos viewports: el primero muestra la cortinilla y el segundo deja ver el vídeo de fondo. La cabecera pasa al estado `is-condensed` cuando termina esa intro, no al cruzar el primer viewport:

- La navegación completa se oculta y aparece el botón de hamburguesa.
- El botón «Pide presupuesto» se convierte en una píldora azul flotante con el texto visible y una sombra sutil (`--sj-shadow-float`), sin icono SVG. Mantiene al menos 44 px de alto y ancho para área táctil.
- La barra sigue transparente. La detección de contraste por zonas continúa activa, así que el logo y los iconos cambian entre claro y oscuro según la sección bajo la cabecera.
- Al volver arriba se retira `is-condensed` y regresan la navegación completa y el mismo contraste por zonas.
- En el resto de páginas no hay intro: el estado compacto se decide con `data-header-collapse` de la plantilla (Nosotros `1`, Servicios objetivo `#servicios-lista` con borde `top`, genéricas/legales `0,25`) y con el ancho (≤1024 px). En móvil la cabecera nace compacta.
- En Contacto, Proyectos y Presupuesto, la referencia es el primer texto del bloque inicial: el menú se compacta al llegar al borde inferior de la cabecera y se despliega al retroceder. El espacio superior de estas páginas se comparte mediante `--sj-space-page-hero` en `assets/css/base.css`.

**Cómo se consigue, por capas:**

1. `header.php` mantiene una sola cabecera; no hay centinela ni marcado extra. En portada, la referencia es el bloque `[data-intro]` de `template-parts/home/intro.php`, que mide `220vh` (o `100svh` con movimiento reducido). En el resto de plantillas, `page-nosotros.php`, `page-servicios.php` y `page-generica.php` declaran `data-header-collapse`; Servicios añade `data-header-collapse-target="#servicios-lista"` y `data-header-collapse-edge="top"` para medir el borde superior del bloque azul.
2. `assets/js/header.js` observa `[data-intro]` con `IntersectionObserver` en la portada y lee `data-header-collapse` en el resto. El disparo por viewport usa el borde inferior del bloque equivalente; cuando se declara un objetivo, compara `getBoundingClientRect()[edge]` con cero y escribe la clase `is-condensed` en `.sj-header`. Con `data-header-collapse-offset="header"`, usado en Contacto, Proyectos y Presupuesto, compara en cambio con el borde inferior de `.sj-header__inner`. En Servicios `edge="top"` compacta al desaparecer la franja tinta de 64 px del nav. El mismo estado lo activa `matchMedia('(max-width: 1024px)')`. Sin `IntersectionObserver`, la comprobación cae al listener de scroll existente. No se sustituye un header por otro.
3. `assets/css/header.css` lee esa única clase y aplica las reglas de `.sj-header.is-condensed ...`. El azul del CTA viene de `.sj-btn--primary` en `components.css`; la sombra, de `--sj-shadow-float` en `base.css`.

**Qué implica en WordPress al subir el tema:**

- No hay que elegir un menú nuevo para la hamburguesa. `inc/setup.php` registra la ubicación `primary` e `inc/menus.php` la imprime dos veces: en `.sj-nav` de escritorio y en `#sj-mobile` del panel. Editando **Apariencia → Menús** se actualizan las dos vistas a la vez.
- El botón de presupuesto tampoco es un elemento de menú: su texto y su enlace están en `header.php`. Si se añade «Presupuesto» al menú, aparecerá duplicado.
- WordPress no añade un menú público superior por defecto. La barra gris que se ve al iniciar sesión es la barra de administración, ajena al tema; se oculta en **Perfil → Mostrar la barra de herramientas al visitar el sitio**.
- Las envolturas del tema (`header.php`, CSS y JS) viajan al subir `sj-theme`; los enlaces y su asignación viven en la base de datos de cada instalación. Tras publicar, revisa la ubicación `primary`, purga la caché y comprueba el final de la intro de dos viewports en escritorio, el borde superior de `#servicios-lista` en Servicios y el estado compacto inicial en móvil.

### Qué viaja al publicar y qué no

| Cambio | Dónde se guarda | Al subir solo `sj-theme` |
|---|---|---|
| Enlaces, etiquetas, orden y asignación del menú | Base de datos de cada WordPress | **No** se copian desde local. |
| Estilos, logos fijos, plantillas y comportamiento del tema | Archivos de `wp-content/themes/sj-theme/` | **Sí**, al subir la versión actualizada completa. |
| Páginas y su contenido, medios de biblioteca y ajustes de WordPress | Base de datos y, para los medios, archivos de subidas | **No** se copian con el tema. |

El WordPress local y el de producción son instalaciones distintas: guardar un
menú en una no actualiza la otra. Lo mismo ocurre con los cambios hechos en
el código local: no llegan al servidor hasta que se suben los archivos.
En local ya se ha eliminado Presupuesto del menú asignado; si existe en un
menú de staging o producción, hay que retirarlo allí en Apariencia → Menús.
Actualizar el respaldo del tema no cambia los menús ya asignados.

**Primera publicación o actualización:**

1. Antes de tocar el servidor, haz un backup de archivos y base de datos.
   Prueba primero en staging y sigue la lista de `docs/deploy.md`; el tema
   aún requiere la QA pendiente antes de publicarse.
2. Sube la versión revisada de la carpeta completa `sj-theme` por ZIP o
   FTP/FileZilla a `wp-content/themes/` y activa el tema si no lo está. Incluye
   sus carpetas `assets/`, `inc/` y `template-parts/`: subir solo un CSS no
   traslada los demás cambios realizados aquí.
3. En el WordPress de destino, crea o revisa las páginas y configura los menús
   allí, siguiendo los pasos anteriores. Alternativamente, puede planificarse
   una migración de contenido y base de datos; **subir el tema por sí solo no
   es una migración**. No importes una base de datos completa sobre producción
   sin backup, revisión del alcance y un procedimiento de migración seguro:
   podrías sobrescribir contenido o ajustes existentes.
4. Comprueba los destinos en el dominio correcto y que no apuntan a
   `localhost`. Tras una migración de dominio, cualquier sustitución de URLs
   debe planificarse, probarse y ejecutarse con una herramienta compatible con
   datos serializados de WordPress, después de hacer backup.
 5. Revisa escritorio y móvil, apertura y cierre del menú, enlaces, botón de presupuesto, cambio de logo y contraste sobre las distintas secciones. En portada, desplázate hasta terminar la intro de dos viewports (cortinilla y vídeo, `220vh`): el menú debe plegarse en hamburguesa y el CTA azul con el texto «Pide presupuesto» visible debe quedar a su lado, con la barra aún transparente; al volver arriba debe restaurarse la navegación completa. No hace falta asignar un segundo menú.


   Si no ves los cambios de archivos, purga la caché del sitio/hosting y
   recarga el navegador. `inc/assets.php` usa la fecha de modificación para
   versionar CSS y JS; una caché externa aún puede necesitar purga.

### Dónde editar el diseño o el comportamiento

Estas modificaciones requieren editar archivos del tema, probar en local y
subirlos de nuevo; **no** se hacen desde el editor de menús:

| Qué cambiar | Archivo y zona |
|---|---|
| Fuente, tamaño, espaciado y color de enlaces de escritorio | `assets/css/header.css`: `.sj-nav a`, `.sj-nav ul` y `.sj-header.is-light .sj-nav a`. |
| Transparencia de la cabecera | `assets/css/header.css`: `.sj-js .sj-header__inner`; `.sj-header__inner` conserva el fondo de respaldo sin JS y hay una excepción para colores forzados. |
| Aspecto del panel y enlaces móviles | `assets/css/header.css`: `.sj-mobile` y `.sj-mobile a`. |
| Tamaño del logo de cabecera | `assets/css/header.css`: `.sj-brand img`, propiedad `height`. |
| Dos imágenes del logo y su marcado | `inc/template-tags.php`, función `sj_site_logo()`, e IDs 6695/6696 de `inc/media.php`; ver sección 7. |
| Detección de fondo y apertura del menú móvil | `assets/js/header.js`; aplica `is-light` según una muestra por zona, no por píxel. |
| Umbral del estado compacto | `[data-intro]` en `template-parts/home/intro.php`; `data-header-collapse`, `data-header-collapse-target`, `data-header-collapse-edge` y `data-header-collapse-offset` en las plantillas; `assets/js/header.js` usa `IntersectionObserver`, `getBoundingClientRect()` y `matchMedia`. Contacto, Proyectos y Presupuesto miden el primer texto respecto al borde inferior de la cabecera; Servicios mide el borde `top` de `#servicios-lista`. Cambiar `.sj-intro--active` en `home.css` cambia el momento en portada. |
| Reglas del menú hamburguesa y del CTA flotante | `assets/css/header.css`, bloque `.sj-header.is-condensed ...`; en móvil estrecho, `gap`, padding y tipografía del CTA con `clamp()` para mantener una sola fila. |
| Texto visible del CTA y sombra | `.sj-header__cta-text` en `header.php` y `--sj-shadow-float` en `assets/css/base.css`; no hay SVG en el CTA. |
| Estructura de cabecera, CTA y panel móvil | `header.php`. |
| Ubicaciones y menú de respaldo | `inc/setup.php` registra las ubicaciones; `inc/menus.php` define las llamadas y los enlaces de respaldo. |

Si no hay un menú principal asignado, el tema muestra los enlaces de
respaldo definidos en `inc/menus.php`. Editar esa lista solo afecta al
respaldo; un menú asignado se gestiona en WordPress. Al cambiar estilos o
logos, revisa su legibilidad: la detección por zonas no garantiza contraste
sobre vídeo, imágenes o fondos mixtos.

## 7. Logo, favicon y medios de marca

| Uso | ID | Respaldo en `assets/img/` |
|---|---:|---|
| Cabecera sobre oscuro | 6695 | `logo-contraste-claro.png` |
| Cabecera sobre claro | 6696 | `logo-contraste-oscuro.png` |
| Intro y otros fondos oscuros | 6697 | `logo-sjproline-dark.png` |
| Otros fondos claros | 6698 | `logo-sjproline-light.png` |
| Monograma | 6699 | `monogram-sj.png` |
| Favicon | 6693 | `favicon-sjproline.png` |
| Vídeo de la intro | 6700 | `../video/hero-sjproline.mp4` |
| Póster de la intro | 6694 | `hero-sjproline-poster.webp` |

- `inc/media.php` guarda el mapa de IDs. `sj_media()` y `sj_media_url()` usan el adjunto y caen al respaldo de `assets/` si el ID no existe en esa instalación o su archivo no es legible.
- La cabecera usa los IDs 6695 y 6696 y los alterna según el fondo detectado. El logo personalizado de WordPress no cambia estas imágenes.
- No deformar, rotar, recolorear ni añadir sombras.
- Espacio de respeto: mínimo la altura de la «S».
- El favicon se sube en **Apariencia → Personalizar → Identidad del sitio**. Mientras no haya icono de sitio, el tema usa el ID 6693 o su respaldo.
- Para cambiar un medio fijo, sube el archivo nuevo a la Biblioteca y actualiza su ID en `sj_imagenes()`; no hace falta tocar las plantillas. Si el ID deja de existir o su archivo deja de ser legible, el tema sigue mostrando el archivo de respaldo.

## 8. Tipografía y tokens

- Fuentes autoalojadas en `assets/fonts/`.
- `@font-face` con `font-display: swap`.
- Precarga de Clash Display 600 y Satoshi 400.
- Tokens en `:root` y en `theme.json`.

| Token | Valor |
|---|---|
| `--sj-color-blue` | `#3772FF` |
| `--sj-color-blue-deep` | `#2456D6` |
| `--sj-color-blue-text` | `#5B8CFF` |
| `--sj-color-coral` | `#FF5A36` |
| `--sj-color-coral-deep` | `#B83A1E` |
| `--sj-color-ink` | `#0B0F1A` |
| `--sj-color-ink-2` | `#101625` |
| `--sj-color-ink-3` | `#151B2A` |
| `--sj-color-bone` | `#F7F7F7` |
| `--sj-color-muted` | `#9AA3B2` |
| `--sj-color-line` | `rgba(255,255,255,.10)` |
| `--sj-color-line-strong` | `rgba(255,255,255,.22)` |

- Display: Clash Display.
- Texto: Satoshi.
- Etiquetas: JetBrains Mono.
- Acento: Instrument Serif Italic.
- No añadir fuentes externas ni Google Fonts.

## 9. Plantillas y jerarquía

| Ruta | Plantilla |
|---|---|
| `/` | `front-page.php` |
| `/nosotros/` | `page-nosotros.php` |
| `/servicios/` | `page-servicios.php` |
| `/proyectos/` | `page-proyectos.php` (maqueta local; Fase 4 real pendiente) |
| `/blog/` | `index.php` (no existe `home.php`) |
| `/contacto/` | `page-contacto.php` (Fase 5) |
| `/presupuesto/` | `page-presupuesto.php` (Fase 5); modal global pendiente |
| Legales | `page-legal.php` |
| Entrada | `single.php` |
| Categoría | `category.php` |
| Búsqueda | `search.php` |
| 404 | `404.php` |

- `header.php` y `footer.php` son globales.
- Las partes reutilizables viven en `template-parts/`.
- No crear plantillas duplicadas para páginas que comparten estructura.

## 10. Cabecera sticky y menú móvil

- Cabecera `position: sticky` y transparente con JavaScript; sin JavaScript mantiene un fondo oscuro translúcido.
- Los enlaces del menú de escritorio usan la fuente de títulos, `--sj-font-display`. El CSS está en `assets/css/header.css`, en `.sj-nav a`.
- El logo de cabecera no tiene sombra y mide 32 px de alto; se ajusta en `assets/css/header.css`, en `.sj-brand img`.
- El texto y el icono del menú cambian entre claro y oscuro según el fondo detectado por zonas; no hay inversión por píxel y el contraste sobre vídeo o fondos mixtos debe revisarse visualmente.
- En portada, al terminar la intro de dos viewports se añade `is-condensed`: nav oculta, hamburguesa visible y CTA azul flotante con el texto «Pide presupuesto» visible. La barra sigue transparente. Al subir se retira la clase y vuelve la navegación completa. El disparo lo mide `IntersectionObserver` sobre `[data-intro]`, no un listener de scroll nuevo.
- `svh` es la altura del viewport pequeño: la que queda cuando los controles del navegador móvil están visibles. Se usa en lugar de `vh` porque `vh` puede cambiar al aparecer u ocultarse esos controles y provocar saltos; coincide con el escenario `sticky` de la intro en `home.css`.
- El color sigue adaptándose por zonas también en estado compacto; no se fuerza el logo claro ni se suspende la detección.
- El CTA «Pide presupuesto» enlaza con `/presupuesto/`; el modal global está pendiente de la fase 5.
- En móvil (≤1024 px) la cabecera nace compacta: hamburguesa + CTA tipo píldora con texto visible, fondo azul y sombra, sin SVG.
- El menú móvil es un panel accesible:
  - `aria-expanded` en el botón.
  - `aria-controls` apunta al panel.
  - Foco atrapado.
  - ESC cierra.
  - Retorno de foco al botón.
  - Bloqueo de scroll del body.
- Sin JS no se añade `is-condensed`: el menú se muestra como lista y el CTA conserva su texto como enlace a `/presupuesto/`. La clase `sj-js` solo hace transparente la cabecera; el panel compacto depende de la clase que escribe el JS.
- No hay fundido de fondo en el estado compacto: la cabecera permanece transparente y solo cambian la plegabilidad del menú y el tamaño del CTA.

### Cómo ajustar el tamaño y los colores más adelante

En `assets/css/header.css`, cambia el primer valor de
`padding: 10px var(--sj-pad)` en `.sj-header__inner` para ajustar el espacio
vertical y `height: 32px` en `.sj-brand img` para el logo. Esos valores se
aplican tanto arriba como al desplazarse. Los colores de los enlaces se
definen en `.sj-nav a` y `.sj-header.is-light .sj-nav a`; las imágenes del
logo cambian con la misma clase `is-light`, calculada en
`assets/js/header.js`.

El editor de menús de WordPress permite cambiar enlaces y orden, pero no
ofrece controles específicos de este tema para el tamaño, la detección de
fondo ni el umbral de compactado. Para cambiar cuándo se pliega el menú, toca
la altura de `.sj-intro--active` en `home.css`, los atributos `data-header-collapse` de la plantilla y el observador en `header.js`; para cambiar cómo se ve plegado, toca el bloque
`.sj-header.is-condensed` de `header.css`. Después edita y prueba los archivos
del tema, súbelos y purga cachés siguiendo la sección 6. No basta con cambiar
el menú en WordPress.

Al cargar la portada, la cabecera transparente está situada antes de la
intro y deja ver el fondo de la página. Para evitar una franja de otro tono,
`assets/css/home.css` usa `--sj-intro-background: #05070d` tanto en el fondo
de la portada como en la cortina y la escena. Si se cambia ese color, se
ajustan juntos. Esta hoja solo se carga en portada; las otras páginas
conservan su fondo habitual. Sin JavaScript se mantiene la superficie oscura
de respaldo de la cabecera, y el panel desplegable móvil conserva su fondo.

### Páginas legales: edición, plantilla y mantenimiento

Las tres páginas legales comparten la plantilla seleccionable **Páginas legales** (`page-legal.php`). La plantilla aporta la cabecera, el footer, un único `h1` con `the_title()` y el contenedor de lectura `.sj-content`; el título y el texto de cada página viven en la base de datos de esa instalación. No hay un generador de textos legales ni páginas automáticas: si la página no existe allí, hay que crearla.

**Estado en producción (27/11/2026):** `/aviso-legal/` (ID `28`), `/politica-de-privacidad/` (ID `36`) y `/politica-de-cookies/` (ID `40`) están publicadas con `page-legal.php`, títulos corregidos y contenido real. El HTML genera `4`, `11` y `8` filas `<details>` respectivamente, con una abierta por página. Los enlaces del footer, contacto y presupuesto están comprobados. No importes la base de datos local para «copiar» estas páginas: cada instalación mantiene su propio contenido.

#### Para administradores y editores de contenido

1. En **Páginas → Todas las páginas**, abre «Aviso legal», «Política de privacidad» o «Política de cookies». Si no existe, créala con el slug `aviso-legal`, `politica-de-privacidad` o `politica-de-cookies`.
2. En los ajustes de la página selecciona **Plantilla → Páginas legales**; según el editor puede aparecer como **Atributos de página → Plantilla**. Si no aparece la opción, confirma que `sj-theme` está activo y actualizado.
3. Escribe el título oficial en el campo **Título**. La plantilla ya lo imprime como `h1`; no añadas otro H1 dentro del contenido.
4. Escribe el texto revisado con bloques normales de Gutenberg: párrafos, listas, enlaces, imágenes con `alt`, citas y separadores. Usa **H2** para cada apartado principal y **H3** para subapartados. Evita texto suelto antes del primer H2: quedaría fuera del acordeón. Tampoco conviene meter los H2 dentro de bloques Grupo o Columnas, porque la plantilla solo convierte los encabezados que son hijos directos del contenido.
5. No pegues HTML manualmente salvo que seas editor de confianza y el bloque esté justificado. No hace falta shortcode, JavaScript ni clases especiales para crear el acordeón.
6. Revisa **Vista previa** en escritorio y móvil, abre y cierra varias filas con teclado y pulsa **Actualizar** o **Publicar**. Comprueba después la URL, los enlaces del footer y el enlace a privacidad de los formularios.
7. Revisa Yoast en esa página: título, meta description y canonical deben ser propios de la legal; el tema no imprime esas etiquetas. Si se añade una cookie o un servicio externo, actualiza la política de cookies.
8. Si solo cambia el texto o el título, no hace falta subir el tema. Si no ves el cambio en producción, purga la caché del hosting antes de revisar de nuevo.

Cada H2 de nivel superior se convierte en una fila del acordeón y el contenido que le sigue queda dentro de esa fila hasta el siguiente H2. Un H1 escrito por error en el contenido se baja automáticamente a H2. Las filas vacías se descartan y la primera fila con contenido se abre al cargar; ese estado no se recuerda entre recargas. Si necesitas otro comportamiento, es un cambio de tema, no una opción del editor.

#### Qué hace el tema, para desarrollo

- `page-legal.php` es la única plantilla legal. Declara el nombre «Páginas legales», imprime `the_title()` en el único `h1`, aplica `data-header-collapse="0.25"` al artículo y llama a `sj_legal_content()` dentro de `.sj-content`. No crear plantillas duplicadas por página.
- `sj_legal_content()`, en `inc/template-tags.php`, captura `the_content()`, aplica la transformación del acordeón y añade `wp_link_pages()` al final. Por eso se respetan los filtros de contenido de WordPress y la paginación de `<!--nextpage-->` si se usa.
- `sj_legal_wrap_sections()`, en el mismo archivo, usa `DOMDocument`. Convierte cada H1/H2 hijo directo en un `<h2>` dentro de `<summary class="sj-legal__summary">`, envuelve el bloque siguiente en `<div class="sj-legal__body">` y ambos en `<details class="sj-legal__item">`. Conserva solo `class` e `id` del encabezado original; el resto de bloques, incluidos los H3, siguen dentro del cuerpo. Elimina filas sin contenido y marca `open` la primera.
- Si `DOMDocument` no está disponible o el contenido está vacío, la función devuelve el HTML sin transformar: la página sigue siendo legible, pero sin acordeón. El acordeón es HTML nativo: funciona sin JavaScript, con teclado y con `prefers-reduced-motion`. No añadir JS para este fin.
- `inc/assets.php` carga `assets/css/legal.css` solo cuando `is_page_template('page-legal.php')`. Los estilos se aplican dentro de `.sj-content`: `.sj-legal__item` para separadores, `.sj-legal__summary` para la fila y la flecha, `.sj-legal__body` para el texto, `:focus-visible` para el foco y `@media (width <= 480px)` para móvil. La transición de la flecha se desactiva con movimiento reducido.
- Los enlaces del pie se gestionan en el menú `footer` de cada instalación; el respaldo del tema está en `inc/menus.php`. Los enlaces a privacidad de los formularios están en `template-parts/forms/contacto.php` y `template-parts/forms/presupuesto.php`. Si cambia una URL legal, revisa esos tres sitios y la base de datos de cada entorno.

| Necesidad | Dónde se cambia | Quién lo cambia |
|---|---|---|
| Título, texto, apartados y enlaces de una legal | Editor de WordPress de esa página | Administración o edición |
| Título SEO, descripción y canonical | Yoast en esa página | Administración o edición |
| Estructura común, `h1`, contenedor y umbral de cabecera | `page-legal.php` | Desarrollo |
| Reglas del acordeón, H1→H2, fila abierta y paginación | `inc/template-tags.php` | Desarrollo |
| Estilos del acordeón y responsive | `assets/css/legal.css` | Desarrollo |
| Carga condicional del CSS | `inc/assets.php` | Desarrollo |
| Enlaces fijos del footer y formularios | `inc/menus.php` y `template-parts/forms/*.php` | Desarrollo |

Tras cambiar PHP o CSS, ejecuta `npm run lint:css`, `npm run test:unit`, la prueba de integración `tests/integration/legal-template.php`, el E2E y axe de esas rutas, además de `git diff --check`. Si cambia el comportamiento, actualiza `docs/tests.md` y `docs/qa/fase-7.md`. Para trasladarlo, sube la carpeta completa `sj-theme`, activa el tema si hace falta, purga la caché y verifica las tres URLs en producción.

## 11. Home

- Viewport principal con la animación de cortina y el vídeo de marca debajo.
- La frase «conecta con tus clientes» del título lleva fondo azul y texto tinta; se ajusta en `.sj-intro__title-highlight` de `assets/css/home.css`.
- 8 bloques de servicio: Marketing digital, Branding, Social media, Creatividad, SEO, SEM, Desarrollo web/app, Consultoría. Las anclas son `#diseno-web` y `#consultoria`; `#tecnologia` queda eliminado.
- La home no carga el bloque de proyectos destacados; la plantilla `template-parts/home/projects.php` se conserva.
- Proceso en 4 pasos sobre fondo hueso, con texto oscuro y acentos azules.
- Prueba social con fondo hueso, texto tinta y acento azul profundo; solo datos reales.
- Blog solo se enlaza desde el footer: la home no carga `template-parts/home/posts.php` y el menú principal no incluye `/blog/`.
- CTA final.
- SEO on-page y schema Organization/WebSite vía Yoast.

- El contenido de la portada se mantiene en `front-page.php` y sus partes, no en Gutenberg.
- No inventar cifras, testimonios ni clientes.
- No usar carruseles automáticos.

### Intro animada de la portada

- `front-page.php` carga `template-parts/home/intro.php` antes del resto de secciones.
- La escena mide `220vh`; dentro, un escenario `sticky` de `100svh` contiene dos cortinas, el logo SVG partido y la capa inferior con el vídeo. Son dos viewports: primero la cortinilla y después el vídeo. La cabecera se compacta al terminar la escena de `220vh`, no al cruzar el primer `100svh`.
- La capa inferior es el vídeo del ID 6700 (respaldo `assets/video/hero-sjproline.mp4`), a pantalla completa con `object-fit: cover`. El `h1` visible contiene el logo corporativo y «La línea que te conecta con tus clientes», con «línea» contorneada en azul cuando el navegador lo permite.
- El vídeo se reproduce en bucle, silenciado y con `playsinline`; no tiene controles. `home-intro.js` lo arranca en el primer scroll con `preload="none"`. El póster del ID 6694 (respaldo `assets/img/hero-sjproline-poster.webp`) es el respaldo.
- El vídeo se oscurece con `filter: brightness(0.25)` en `.sj-intro__video`; un valor mayor lo aclara. El filtro no se aplica al fondo de respaldo cuando el vídeo está oculto, por ejemplo con movimiento reducido. El antiguo velo `::after` está comentado.
- Al pasar el cursor sobre el texto, una línea azul translúcida con punto y brillo cruza por detrás las letras. La animación no se activa con movimiento reducido ni en dispositivos sin hover.
- Secuencia de scroll:
  - 0–38 %: el logo se separa en dos mitades.
  - 38–100 %: las cortinas se abren y arrastran cada mitad del logo.
  - ≥94 %: el vídeo queda al descubierto y se oculta la pista.
- El logo se centra en el espacio visible bajo la cabecera, no en el viewport completo. El cálculo se actualiza con el scroll, el resize y los cambios del viewport visual.
- La pista «Desliza para abrir» queda baja, cerca del borde inferior, y desaparece al abrir las cortinas. Si se vuelve arriba, la intro se reinicia: las cortinas se cierran y la pista reaparece.
- El `h1` sigue siendo único y el vídeo es decorativo (`aria-hidden="true"`).
- `assets/css/home.css` y `assets/js/home-intro.js` solo se encolan en `is_front_page()`.
- Sin JS: el vídeo se muestra estático, sin cortinas ni logo animado.
- `prefers-reduced-motion: reduce`: se desactiva toda la escena; se oculta el vídeo y se muestra el póster.
- La intro no usa parallax de fondos ni librerías. No se reutiliza en otras plantillas.

### Cómo editar la intro y los servicios de la home

- El texto del título se modifica en `template-parts/home/intro.php`, dentro del `h1`. Sus fragmentos usan `esc_html_e()`; el `<span class="sj-intro__title-outline">` identifica la palabra contorneada.
- El tamaño del título se ajusta en `.sj-intro__title`, en `assets/css/home.css`. Hay una regla para pantallas de hasta 1600 px y otra dentro de `@media (width <= 640px)` que reduce el tamaño y ajusta el espaciado para móvil; por debajo de 360 px, `clamp(22px, 11vw, 35px)` evita que «con tus clientes» se parta. Esa misma sección ajusta el interlineado y el espaciado de los títulos de la home. En `.sj-intro__title-logo`, `width: min(440px, 75%, 48svh)` controla el tamaño según el espacio disponible y el segundo valor de `margin` la separación del borde derecho.
- La transparencia de la navegación se ajusta en `.sj-js .sj-header__inner`, en `assets/css/header.css`. `assets/js/header.js` detecta el fondo por zonas; sobre imágenes usa texto claro, sin garantizar legibilidad en todos los casos.
- El logo de la intro usa el ID 6697 (respaldo `assets/img/logo-sjproline-dark.png`), independiente de las dos variantes de la cabecera y del logo personalizado de WordPress.
- El tamaño del logo, el oscurecimiento y los efectos están en `assets/css/home.css`; la apertura por scroll y el arranque del vídeo están en `assets/js/home-intro.js`.
- Los títulos, descripciones, entregables y anclas de las ocho tarjetas de la home y de la página `/servicios/` se modifican en `inc/servicios.php`. No se editan desde Gutenberg.
- Los cuatro pasos se editan en `template-parts/home/process.php` y sus bandas verticales a ancho completo y colores en `assets/css/home.css`. `assets/js/home-process.js` dibuja el recorrido SVG y sincroniza el punto con el scroll: cuando llega al borde inferior de cada banda, la clase `is-crossed` invierte sus colores, y al retroceder se elimina. Se recalcula al cambiar el tamaño. Sin JS o con movimiento reducido se muestra la lista clara y estática.
- La línea continúa desde el último paso hacia confianza: la altura del espacio se ajusta en `.sj-process__bridge`, y la altura del giro y la longitud horizontal en `.sj-process__bridge-line`, en `assets/css/home.css`. Se han añadido 16 px tanto al final del proceso como al espacio superior de `.sj-process + .sj-proof`. El `height` del giro lo centra entre «Medimos» y «Confianza», teniendo en cuenta ese espacio superior; si lo cambias, ajusta también el cálculo. El punto y el dibujo se sincronizan con el scroll en `assets/js/home-process.js`; sin JS o con movimiento reducido, la conexión permanece visible y quieta. Para trasladar este cambio, sube también `template-parts/home/process.php`.
- La frase «Una línea de proceso» del título se resalta con `.sj-process__heading-highlight`, que comparte los colores de selección con la intro y confianza en `assets/css/home.css`.
- El texto del CTA final se edita en `template-parts/home/cta.php`; su frase resaltada usa fondo blanco y texto tinta en `.sj-home-cta__highlight`, dentro de `assets/css/home.css`.
- El CTA usa el ID 6699 (respaldo `assets/img/monogram-sj.png`) como monograma decorativo transparente. Su tamaño y disposición se ajustan en `.sj-home-cta__monogram-area` y `.sj-home-cta__inner` de `assets/css/home.css`. El filtro `brightness(0) invert(1)` de `.sj-home-cta__monogram` convierte en blanco tanto el símbolo como su contorno; al quitarlo se recuperan los colores originales del PNG. Se muestra a la derecha desde 768 px y debajo en móvil. Cambiar el favicon en WordPress no sustituye esta imagen; para cambiarla, actualiza el ID en `inc/media.php`.
- Con JavaScript, el monograma sigue al cursor dentro de su área y se inclina en perspectiva; vuelve a su posición al salir. En `assets/js/home-cta.js`, los multiplicadores `24` y `18` controlan el desplazamiento máximo en píxeles y el giro máximo en grados; la duración de vuelta y seguimiento es de 180 ms y se ajusta con `transition` en `.sj-home-cta__monogram`, en `assets/css/home.css`. Sin JavaScript se conserva la elevación y giro anteriores al pasar el cursor. No se anima en dispositivos sin hover ni con movimiento reducido. Para trasladar este efecto a otra instalación, sube también el archivo JS y `inc/assets.php`, que lo carga en la portada.
- El año del aviso del pie no se escribe manualmente: `footer.php` lo genera con la zona horaria de WordPress, configurada en **Ajustes → Generales**. `assets/js/footer.js` lo actualiza al cargar y mientras la página permanece abierta, usando el reloj del dispositivo y esa misma zona; sin JavaScript se mantiene el año calculado por WordPress. Para trasladarlo, sube `footer.php`, `assets/js/footer.js` e `inc/assets.php`.
- En todas las páginas, al hacer clic con el ratón aparece un pulso breve de dos anillos; no cambia el cursor ni bloquea los controles. Se genera en `assets/js/click-pulse.js` y sus colores, tamaño y animación se ajustan en `.sj-click-pulse` y `@keyframes sj-click-pulse` de `assets/css/utilities.css`: `width` y `height` fijan el tamaño, y `600ms` la duración. El azul usa `--sj-color-blue` y el anillo interior es blanco. Sin JavaScript, con movimiento reducido o al tocar la pantalla no aparece. Para trasladarlo, sube ambos archivos e `inc/assets.php`.
- Los nombres y textos de la prueba social se editan en `template-parts/home/proof.php`; el fondo, los colores y los separadores se ajustan en `.sj-proof` y `.sj-proof__list` de `assets/css/home.css`.
- El fragmento resaltado del título usa `.sj-proof__title-highlight`, compartiendo los colores de selección con el título de la intro en `assets/css/home.css`.
- «Ver más» es un `<a>` con UTM situado en `.sj-proof__actions`, dentro de `.sj-section-head` y antes de la lista: así queda junto al texto y visible en el bloque de la sección. No debe volver a ponerse como `<button>` hijo de `<ul>`. Su color por defecto es tinta sobre azul para cumplir contraste; el tiempo y el recorrido de la animación se ajustan en `.sj-proof__button-text` y `@keyframes sj-proof-text-roll` de `assets/css/home.css`. Con movimiento reducido permanece estático.
- Las tarjetas no tienen numeración: usan fondo azul, título en tinta y descripción en blanco puro sin placa de fondo, en texto grande normal de 24 px / 400 para mantener contraste AA, además de una línea hueso translúcida con punto detrás del título y un halo circular detrás de la flecha al pasar el cursor o enfocar el enlace. `grid-auto-rows: 1fr` iguala la altura de todas las tarjetas, `.sj-service__title` reserva dos líneas para mantener el eje Y de los títulos y `.sj-service__text` crece con `flex: 1` para que los CTAs de cada fila compartan eje Y sin reservar un número fijo de líneas. El halo mide 18 px, usa `blur(2px)`, opacidad final 0,6 y una transición de 1,5 s con 0,1 s de retardo. El foco es visible y la animación de la línea se desactiva con movimiento reducido. La página `/servicios/` comparte estos textos con este bloque de la home mediante `inc/servicios.php`.

## 12. Nosotros y Servicios

### Nosotros

- Hero, enfoque, misión, servicios, proceso y CTA; sin bloque de equipo.
- El hero reduce el `h1`, dibuja su línea de fondo en 2,6 s desde `transform-origin: top center` y al hover del acento «ideas, marca y tecnología.» aplica solo contorno azul e interior transparente; el `::before` de `assets/css/nosotros.css` es un `width: 3px` con `background` azul y `border-left: 0`, así que no se ve ningún recuadro, y los listeners `is-accent-hover` se retiraron de `assets/js/nosotros.js`.
- El `#enfoque` invierte el contraste, apila las keywords en el centro vertical y mantiene una pausa antes del siguiente bloque. Cierra con el ID 6699 (respaldo `monogram-sj.png`) bajo «innovadoras», teñido con `filter: brightness(0)`, hasta 320 px, centrado con el bloque final de keywords mediante `--sj-logo-y`, que `measureLead()` calcula en `assets/js/nosotros.js`, y desplazado solo un 25 % a la izquierda; se ajusta en `.sj-nosotros__lead-cluster` de `assets/css/nosotros.css`. Dos reglas horizontales `.sj-nosotros__lead-rule` de 2 px en `--sj-color-blue-deep` enmarcan las keywords por encima y por debajo, comparten eje X, ancho y grosor, terminan en un nodo circular `.sj-nosotros__lead-rule::after` de 8 px del mismo color, crecen con `scaleX` desde la izquierda y comparten opacidad con el monograma. El párrafo de misión queda separado de la animación por el `gap` de `.sj-nosotros__mission-grid` (24–40 px). Sin iconos SVG en el cierre. El rail lateral se oculta por completo a ≤760 px, enlaza primero a «Enfoque» y coloca cinco marcadores `.sj-nosotros__rail-node` sobre la línea en `0/25/50/75/100 %`, nunca junto a los títulos; `.sj-nosotros__rail-line` mide `min(58vh, 520px)` y el nodo inicial deja Enfoque visible con la misma separación que los demás. Se retiró `.sj-nosotros__rail-dot`; `updateRail()` de `assets/js/nosotros.js` parte de `{ top: 0, fraction: 0 }` e interpola entre `section.offsetTop` y esos nodos para que el relleno pare exactamente al pulsar cada bloque, mientras `updateActiveRail()` arranca con `activeHref = null` para no iluminar Enfoque en el hero, ignora el nodo sin `data-rail-node` y limpia el estado al volver arriba. La cabecera muestra `logo-contraste-oscuro.png` sobre `#enfoque` y `#disciplinas` porque el punto de muestreo de contraste se sitúa a 120 px, fuera del rail.
- La misión centra su composición, deja el eyebrow a la izquierda y sitúa `.sj-nosotros__quote-copy` antes del botón, visible desde el inicio y con `sj-nosotros__morph-wrap` agrupando botón y pista para conservar la alineación. Muestra `.sj-nosotros__morph-hint` como microcopia mono en hueso al 72 %, dentro del envoltorio pero fuera del botón y con `aria-hidden`: «Pasa el cursor» con hover y «Toca para revelar» sin hover. `dismissHint()` añade `has-interacted` en el primer hover, foco o clic y la pista se desvanece. El filtro líquido sigue en bucle durante 2,8 s sobre la frase inicial; `revealDelay` en `assets/js/nosotros.js` vale `1000` y la revelación de «realidades» en minúsculas llega 1 s después; `revealText()` añade `is-revealed` tanto al botón como a `.sj-nosotros__mission-grid`, así que el párrafo superior pasa a hueso y opacidad `1`. Debajo, `.sj-nosotros__stats-path` dibuja un SVG `pathLength="1"` y escalona cuatro nodos en cuanto el bloque entra en viewport —observador con `threshold: 0`—; el bloque no tiene divisor ni nota visible y conserva una etiqueta accesible de datos pendientes de validar.
- Servicios usa un panel `--sj-color-blue` sobre blanco con tres trazos SVG sin nodos ni esferas en `.sj-nosotros__services-graphic`, revelados por `IntersectionObserver` con `is-visible`. El CTA blanco con flecha diagonal hacia `/servicios/` pasa a fondo tinta, texto hueso, kicker azul claro y flecha hueso al hover o foco, mientras el panel gana `is-cta-hover`. Ya no se usa el numeral `08`, la flecha circular, el bloque de disciplinas ni el enlace a proyectos desde esta página.
- El grid del proceso se declara con `.sj-nosotros__proceso`: el título queda fijo a la izquierda, «Una dirección.» usa `.sj-nosotros__process-highlight` con fondo azul y texto tinta, y el paso activo usa fondo blanco con texto tinta. Se retiraron `.sj-nosotros__step-num` y los índices `01 —`, `02 —`, `03 —` de las etiquetas.
- En el CTA final, `template-parts/nosotros/cta.php` mantiene los botones centrados en Y; `.sj-nosotros__cta .sj-btn--primary` invierte a fondo hueso y texto tinta al hover o foco, y `.sj-btn--ghost` pasa a fondo tinta, texto hueso y borde tinta.
- Sin testimonios ni cifras presentadas como reales; las cifras visibles están marcadas como ejemplo.

### Servicios

- Tres bloques visuales: `template-parts/servicios/cards.php` abre con el único `h1` «Ocho maneras de conectar.» y contiene los 8 cuadros y su modal, `template-parts/servicios/conexion.php` añade «Cómo se conecta.» con tres estaciones y `template-parts/servicios/cta.php` cierra la página. `template-parts/servicios/intro.php` queda en el tema pero no se incluye.
- Anclas de servicio:
  - `#marketing-digital`
  - `#branding`
  - `#social-media`
  - `#creatividad`
  - `#seo`
  - `#sem`
  - `#diseno-web`
  - `#consultoria`
- Cada cuadro muestra el título; «Saber más» abre un `<dialog>` con descripción, tres entregables y CTA a `/presupuesto/`. Sin JS el detalle queda visible en el cuadro.
- `inc/servicios.php` es la fuente única de títulos, descripciones, entregables, slugs y posiciones de capa; la home y la página de Servicios leen la misma lista.
- `assets/css/servicios.css` y `assets/js/servicios.js` se encolan solo en `/servicios/`. Los cuadros usan posiciones y capas irregulares; hover, foco y hash los traen al frente y el modal se cierra con botón, fondo y ESC. A ≤980 px pasan a rejilla; sin JS los ocho servicios y su detalle quedan visibles y con movimiento reducido no hay transiciones.
- El mapa de «Cómo se conecta.» agrupa los ocho enlaces en Pensar, Crear y Conectar. Hover, foco y estado activo rellenan solo el enlace apuntado con `--sj-color-blue-deep` y texto hueso; la estación correspondiente gana `.is-active` en su marcador, pero no añade fondo `::before` ni cambia el color de título, texto o índice.
- Rail lateral con tres nodos y sin índices (Servicios, Conexión y Contacto) en `0/50/100 %` y estado activo por sección visible.
- `page-servicios.php` declara `data-header-collapse-target="#servicios-lista"` y `data-header-collapse-edge="top"`: la cabecera se compacta al desaparecer la franja tinta de 64 px del nav, no al terminar un viewport ni al final del panel azul.
- Enlaces desde las tarjetas de la home y desde el footer. Blog solo se enlaza desde el footer.
- SEO on-page por servicio pendiente de Yoast en producción.

## 13. Proyectos: CPT, campos y admin

La maqueta local del tema tiene un rail lateral con enlaces Inicio, Lista y Contacto. Las anclas se definen en `template-parts/proyectos/hero.php`, `lista.php` y `cta.php`; la estructura del rail está en `page-proyectos.php`, sus estilos en `assets/css/proyectos.css` y la sincronización en `assets/js/proyectos.js`. Los nodos se sitúan en 0 %, 50 % y 100 %, y el progreso llega a cada nodo al alcanzar el ancla o, si la última no puede alinearse, el máximo scroll. El rail se oculta a 760 px o menos.

La lista usa fondo hueso a todo el ancho disponible, nombres en gris oscuro o tinta cuando están activos y acentos azul profundo. La imagen del nombre activo se muestra al 25 % de opacidad detrás del texto para conservar la lectura; estos estilos están en `assets/css/proyectos.css`. La cabecera detecta el fondo claro y cambia al logo oscuro; el hero y el cierre siguen oscuros.

El cierre `template-parts/proyectos/cta.php` contiene «¿Tienes un proyecto en mente?» y el botón naranja «Contacta con nosotros», que enlaza a `/contacto/` también sin JS. Su altura mínima en `assets/css/proyectos.css` depende de medio viewport, de la altura mínima de la fila y de la separación mínima del footer. Al cambiar las filas, el cierre o el footer hay que comprobar que el último nombre sigue llegando al centro en distintas alturas de pantalla. Estos cambios pertenecen a la maqueta: el CPT y los datos definitivos siguen pendientes.

- Post type `proyecto`.
- Privado: `public => false`, `show_ui => true`, `show_in_rest => true`, `has_archive => false`, `rewrite => false`.
- Sin single ni archivo público.
- Soporta título y imagen destacada.
- Campos en `inc/proyectos/campos.php`; admin y modal leen la misma lista.

### Campos

| Campo | Meta key | Tipo |
|---|---|---|
| Sector | `_sj_sector` | texto |
| Año | `_sj_year` | número |
| Servicios | `_sj_services` | texto |
| Qué necesitaba | `_sj_need` | textarea |
| Imagen destacada | `_thumbnail_id` | media |
| Media del modal | `_sj_media_id` | media |
| Tipo de media | `_sj_media_type` | imagen/vídeo |
| Logo | `_sj_logo_id` | media |
| Métrica principal | `_sj_metric_primary_label` | texto |
| Valor principal | `_sj_metric_primary_value` | texto |
| Métrica secundaria | `_sj_metric_secondary_label` | texto |
| Valor secundario | `_sj_metric_secondary_value` | texto |
| Tipo de gráfico | `_sj_chart_type` | número/barras/línea/donut |
| Enlace externo | `_sj_external_url` | url |
| Orden | `_sj_order` | número |

- `apply_filters('sj_project_fields', $fields)` permite ampliar sin tocar el núcleo.
- Meta registrada con `register_post_meta` y sanitización.
- Meta box con nonce `sj_project_meta_nonce`.
- Guardado con `save_post_proyecto` y comprobación de capacidad `edit_post`.
- Media uploader con `wp.media`.
- Campos opcionales activables en ajustes del tema.

## 14. Proyectos: rejilla y modal

La página actual es una maqueta; el CPT y la rejilla descritos a continuación aún no están implementados. En sus modales se cambia de diapositiva con las flechas, el teclado o la rueda vertical, con transición suave salvo con movimiento reducido. Los modales se compactan para evitar scroll vertical en tamaños habituales; si excepcionalmente el contenido no cabe, la rueda lo desplaza primero y cambia de diapositiva al llegar al extremo. El aspa azul cierra el modal y el contador solo se anuncia a lectores de pantalla. Los cambios de estructura y presentación de la maqueta se mantienen en desarrollo.

- `/proyectos/` consulta proyectos publicados.
- Orden por `_sj_order` ascendente; fallback por fecha.
- Rejilla 3/2/1 columnas.
- Cada ficha es un `<button>` con imagen, nombre y sector/año.
- `aria-haspopup="dialog"` y `aria-controls="sj-project-{id}"`.
- El modal es `<dialog id="sj-project-{id}">` con `aria-labelledby`.
- Contenido: título, necesidad, media, gráfico, logo opcional y enlace externo opcional.
- Cierre con botón, ESC y clic en el backdrop.
- Retorno de foco al botón que abrió.
- Fallback sin JS: panel `<section id="sj-project-panel-{id}">` visible con `:target`; enlace «Ver ficha».
- El `<dialog>` y el panel no comparten IDs.
- Los modales se renderizan solo en `/proyectos/`.

### Gráficos

- `number`: número grande.
- `bars`: barras.
- `line`: línea.
- `donut`: donut.
- HTML/CSS/SVG, sin librerías.
- Si el gráfico es decorativo, `aria-hidden="true"` y el dato en texto.
- Si transmite información, incluir tabla o descripción accesible.

## 15. Formularios y correo

### Contacto

- Nombre, email, teléfono opcional, asunto, mensaje, acepto privacidad.
- Destinatarios: `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.

### Presupuesto

- Nombre, empresa opcional, email, teléfono opcional, servicio, presupuesto estimado, plazo, descripción, acepto privacidad.
- Destinatarios: `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.

### Reglas

- Nonce por formulario.
- Honeypot `sj_website`.
- Trampa de tiempo `sj_ts`.
- Límite de frecuencia por IP con transients.
- Sanitización y validación en servidor.
- `Reply-To` con el email del usuario.
- Asunto con prefijo `[Web]`.
- Sin persistencia en base de datos.
- `wp_mail` con SMTP configurado. En local lo fija `wp-content/mu-plugins/sj-mailhog.php`; en staging/producción se usa WP Mail SMTP.
- Los correos se editan en **Apariencia → Ajustes SJProline** (`contact_emails`, `budget_emails`); separados por comas y todos reciben cada mensaje.
- Estados de éxito/error con `aria-live`.
- Funciona sin JS; con JS valida y envía por `fetch`.

### Dirección visual

- `inc/forms.php` genera el título con letras sueltas, retrasos deterministas y `aria-label` en el `h1`; `assets/css/forms.css` anima `sj-letter-drop` solo con `transform`.
- `assets/css/forms.css` carga solo en estas dos páginas y define el formulario limpio: contacto y presupuesto usan panel transparente sobre tinta; los campos son transparentes con línea inferior, sin `label` visible ni título en el panel y con `placeholder` en mayúsculas. Ninguno tiene línea azul sobre el formulario: líneas y placeholders son blancos y el texto escrito va en blanco bold; presupuesto mantiene su subtítulo lateral con la lista a 8 px. Los selects y sus opciones comparten la tipografía de los campos y los huecos de error se reservan al inicializar para que nada se desplace al validar.
- Ninguna plantilla declara `[data-sj-phase]` ni `[data-sj-step]`; `assets/js/forms.js` valida y envía sin cambiar fases.

## 16. Blog, categorías y búsqueda

- `index.php`: hero (`Actualidad` / `Lo que mueve tu sector digital.`) + filtro de categorías + listado en tarjetas horizontales a ancho completo (imagen, categoría, fecha, título, extracto y CTA «Leer entrada»).
- Paginación accesible.
- `single.php`: título, meta, imagen, contenido, categorías, relacionados y CTA (relacionadas en tarjetas compactas).
- `category.php`: mismo hero y filtro, con la categoría activa marcada; debajo se muestra la descripción/nombre de la categoría.
- `search.php`: resultados y estado vacío.
- Sin comentarios, etiquetas ni autor.
- URLs de posts conservadas.
- Plantilla editorial neutra hasta decisión posterior.

### Filtro de categorías

- Se genera automáticamente en `/blog/` y en los archivos de categoría; no se configura en menús ni en la plantilla.
- Filtra por **categorías nativas de WordPress** (`Entradas → Categorías`), no por etiquetas. Las etiquetas están desactivadas y no se deben usar.
- «Todas» enlaza al listado completo (`/blog/`). Cada píldora enlaza al archivo de esa categoría (`/category/{slug}/`) y la activa queda marcada (`is-active` / `aria-current`).
- Solo aparecen categorías con **al menos 1 entrada publicada** (`hide_empty` activo). Las categorías vacías no se muestran.
- **Si se crea una categoría nueva y se asigna a una entrada publicada, aparece automáticamente** en el filtro (en `/blog/` y en categorías), ordenada alfabéticamente. No hay que tocar código ni menús.
- Para quitarla del filtro, dejarla sin entradas publicadas (o reasignar/eliminar sus entradas). No se oculta a mano.
- Para crear, renombrar o gestionar categorías: `Entradas → Categorías`, o desde la propia entrada en el bloque «Categoría».
- El titular/eyebrow del blog (`index.php` / `category.php`) lo mantiene desarrollo. La bajada se muestra solo en `/blog/`.

### Publicación automática en `/blog/`

- `/blog/` es la página de entradas (`page_for_posts`), no una página de contenido. En local es la ID `16`; en producción hay que crear una página con slug `blog` y asignarla en **Ajustes → Lectura → La página de entradas debe ser**.
- No existe `home.php`: WordPress resuelve `/blog/` con `index.php`.
- `index.php` usa el Loop principal (`have_posts()` / `the_post()`), sin consultas propias. Por eso, al publicar una entrada en **Entradas → Añadir nueva** con estado **Publicar**, aparece automáticamente en `/blog/`, ordenada por fecha y con paginación.
- No aparecen borradores, entradas programadas ni privadas. Tampoco aparece nada si se pega contenido manualmente en la página Blog: esa página no muestra su contenido propio.
- Cada tarjeta enlaza con `the_permalink()` a `/YYYY/MM/DD/slug/` (`template-parts/components/card-post.php`).

### Qué debe tener en cuenta quien escribe

- No borrar la página **Blog** ni cambiar su slug.
- No pegar entradas en la página Blog ni en la home; el listado se genera solo.
- Crear la entrada desde **Entradas → Añadir nueva** y elegir una de las 15 categorías existentes.
- No crear etiquetas, no activar comentarios y no publicar bajo el archivo de autor.
- Añadir imagen destacada y extracto de 1–2 frases.
- En entradas migradas, no cambiar el slug ni la fecha salvo error documentado.
- Revisar Yoast antes de publicar; ver §17.
- Si el enlace del footer desaparece, avisar a desarrollo; debe apuntar a `/blog/`.
- El paso a paso editorial está en `docs/guia-editor.md`, secciones «Entradas del blog» y «Portada `/blog/`».

## 17. SEO, redirecciones y robots

- Yoast gestiona títulos, meta description, canonical, OG y schema.
- El tema no duplica meta tags.
- 19 redirecciones 301 a `/proyectos/` en `inc/seo/redirects.php`.
- `/inicio/` → `/`.
- `/tag/*` → `/blog/`.
- `/author/*` → `/blog/`.
- `robots.txt`: permitir público, bloquear admin, incluir sitemap.
- Sitemap de Yoast.
- Sin GA4 en v1.
- GSC con el usuario invitado.

### Local frente a producción

El tema detecta el entorno con `WP_ENVIRONMENT_TYPE` y con el host. En local
(`local`, `staging`, `development` o host `localhost`) aplica dos capas de
protección:

1. `inc/seo/robots.php` devuelve `User-agent: * / Disallow: /` en
   `robots.txt`.
2. El filtro `wp_robots` añade `noindex, nofollow` a todas las páginas.

Eso es deliberado: el entorno local no debe competir con producción ni aparecer
en buscadores. Por eso el SEO de Lighthouse local queda por debajo de 95 y se
trata como aviso. No se debe «arreglar» quitando el `noindex` local.

En producción:

- `WP_ENVIRONMENT_TYPE` debe ser `production` (o no estar definido; WordPress
  usa `production` por defecto).
- El filtro local no debe actuar. Comprobar que `robots.txt` no contiene
  `Disallow: /` y que el HTML no lleva `noindex`.
- **Ajustes → Lectura → Visibilidad en motores de búsqueda** debe estar
  desmarcado («Disuadir a los motores de búsqueda…»). Si se importa la base de
  datos de local, revisar este ajuste antes de lanzar.
- `home` y `siteurl` deben apuntar al dominio real, sin `localhost`.
- Verificar `https://www.sjproline.com/robots.txt` y
  `https://www.sjproline.com/sitemap_index.xml`.

### Integración con Yoast

- Instalar Yoast y ejecutar su configuración inicial antes de cargar contenido.
- Yoast es el único responsable de `<title>`, meta description, canonical,
  Open Graph, Twitter Card, schema y sitemap.
- El tema declara `title-tag` para que WordPress y Yoast gestionen el título;
  no imprime etiquetas SEO propias ni un `<title>` manual.
- No añadir schema `Organization`/`WebSite` a mano si Yoast ya lo genera. Si se
  necesita un schema adicional, hacerlo con el API de Yoast o desactivar el
  schema automático correspondiente, nunca duplicarlo.
- Configurar la imagen OG global a 1200 × 630 y las descripciones por página.
- En local, Yoast puede estar activo, pero la visibilidad debe seguir bloqueada
  por el filtro del tema. En producción, revisar que Yoast no herede un
  `noindex` de la configuración de local.
- Verificar en el HTML publicado: un solo `<title>`, un canonical absoluto, una
  meta description y un `robots` sin `noindex`.

#### Caso `/blog/`

- La página **Blog** debe quedar indexable: sin `noindex`, con canonical
  automático `/blog/` y sin metadatos duplicados por el tema.
- Valores en Yoast: título `Blog — SJProline`, descripción `Ideas, criterio y
  oficio sobre marketing digital, diseño y tecnología.` y frase clave
  `blog de marketing digital`. En local ya están precargados como metadatos de
  la página ID `16`; en producción hay que introducirlos en Yoast.
- Yoast excluye por defecto la página asignada como `page_for_posts` del sitemap
  de páginas; las entradas y categorías sí se incluyen. `/blog/` se indexa por
  sus enlaces internos y su canonical. No forzar su inclusión salvo decisión
  explícita y validación en GSC.
- Tras publicar, comprobar en el HTML de `/blog/`: un `<title>`, una meta
  description, canonical absoluto a `https://www.sjproline.com/blog/` y
  `robots` sin `noindex`.

## 18. Accesibilidad

- WCAG 2.2 AA.
- Skip link al contenido.
- Landmarks: `header`, `nav`, `main`, `footer`.
- Un solo `h1` por página.
- Foco visible.
- Teclado en menús, modales y formularios.
- `aria-expanded`, `aria-controls`, `aria-live`.
- `<dialog>` nativo con foco atrapado.
- ESC y retorno de foco.
- `prefers-reduced-motion`.
- Contraste ≥ 4.5:1 en texto normal.
- Sin autoplay con sonido.
- Vídeos con controles y subtítulos cuando haya voz.

## 19. Rendimiento y assets

- JS < 30 KB gzip; CSS crítico < 20 KB gzip.
- Sin jQuery ni librerías externas.
- CSS y JS con `filemtime` como versión.
- JS con `defer`.
- Fuentes autoalojadas y precarga de las dos principales.
- Imágenes WebP/AVIF, `srcset`, dimensiones y lazy loading salvo hero.
- Cache y compresión en producción.
- Lighthouse móvil: rendimiento ≥ 90, accesibilidad ≥ 95, buenas prácticas ≥ 95, SEO ≥ 95.
- En local el SEO queda como aviso por el `noindex` de desarrollo; `npm run lighthouse:prod` exige el umbral estricto contra producción.
- No cargar assets de plugins en todas las páginas si no se usan.

## 20. Mantenimiento, diagnóstico y checklist

### Mantenimiento

- Actualizar WordPress, tema y plugins; backup antes.
- Revisar logs de errores.
- Revisar formularios y SMTP una vez al mes.
- Revisar GSC y sitemap una vez al mes.
- Renovar backups y probar restauración.
- No editar archivos desde el panel.

### Diagnóstico

| Síntoma | Causa probable | Solución |
|---|---|---|
| Error PHP al activar | Falta un archivo de `inc/` o una función | Revisar `functions.php` y logs |
| Menú móvil no abre | JS no cargado o error | Revisar consola y `assets/js/header.js` |
| Modal no abre | Sin implementar; previsto en Fase 4 | Revisar `assets/js/projects.js` cuando se añada y su fallback |
| Formulario no envía | Nonce, SMTP o destinatario | Revisar logs y WP Mail SMTP |
| Imágenes rotas | Media no migrada o URL antigua | Revisar biblioteca y search/replace |
| 404 en posts | Permalinks o migración | Revisar enlaces permanentes y URLs |
| Redirección no funciona | Regla mal escrita o caché | Revisar `redirects.php` y purgar caché |
| Estilos no se actualizan | Caché o versión de asset | Purgar caché y revisar `filemtime` |
| No aparece «Páginas legales» en el selector | Tema desactivado o desactualizado | Activar y subir la versión actual de `sj-theme` |
| La legal se ve sin acordeón | Sin H2 de nivel superior, contenido vacío, plantilla no asignada o `DOMDocument` no disponible | Revisar el editor, la plantilla y los logs de PHP |
| Hay dos H1 en una legal | H1 escrito dentro del contenido del editor | La plantilla lo baja a H2; revisar el bloque y volver a publicar |
| El acordeón no tiene flecha ni foco visible | `legal.css` no cargado o caché externa | Confirmar `page-legal.php`, revisar `inc/assets.php` y purgar caché |
| Un enlace legal apunta a la URL equivocada | Menú `footer`, respaldo del menú o plantilla de formulario desactualizada | Revisar menú en WordPress, `inc/menus.php` y `template-parts/forms/*.php` |

### Checklist de cierre del tema

- [ ] El tema se activa sin errores.
- [ ] Menús `primary` y `footer` existen.
- [ ] Logo y favicon configurados.
- [ ] Home, páginas y blog renderizan.
- [ ] Cabecera sticky y menú móvil funcionan.
- [x] CTA de presupuesto enlaza con `/presupuesto/`; modal global pendiente dentro de Fase 5 (`F5-02`).
- [x] Legales publicadas con `page-legal.php`, un solo `h1`, acordeón H2 y enlaces verificados el 27/11/2026.
- [ ] Rejilla y modales de proyectos funcionan con teclado y sin JS.
- [ ] Formularios envían y muestran estados.
- [ ] Redirecciones activas.
- [ ] `robots.txt` y sitemap correctos.
- [ ] axe sin críticos ni serios.
- [ ] Lighthouse móvil en objetivos.
- [ ] Sin overflow en 320 px.
- [ ] Documentación actualizada.
