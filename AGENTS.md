# AGENTS.md — Contrato de trabajo de SJProline

Este archivo es el contrato para cualquier agente o persona que trabaje en este repositorio. Léelo completo antes de tocar código. Si algo contradice este documento, gana este documento; si el cambio es deliberado, actualiza este archivo en el mismo commit.

## 1. Qué estamos construyendo

La web nueva de **sjproline.com**, agencia de marketing digital, branding, diseño web y tecnología. No es una migración conservadora: es una reconstrucción desde cero con identidad propia.

- **Sitio canónico:** `https://www.sjproline.com`
- **Idioma:** español (España). Sin multiidioma en v1.
- **Objetivo:** transmitir criterio, capacidad técnica y resultados; generar solicitudes de presupuesto cualificadas.
- **Idea rectora:** «La línea que conecta». Claim: «Traza la línea».
- **Manual de marca:** `brand/manual-de-marca-sjproline.html` y `brand/SJProline-Manual-de-Marca-v1.0.pdf` (24 páginas, tema oscuro en pantalla, impresión en claro).
- **Estado actual:** documentación y manual listos; Fase 0, Fase 1, Fase 2 y Fase 3 completadas en local, con home, Nosotros y Servicios aprobados por el usuario. La Fase 5 se ha adelantado y tiene `/contacto/` y `/presupuesto/` funcionando en local con tres destinatarios, formulario limpio y títulos con letras que caen desde arriba y resaltan con fondo azul y subrayado animado de izquierda a derecha «línea de conexión» en contacto y «conexión» en presupuesto, con el subrayado visible al reducir movimiento; ninguno usa fases; ambos usan panel transparente con líneas y placeholders blancos y texto escrito en blanco con peso `400`, sin línea azul sobre el formulario, y presupuesto conserva su pequeña lista lateral; quedan pendientes el modal global, el SMTP real de producción y la Fase 4 definitiva. Hay una maqueta local de `/proyectos/` en el tema, con hero tipográfico «Pensar. Crear. Conectar.» sin conector ni miniaturas, tres palabras que se revelan y siguen el puntero, nota «Del criterio a la prueba. Cinco trabajos de maqueta.», relevo sticky con parallax en el que la lista asciende sobre el hero mientras este se desvanece (estático con movimiento reducido), lista con foco por scroll, fichas `<dialog>` y cinco vistas previas ficticias marcadas como maqueta; el CPT real y los datos definitivos siguen pendientes. Las tres páginas legales (`/aviso-legal/`, `/politica-de-privacidad/` y `/politica-de-cookies/`) están publicadas en producción con la plantilla «Páginas legales», títulos corregidos, contenido real y acordeón H2 verificado el 27/11/2026; queda el QA final de Fase 7. El blog se construye desde 0, sin recuperar los 93 posts antiguos; el 15/12/2026 el listado se rediseñó a tarjetas horizontales full-width con hero «Actualidad / Lo que mueve tu sector digital.» y filtro automático por categorías nativas (desplegado en producción), y se añadió plantilla HTML de notificación de formularios (subida `inc/forms.php` a producción; pendiente validar render real). En producción siguen pendientes F2-04, F3-05, F5-09 y F5-10. La suite local del 01/12/2026 quedó en 320 pruebas, 262 superadas, 58 omitidas y 0 fallos.

## 2. Stack y restricciones

| Pieza | Decisión |
|---|---|
| CMS | WordPress estable, instalación limpia |
| Tema | `sj-theme`, tema clásico propio, sin constructor |
| PHP | ≥ 8.2 (local verificado: 8.2.12) |
| CSS | CSS moderno con variables, mobile-first, sin framework |
| JS | Vanilla ES2020+, sin jQuery, sin dependencias externas |
| Editor | Plantillas propias del tema; Gutenberg para entradas y contenido de páginas legales |
| SEO | Yoast SEO |
| Formularios | Código propio + SMTP |
| Proyectos | CPT privado `proyecto` con campos propios |
| Medios | Biblioteca de WordPress + media map PHP para assets fijos |
| Local | Docker (WordPress + MariaDB + WP-CLI) |
| Producción | cdmon, subida por FTP/FileZilla |
| Tests | PHPUnit/Pest, Playwright, axe, Lighthouse |

**Prohibido:** Divi, Elementor, WPBakery, ACF, page builders, GA4 en v1, comentarios, etiquetas, archivo de autor, URLs públicas de clientes, imágenes de stock genéricas, degradados genéricos, blobs, carruseles automáticos.

## 3. Fuente de verdad

En este orden:

1. `AGENTS.md` — contrato y reglas.
2. `docs/specs.md` — qué se construye y criterios de aceptación.
3. `docs/plan.md` — fases, dependencias y entregables.
4. `docs/tasks.md` — tareas concretas y estado.
5. `docs/tests.md` — cómo se verifica.
6. `GUIA-DEL-TEMA.md` — manual operativo del tema.
7. `docs/brand.md`, `docs/media.md`, `docs/seo.md`, `docs/proyectos.md`, `docs/migracion-blog.md`, `docs/deploy.md`, `docs/guia-editor.md`, `docs/inspiracion.md`.
8. `docs/qa/fase-N.md` — checklist de cierre de cada fase.

Si una decisión no está documentada, no la inventes: propónla, documéntala y confírmala con el usuario.

## 4. Comandos

Los comandos se crearon en la Fase 0. Esta lista es el contrato de la herramienta:

```powershell
# Local
docker compose up -d
docker compose down
docker compose run --rm wpcli wp plugin list
docker compose run --rm wpcli wp theme activate sj-theme

# Dependencias y calidad
npm install
npm run lint:css
npm run lint:js
npm run test:unit
npm run test:e2e
npm run test:a11y
npm run lighthouse
npm run lighthouse:prod

# PDF del manual (Windows)
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$env:TEMP\edge-pdf-sj" --print-to-pdf="brand\SJProline-Manual-de-Marca-v1.0.pdf" "file:///C:/Users/isaca/Desktop/CLIENTES_SJPROLINE/SJ/brand/manual-de-marca-sjproline.html"
```

No ejecutes comandos destructivos (`wp db reset`, borrados de medios, cambios de dominio) sin confirmación explícita y backup.

## 5. Flujo de trabajo

1. Lee `AGENTS.md`, `docs/specs.md` y la fase activa en `docs/plan.md`.
2. Elige una tarea de `docs/tasks.md` y marca `in_progress`.
3. Escribe o actualiza el test que define el comportamiento (TDD híbrido).
4. Implementa lo mínimo que hace pasar el test.
5. Verifica en local con Docker y en 320, 390, 768, 1024 y 1440 px.
6. Ejecuta linters, tests, axe y Lighthouse.
7. Actualiza `docs/tasks.md`, `docs/qa/fase-N.md` y la documentación afectada.
8. Marca `completed` solo si el Definition of Done se cumple de verdad.

## 6. Definition of Done

Una tarea está terminada cuando:

- [ ] Cumple el criterio de aceptación de `docs/specs.md`.
- [ ] Tiene test unitario o E2E, o una justificación escrita de por qué no aplica.
- [ ] Pasa `lint:css`, `lint:js`, `test:unit` y `test:e2e`.
- [ ] Pasa axe sin violaciones críticas ni serias.
- [ ] Lighthouse móvil: rendimiento ≥ 90, accesibilidad ≥ 95, buenas prácticas ≥ 95 y SEO ≥ 95 en producción; en local el SEO queda como aviso por el `noindex` de desarrollo.
- [ ] Funciona sin JS en lo esencial (navegación, contenido, formularios).
- [ ] Funciona con teclado y con `prefers-reduced-motion`.
- [ ] No hay overflow horizontal en 320 px.
- [ ] Las imágenes tienen `alt`, dimensiones y formato optimizado.
- [ ] El texto visible está en español y usa la voz de marca.
- [ ] La documentación afectada está actualizada.
- [ ] No se ha añadido ninguna dependencia no aprobada.

## 7. Mapa de archivos

```
SJ/
├── AGENTS.md
├── GUIA-DEL-TEMA.md
├── brand/
│   ├── manual-de-marca-sjproline.html
│   ├── SJProline-Manual-de-Marca-v1.0.pdf
│   └── assets/
│       ├── logo-sjproline-light.png
│       ├── logo-sjproline-dark.png
│       ├── monogram-sj.png
│       ├── favicon-sjproline.png
│       └── fonts/
├── docs/
│   ├── specs.md
│   ├── plan.md
│   ├── tasks.md
│   ├── tests.md
│   ├── brand.md
│   ├── media.md
│   ├── seo.md
│   ├── inspiracion.md
│   ├── deploy.md
│   ├── guia-editor.md
│   ├── migracion-blog.md
│   ├── proyectos.md
│   ├── redirects.csv
│   ├── qa/
│   └── img/
├── prototype/
│   ├── proyectos.html
│   ├── nosotros.html
│   └── assets/             # SVG ficticios del prototipo de proyectos
└── wp-content/
    └── themes/
        └── sj-theme/
            ├── style.css
            ├── functions.php
            ├── theme.json
            ├── index.php
            ├── front-page.php
            ├── page.php
│             ├── page-generica.php
│             ├── page-nosotros.php
│             ├── page-servicios.php
│             ├── page-proyectos.php   # Maqueta local; Fase 4 real pendiente
             ├── page-contacto.php    # Fase 5 implementada
             ├── page-presupuesto.php # Fase 5 implementada
             ├── page-legal.php        # Plantilla común de páginas legales
            ├── single.php
            ├── archive.php
            ├── category.php
            ├── search.php
            ├── 404.php
            ├── header.php
            ├── footer.php
            ├── inc/
            ├── template-parts/
            ├── assets/
            └── languages/
```

## 8. Convenciones

- **Prefijo PHP:** `sj_` para funciones, `SJ_` para constantes, `sj_` para hooks propios.
- **Text domain:** `sj-theme`.
- **Clases CSS:** prefijo `sj-`; estructura tipo BEM suave (`sj-card`, `sj-card__title`, `sj-card--featured`).
- **Variables CSS:** `--sj-color-*`, `--sj-space-*`, `--sj-font-*`, `--sj-radius-*`, `--sj-shadow-*`.
- **PHP:** PSR-12 + WordPress Coding Standards; escapar siempre en la salida (`esc_html`, `esc_attr`, `esc_url`, `wp_kses_post`); sanitizar en la entrada; nonces y capacidades en formularios y admin.
- **JS:** módulos ES, `defer`, sin jQuery, sin librerías; funciones pequeñas y con nombre.
- **CSS:** mobile-first; sin `!important` salvo utilidades justificadas; sin selectores de ID; sin estilos inline salvo datos dinámicos.
- **HTML:** semántico, un solo `h1` por página, jerarquía de encabezados correcta, landmarks (`header`, `nav`, `main`, `footer`).
- **Imágenes:** `alt` descriptivo, `width`/`height`, `srcset`, `loading="lazy"` salvo hero, formatos WebP/AVIF.
- **Fechas:** `d/m/Y` en la interfaz; ISO 8601 en datos.
- **Nombres de archivo:** minúsculas, guiones, sin acentos ni espacios.
- **Commits:** en español, imperativo, una intención por commit. No commitear sin que lo pida el usuario.

## 9. Modelo de contenido

### Páginas (plantillas del tema)

- `inicio`, `nosotros`, `servicios`, `contacto`, `blog`, `proyectos`, `presupuesto`.
- Legales: `aviso-legal`, `politica-de-privacidad`, `politica-de-cookies`.
- Las páginas públicas usan plantillas propias y, salvo las legales, su contenido lo mantiene desarrollo en el tema.
- Aviso legal, privacidad y cookies comparten `page-legal.php` («Páginas legales»): el título y el contenido de cada página se editan en WordPress y la plantilla aporta la estructura común.
- `page-generica.php` es la plantilla de reserva para páginas simples; `page.php` queda como plantilla por defecto de WordPress.
- Gutenberg se usa para entradas y para el contenido de las páginas legales.

### Entradas

- 93 entradas migradas, mismas URLs `/YYYY/MM/DD/slug/`.
- Categorías: 15, se conservan.
- Etiquetas, autor y comentarios: desactivados; se conserva el usuario autor pero se desactiva y redirige su archivo; las URL de etiquetas y autor redirigen a `/blog/`.
- Plantilla de blog neutra en v1; el usuario decidirá el diseño editorial después.

### Proyectos (CPT privado)

- Post type `proyecto`, no público, sin single ni archivo público.
- La página `/proyectos/` mostrará una rejilla de fichas; cada ficha abrirá un modal.
- `prototype/proyectos.html` explora la interacción con datos ficticios marcados como maqueta; no es contenido real ni está publicada.
- Campos en `inc/proyectos/campos.php`; admin y modal leerán la misma lista.
- Detalle completo en `docs/proyectos.md`.

### Navegación

- Menú principal: HOME · NOSOTROS · SERVICIOS · CONTACTO · PROYECTOS.
- Blog en el footer.
- CTA de cabecera: «Pide presupuesto» → enlace a `/presupuesto/`; modal global previsto en Fase 5.
- No se añade «PRESUPUESTO» al menú principal: el CTA de cabecera da acceso al formulario.

## 10. Formularios y correo

- **Contacto:** nombre, email, teléfono (opcional), asunto, mensaje, acepto privacidad → `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com`, `info@sjproline.com`.
- **Presupuesto:** nombre, empresa, email, teléfono, servicio, presupuesto estimado, plazo, descripción, acepto privacidad → `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com`, `info@sjproline.com`.
- Los destinatarios se editan en `sj_theme_settings` (`contact_emails`, `budget_emails`); todos reciben cada mensaje.
- `Reply-To` con el email del usuario; asunto con prefijo `[Web]`.
- Honeypot + trampa de tiempo + límite de frecuencia; sin captcha externo en v1.
- Sin guardar datos en la base de datos; solo envío por correo.
- SMTP obligatorio en producción (WP Mail SMTP o equivalente).
- Los formularios funcionan sin JS y mejoran con JS.

## 11. SEO

- Yoast SEO gestiona títulos, meta description, canonical, Open Graph y schema.
- El tema no duplica meta tags.
- URLs limpias, sin fechas en páginas; entradas conservan `/YYYY/MM/DD/slug/`.
- 19 redirecciones 301 a `/proyectos/`: 16 fichas de cliente + 3 páginas portfolio.
- Etiquetas y autor → 301 a `/blog/`.
- `robots.txt` correcto: permitir todo lo público, bloquear admin, `sitemap_index.xml`.
- Sitemap XML de Yoast.
- GSC: el jefe del usuario añadirá al usuario como usuario. GA4 no se instala en v1.
- Detalle en `docs/seo.md` y `docs/redirects.csv`.

## 12. Accesibilidad y rendimiento

- WCAG 2.2 AA como mínimo.
- Contraste ≥ 4.5:1 en texto normal y ≥ 3:1 en texto grande.
- Foco visible, navegación por teclado, skip link, `aria-*` correctos.
- `prefers-reduced-motion` respetado.
- Modales con `<dialog>`, foco atrapado de forma nativa, ESC y retorno de foco.
- Sin autoplay con sonido; vídeos con controles.
- Presupuesto de rendimiento: LCP < 2.5 s, CLS < 0.1, INP < 200 ms en móvil.
- Fuentes autoalojadas, `font-display: swap`, precarga de las dos principales.
- JS < 30 KB gzip; CSS crítico < 20 KB gzip; sin librerías externas.

## 13. Seguridad y mantenimiento

- Escapado y sanitización en todo.
- Nonces en formularios y admin; capacidades en acciones.
- Sin acceso directo a archivos PHP (`defined('ABSPATH') || exit`).
- Desactivar edición de archivos y XML-RPC si no se usa.
- Actualizaciones de WordPress, tema y plugins; backups antes de actualizar.
- No commitear credenciales, claves SMTP ni datos de clientes.
- No usar `eval`, `base64_decode` ofuscado ni código remoto.

## 14. Entrega y despliegue

- El agente no tiene acceso al hosting cdmon. Entrega código y instrucciones.
- El usuario sube el tema en ZIP o por FTP/FileZilla.
- Antes de subir: `npm run build` si existe, linters, tests, QA de la fase.
- Después de subir: activar tema, permalinks, menús, páginas, SMTP, tres destinatarios de formularios, Yoast, redirects, robots, sitemap, GSC, backup.
- Detalle en `docs/deploy.md`.

## 15. Cómo trabajar con el usuario

- Responde en español, directo y sin relleno.
- No preguntes lo que ya está decidido en la documentación.
- Si hay una decisión abierta, plantea 2–3 opciones con recomendación y consecuencia.
- No hagas cambios destructivos sin confirmación.
- No commitear ni desplegar sin que lo pida.
- Al terminar una fase, entrega un resumen con: qué se hizo, qué se verificó, qué queda y qué necesita el usuario.

## 16. Documentos que deben mantenerse vivos

| Documento | Cuándo se actualiza |
|---|---|
| `docs/specs.md` | Cambia el alcance o un criterio de aceptación |
| `docs/plan.md` | Cambia una fase, dependencia o hito |
| `docs/tasks.md` | Cada tarea empieza o termina |
| `docs/tests.md` | Se añade o cambia una prueba |
| `docs/brand.md` | Cambia un token, componente o uso de marca |
| `docs/media.md` | Se añade un asset o cambia un tamaño |
| `docs/seo.md` | Cambia una URL, keyword o redirección |
| `docs/proyectos.md` | Cambia el CPT, un campo o el modal |
| `docs/migracion-blog.md` | Cambia el procedimiento de migración |
| `docs/deploy.md` | Cambia el entorno o el proceso de subida |
| `docs/guia-editor.md` | Cambia la forma de editar contenido |
| `docs/qa/fase-N.md` | Se cierra una fase |

## 17. Lo que no se hace

- No se migran las 27 páginas actuales: solo los 93 posts.
- No se recrean las fichas de cliente como páginas públicas.
- No se instala GA4 en v1.
- No se usa ACF ni otro plugin de campos.
- No se usa un page builder.
- No se activan comentarios, etiquetas ni archivos de autor.
- No se inventan testimonios, cifras ni clientes; el prototipo de proyectos usa datos ficticios marcados como maqueta.
- No se usan imágenes de stock genéricas ni recursos de terceros sin licencia.
- No se entrega código sin documentación y sin QA.
