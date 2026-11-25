<?php
/**
 * Template Name: Nosotros
 */
defined('ABSPATH') || exit;

get_header();
?>

<aside class="sj-nosotros__rail" aria-label="<?php esc_attr_e('Progreso de lectura', 'sj-theme'); ?>">
    <div class="sj-nosotros__rail-line" aria-hidden="true">
        <span class="sj-nosotros__rail-progress"></span>
        <span class="sj-nosotros__rail-node sj-nosotros__rail-node--start" data-rail-node="#inicio"></span>
        <span class="sj-nosotros__rail-node sj-nosotros__rail-node--enfoque" data-rail-node="#enfoque"></span>
        <span class="sj-nosotros__rail-node sj-nosotros__rail-node--mision" data-rail-node="#mision"></span>
        <span class="sj-nosotros__rail-node sj-nosotros__rail-node--disciplinas" data-rail-node="#disciplinas"></span>
        <span class="sj-nosotros__rail-node sj-nosotros__rail-node--proceso" data-rail-node="#proceso"></span>
    </div>
    <nav class="sj-nosotros__rail-nav" aria-label="<?php esc_attr_e('Secciones de la página', 'sj-theme'); ?>">
        <a class="is-active" href="#inicio" aria-current="location"><?php esc_html_e('Inicio', 'sj-theme'); ?></a>
        <a href="#enfoque"><?php esc_html_e('Enfoque', 'sj-theme'); ?></a>
        <a href="#mision"><?php esc_html_e('Misión', 'sj-theme'); ?></a>
        <a href="#disciplinas"><?php esc_html_e('Disciplinas', 'sj-theme'); ?></a>
        <a href="#proceso"><?php esc_html_e('Proceso', 'sj-theme'); ?></a>
    </nav>
</aside>

<div class="sj-nosotros__shell">
<?php
while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page sj-nosotros'); ?> data-header-collapse="1">
        <?php
        get_template_part('template-parts/nosotros/intro');
        get_template_part('template-parts/nosotros/disciplinas');
        get_template_part('template-parts/nosotros/proceso');
        get_template_part('template-parts/nosotros/cta');
        ?>
    </article>
    <?php
endwhile;
?>
</div>

<?php
get_footer();
