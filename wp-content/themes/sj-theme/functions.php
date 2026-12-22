<?php
defined('ABSPATH') || exit;

define('SJ_THEME_VERSION', '0.1.0');
define('SJ_THEME_DIR', get_template_directory());
define('SJ_THEME_URI', get_template_directory_uri());

$sj_includes = [
    '/inc/setup.php',
    '/inc/media.php',
    '/inc/servicios.php',
    '/inc/proyectos/cpt.php',
    '/inc/proyectos/admin.php',
    '/inc/proyectos/render.php',
    '/inc/assets.php',
    '/inc/menus.php',
    '/inc/template-tags.php',
    '/inc/settings.php',
    '/inc/forms.php',
    '/inc/security.php',
    '/inc/seo/robots.php',
    '/inc/seo/redirects.php',
    '/inc/seo/schema.php',
];

foreach ($sj_includes as $sj_file) {
    $sj_path = SJ_THEME_DIR . $sj_file;
    if (is_readable($sj_path)) {
        require_once $sj_path;
    }
}

unset($sj_includes, $sj_file, $sj_path);
