<?php
defined('ABSPATH') || exit;

function sj_primary_menu(string $menu_class = 'sj-menu'): void
{
    wp_nav_menu([
        'theme_location' => 'primary',
        'container' => false,
        'menu_class' => $menu_class,
        'fallback_cb' => 'sj_primary_menu_fallback',
        'depth' => 1,
    ]);
}

function sj_primary_menu_fallback(array $args = []): void
{
    $items = [
        ['label' => __('Home', 'sj-theme'), 'url' => home_url('/')],
        ['label' => __('Nosotros', 'sj-theme'), 'url' => home_url('/nosotros/')],
        ['label' => __('Servicios', 'sj-theme'), 'url' => home_url('/servicios/')],
        ['label' => __('Contacto', 'sj-theme'), 'url' => home_url('/contacto/')],
        ['label' => __('Proyectos', 'sj-theme'), 'url' => home_url('/proyectos/')],
    ];

    $class = $args['menu_class'] ?? 'sj-menu';

    echo '<ul class="' . esc_attr($class) . '">';
    foreach ($items as $item) {
        echo '<li><a href="' . esc_url($item['url']) . '">' . esc_html($item['label']) . '</a></li>';
    }
    echo '</ul>';
}

function sj_footer_menu(): void
{
    wp_nav_menu([
        'theme_location' => 'footer',
        'container' => false,
        'menu_class' => 'sj-footer__menu',
        'fallback_cb' => 'sj_footer_menu_fallback',
        'depth' => 1,
    ]);
}

function sj_footer_menu_fallback(array $args = []): void
{
    $items = [
        ['label' => __('Blog', 'sj-theme'), 'url' => home_url('/blog/')],
        ['label' => __('Servicios', 'sj-theme'), 'url' => home_url('/servicios/')],
        ['label' => __('Aviso legal', 'sj-theme'), 'url' => home_url('/aviso-legal/')],
        ['label' => __('Privacidad', 'sj-theme'), 'url' => home_url('/politica-de-privacidad/')],
        ['label' => __('Cookies', 'sj-theme'), 'url' => home_url('/politica-de-cookies/')],
    ];

    $class = $args['menu_class'] ?? 'sj-footer__menu';

    echo '<ul class="' . esc_attr($class) . '">';
    foreach ($items as $item) {
        echo '<li><a href="' . esc_url($item['url']) . '">' . esc_html($item['label']) . '</a></li>';
    }
    echo '</ul>';
}
