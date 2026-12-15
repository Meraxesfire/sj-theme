# Proyectos — CPT, campos, rejilla y modal

> **Estado:** especificación de Fase 4. El CPT, los campos y los datos reales siguen pendientes; `/proyectos/` solo tiene una maqueta local con datos ficticios en el tema. No se publica ni se trata como contenido definitivo.

> **Prototipo 25/11/2026:** `prototype/proyectos.html` explora la interacción con una lista con foco por scroll, una imagen entre el título activo y el resto, y un modal horizontal con cuatro slides. Usa cinco SVG ficticios (`prototype/assets/proyecto-demo-01.svg` … `-05.svg`) y nombres de maqueta (`Norte`, `Lumen`, `Marea`, `Ámbar`, `Órbita`), marcados como «Datos ficticios de maqueta». No es contenido real ni sustituye los campos, la rejilla ni el modal definitivos.

> **Maqueta local 25/11/2026:** `page-proyectos.php`, `inc/proyectos-demo.php`, `template-parts/proyectos/`, `assets/css/proyectos.css`, `assets/js/proyectos.js` y `assets/img/proyectos/` llevan la misma interacción al tema con los cinco nombres ficticios marcados como «Maqueta». No registran CPT, no publican URLs de cliente y no deben subirse como proyectos definitivos.

> **Avance 26/11/2026:** la maqueta del tema incorpora el rail Inicio/Lista/Contacto y un CTA naranja discreto hacia `/contacto/`. La sección de lista usa fondo hueso, texto oscuro y acentos azules; la imagen activa se atenúa detrás del texto. Las anclas son `#proyectos-inicio`, `#proyectos-lista` y `#proyectos-contacto`; el cierre se ajusta al viewport para permitir que el último nombre alcance el centro sin ocupar un viewport completo. El prototipo HTML no incluye necesariamente estos cambios.

> **Avance 30/11/2026:** el hero de `/proyectos/` usa el `h1` «Pensar. Crear. Conectar.», la nota «Del criterio a la prueba. Cinco trabajos de maqueta.» y la etiqueta «Datos ficticios de maqueta». Es un manifiesto tipográfico: tres palabras se revelan con `clip-path` y siguen al puntero con `--sj-pointer-x`, sin conector, nodos ni miniaturas. El hero queda fijado y la lista asciende sobre él con un relevo sticky y parallax; el manifiesto se desvanece y desplaza según `--sj-proyectos-exit`, calculado con la posición de `#proyectos-lista`. Sin JS y con movimiento reducido quedan completas y quietas, con el hero estático y visible. Los nombres de la maqueta en el tema son Tekipo, Luzya, Palmaclinic, Ámbar y Órbita; el prototipo HTML conserva los suyos propios.

## Objetivo

Mostrar los trabajos reales de SJProline sin crear páginas públicas por cliente. Cada proyecto es una ficha privada que se muestra en `/proyectos/` como una rejilla de imágenes/botones; al pulsar, se abre un modal con la información y los resultados.

## Decisión de arquitectura

- Post type: `proyecto`.
- Privado: `public => false`, `publicly_queryable => false`, `has_archive => false`, `rewrite => false`, `query_var => false`, `exclude_from_search => true`.
- Administrable: `show_ui => true`, `show_in_menu => true`, `show_in_rest => true`.
- Soporta: `title`, `thumbnail`, `revisions`. Sin editor de contenido; la necesidad va en un campo propio.
- No hay single público ni archivo público.
- La única vista es `/proyectos/` (página con plantilla `page-proyectos.php`).

## Registro del CPT

Archivo: `inc/proyectos/cpt.php`.

```php
register_post_type('proyecto', [
    'labels' => [
        'name' => 'Proyectos',
        'singular_name' => 'Proyecto',
        'menu_name' => 'Proyectos',
        'add_new' => 'Añadir proyecto',
        'add_new_item' => 'Añadir proyecto',
        'edit_item' => 'Editar proyecto',
        'new_item' => 'Nuevo proyecto',
        'view_item' => 'Ver proyecto',
        'search_items' => 'Buscar proyectos',
        'not_found' => 'No hay proyectos',
        'not_found_in_trash' => 'No hay proyectos en la papelera',
    ],
    'public' => false,
    'publicly_queryable' => false,
    'show_ui' => true,
    'show_in_menu' => true,
    'show_in_rest' => true,
    'has_archive' => false,
    'rewrite' => false,
    'query_var' => false,
    'exclude_from_search' => true,
    'capability_type' => 'post',
    'map_meta_cap' => true,
    'supports' => ['title', 'thumbnail', 'revisions'],
    'menu_icon' => 'dashicons-portfolio',
    'menu_position' => 20,
]);
```

## Campos

Archivo único: `inc/proyectos/campos.php`. Admin, guardado, REST, rejilla y modal leen esta misma lista. No se duplican definiciones.

### Lista aprobada

| Key | Etiqueta | Tipo | Obligatorio | Opcional | Default | Notas |
|---|---|---|---|---|---|---|
| `sector` | Sector | text | sí | no | — | Aparece en la ficha |
| `year` | Año | number | no | sí | — | 2000–2100 |
| `services` | Servicios | text | no | sí | — | Separados por comas |
| `need` | Qué necesitaba | textarea | sí | no | — | Párrafo del modal |
| `media_id` | Media del modal | media | sí | no | 0 | Imagen o vídeo |
| `logo_id` | Logo del cliente | image | no | sí | 0 | PNG/WebP con transparencia |
| `metric_main_label` | Métrica principal | text | sí | no | — | Ej. «Conversiones» |
| `metric_main_value` | Valor principal | text | sí | no | — | Ej. «+148 %» |
| `metric_secondary_label` | Métrica secundaria | text | no | sí | — | Ej. «Coste por lead» |
| `metric_secondary_value` | Valor secundario | text | no | sí | — | Ej. «−32 %» |
| `chart_type` | Tipo de gráfico | select | sí | no | `numero` | `numero`, `barras`, `linea`, `donut` |
| `external_url` | Enlace externo | url | no | sí | — | Opcional; se abre en pestaña nueva |
| `order` | Orden | number | sí | no | 0 | Menor primero |

- La clave de esta tabla es el identificador de configuración; la meta key persistida es `_sj_<clave>` (por ejemplo, `sector` → `_sj_sector`). La imagen destacada usa `_thumbnail_id`.
- La imagen destacada (`thumbnail`) es la imagen de la ficha en la rejilla; no es un campo de la lista.
- `media_id` es la media del modal; si está vacío, se usa la imagen destacada como fallback.
- Los campos opcionales se pueden activar/desactivar desde la página de ajustes del tema.
- Los campos obligatorios no se pueden desactivar.

### Estructura de configuración

```php
return [
    'sector' => [
        'label' => 'Sector',
        'type' => 'text',
        'required' => true,
        'optional' => false,
        'default' => '',
        'description' => 'Sector del cliente.',
        'sanitize' => 'sanitize_text_field',
    ],
    'year' => [
        'label' => 'Año',
        'type' => 'number',
        'required' => false,
        'optional' => true,
        'default_enabled' => true,
        'default' => '',
        'min' => 2000,
        'max' => 2100,
        'sanitize' => 'absint',
    ],
    'services' => [
        'label' => 'Servicios',
        'type' => 'text',
        'required' => false,
        'optional' => true,
        'default_enabled' => true,
        'default' => '',
        'description' => 'Lista separada por comas.',
        'sanitize' => 'sanitize_text_field',
    ],
    'need' => [
        'label' => 'Qué necesitaba',
        'type' => 'textarea',
        'required' => true,
        'optional' => false,
        'default' => '',
        'sanitize' => 'sanitize_textarea_field',
    ],
    'media_id' => [
        'label' => 'Media del modal',
        'type' => 'media',
        'required' => true,
        'optional' => false,
        'default' => 0,
        'mime' => ['image', 'video'],
        'sanitize' => 'absint',
    ],
    'logo_id' => [
        'label' => 'Logo del cliente',
        'type' => 'image',
        'required' => false,
        'optional' => true,
        'default_enabled' => true,
        'default' => 0,
        'mime' => ['image'],
        'sanitize' => 'absint',
    ],
    'metric_main_label' => [
        'label' => 'Métrica principal',
        'type' => 'text',
        'required' => true,
        'optional' => false,
        'default' => '',
        'sanitize' => 'sanitize_text_field',
    ],
    'metric_main_value' => [
        'label' => 'Valor principal',
        'type' => 'text',
        'required' => true,
        'optional' => false,
        'default' => '',
        'description' => 'Puede incluir % o unidades.',
        'sanitize' => 'sanitize_text_field',
    ],
    'metric_secondary_label' => [
        'label' => 'Métrica secundaria',
        'type' => 'text',
        'required' => false,
        'optional' => true,
        'default_enabled' => true,
        'default' => '',
        'sanitize' => 'sanitize_text_field',
    ],
    'metric_secondary_value' => [
        'label' => 'Valor secundario',
        'type' => 'text',
        'required' => false,
        'optional' => true,
        'default_enabled' => true,
        'default' => '',
        'sanitize' => 'sanitize_text_field',
    ],
    'chart_type' => [
        'label' => 'Tipo de gráfico',
        'type' => 'select',
        'required' => true,
        'optional' => false,
        'default' => 'numero',
        'choices' => [
            'numero' => 'Número grande',
            'barras' => 'Barras',
            'linea' => 'Línea',
            'donut' => 'Donut',
        ],
        'sanitize' => 'sanitize_key',
    ],
    'external_url' => [
        'label' => 'Enlace externo',
        'type' => 'url',
        'required' => false,
        'optional' => true,
        'default_enabled' => false,
        'default' => '',
        'sanitize' => 'esc_url_raw',
    ],
    'order' => [
        'label' => 'Orden',
        'type' => 'number',
        'required' => true,
        'optional' => false,
        'default' => 0,
        'sanitize' => 'absint',
    ],
];
```

- `apply_filters('sj_project_fields', $fields)` permite ampliar sin tocar el núcleo.
- Cada campo tiene `key`, `label`, `type`, `required`, `optional`, `default`, `sanitize` y, si aplica, `choices`, `min`, `max`, `mime`, `description`, `default_enabled`.

## Meta y REST

Archivo: `inc/proyectos/meta.php`.

- Registrar cada campo con `register_post_meta('proyecto', $key, [...])`.
- `single => true`, `show_in_rest => true`, `type => 'string'|'integer'`, `sanitize_callback`, `auth_callback`.
- `media_id`, `logo_id` y `order` son enteros.
- El resto son strings.
- `auth_callback`: `current_user_can('edit_post', $post_id)`.
- No registrar la imagen destacada; es nativa.

## Admin

Archivo: `inc/proyectos/admin.php`.

- Meta box «Datos del proyecto» generado desde `campos.php`.
- Nonce `sj_proyectos_nonce` y verificación de capacidad.
- Campos de texto, textarea, número, select, URL y media.
- Media: botón «Seleccionar», preview, input oculto con el ID, botón «Quitar».
- `wp_enqueue_media()` solo en las pantallas del CPT.
- Guardado:
  - Ignorar autosave y revisiones.
  - Verificar nonce y `current_user_can('edit_post', $post_id)`.
  - Sanitizar cada campo con su callback.
  - Guardar `order` como entero (0 si está vacío).
  - Validar `chart_type` contra `choices`.
  - Validar `media_id`/`logo_id` como adjuntos existentes y con el MIME permitido.
  - Si falta un campo obligatorio, guardar lo válido y mostrar un aviso de admin.
- Columna en el listado: orden, sector, año y si tiene media.
- Ordenar el listado por `order` si es posible.

## Ajustes de campos opcionales

Archivo: `inc/proyectos/settings.php`.

- Submenú en `edit.php?post_type=proyecto`: «Ajustes».
- Opción `sj_proyectos_settings`.
- Checkboxes para los campos opcionales: `year`, `services`, `logo_id`, `metric_secondary_label`, `metric_secondary_value`, `external_url`.
- `default_enabled` define el estado inicial.
- Guardar con `manage_options`, nonce y sanitización.
- Función `sj_project_field_enabled($key)`:
  - Si el campo no es opcional, devuelve `true`.
  - Si es opcional, lee la opción y usa `default_enabled` como fallback.
- El admin y el modal usan esta función; si un campo está desactivado, no se muestra ni se renderiza.

## Datos y render

Archivo: `inc/proyectos/render.php`.

### `sj_get_projects()`

```php
$query = new WP_Query([
    'post_type' => 'proyecto',
    'post_status' => 'publish',
    'posts_per_page' => -1,
    'meta_key' => 'order',
    'orderby' => 'meta_value_num',
    'order' => 'ASC',
    'no_found_rows' => true,
]);
```

- Si un proyecto no tiene `order`, se guarda 0 al publicar.
- Fallback de orden: título ascendente.

### `sj_get_project_data($post_id)`

Devuelve un array normalizado:

```php
[
    'id' => 123,
    'title' => 'Cliente',
    'sector' => 'Moda',
    'year' => 2025,
    'services' => ['SEO', 'Desarrollo web/app'],
    'need' => 'Texto...',
    'media' => [
        'id' => 456,
        'url' => 'https://...',
        'mime' => 'image/webp',
        'alt' => '...',
        'width' => 1200,
        'height' => 900,
    ],
    'logo' => ['id' => 789, 'url' => '...', 'alt' => 'Logo de Cliente'],
    'metric_main' => ['label' => 'Conversiones', 'value' => '+148 %'],
    'metric_secondary' => ['label' => 'Coste por lead', 'value' => '−32 %'],
    'chart_type' => 'barras',
    'external_url' => 'https://cliente.com',
    'order' => 10,
    'thumbnail' => ['id' => 101, 'url' => '...', 'alt' => '...'],
]
```

- `services` se separa por comas, se recorta y se eliminan duplicados.
- `media` usa `media_id`; si está vacío, usa la imagen destacada.
- `logo` y `external_url` solo si están activos y tienen valor.
- `need` se guarda como texto plano y se renderiza con `wpautop(esc_html($need))`.

### `sj_render_project_grid()`

- Si no hay proyectos, muestra un mensaje vacío.
- Cada ficha:
  - `<button class="sj-project-card" data-sj-modal="sj-project-{id}" aria-haspopup="dialog" aria-controls="sj-project-{id}">`
  - Imagen destacada con `wp_get_attachment_image()` y `sizes`.
  - Título del cliente.
  - Sector y año si están activos.
  - Sin enlaces anidados.
- La ficha tiene un `:target` fallback para no-JS (ver abajo).

### `sj_render_project_modals()`

- Un `<dialog>` por proyecto publicado.
- `id="sj-project-{id}"`, `aria-labelledby="sj-project-{id}-title"`.
- Contenido:
  - Cabecera con título, sector/año y botón de cierre.
  - Necesidad.
  - Media (imagen o vídeo).
  - Gráfico de resultados.
  - Logo opcional.
  - Enlace externo opcional.
- El modal se renderiza solo en `/proyectos/`, no en el footer global.

### Fallback sin JS

- La ficha es un `<button>`; sin JS no abre el modal.
- Para que el contenido sea accesible sin JS, cada proyecto tiene un panel `<section id="sj-project-panel-{id}" class="sj-project-panel">` con el mismo contenido, oculto por defecto y visible con `:target`.
- La ficha incluye un enlace visible «Ver ficha» a `#sj-project-panel-{id}` para el fallback.
- Con JS, el botón abre el `<dialog>` y el enlace del fallback se oculta o se intercepta.
- Los paneles usan el mismo render que el modal para no duplicar lógica.
- El `<dialog>` usa `id="sj-project-{id}"`; el panel usa `id="sj-project-panel-{id}"`. No se comparten IDs.

## Gráficos

Archivo: `inc/proyectos/charts.php` o funciones en `render.php`.

### `numero`

- Valor principal grande.
- Etiqueta debajo.
- Métrica secundaria opcional al lado.

### `barras`

- Dos barras horizontales.
- Valores numéricos extraídos de `metric_main_value` y `metric_secondary_value`.
- Normalización al máximo de los dos.
- Si un valor no es numérico, fallback a `numero`.
- Texto y valores visibles en HTML; barras decorativas.

### `linea`

- Dos puntos: principal y secundario.
- SVG con una línea y dos círculos.
- Solo si ambos valores son numéricos y comparables; si no, fallback a `numero`.
- Texto y valores visibles en HTML; SVG `aria-hidden="true"`.

### `donut`

- Valor principal como porcentaje 0–100.
- SVG con `stroke-dasharray`.
- Si el valor no es numérico o está fuera de rango, se limita o se hace fallback a `numero`.
- Texto y valores visibles en HTML; SVG `aria-hidden="true"`.

### Reglas

- Sin librerías de gráficos.
- Sin imágenes de gráficos.
- Colores: azul para el principal, coral para el secundario si aporta.
- Contraste y texto alternativo siempre.
- Los valores con `%`, `€`, `+`, `−` se muestran tal cual; el parser numérico ignora símbolos.

## Rejilla y modal

La maqueta local usa una lista, no la rejilla definitiva descrita a continuación. Sus modales tienen cuatro diapositivas, tarjeta oscura translúcida sin borde ni radio, aspa de cierre azul sin círculo, título y flechas alineados, sin líneas, nota final ni contador visible; el contador se anuncia a lectores de pantalla. Se navega con flechas, teclado o rueda vertical, con transición suave salvo si se prefiere movimiento reducido. El modal se compacta para evitar scroll vertical en tamaños habituales. Si excepcionalmente el contenido desborda, la rueda desplaza primero el modal hasta el límite en esa dirección y después cambia de diapositiva. El cierre y el retorno de foco se conservan.

La anchura y posición de la imagen activa se ajustan en `.sj-proyectos__image` en `assets/css/proyectos.css`, incluidas sus reglas móviles. La imagen se extiende hacia la izquierda para cubrir más texto sin desplazar su extremo derecho; `background-size: cover` puede cambiar su recorte.

- Rejilla: `display:grid; grid-template-columns:repeat(3,1fr)` en 1440, 2 en 768, 1 en 390.
- Gap: 24 px escritorio, 16 px móvil.
- Ficha: imagen 4:3 o 1:1, overlay con título y sector/año.
- Hover: borde azul y elevación sutil; sin desplazamientos bruscos.
- Modal: `<dialog>` nativo, ancho máximo 960 px, `max-height: 90vh`, scroll interno.
- Cierre: botón, ESC, clic en el backdrop.
- Foco: `showModal()` lo atrapa; al cerrar, vuelve al botón que lo abrió.
- `body`/`html` con clase `sj-modal-open` para bloquear scroll.
- En móvil: modal a pantalla casi completa, cierre visible y contenido scrolleable.
- Sin autoplay; vídeos con `controls` y `playsinline`.

## Flujo de datos

1. El editor crea un `proyecto`, rellena los campos y la imagen destacada.
2. Al guardar, se sanitizan y guardan los meta.
3. `/proyectos/` consulta los publicados y los ordena por `order`.
4. `sj_get_project_data()` normaliza los datos.
5. La rejilla renderiza las fichas.
6. Los modales se renderizan con los mismos datos.
7. JS abre/cierra el `<dialog>`; sin JS, el panel `:target` muestra la ficha.

## Ejemplo de ficha

```php
[
    'title' => 'Cliente Ejemplo',
    'sector' => 'Moda',
    'year' => 2025,
    'services' => ['SEO', 'Desarrollo web/app'],
    'need' => 'Necesitaban una tienda rápida y una marca coherente.',
    'metric_main' => ['label' => 'Conversiones', 'value' => '+148 %'],
    'metric_secondary' => ['label' => 'Coste por lead', 'value' => '−32 %'],
    'chart_type' => 'barras',
    'external_url' => 'https://cliente.example',
    'order' => 10,
]
```

## Tests

- Unitarios: lista de campos, sanitización, `sj_project_field_enabled()`, `sj_get_chart_data()`.
- Integración: registro del CPT, guardado de meta, consulta ordenada, REST autenticado.
- E2E: crear/editar/publicar, rejilla, modal, ESC, foco, fallback sin JS, ajustes de campos.
- Accesibilidad: axe en `/proyectos/`, teclado y lector de pantalla básico.

## Lo que no se hace

- No se usa ACF ni otro plugin de campos.
- No se crean singles ni archivos públicos de `proyecto`.
- No se enlazan URLs públicas de clientes desde el sitio; el enlace externo es opcional y apunta fuera.
- No se suben gráficos como imágenes; se renderizan con HTML/CSS/SVG.
- No se inventan métricas ni resultados.
