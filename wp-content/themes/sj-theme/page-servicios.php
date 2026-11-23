<?php
/**
 * Template Name: Servicios
 */
defined('ABSPATH') || exit;

get_header();
?>
<aside class="sj-servicios__rail" aria-label="<?php esc_attr_e('Progreso de lectura', 'sj-theme'); ?>">
    <div class="sj-servicios__rail-line" aria-hidden="true">
        <span class="sj-servicios__rail-progress"></span>
        <span class="sj-servicios__rail-node sj-servicios__rail-node--inicio" data-rail-node="#servicios-inicio"></span>
        <span class="sj-servicios__rail-node sj-servicios__rail-node--servicios" data-rail-node="#servicios-lista"></span>
        <span class="sj-servicios__rail-node sj-servicios__rail-node--contacto" data-rail-node="#servicios-cta"></span>
    </div>
    <nav class="sj-servicios__rail-nav" aria-label="<?php esc_attr_e('Secciones de servicios', 'sj-theme'); ?>">
        <a class="is-active" href="#servicios-inicio" data-rail-link="#servicios-inicio" aria-current="location" aria-label="<?php esc_attr_e('Inicio', 'sj-theme'); ?>">
            <span><?php esc_html_e('Inicio', 'sj-theme'); ?></span>
        </a>
        <a href="#servicios-lista" data-rail-link="#servicios-lista" aria-label="<?php esc_attr_e('Servicios', 'sj-theme'); ?>">
            <span><?php esc_html_e('Servicios', 'sj-theme'); ?></span>
        </a>
        <a href="#servicios-cta" data-rail-link="#servicios-cta" aria-label="<?php esc_attr_e('Contacto', 'sj-theme'); ?>">
            <span><?php esc_html_e('Contacto', 'sj-theme'); ?></span>
        </a>
    </nav>
</aside>

<div class="sj-servicios__shell">
    <?php while (have_posts()) : ?>
        <?php the_post(); ?>
        <article <?php post_class('sj-page sj-servicios'); ?> data-header-collapse="1">
            <?php get_template_part('template-parts/servicios/intro'); ?>
            <?php get_template_part('template-parts/servicios/cards'); ?>
            <?php get_template_part('template-parts/servicios/cta'); ?>
        </article>
    <?php endwhile; ?>
</div>
<?php
get_footer();
