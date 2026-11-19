<?php
defined('ABSPATH') || exit;

add_action('template_redirect', 'sj_redirect_legacy_urls');

function sj_redirect_legacy_urls(): void
{
    if (is_admin() || !is_404()) {
        return;
    }

    $request = isset($_SERVER['REQUEST_URI']) ? wp_unslash($_SERVER['REQUEST_URI']) : '';
    $path = wp_parse_url($request, PHP_URL_PATH);

    if (!is_string($path) || $path === '') {
        return;
    }

    $path = '/' . ltrim($path, '/');
    $redirects = sj_legacy_redirects();

    if (isset($redirects[$path])) {
        wp_safe_redirect(home_url($redirects[$path]), 301);
        exit;
    }

    if (preg_match('#^/tag(/|$)#', $path) || preg_match('#^/author(/|$)#', $path)) {
        wp_safe_redirect(home_url('/blog/'), 301);
        exit;
    }
}

function sj_legacy_redirects(): array
{
    $target = '/proyectos/';
    $paths = [
        '/bicicletas-aljarafe/',
        '/bmfcompetition/',
        '/boutiquemac/',
        '/fraymeliton-2/',
        '/grupo-lima-sorda/',
        '/helvetia-chile/',
        '/lawine/',
        '/lunaria-solutions/',
        '/maramesa/',
        '/mercedes-henares/',
        '/mobilex/',
        '/origensf/',
        '/pena-betica/',
        '/preparojusticia/',
        '/the-bob-cut-lady-2/',
        '/vb-carnicas/',
        '/portfolio/',
        '/portfolio-marketing-digital/',
        '/portfolio-proyectos-web/',
    ];

    $redirects = array_fill_keys($paths, $target);
    $redirects['/inicio/'] = '/';

    return $redirects;
}
