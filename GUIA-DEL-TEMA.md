# Guía del tema `sj-theme`

Manual operativo del tema clásico de SJProline. Describe cómo está construido, cómo se instala, cómo se configura y cómo se mantiene. Para el contrato de trabajo, ver `AGENTS.md`; para el alcance, `docs/specs.md`; para el plan, `docs/plan.md`.

## 1. Qué es `sj-theme`

Tema WordPress clásico, propio, sin constructor. Implementa la base del tema, la home, la navegación y los componentes ya construidos de la Fase 1; prevé las plantillas de proyectos, contacto, presupuesto, blog y legales para fases posteriores. No usa Divi, Elementor, WPBakery, ACF ni page builders. El contenido se edita con Gutenberg.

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
├── page-proyectos.php   # Prevista en Fase 4
├── page-contacto.php    # Prevista en fase posterior
├── page-presupuesto.php # Prevista en Fase 5
├── single.php
├── archive.php
├── category.php
├── search.php
├── 404.php
├── header.php
├── footer.php
├── inc/
│   ├── setup.php
│   ├── assets.php
│   ├── menus.php
│   ├── template-tags.php
│   ├── settings.php
│   ├── security.php
│   ├── forms/
│   │   ├── handler.php
│   │   ├── contact.php
│   │   └── budget.php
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
│   ├── projects/
│   └── forms/
├── assets/
│   ├── css/
│   │   ├── home.css
│   │   └── …
│   ├── js/
│   │   ├── home-intro.js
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

## 4. Instalación local

1. Clonar el repositorio.
2. Crear `docker-compose.yml` con WordPress, MariaDB y WP-CLI.
3. `docker compose up -d`.
4. Instalar WordPress con WP-CLI.
5. Activar `sj-theme`.
6. Instalar Yoast y WP Mail SMTP.
7. Configurar MailHog para correo local.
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
cuando esté disponible. La página y el modal de presupuesto están pendientes de la fase 5; en el estado local actual el enlace todavía no conduce a un formulario.

### Cabecera compacta: hamburguesa y CTA flotante

En portada, la intro ocupa dos viewports: el primero muestra la cortinilla y el segundo deja ver el vídeo de fondo. La cabecera pasa al estado `is-condensed` cuando termina esa intro, no al cruzar el primer viewport:

- La navegación completa se oculta y aparece el botón de hamburguesa.
- El botón «Pide presupuesto» se convierte en una píldora azul de 44 × 44 px con un icono SVG de documento y una sombra sutil (`--sj-shadow-float`). El texto sigue en el DOM como nombre accesible; visualmente está oculto.
- La barra sigue transparente. La detección de contraste por zonas continúa activa, así que el logo y los iconos cambian entre claro y oscuro según la sección bajo la cabecera.
- Al volver arriba se retira `is-condensed` y regresan la navegación completa y el mismo contraste por zonas.
- En el resto de páginas no hay intro, así que el compacto solo depende del ancho (≤1024 px). En móvil la cabecera nace compacta.

**Cómo se consigue, por capas:**

1. `header.php` mantiene una sola cabecera; no hay centinela ni marcado extra. La referencia es el bloque `[data-intro]` de `template-parts/home/intro.php`, que mide `220vh` (o `100svh` con movimiento reducido).
2. `assets/js/header.js` observa ese bloque con `IntersectionObserver`. Cuando su borde inferior sube por encima del viewport, escribe la clase `is-condensed` en `.sj-header`. El mismo estado lo activa `matchMedia('(max-width: 1024px)')`. Sin `IntersectionObserver`, la comprobación cae al listener de scroll existente. No se sustituye un header por otro.
3. `assets/css/header.css` lee esa única clase y aplica las reglas de `.sj-header.is-condensed ...`. El azul del CTA viene de `.sj-btn--primary` en `components.css`; la sombra, de `--sj-shadow-float` en `base.css`.

**Qué implica en WordPress al subir el tema:**

- No hay que elegir un menú nuevo para la hamburguesa. `inc/setup.php` registra la ubicación `primary` e `inc/menus.php` la imprime dos veces: en `.sj-nav` de escritorio y en `#sj-mobile` del panel. Editando **Apariencia → Menús** se actualizan las dos vistas a la vez.
- El botón de presupuesto tampoco es un elemento de menú: su texto y su enlace están en `header.php`. Si se añade «Presupuesto» al menú, aparecerá duplicado.
- WordPress no añade un menú público superior por defecto. La barra gris que se ve al iniciar sesión es la barra de administración, ajena al tema; se oculta en **Perfil → Mostrar la barra de herramientas al visitar el sitio**.
- Las envolturas del tema (`header.php`, CSS y JS) viajan al subir `sj-theme`; los enlaces y su asignación viven en la base de datos de cada instalación. Tras publicar, revisa la ubicación `primary`, purga la caché y comprueba el final de la intro de dos viewports en escritorio y el estado compacto inicial en móvil.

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
 5. Revisa escritorio y móvil, apertura y cierre del menú, enlaces, botón de presupuesto, cambio de logo y contraste sobre las distintas secciones. En portada, desplázate hasta terminar la intro de dos viewports (cortinilla y vídeo, `220vh`): el menú debe plegarse en hamburguesa y el CTA azul con icono debe quedar a su lado, con la barra aún transparente; al volver arriba debe restaurarse la navegación completa. No hace falta asignar un segundo menú.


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
| Dos imágenes del logo y su marcado | `inc/template-tags.php`, función `sj_site_logo()`, y archivos en `assets/img/`; ver sección 7. |
| Detección de fondo y apertura del menú móvil | `assets/js/header.js`; aplica `is-light` según una muestra por zona, no por píxel. |
| Umbral del estado compacto | `template-parts/home/intro.php` (`[data-intro]`) y `assets/js/header.js` (`IntersectionObserver` y `matchMedia`). El disparo es el final de la intro; cambiar la altura de `.sj-intro--active` en `home.css` cambia el momento del cambio. |
| Reglas del menú hamburguesa y del CTA flotante | `assets/css/header.css`, bloque `.sj-header.is-condensed ...`. |
| Icono del CTA y sombra | SVG inline en `header.php` y `--sj-shadow-float` en `assets/css/base.css`. |
| Estructura de cabecera, CTA y panel móvil | `header.php`. |
| Ubicaciones y menú de respaldo | `inc/setup.php` registra las ubicaciones; `inc/menus.php` define las llamadas y los enlaces de respaldo. |

Si no hay un menú principal asignado, el tema muestra los enlaces de
respaldo definidos en `inc/menus.php`. Editar esa lista solo afecta al
respaldo; un menú asignado se gestiona en WordPress. Al cambiar estilos o
logos, revisa su legibilidad: la detección por zonas no garantiza contraste
sobre vídeo, imágenes o fondos mixtos.

## 7. Logo, favicon y medios de marca

| Uso | Archivo |
|---|---|
| Cabecera sobre oscuro | `logo-contraste-claro.png` |
| Cabecera sobre claro | `logo-contraste-oscuro.png` |
| Intro y otros fondos oscuros | `logo-sjproline-dark.png` |
| Otros fondos claros | `logo-sjproline-light.png` |
| Monograma | `monogram-sj.png` |
| Favicon | `favicon-sjproline.png` |

- La cabecera usa las dos imágenes fijas en `assets/img/` y las alterna según el fondo detectado. El logo personalizado de WordPress no cambia estas imágenes.
- No deformar, rotar, recolorear ni añadir sombras.
- Espacio de respeto: mínimo la altura de la «S».
- El favicon se sube en **Apariencia → Personalizar → Identidad del sitio**. Mientras no haya icono de sitio, el tema usa `assets/img/favicon-sjproline.png` como fallback.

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
| `/nosotros/` | `page.php` |
| `/servicios/` | `page.php` |
| `/proyectos/` | `page.php` hasta Fase 4; `page-proyectos.php` prevista |
| `/blog/` | `index.php` (no existe `home.php`) |
| `/contacto/` | `page.php` hasta nueva plantilla; `page-contacto.php` prevista |
| `/presupuesto/` | `page.php` hasta Fase 5; `page-presupuesto.php` prevista |
| Legales | `page.php` |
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
- En portada, al terminar la intro de dos viewports se añade `is-condensed`: nav oculta, hamburguesa visible y CTA azul flotante con icono. La barra sigue transparente. Al subir se retira la clase y vuelve la navegación completa. El disparo lo mide `IntersectionObserver` sobre `[data-intro]`, no un listener de scroll nuevo.
- `svh` es la altura del viewport pequeño: la que queda cuando los controles del navegador móvil están visibles. Se usa en lugar de `vh` porque `vh` puede cambiar al aparecer u ocultarse esos controles y provocar saltos; coincide con el escenario `sticky` de la intro en `home.css`.
- El color sigue adaptándose por zonas también en estado compacto; no se fuerza el logo claro ni se suspende la detección.
- El CTA «Pide presupuesto» enlaza con `/presupuesto/`; el modal global está pendiente de la fase 5.
- En móvil (≤1024 px) la cabecera nace compacta: hamburguesa + CTA tipo píldora con SVG, fondo azul y sombra.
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
la altura de `.sj-intro--active` en `home.css` y el observador en `header.js`; para cambiar cómo se ve plegado, toca el bloque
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

## 11. Home

- Viewport principal con la animación de cortina y el vídeo de marca debajo.
- La frase «conecta con tus clientes» del título lleva fondo azul y texto tinta; se ajusta en `.sj-intro__title-highlight` de `assets/css/home.css`.
- 8 bloques de servicio: Marketing digital, Branding, Social media, Creatividad, SEO, SEM, Diseño web, Tecnología.
- La home no carga el bloque de proyectos destacados; la plantilla `template-parts/home/projects.php` se conserva.
- Proceso en 4 pasos sobre fondo hueso, con texto oscuro y acentos azules.
- Prueba social con fondo hueso, texto tinta y acento azul profundo; solo datos reales.
- Últimos 3 posts.
- CTA final.
- SEO on-page y schema Organization/WebSite vía Yoast.

- El contenido editable va en Gutenberg; las secciones fijas en `front-page.php` y partes.
- No inventar cifras, testimonios ni clientes.
- No usar carruseles automáticos.

### Intro animada de la portada

- `front-page.php` carga `template-parts/home/intro.php` antes del resto de secciones.
- La escena mide `220vh`; dentro, un escenario `sticky` de `100svh` contiene dos cortinas, el logo SVG partido y la capa inferior con el vídeo. Son dos viewports: primero la cortinilla y después el vídeo. La cabecera se compacta al terminar la escena de `220vh`, no al cruzar el primer `100svh`.
- La capa inferior es el vídeo `assets/video/hero-sjproline.mp4`, a pantalla completa con `object-fit: cover`. El `h1` visible contiene el logo corporativo y «La línea que te conecta con tus clientes», con «línea» contorneada en azul cuando el navegador lo permite.
- El vídeo se reproduce en bucle, silenciado y con `playsinline`; no tiene controles. `home-intro.js` lo arranca en el primer scroll con `preload="none"`. El póster `assets/img/hero-sjproline-poster.webp` es el respaldo.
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
- El tamaño del título se ajusta en `.sj-intro__title`, en `assets/css/home.css`. Hay una regla para pantallas de hasta 1600 px y otra dentro de `@media (width <= 640px)` que reduce el tamaño y ajusta el espaciado para móvil. Esa misma sección ajusta el interlineado y el espaciado de los títulos de la home. En `.sj-intro__title-logo`, `width: min(440px, 75%, 48svh)` controla el tamaño según el espacio disponible y el segundo valor de `margin` la separación del borde derecho.
- La transparencia de la navegación se ajusta en `.sj-js .sj-header__inner`, en `assets/css/header.css`. `assets/js/header.js` detecta el fondo por zonas; sobre imágenes usa texto claro, sin garantizar legibilidad en todos los casos.
- El logo de la intro usa el archivo fijo `assets/img/logo-sjproline-dark.png` del tema, independiente de las dos variantes de la cabecera y del logo personalizado de WordPress.
- El tamaño del logo, el oscurecimiento y los efectos están en `assets/css/home.css`; la apertura por scroll y el arranque del vídeo están en `assets/js/home-intro.js`.
- Los títulos, descripciones y anclas de las ocho tarjetas de la home se modifican en el array de `template-parts/home/services.php`. No se editan desde Gutenberg.
- Los cuatro pasos se editan en `template-parts/home/process.php` y sus bandas verticales a ancho completo y colores en `assets/css/home.css`. `assets/js/home-process.js` dibuja el recorrido SVG y sincroniza el punto con el scroll: cuando llega al borde inferior de cada banda, la clase `is-crossed` invierte sus colores, y al retroceder se elimina. Se recalcula al cambiar el tamaño. Sin JS o con movimiento reducido se muestra la lista clara y estática.
- La línea continúa desde el último paso hacia confianza: la altura del espacio se ajusta en `.sj-process__bridge`, y la altura del giro y la longitud horizontal en `.sj-process__bridge-line`, en `assets/css/home.css`. Se han añadido 16 px tanto al final del proceso como al espacio superior de `.sj-process + .sj-proof`. El `height` del giro lo centra entre «Medimos» y «Confianza», teniendo en cuenta ese espacio superior; si lo cambias, ajusta también el cálculo. El punto y el dibujo se sincronizan con el scroll en `assets/js/home-process.js`; sin JS o con movimiento reducido, la conexión permanece visible y quieta. Para trasladar este cambio, sube también `template-parts/home/process.php`.
- La frase «Una línea de proceso» del título se resalta con `.sj-process__heading-highlight`, que comparte los colores de selección con la intro y confianza en `assets/css/home.css`.
- El texto del CTA final se edita en `template-parts/home/cta.php`; su frase resaltada usa fondo blanco y texto tinta en `.sj-home-cta__highlight`, dentro de `assets/css/home.css`.
- El CTA usa `assets/img/monogram-sj.png` como monograma decorativo transparente. Su tamaño y disposición se ajustan en `.sj-home-cta__monogram-area` y `.sj-home-cta__inner` de `assets/css/home.css`. El filtro `brightness(0) invert(1)` de `.sj-home-cta__monogram` convierte en blanco tanto el símbolo como su contorno; al quitarlo se recuperan los colores originales del PNG. Se muestra a la derecha desde 768 px y debajo en móvil. Cambiar el favicon en WordPress no sustituye esta imagen fija; para cambiarla, edita `template-parts/home/cta.php`.
- Con JavaScript, el monograma sigue al cursor dentro de su área y se inclina en perspectiva; vuelve a su posición al salir. En `assets/js/home-cta.js`, los multiplicadores `24` y `18` controlan el desplazamiento máximo en píxeles y el giro máximo en grados; la duración de vuelta y seguimiento es de 180 ms y se ajusta con `transition` en `.sj-home-cta__monogram`, en `assets/css/home.css`. Sin JavaScript se conserva la elevación y giro anteriores al pasar el cursor. No se anima en dispositivos sin hover ni con movimiento reducido. Para trasladar este efecto a otra instalación, sube también el archivo JS y `inc/assets.php`, que lo carga en la portada.
- El año del aviso del pie no se escribe manualmente: `footer.php` lo genera con la zona horaria de WordPress, configurada en **Ajustes → Generales**. `assets/js/footer.js` lo actualiza al cargar y mientras la página permanece abierta, usando el reloj del dispositivo y esa misma zona; sin JavaScript se mantiene el año calculado por WordPress. Para trasladarlo, sube `footer.php`, `assets/js/footer.js` e `inc/assets.php`.
- En todas las páginas, al hacer clic con el ratón aparece un pulso breve de dos anillos; no cambia el cursor ni bloquea los controles. Se genera en `assets/js/click-pulse.js` y sus colores, tamaño y animación se ajustan en `.sj-click-pulse` y `@keyframes sj-click-pulse` de `assets/css/utilities.css`: `width` y `height` fijan el tamaño, y `600ms` la duración. El azul usa `--sj-color-blue` y el anillo interior es blanco. Sin JavaScript, con movimiento reducido o al tocar la pantalla no aparece. Para trasladarlo, sube ambos archivos e `inc/assets.php`.
- Los nombres y textos de la prueba social se editan en `template-parts/home/proof.php`; el fondo, los colores y los separadores se ajustan en `.sj-proof` y `.sj-proof__list` de `assets/css/home.css`.
- El fragmento resaltado del título usa `.sj-proof__title-highlight`, compartiendo los colores de selección con el título de la intro en `assets/css/home.css`.
- El texto del botón «Ver más» se anima al pasar el cursor o enfocarlo con teclado; el tiempo y el recorrido se ajustan en `.sj-proof__button-text` y `@keyframes sj-proof-text-roll` de `assets/css/home.css`. Con movimiento reducido permanece estático.
- Las tarjetas no tienen numeración: usan fondo azul, texto tinta, una línea hueso translúcida con punto detrás del título y un halo circular detrás de la flecha al pasar el cursor o enfocar el enlace. El foco es visible y la animación de la línea se desactiva con movimiento reducido. La página `/servicios/` es independiente de este bloque de la home.

## 12. Nosotros y Servicios

### Nosotros

- Hero, historia, valores, equipo, proceso y CTA.
- Sin cifras inventadas.
- Enlaces a servicios y proyectos.

### Servicios

- Una página con 8 bloques y anclas:
  - `#marketing-digital`
  - `#branding`
  - `#social-media`
  - `#creatividad`
  - `#seo`
  - `#sem`
  - `#diseno-web`
  - `#tecnologia`
- Cada bloque: título, descripción, entregables y CTA.
- Enlaces desde home y footer.
- SEO on-page por servicio.

## 13. Proyectos: CPT, campos y admin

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
- Destinatario: `info@sjproline.com`.

### Presupuesto

- Nombre, empresa opcional, email, teléfono opcional, servicio, presupuesto estimado, plazo, descripción, acepto privacidad.
- Destinatario: `julio.cacela@sjproline.com`.

### Reglas

- Nonce por formulario.
- Honeypot `sj_website`.
- Trampa de tiempo `sj_ts`.
- Límite de frecuencia por IP con transients.
- Sanitización y validación en servidor.
- `Reply-To` con el email del usuario.
- Asunto con prefijo `[Web]`.
- Sin persistencia en base de datos.
- `wp_mail` con SMTP configurado.
- Estados de éxito/error con `aria-live`.
- Funciona sin JS; con JS valida y envía por `fetch`.

## 16. Blog, categorías y búsqueda

- `home.php`/`index.php`: listado con imagen, categoría, fecha, título, extracto y enlace.
- Paginación accesible.
- `single.php`: título, meta, imagen, contenido, categorías, relacionados y CTA.
- `category.php`: título y descripción.
- `search.php`: resultados y estado vacío.
- Sin comentarios, etiquetas ni autor.
- URLs de posts conservadas.
- Plantilla editorial neutra hasta decisión posterior.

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

### Checklist de cierre del tema

- [ ] El tema se activa sin errores.
- [ ] Menús `primary` y `footer` existen.
- [ ] Logo y favicon configurados.
- [ ] Home, páginas y blog renderizan.
- [ ] Cabecera sticky y menú móvil funcionan.
- [x] CTA de presupuesto enlaza con `/presupuesto/`; modal global pendiente de Fase 5.
- [ ] Rejilla y modales de proyectos funcionan con teclado y sin JS.
- [ ] Formularios envían y muestran estados.
- [ ] Redirecciones activas.
- [ ] `robots.txt` y sitemap correctos.
- [ ] axe sin críticos ni serios.
- [ ] Lighthouse móvil en objetivos.
- [ ] Sin overflow en 320 px.
- [ ] Documentación actualizada.
