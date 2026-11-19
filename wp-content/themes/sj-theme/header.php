<?php
defined('ABSPATH') || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script>document.documentElement.classList.add('sj-js');</script>
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php sj_skip_link(); ?>
<header class="sj-header" id="sj-header">
    <div class="sj-header__inner">
        <?php sj_site_logo(); ?>

        <nav class="sj-nav" aria-label="<?php esc_attr_e('Navegación principal', 'sj-theme'); ?>">
            <?php sj_primary_menu(); ?>
        </nav>

        <div class="sj-header__actions">
            <a class="sj-btn sj-btn--primary sj-header__cta" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                <span class="sj-header__cta-text"><?php esc_html_e('Pide presupuesto', 'sj-theme'); ?></span>
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
                    <path d="M14 3v5h5"></path>
                    <path d="M9 13h6"></path>
                    <path d="M9 17h4"></path>
                </svg>
            </a>

            <button
                class="sj-burger"
                type="button"
                aria-expanded="false"
                aria-controls="sj-mobile"
                aria-label="<?php esc_attr_e('Abrir menú', 'sj-theme'); ?>"
                data-label-open="<?php esc_attr_e('Abrir menú', 'sj-theme'); ?>"
                data-label-close="<?php esc_attr_e('Cerrar menú', 'sj-theme'); ?>"
            >
                <span></span>
                <span></span>
            </button>
        </div>
    </div>

    <div class="sj-mobile" id="sj-mobile" hidden>
        <nav aria-label="<?php esc_attr_e('Navegación móvil', 'sj-theme'); ?>">
            <?php sj_primary_menu('sj-mobile-menu'); ?>
            <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
            </a>
        </nav>
    </div>
</header>
<main id="main" class="sj-main" tabindex="-1">
