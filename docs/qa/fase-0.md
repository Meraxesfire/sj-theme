# QA - Fase 0: Fundaciones y esqueleto del tema

**Estado:** completada técnicamente, pendiente de revisión del usuario
**Fecha:** 13/11/2026
**Entorno:** local (Docker, `http://localhost:8080`)
**Objetivo:** WordPress local funcionando, `sj-theme` activo y base visual y técnica cerrada.
**Criterio de cierre:** el sitio levanta, el tema se activa sin errores, la base es accesible y responsive, y Lighthouse base está documentado.

## Infraestructura

- [x] `docker compose up -d` levanta WordPress, MariaDB y WP-CLI.
- [x] WordPress se instala en `http://localhost:8080`.
- [x] `sj-theme` aparece en Apariencia > Temas.
- [x] El tema se activa sin errores PHP ni avisos.
- [x] `WP_DEBUG` y `WP_DEBUG_LOG` activos en local.
- [x] MailHog disponible en `http://localhost:8025`.
- [x] `package.json` con linters, Playwright, axe y Lighthouse.
- [x] `npm install` termina sin errores.

## Archivos y base técnica

- [x] `style.css` con cabecera de tema válida.
- [x] `functions.php` carga `inc/` y define constantes.
- [x] `inc/media.php` resuelve ocho medios fijos por ID de biblioteca y cae a `assets/` cuando el adjunto no existe en local.
- [x] Favicon con ID 6693 y respaldo en `assets/img/favicon-sjproline.png`.
- [x] `add_editor_style` apunta a `assets/fonts/fonts.css` y no a una ruta inexistente.
- [x] `theme.json` con paleta, tipografía y espaciado.
- [x] `index.php`, `header.php`, `footer.php`, `404.php` y `search.php` existen.
- [x] Tokens CSS de color, espacio, tipografía, radio y sombra.
- [x] Fuentes autoalojadas con `font-display: swap`.
- [x] Precarga de Clash Display 600 y Satoshi 400.
- [x] Reset, layout, utilidades, botones y formularios base.
- [x] Sin jQuery ni librerías externas.
- [x] CSS y JS con versión por `filemtime`.
- [x] JS con `defer`.

## Navegación y cabecera

- [x] Menú `primary` registrado y asignado (menú «Principal», 5 enlaces; sin «Presupuesto», que queda en el CTA).
- [x] Menú `footer` registrado y asignado (menú «Footer», 4 enlaces).
- [x] Logo y favicon configurados.
- [x] Skip link al contenido; el foco pasa a `<main>`.
- [x] Landmarks `header`, `nav`, `main`, `footer`.
- [x] Un solo `h1` por página.
- [x] Cabecera sticky.
- [x] Estado compacto verificado en Fase 0 con histéresis cerca del umbral. Actualizado en Fase 1: en portada se compacta al terminar la intro de `220vh`; en Nosotros al viewport declarado (`1`), en Servicios al borde superior de `#servicios-lista` cuando desaparece la franja tinta de 64 px, en genéricas/legales a `0,25` y a ≤1024 px también por ancho.
- [x] CTA «Pide presupuesto» visible en cabecera.
- [x] Menú móvil con `aria-expanded`, `aria-controls`, foco atrapado, ESC y retorno de foco.
- [x] Bloqueo de scroll del body con el menú abierto.
- [x] Sin JS: menú como lista y CTA como enlace a `/presupuesto/`.
- [x] `prefers-reduced-motion` respetado.

## Páginas mínimas

- [x] Home mínima renderiza.
- [x] 404 renderiza con enlaces útiles.
- [x] Búsqueda renderiza con estado vacío.
- [x] Página de ajustes del tema existe y guarda opciones.
- [x] `robots.txt` de desarrollo y `noindex` en local.

## Responsive y accesibilidad

- [x] 390 px sin overflow.
- [x] 768 px sin overflow.
- [x] 1440 px sin overflow.
- [x] 320 px sin overflow horizontal.
- [x] Foco visible en todos los interactivos.
- [x] Navegación completa con teclado.
- [x] axe sin violaciones críticas ni serias.
- [x] Contraste AA en textos y controles.

## Rendimiento

- [x] Lighthouse móvil ejecutado en home, 404 y búsqueda.
- [x] Resultado base documentado.
- [x] Sin recursos bloqueantes innecesarios.
- [x] Sin imágenes sin dimensiones.

## Documentación

- [x] `docs/qa/fase-0.md` actualizado.
- [x] `docs/tasks.md` con F0 completadas.
- [x] `GUIA-DEL-TEMA.md` coherente con lo implementado en Fase 0; revisado de nuevo el 19/11/2026 por los cambios de Fase 1.
- [x] `AGENTS.md` revisado el 19/11/2026 para el cierre de Fase 0; estado general corregido el 20/11/2026 tras la auditoría documental de F2-24.

## Registro de pruebas

- `docker compose up -d`: WordPress, MariaDB, WP-CLI y MailHog activos.
- `npx playwright test`: 16/16 pruebas superadas (desktop 1440 e iPhone 13), incluidas las de la intro de la home.
- `npm run lint:css`: sin errores.
- `npm run lint:js`: sin errores.
- PHP lint de los archivos del tema: sin errores.
- axe en home, 404 y búsqueda (390 y 1440): 0 violaciones críticas ni serias.
- Menú móvil: apertura/cierre, `aria-expanded`, foco atrapado, ESC, retorno de foco y bloqueo de scroll verificados.
- Sin JS: menú visible como lista, CTA visible y sin overflow.
- Intro de la home: reveal por scroll, reinicio al volver arriba, logo centrado bajo la cabecera, pista inferior, fallback sin JS y `prefers-reduced-motion` verificados.
- Ajustes del tema: guardado y restauración de opciones verificado en el admin.
- `robots.txt` local: `Disallow: /`; meta `noindex, nofollow` presente.
- Lighthouse móvil:

| Ruta | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---:|---:|---:|---:|
| Home | 95 | 100 | 100 | 58 |
| 404 | 99 | 100 | 96 | 50 |
| Búsqueda | 92 | 100 | 100 | 58 |

**Nota sobre SEO local:** el `noindex` de desarrollo y la ausencia de meta description (Yoast se configura en fases posteriores) impiden alcanzar 95 en local. Es una excepción deliberada: el `robots.txt` bloquea la indexación del entorno local. `npm run lighthouse` deja el SEO como aviso y exige el resto de categorías; `npm run lighthouse:prod` aplica el umbral estricto de SEO contra producción.

**Actualización 14/11/2026:** tras añadir la intro animada de la home (F1-12), Lighthouse móvil local queda en 95/100/100/58, con LCP 2.9 s y FCP 1.1 s. El rendimiento sigue por encima del umbral de 90; el LCP es el siguiente objetivo de optimización cuando se cierre el contenido real de la home.

## Evidencias

- Capturas: `docs/qa/fase-0/home-390.png`, `home-768.png`, `home-1440.png`.
- Intro de portada: `docs/qa/fase-0/intro-start-1440.png`, `intro-end-1440.png`, `intro-end-390.png`.
- JSON de Lighthouse: `.lighthouseci/lhr-*.json`.
- Configuración: `docker-compose.yml`, `lighthouserc.json`, `lighthouserc.prod.json`.
- Tests: `tests/e2e/smoke.spec.js`, `tests/e2e/a11y.spec.js`.
- Medios fijos (23/11/2026): `php -l` en verde en los PHP tocados; selección de `smoke`, `intro`, `home-cta`, `nosotros`, `header-compact` y `a11y` con 77 superadas y 25 omitidas. Suite completa tras el override: 190 pruebas, 146 superadas y 44 omitidas; tras el subrayado naranja y sus correcciones: 192, 147 superadas y 45 omitidas. Siempre con `--workers=2`.

## Firma

- [x] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
