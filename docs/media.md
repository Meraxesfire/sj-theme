# Medios — sjproline.com v1

## Principios

- Imágenes reales y con criterio editorial; nada de stock genérico.
- Formatos modernos con fallback; dimensiones explícitas; `alt` descriptivo.
- Los assets fijos del tema viven en `assets/` y se resuelven con `SJ_THEME_URI` desde `inc/assets.php`.
- Los medios de contenido viven en la Biblioteca de WordPress.
- Los medios de los proyectos se suben desde la ficha del CPT.

## Assets fijos del tema

| Asset | Archivo | Uso |
|---|---|---|
| Logo claro | `brand/assets/logo-sjproline-dark.png` | Sobre fondo oscuro; también en el título de la intro |
| Logo azul | `brand/assets/logo-sjproline-light.png` | Sobre fondo claro |
| Logo contraste claro | `brand/assets/logo contraste claro.png` | Cabecera sobre fondo oscuro; copia del tema `assets/img/logo-contraste-claro.png` |
| Logo contraste oscuro | `brand/assets/logo contraste oscuropng` | Cabecera sobre fondo claro; copia PNG del tema `assets/img/logo-contraste-oscuro.png`. Pendiente renombrar la fuente a `logo-contraste-oscuro.png` |
| Monograma | `brand/assets/monogram-sj.png` | Favicon, avatares, piezas pequeñas |
| Favicon | `brand/assets/favicon-sjproline.png` | `site_icon` |
| Clash Display | `brand/assets/fonts/clash-display-normal-*.woff2` | Titulares |
| Satoshi | `brand/assets/fonts/satoshi-normal-*.woff2` | Texto |
| JetBrains Mono | `brand/assets/fonts/jetbrains-mono-normal-*.ttf` | Etiquetas |
| Instrument Serif | `brand/assets/fonts/instrument-serif-italic-400.ttf` | Acento editorial |

- Copiados a `wp-content/themes/sj-theme/assets/` en Fase 0.
- Registrar el favicon con `site_icon` o `custom_logo` según corresponda.
- `inc/assets.php` encola estilos y scripts con `SJ_THEME_URI` y versión por `filemtime`; el favicon de respaldo usa `assets/img/favicon-sjproline.png` cuando no hay `site_icon`.
- No se enlazan assets del manual desde la web; se copian al tema.
- La cabecera usa las dos copias fijas de contraste, no el logo personalizado de WordPress. El cambio entre ellas comparte la detección de zonas de la navegación.
- El CTA final usa `assets/img/monogram-sj.png` como monograma decorativo transparente, con dimensiones 623 × 623 y carga diferida. El filtro CSS de `.sj-home-cta__monogram` vuelve blancos tanto el símbolo como su contorno; es independiente del favicon configurado en WordPress.

## Tamaños de imagen

| Nombre | Tamaño | Uso |
|---|---|---|
| `sj-hero` | 1920 × 1080 | Hero de home y landings |
| `sj-hero-mobile` | 960 × 1200 | Hero móvil si se necesita |
| `sj-card` | 800 × 600 | Tarjetas de servicio y blog |
| `sj-thumb` | 480 × 360 | Listados y relacionados |
| `sj-square` | 800 × 800 | Fichas de proyecto |
| `sj-project` | 1200 × 900 | Media del modal |
| `sj-og` | 1200 × 630 | Open Graph por defecto |

- Registrar con `add_image_size()` en `inc/setup.php`.
- Usar `srcset` y `sizes`; no servir la imagen original en listados.
- `loading="lazy"` salvo la imagen del hero; `fetchpriority="high"` en el hero.
- `width` y `height` siempre presentes para evitar CLS.

## Vídeo de portada

| Archivo | Tamaño | Uso |
|---|---|---|
| `assets/video/hero-sjproline.mp4` | 1280 × 720, 10 s, 3,9 MB | Capa inferior de la intro de la home |
| `assets/img/hero-sjproline-poster.webp` | 1280 × 720, 46 KB | Póster de respaldo y fondo con movimiento reducido |

- MP4 H.264, silenciado, en bucle y con `playsinline`; `preload="none"`.
- Va debajo de las cortinas y el título de la intro; sin controles. Es decorativo (`aria-hidden="true"`).
- El vídeo se oscurece con `filter: brightness(0.25)` en `assets/css/home.css`. El filtro no afecta al fondo de respaldo que se muestra cuando el vídeo está oculto.
- El `h1` utiliza `assets/img/logo-sjproline-dark.png` con transparencia y texto alternativo «SJProline». Es una ruta fija e independiente de los logos de la cabecera.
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
