# Proyectos — CPT interno, campos, rejilla y modal

> **Estado:** implementado en el tema y cargado en producción. El CPT `proyecto` es interno y privado: no crea URLs públicas ni se expone en REST. El usuario confirmó el 20/12/2026 que el sistema de subida está instaurado, todos los proyectos están subidos y hay 4 páginas publicadas en `/proyectos/`.

> **Origen de los datos:** `Informe de Revisión de Snippets de SEO.xlsx`, hoja `Subir a SJproline` (dominio en columna A, título de la URL de Proyectos en B). La migración la hace desarrollo; los editores gestionan el contenido en wp-admin.

> **Prototipo histórico:** `prototype/proyectos.html` y la maqueta anterior usaban cinco nombres ficticios marcados como «Maqueta». Ya no son la fuente de datos: `inc/proyectos-demo.php` sigue en disco pero no se incluye desde `functions.php`.

## Objetivo

Mostrar los trabajos reales de SJProline sin crear páginas públicas por cliente. Cada proyecto se gestiona como un CPT privado y se muestra en `/proyectos/` como una lista paginada; al abrir una ficha se muestran tres diapositivas: portada, punto de partida y resultado.

## Decisión de arquitectura

- Post type: `proyecto`, definido en `inc/proyectos/cpt.php`.
- Privado: `public => false`, `publicly_queryable => false`, `show_in_rest => false`, `has_archive => false`, `rewrite => false`, `query_var => false`, `exclude_from_search => true`.
- Administrable: `show_ui => true`, `show_in_menu => true`, `menu_position => 20`, `menu_icon => dashicons-portfolio`.
- Soporta: `title`, `thumbnail`, `page-attributes` (para `menu_order`) y `revisions`. Sin editor de contenido.
- Sin single público ni archivo público; la única vista es `/proyectos/` (`page-proyectos.php`).
- Sin ACF ni plugins de campos: el admin y el front usan las mismas funciones del tema.

## Campos

No hay una lista configurable ni `inc/proyectos/campos.php`. Los campos reales son fijos y viven en `inc/proyectos/admin.php` y `inc/proyectos/render.php`:

| Campo | Meta key / origen | Tipo | Uso |
|---|---|---|---|
| Título | `post_title` | texto | Nombre del proyecto y título de la diapositiva 1 |
| Imagen de portada | `_thumbnail_id` | imagen destacada | Diapositiva 1 y miniatura de la lista |
| Orden | `menu_order` | entero | Ordenación de la lista (menor primero) |
| Texto del punto de partida | `_sj_slide2_text` | textarea | Diapositiva 2 |
| Imagen del punto de partida | `_sj_slide2_image` | ID de adjunto | Diapositiva 2 |
| Texto del resultado | `_sj_slide3_text` | textarea | Diapositiva 3 |
| Imagen del resultado | `_sj_slide3_image` | ID de adjunto | Diapositiva 3 |

- Metadatos registrados con `register_post_meta('proyecto', ...)`, `single => true`, `show_in_rest => false` y `sanitize_callback` (`sanitize_textarea_field` / `absint`).
- Nonce del meta box: `sj_proyecto_meta`; guardado en `save_post_proyecto` con `current_user_can('edit_post', $post_id)`.
- `wp_enqueue_media()` solo en las pantallas del CPT; los botones «Elegir imagen» / «Quitar imagen» guardan IDs de adjunto.
- Columnas del listado: imagen, título, orden y fecha; ordenables por `menu_order`.
- No hay ajustes para activar/desactivar campos: los siete campos son obligatorios para el contenido completo.

## Datos y render

Archivo: `inc/proyectos/render.php`.

- `sj_proyectos_get_items()` consulta `WP_Query` con `post_type => proyecto`, `post_status => publish`, `posts_per_page => 6`, `paged => $sj_page`, `orderby => menu_order title`, `order => ASC`.
- Si no hay proyectos publicados, devuelve `[]`: no hay fallback a datos de maqueta.
- `sj_proyectos_normalize_item()` convierte cada `WP_Post` a un array con `id`, `title`, `thumbnail`, `permalinks` vacíos, `slides[1..3]` con `text` e `image`.
- `sj_proyectos_image_fallback()` devuelve `SJ_THEME_URI . '/assets/img/proyecto-placeholder.png'` cuando falta una imagen.
- La paginación calcula el total con un `WP_Query` ligero y muestra el paginador solo si hay más de una página. El parámetro es `?proyectos_pagina=N` (no el `paged` de WordPress, para no colisionar con la paginación del blog).
- Con 24 proyectos hay 4 páginas de 6; el paginador muestra Anterior / números / Siguiente, con `aria-current="page"` en la actual y estilo desactivado en los extremos.

## Rejilla y modal

- La página `/proyectos/` mantiene el hero tipográfico «Pensar. Crear. Conectar.», la nota «Del criterio a la prueba. Cinco trabajos de maqueta.» y el relevo sticky con parallax. La lista asciende sobre el hero con foco por scroll y el manifiesto se desvanece; con `prefers-reduced-motion` todo queda quieto y visible.
- La lista muestra las fichas de los proyectos publicados, ordenadas por `menu_order` y título. Cada ficha incluye título, miniatura y enlace/botón que abre el modal.
- El modal es un `<dialog>` nativo con tres diapositivas:
  1. **Portada:** imagen destacada y título del proyecto.
  2. **Punto de partida:** texto de `_sj_slide2_text` e imagen de `_sj_slide2_image`.
  3. **El resultado:** texto de `_sj_slide3_text` e imagen de `_sj_slide3_image`.
- Navegación con flechas, teclado y rueda vertical; transición suave salvo con movimiento reducido. Contador anunciado solo a lectores de pantalla; cierre con aspa azul sin círculo, sin líneas decorativas ni etiquetas duplicadas.
- Sin JS, cada ficha renderiza el contenido de las tres diapositivas en un panel visible; el botón de apertura no deja la información inaccesible.
- Estilos en `assets/css/proyectos.css`; comportamiento en `assets/js/proyectos.js`.

## Flujo de datos

1. El editor crea un `proyecto`, escribe el título, sube la imagen de portada y rellena los textos/imágenes de las dos diapositivas restantes.
2. Guarda con nonce `sj_proyecto_meta`; `save_post_proyecto` sanitiza y guarda los meta.
3. `/proyectos/` consulta los publicados, aplica `menu_order` y pagina de 6 en 6.
4. `sj_proyectos_normalize_item()` prepara los datos para la rejilla y para el modal.
5. La rejilla y el modal usan el mismo array normalizado; no hay lógica duplicada.

## Guías y QA

- Guía para editores: `wp-content/themes/sj-theme/GUIA-USUARIO.md` y `docs/guia-editor.md` → «Proyectos».
- Checklist: `docs/qa/fase-4.md`. El usuario confirmó la carga en producción; queda el QA visual final en `sjproline.com`.
- `php -l` pasa en todos los archivos PHP tocados; `lint:js` y `stylelint` pasan en los archivos del tema modificados.
- Sin ACF, sin page builders, sin URLs públicas de clientes y sin datos ficticios en la web.
