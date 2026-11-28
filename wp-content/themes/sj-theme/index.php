<?php
defined('ABSPATH') || exit;

get_header();
?>
<div class="sj-container sj-page-header">
    <p class="sj-eyebrow"><?php esc_html_e('Blog', 'sj-theme'); ?></p>
    <h1><?php echo esc_html(sj_archive_title()); ?></h1>
</div>

<div class="sj-container sj-section--tight">
    <?php if (have_posts()) : ?>
        <div class="sj-grid">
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
        <p class="sj-lead"><?php esc_html_e('Todavía no hay entradas publicadas.', 'sj-theme'); ?></p>
    <?php endif; ?>
</div>

<?php get_template_part('template-parts/blog/cta'); ?>

<?php
get_footer();
