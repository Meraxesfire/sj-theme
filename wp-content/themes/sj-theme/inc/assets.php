<?php
defined('ABSPATH') || exit;

add_action('wp_enqueue_scripts', 'sj_enqueue_assets');

function sj_enqueue_assets(): void
{
    $is_form_page = is_page(['contacto', 'presupuesto']);
    $is_legal_page = is_page_template('page-legal.php');
    $is_blog_view = (is_home() && !is_front_page()) || is_singular('post') || is_category() || is_search();
    $styles = [
        'sj-fonts' => 'assets/fonts/fonts.css',
        'sj-base' => 'assets/css/base.css',
        'sj-layout' => 'assets/css/layout.css',
        'sj-components' => 'assets/css/components.css',
        'sj-header' => 'assets/css/header.css',
        'sj-footer' => 'assets/css/footer.css',
        'sj-utilities' => 'assets/css/utilities.css',
    ];

    if (is_front_page()) {
        $styles['sj-home'] = 'assets/css/home.css';
    }

    if (is_page('nosotros')) {
        $styles['sj-nosotros'] = 'assets/css/nosotros.css';
    }

    if (is_page('servicios')) {
        $styles['sj-servicios'] = 'assets/css/servicios.css';
    }

    if (is_page('proyectos')) {
        $styles['sj-proyectos'] = 'assets/css/proyectos.css';
    }

    if ($is_form_page) {
        $styles['sj-forms'] = 'assets/css/forms.css';
    }

    if ($is_legal_page) {
        $styles['sj-legal'] = 'assets/css/legal.css';
    }

    if ($is_blog_view) {
        $styles['sj-blog'] = 'assets/css/blog.css';
    }

    foreach ($styles as $handle => $path) {
        $file = SJ_THEME_DIR . '/' . $path;
        if (file_exists($file)) {
            wp_enqueue_style($handle, SJ_THEME_URI . '/' . $path, [], (string) filemtime($file));
        }
    }

    if (is_front_page()) {
        $intro_script = SJ_THEME_DIR . '/assets/js/home-intro.js';

        if (file_exists($intro_script)) {
            wp_enqueue_script('sj-home-intro', SJ_THEME_URI . '/assets/js/home-intro.js', [], (string) filemtime($intro_script), true);
            wp_script_add_data('sj-home-intro', 'strategy', 'defer');
        }

        $process_script = SJ_THEME_DIR . '/assets/js/home-process.js';

        if (file_exists($process_script)) {
            wp_enqueue_script('sj-home-process', SJ_THEME_URI . '/assets/js/home-process.js', [], (string) filemtime($process_script), true);
            wp_script_add_data('sj-home-process', 'strategy', 'defer');
        }

        $cta_script = SJ_THEME_DIR . '/assets/js/home-cta.js';
        if (file_exists($cta_script)) {
            wp_enqueue_script('sj-home-cta', SJ_THEME_URI . '/assets/js/home-cta.js', [], (string) filemtime($cta_script), true);
            wp_script_add_data('sj-home-cta', 'strategy', 'defer');
        }
    }

    if (is_page('nosotros')) {
        $nosotros_script = SJ_THEME_DIR . '/assets/js/nosotros.js';
        if (file_exists($nosotros_script)) {
            wp_enqueue_script('sj-nosotros', SJ_THEME_URI . '/assets/js/nosotros.js', [], (string) filemtime($nosotros_script), true);
            wp_script_add_data('sj-nosotros', 'strategy', 'defer');
        }
    }

    if (is_page('servicios')) {
        $servicios_script = SJ_THEME_DIR . '/assets/js/servicios.js';
        if (file_exists($servicios_script)) {
            wp_enqueue_script('sj-servicios', SJ_THEME_URI . '/assets/js/servicios.js', [], (string) filemtime($servicios_script), true);
            wp_script_add_data('sj-servicios', 'strategy', 'defer');
        }
    }

    if (is_page('proyectos')) {
        $proyectos_script = SJ_THEME_DIR . '/assets/js/proyectos.js';
        if (file_exists($proyectos_script)) {
            wp_enqueue_script('sj-proyectos', SJ_THEME_URI . '/assets/js/proyectos.js', [], (string) filemtime($proyectos_script), true);
            wp_script_add_data('sj-proyectos', 'strategy', 'defer');
        }
    }

    if ($is_form_page) {
        $form_script = SJ_THEME_DIR . '/assets/js/forms.js';
        if (file_exists($form_script)) {
            wp_enqueue_script('sj-forms', SJ_THEME_URI . '/assets/js/forms.js', [], (string) filemtime($form_script), true);
            wp_script_add_data('sj-forms', 'strategy', 'defer');
        }
    }

    $script = SJ_THEME_DIR . '/assets/js/header.js';
    if (file_exists($script)) {
        wp_enqueue_script('sj-header', SJ_THEME_URI . '/assets/js/header.js', [], (string) filemtime($script), true);
        wp_script_add_data('sj-header', 'strategy', 'defer');
    }

    $footer_script = SJ_THEME_DIR . '/assets/js/footer.js';
    if (file_exists($footer_script)) {
        wp_enqueue_script('sj-footer', SJ_THEME_URI . '/assets/js/footer.js', [], (string) filemtime($footer_script), true);
        wp_script_add_data('sj-footer', 'strategy', 'defer');
    }

    $click_script = SJ_THEME_DIR . '/assets/js/click-pulse.js';
    if (file_exists($click_script)) {
        wp_enqueue_script('sj-click-pulse', SJ_THEME_URI . '/assets/js/click-pulse.js', [], (string) filemtime($click_script), true);
        wp_script_add_data('sj-click-pulse', 'strategy', 'defer');
    }

}

add_action('wp_head', 'sj_favicon', 5);

function sj_favicon(): void
{
    if (has_site_icon()) {
        return;
    }

    $favicon = sj_media_url('favicon');

    if ($favicon === '') {
        return;
    }

    printf(
        '<link rel="icon" href="%s" type="image/png">' . "\n",
        esc_url($favicon)
    );
    printf(
        '<link rel="apple-touch-icon" href="%s">' . "\n",
        esc_url($favicon)
    );
    echo '<meta name="theme-color" content="#0B0F1A">' . "\n";
}

add_action('wp_head', 'sj_preload_fonts', 1);

function sj_preload_fonts(): void
{
    $fonts = [
        'assets/fonts/clash-display-normal-600.woff2',
        'assets/fonts/satoshi-normal-400.woff2',
    ];

    foreach ($fonts as $font) {
        $file = SJ_THEME_DIR . '/' . $font;
        if (file_exists($file)) {
            printf(
                '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n",
                esc_url(SJ_THEME_URI . '/' . $font)
            );
        }
    }
}
