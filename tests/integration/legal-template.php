<?php

$templates = wp_get_theme()->get_page_templates();
if (($templates['page-legal.php'] ?? '') !== 'Páginas legales') {
    WP_CLI::error('La plantilla legal no está disponible en el selector de páginas.');
}

$fixtures = [
    ['Aviso legal de prueba', 'Contenido de aviso de prueba'],
    ['Privacidad de prueba', 'Contenido de privacidad de prueba'],
    ['Cookies de prueba', 'Contenido de cookies de prueba'],
];

$_SERVER['SERVER_NAME'] = 'localhost';

$fixture_index = getenv('SJ_LEGAL_FIXTURE');
if ($fixture_index === false || !ctype_digit($fixture_index) || !isset($fixtures[(int) $fixture_index])) {
    WP_CLI::error('Indica SJ_LEGAL_FIXTURE=0, 1 o 2.');
}

$index = (int) $fixture_index;
[$title, $content] = $fixtures[$index];
global $post, $wp_query;

$post = new WP_Post((object) [
    'ID' => 100000 + $index,
    'post_author' => 1,
    'post_date' => '2026-01-01 00:00:00',
    'post_date_gmt' => '2026-01-01 00:00:00',
    'post_content' => '<!-- wp:heading --><h1>Encabezado duplicado</h1><!-- /wp:heading -->'
        . '<!-- wp:heading --><h2>Información</h2><!-- /wp:heading -->'
        . '<!-- wp:paragraph --><p>' . $content . ' <a href="https://example.com/">Enlace de prueba</a>.</p><!-- /wp:paragraph -->'
        . '<!-- wp:list --><ul><li>Primer punto</li></ul><!-- /wp:list -->'
        . '<!-- wp:heading --><h3>Detalle</h3><!-- /wp:heading -->'
        . '<!-- wp:paragraph --><p>Segundo párrafo</p><!-- /wp:paragraph -->'
        . '<!-- wp:heading --><h2>Contacto</h2><!-- /wp:heading -->'
        . '<!-- wp:paragraph --><p>Correo: <a href="mailto:info@example.com">info@example.com</a>.</p><!-- /wp:paragraph -->',
    'post_title' => $title,
    'post_excerpt' => '',
    'post_status' => 'publish',
    'comment_status' => 'closed',
    'ping_status' => 'closed',
    'post_name' => 'legal-prueba-' . $index,
    'post_type' => 'page',
    'filter' => 'raw',
]);
wp_cache_add($post->ID, $post, 'posts');

$wp_query = new WP_Query();
$wp_query->parse_query();
$wp_query->query_vars['fields'] = 'all';
$wp_query->query_vars['update_post_term_cache'] = false;
$wp_query->query_vars['update_post_meta_cache'] = false;
$wp_query->posts = [$post];
$wp_query->post = $post;
$wp_query->post_count = 1;
$wp_query->is_page = true;
$wp_query->is_singular = true;
$wp_query->queried_object = $post;
$wp_query->queried_object_id = $post->ID;

ob_start();
include get_template_directory() . '/page-legal.php';
$html = ob_get_clean();

$document = new DOMDocument();
libxml_use_internal_errors(true);
$document->loadHTML('<?xml encoding="UTF-8">' . $html);
libxml_clear_errors();
$xpath = new DOMXPath($document);
$headings = $xpath->query('//main//h1');
$body = $xpath->query('//main//article[contains(concat(" ", normalize-space(@class), " "), " sj-page--legal ")]//div[contains(concat(" ", normalize-space(@class), " "), " sj-content ")]');

if ($xpath->query('//main')->length !== 1 || $headings->length !== 1 || trim($headings->item(0)->textContent) !== $title || $body->length !== 1) {
    WP_CLI::error(sprintf('Estructura incorrecta para %s: main=%d, h1=%d, contenido=%d, título=%s', $title, $xpath->query('//main')->length, $headings->length, $body->length, $headings->length ? trim($headings->item(0)->textContent) : '(sin título)'));
}

$items = $xpath->query('.//details[contains(concat(" ", normalize-space(@class), " "), " sj-legal__item ")]', $body->item(0));
$summaries = $xpath->query('.//summary[contains(concat(" ", normalize-space(@class), " "), " sj-legal__summary ")]', $body->item(0));
$section_headings = $xpath->query('.//summary/h2', $body->item(0));

if ($items->length !== 2
    || $summaries->length !== 2
    || $section_headings->length !== 2
    || $xpath->query('.//h1', $body->item(0))->length !== 0
    || $xpath->query('.//details[@open]', $body->item(0))->length !== 1) {
    WP_CLI::error('El acordeón legal no tiene dos secciones, un solo H1 y una sección abierta: ' . $title);
}

if (trim($section_headings->item(0)->textContent) !== 'Información'
    || trim($section_headings->item(1)->textContent) !== 'Contacto') {
    WP_CLI::error('Los H2 del contenido no se han detectado como secciones: ' . $title);
}

if (strpos($body->item(0)->textContent, $content) === false
    || $xpath->query('.//a[@href="https://example.com/"]', $items->item(0))->length !== 1
    || $xpath->query('.//ul/li', $items->item(0))->length !== 1
    || $xpath->query('.//h3', $items->item(0))->length !== 1
    || $xpath->query('.//a[@href="mailto:info@example.com"]', $items->item(1))->length !== 1) {
    WP_CLI::error('El contenido de bloques de la página legal no se ha mostrado correctamente: ' . $title);
}
WP_CLI::success('La plantilla legal muestra el título y los bloques: ' . $title);
