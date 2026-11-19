<?php
defined('ABSPATH') || exit;

get_header();

while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page'); ?>>
        <header class="sj-container sj-page-header">
            <div class="sj-meta">
                <?php sj_posted_on(); ?>
                <?php sj_entry_meta(); ?>
            </div>
            <h1><?php the_title(); ?></h1>
        </header>

        <div class="sj-container sj-section--tight">
            <div class="sj-content">
                <?php sj_the_content(); ?>
            </div>

            <?php
            the_post_navigation([
                'prev_text' => esc_html__('Anterior', 'sj-theme'),
                'next_text' => esc_html__('Siguiente', 'sj-theme'),
            ]);
            ?>
        </div>
    </article>
    <?php
endwhile;

get_footer();
