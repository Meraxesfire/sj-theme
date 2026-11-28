# Medios — sjproline.com v1

## Principios

- Imágenes reales y con criterio editorial; nada de stock genérico.
- Formatos modernos con fallback; dimensiones explícitas; `alt` descriptivo.
- Los assets fijos se resuelven por ID desde `inc/media.php`; si el adjunto no existe, se usa el archivo de `assets/` como fallback.
- Los medios de contenido viven en la Biblioteca de WordPress.
- Los medios de los proyectos se suben desde la ficha del CPT.
- La maqueta local usa cinco SVG ficticios en `wp-content/themes/sj-theme/assets/img/proyectos/`; no son contenido real.

## Assets fijos del tema

| Asset | ID | Archivo de respaldo | Uso |
|---|---:|---|---|
| Logo claro | 6697 | `brand/assets/logo-sjproline-dark.png` | Sobre fondo oscuro; también en el título de la intro |
| Logo azul | 6698 | `brand/assets/logo-sjproline-light.png` | Sobre fondo claro |
| Logo contraste claro | 6695 | `brand/assets/logo contraste claro.png` | Cabecera sobre fondo oscuro; copia del tema `assets/img/logo-contraste-claro.png` |
| Logo contraste oscuro | 6696 | `brand/assets/logo contraste oscuropng` | Cabecera sobre fondo claro; copia PNG del tema `assets/img/logo-contraste-oscuro.png`. Pendiente renombrar la fuente a `logo-contraste-oscuro.png` |
| Monograma | 6699 | `brand/assets/monogram-sj.png` | CTA de inicio y cierre del enfoque de Nosotros |
| Favicon | 6693 | `brand/assets/favicon-sjproline.png` | `site_icon` y fallback del tema |

| Tipografía | Archivo | Uso |
|---|---|---|
| Clash Display | `brand/assets/fonts/clash-display-normal-*.woff2` | Titulares |
| Satoshi | `brand/assets/fonts/satoshi-normal-*.woff2` | Texto |
| JetBrains Mono | `brand/assets/fonts/jetbrains-mono-normal-*.ttf` | Etiquetas |
| Instrument Serif | `brand/assets/fonts/instrument-serif-italic-400.ttf` | Acento editorial |

- Copiados a `wp-content/themes/sj-theme/assets/` en Fase 0 y subidos a la Biblioteca de WordPress el 23/11/2026.
- `inc/media.php` guarda los IDs, `sj_media()` pinta imágenes y `sj_media_url()` devuelve la URL del adjunto; ambos caen al archivo de `assets/` si el ID no existe o su archivo no es legible.
- El favicon se configura en **Apariencia → Personalizar → Identidad del sitio**; mientras no haya `site_icon`, `inc/assets.php` usa el ID 6693 o su respaldo.
- `inc/assets.php` encola estilos y scripts con `SJ_THEME_URI` y versión por `filemtime`.
- No se enlazan assets del manual desde la web; se copian al tema.
- La cabecera usa los IDs 6695 y 6696, no el logo personalizado de WordPress. El cambio entre ellos comparte la detección de zonas de la navegación.
- El CTA final usa el ID 6699 (respaldo `assets/img/monogram-sj.png`) como monograma decorativo transparente, con dimensiones 623 × 623 y carga diferida. El filtro CSS de `.sj-home-cta__monogram` vuelve blancos tanto el símbolo como su contorno; es independiente del favicon configurado en WordPress.
- El cierre del enfoque de Nosotros reutiliza el ID 6699 (respaldo `monogram-sj.png`), sin assets nuevos, con `alt=""`, `aria-hidden="true"` y `filter: brightness(0)` en `.sj-nosotros__lead-logo` para teñirlo de tinta sobre fondo hueso.
 `.sj-nosotros__lead-cluster` envuelve solo el monograma; las dos líneas que lo acompañan son sendos `span` CSS sin ficheros adicionales, de 2 px en azul profundo con nodo circular de 8 px vía `::after`. La cabecera sigue usando `logo-contraste-oscuro.png`.

## Tamaños de imagen

| Nombre | Tamaño | Uso |
|---|---|---|
| `sj-hero` | 1920 × 1080 | Hero de home y landings |
| `sj-card` | 800 × 600 | Tarjetas de servicio y entradas |
| `sj-thumb` | 400 × 300 | Listados y relacionados |

- Registrados con `add_image_size()` en `inc/setup.php`: `sj-card`, `sj-thumb` y `sj-hero`.
- `sj-hero-mobile`, `sj-square`, `sj-project` y `sj-og` son tamaños previstos todavía no registrados; no usarlos hasta añadirlos en `inc/setup.php`.
- Usar `srcset` y `sizes`; no servir la imagen original en listados.
- `loading="lazy"` salvo la imagen del hero; `fetchpriority="high"` en el hero.
- `width` y `height` siempre presentes para evitar CLS.

## Vídeo de portada

| Asset | ID | Archivo de respaldo | Tamaño | Uso |
|---|---:|---|---|---|
| Vídeo | 6700 | `assets/video/hero-sjproline.mp4` | 1280 × 720, 10 s, 3,9 MB | Capa inferior de la intro de la home |
| Póster | 6694 | `assets/img/hero-sjproline-poster.webp` | 1280 × 720, 46 KB | Póster de respaldo y fondo con movimiento reducido |

- MP4 H.264, silenciado, en bucle y con `playsinline`; `preload="none"`.
- Va debajo de las cortinas y el título de la intro; sin controles. Es decorativo (`aria-hidden="true"`).
- El vídeo se oscurece con `filter: brightness(0.25)` en `assets/css/home.css`. El filtro no afecta al fondo de respaldo que se muestra cuando el vídeo está oculto.
- El `h1` utiliza el ID 6697 (respaldo `assets/img/logo-sjproline-dark.png`) con transparencia y texto alternativo «SJProline». Es independiente de los logos de la cabecera.
- `assets/js/home-intro.js` inicia la reproducción en el primer scroll; sin JS se queda el póster.
- `poster` obligatorio para el primer frame y para navegadores sin reproducción.
- Sin JS: el vídeo se queda estático, sin cortinas ni logo animado.
- `prefers-reduced-motion: reduce`: no se reproduce; se muestra el póster.

## Formatos

- Contenido: WebP o AVIF; fallback JPEG/PNG.
- Logos con transparencia: PNG o WebP con alpha.
- Iconos: SVG inline o archivos SVG sanitizados; sin librerías externas.
- Vídeos: MP4 H.264; WebM opcional; `poster`; `playsinline`; sin autoplay con sonido.
- Controles en vídeos de contenido; el vídeo de portada es decorativo y no los lleva.
- Fuentes: WOFF2 preferido; TTF solo si no hay WOFF2.

## Nombres de archivo

- Minúsculas, guiones, sin acentos ni espacios.
- Descriptivos: `cliente-proyecto-01.webp`, `servicio-seo-hero.webp`.
- Sin `IMG_1234`, sin `final-final`, sin fechas innecesarias.
- Un archivo por uso; no reutilizar nombres ambiguos.

## Texto alternativo

- Describe lo que se ve y su función, no «imagen de».
- Si la imagen es decorativa, `alt=""` y `aria-hidden="true"` cuando corresponda.
- En fichas de proyecto: `alt="{Cliente}: {sector} — {año}"`.
- En logos de cliente: `alt="Logo de {Cliente}"`.
- En gráficos: el texto del gráfico debe estar también en HTML; el SVG es decorativo.

## Medios de proyecto

- **Imagen destacada:** imagen de la ficha en la rejilla; 4:3 o 16:10; `sj-square` o `sj-project`.
- **Media del modal:** imagen o vídeo; 16:9; si es vídeo, con `poster` y controles.
- **Logo del cliente:** opcional; PNG/WebP con transparencia; altura máxima 48 px.
- **Gráfico:** se renderiza en HTML/CSS/SVG con los valores de los campos; no se sube como imagen.
- **Peso:** imagen de ficha < 200 KB; media del modal < 500 KB; vídeo < 5 MB si es posible.

## Biblioteca de WordPress

- La web actual tiene 552 medios; muchos pertenecen a páginas de cliente que se eliminan.
- Antes de borrar: backup completo y auditoría de uso en posts.
- Conservar: imágenes de los 93 posts, logos, favicon, imágenes de proyectos y assets del tema.
- IDs fijos actuales: favicon `6693`, póster `6694`, contraste claro `6695`, contraste oscuro `6696`, wordmark claro `6697`, wordmark azul `6698`, monograma `6699` y vídeo `6700`.
- En local esos IDs no existen: `sj_media()` y `sj_media_url()` caen automáticamente a `assets/`. No hace falta definir nada en `wp-config.php`.
- Si el adjunto existe pero su archivo no es legible, también se usa el respaldo de `assets/` para no servir una imagen rota.
- Eliminar: imágenes de las 16 fichas de cliente y 3 portfolio que no se usen en posts.
- Regenerar miniaturas después de la limpieza.
- No borrar medios sin backup y sin revisar `wp media` o un plugin de medios no utilizados.

## Optimización

- Comprimir antes de subir; objetivo < 200 KB por imagen de contenido.
- Convertir a WebP/AVIF; mantener original solo si aporta.
- Evitar imágenes más anchas de 1920 px salvo hero.
- Usar `wp_get_attachment_image()` con `sizes` correctos.
- Cache y compresión en producción (cdmon).
- No usar imágenes como texto; el texto debe ser HTML.

## Presupuesto de peso

| Recurso | Objetivo |
|---|---|
| Hero | < 300 KB |
| Imagen de tarjeta | < 120 KB |
| Imagen de ficha | < 200 KB |
| Media de modal | < 500 KB |
| Fuentes totales | < 200 KB |
| JS total | < 30 KB gzip |
| CSS crítico | < 20 KB gzip |
