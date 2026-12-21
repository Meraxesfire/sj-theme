<?php
/**
 * Template Name: Proyectos
 */
defined('ABSPATH') || exit;

$sj_projects = sj_proyectos_get_items();

get_header();
?>

<aside class="sj-proyectos__rail" aria-label="<?php esc_attr_e('Progreso de lectura', 'sj-theme'); ?>">
    <div class="sj-proyectos__rail-line" aria-hidden="true">
        <span class="sj-proyectos__rail-progress"></span>
        <span class="sj-proyectos__rail-node sj-proyectos__rail-node--inicio" data-rail-node="#proyectos-inicio"></span>
        <span class="sj-proyectos__rail-node sj-proyectos__rail-node--lista" data-rail-node="#proyectos-lista"></span>
        <span class="sj-proyectos__rail-node sj-proyectos__rail-node--contacto" data-rail-node="#proyectos-contacto"></span>
    </div>
    <nav class="sj-proyectos__rail-nav" aria-label="<?php esc_attr_e('Secciones de proyectos', 'sj-theme'); ?>">
        <a href="#proyectos-inicio"><?php esc_html_e('Inicio', 'sj-theme'); ?></a>
        <a href="#proyectos-lista"><?php esc_html_e('Lista', 'sj-theme'); ?></a>
        <a href="#proyectos-contacto"><?php esc_html_e('Contacto', 'sj-theme'); ?></a>
    </nav>
</aside>

<div class="sj-proyectos__shell">
    <article <?php post_class('sj-page sj-proyectos'); ?> data-header-collapse="0.25" data-header-collapse-target=".sj-proyectos__hero .sj-eyebrow" data-header-collapse-edge="top" data-header-collapse-offset="header">
        <div class="sj-proyectos__stage">
            <?php get_template_part('template-parts/proyectos/hero'); ?>
            <?php get_template_part('template-parts/proyectos/lista', null, ['projects' => $sj_projects]); ?>
        </div>
        <?php get_template_part('template-parts/proyectos/cta'); ?>
    </article>
</div>

<?php
get_footer();
