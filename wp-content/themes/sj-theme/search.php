<?php
defined('ABSPATH') || exit;

get_header();
?>
<div class="sj-container sj-page-header">
    <p class="sj-eyebrow"><?php esc_html_e('Búsqueda', 'sj-theme'); ?></p>
    <h1><?php echo esc_html(sj_archive_title()); ?></h1>
    <?php get_search_form(); ?>
</div>

<div class="sj-container sj-section--tight">
    <?php if (have_posts()) : ?>
        <div class="sj-post-list">
            <?php
            while (have_posts()) :
                the_post();
                get_template_part('template-parts/components/card', 'post');
            endwhile;
            ?>
        </div>

        <?php
        the_posts_pagination([
            'class' => 'sj-pagination',
            'mid_size' => 1,
            'prev_text' => esc_html__('Anterior', 'sj-theme'),
            'next_text' => esc_html__('Siguiente', 'sj-theme'),
        ]);
        ?>
    <?php else : ?>
        <p class="sj-lead sj-search__empty">
            <?php esc_html_e('No hay resultados para esa búsqueda. Prueba con otras palabras.', 'sj-theme'); ?>
        </p>
    <?php endif; ?>
</div>

<?php
get_footer();
