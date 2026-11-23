<?php
defined('ABSPATH') || exit;

function sj_imagenes(): array
{
    return [
        'logo_contraste_claro' => 6695,
        'logo_contraste_oscuro' => 6696,
        'logo_principal' => 6697,
        'logo_light' => 6698,
        'monograma' => 6699,
        'favicon' => 6693,
        'hero_video' => 6700,
        'hero_poster' => 6694,
    ];
}

function sj_imagen_id(string $clave): int
{
    $imagenes = sj_imagenes();

    return isset($imagenes[$clave]) ? (int) $imagenes[$clave] : 0;
}

function sj_media_adjunto_valido(int $id): bool
{
    if ($id <= 0) {
        return false;
    }

    $archivo = get_attached_file($id);

    return is_string($archivo) && $archivo !== '' && is_readable($archivo);
}

function sj_media_ruta(string $clave): string
{
    $rutas = [
        'logo_contraste_claro' => 'assets/img/logo-contraste-claro.png',
        'logo_contraste_oscuro' => 'assets/img/logo-contraste-oscuro.png',
        'logo_principal' => 'assets/img/logo-sjproline-dark.png',
        'logo_light' => 'assets/img/logo-sjproline-light.png',
        'monograma' => 'assets/img/monogram-sj.png',
        'favicon' => 'assets/img/favicon-sjproline.png',
        'hero_video' => 'assets/video/hero-sjproline.mp4',
        'hero_poster' => 'assets/img/hero-sjproline-poster.webp',
    ];

    return $rutas[$clave] ?? '';
}

function sj_media_url(string $clave): string
{
    $id = sj_imagen_id($clave);

    if (sj_media_adjunto_valido($id)) {
        $url = wp_get_attachment_url($id);
        if (is_string($url) && $url !== '') {
            return $url;
        }
    }

    $ruta = sj_media_ruta($clave);

    if ($ruta === '' || !is_readable(SJ_THEME_DIR . '/' . $ruta)) {
        return '';
    }

    return SJ_THEME_URI . '/' . $ruta;
}

function sj_media(string $clave, array $args = []): string
{
    $args = wp_parse_args($args, [
        'size' => 'full',
        'alt' => '',
        'class' => '',
        'width' => 0,
        'height' => 0,
        'loading' => 'lazy',
        'fetchpriority' => '',
        'decoding' => '',
    ]);

    $attr = ['alt' => (string) $args['alt']];

    if ($args['class'] !== '') {
        $attr['class'] = (string) $args['class'];
    }
    if ((int) $args['width'] > 0) {
        $attr['width'] = (int) $args['width'];
    }
    if ((int) $args['height'] > 0) {
        $attr['height'] = (int) $args['height'];
    }
    if ($args['loading'] !== '') {
        $attr['loading'] = (string) $args['loading'];
    }
    if ($args['fetchpriority'] !== '') {
        $attr['fetchpriority'] = (string) $args['fetchpriority'];
    }
    if ($args['decoding'] !== '') {
        $attr['decoding'] = (string) $args['decoding'];
    }

    $id = sj_imagen_id($clave);

    if (sj_media_adjunto_valido($id)) {
        $html = wp_get_attachment_image($id, (string) $args['size'], false, $attr);
        if (is_string($html) && $html !== '') {
            return $html;
        }
    }

    $url = sj_media_url($clave);

    if ($url === '') {
        return '';
    }

    $attr = array_merge(['src' => $url], $attr);
    $html_attr = '';

    foreach ($attr as $name => $value) {
        $escaped = $name === 'src' ? esc_url((string) $value) : esc_attr((string) $value);
        $html_attr .= ' ' . $name . '="' . $escaped . '"';
    }

    return '<img' . $html_attr . '>';
}
