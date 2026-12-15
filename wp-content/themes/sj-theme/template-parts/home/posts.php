<?php
defined('ABSPATH') || exit;

$sj_latest = new WP_Query([
    'post_type' => 'post',
    'posts_per_page' => 3,
    'ignore_sticky_posts' => true,
    'no_found_rows' => true,
]);
?>
<section class="sj-home-section sj-home-posts" aria-labelledby="posts-title">
    <div class="sj-container">
        <header class="sj-section-head sj-section-head--row">
            <div>
                <p class="sj-eyebrow"><?php esc_html_e('04 — Blog', 'sj-theme'); ?></p>
                <h2 id="posts-title"><?php esc_html_e('Ideas para seguir la línea.', 'sj-theme'); ?></h2>
            </div>
            <a class="sj-btn sj-btn--ghost sj-btn--small" href="<?php echo esc_url(home_url('/blog/')); ?>">
                <?php esc_html_e('Ver blog', 'sj-theme'); ?>
            </a>
        </header>

        <?php if ($sj_latest->have_posts()) : ?>
            <div class="sj-post-list sj-post-list--compact">
                <?php
                while ($sj_latest->have_posts()) :
                    $sj_latest->the_post();
                    get_template_part('template-parts/components/card', 'post', ['heading_level' => 3]);
                endwhile;
                wp_reset_postdata();
                ?>
            </div>
        <?php else : ?>
            <p class="sj-lead"><?php esc_html_e('Todavía no hay entradas publicadas.', 'sj-theme'); ?></p>
        <?php endif; ?>
    </div>
</section>
