<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', 'sj_setup');

function sj_setup(): void
{
    load_theme_textdomain('sj-theme', SJ_THEME_DIR . '/languages');

    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('automatic-feed-links');
    add_theme_support('responsive-embeds');
    add_theme_support('align-wide');
    add_theme_support('wp-block-styles');
    add_theme_support('editor-styles');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
    add_theme_support('custom-logo', [
        'height' => 64,
        'width' => 320,
        'flex-height' => true,
        'flex-width' => true,
    ]);

    add_editor_style([
        'assets/fonts/fonts.css',
        'assets/css/base.css',
        'assets/css/editor.css',
    ]);

    add_image_size('sj-card', 800, 600, true);
    add_image_size('sj-thumb', 400, 300, true);
    add_image_size('sj-hero', 1920, 1080, true);

    register_nav_menus([
        'primary' => __('Menú principal', 'sj-theme'),
        'footer' => __('Menú del footer', 'sj-theme'),
    ]);

    $GLOBALS['content_width'] = 1280;
}

add_filter('should_load_separate_core_block_assets', '__return_true');
