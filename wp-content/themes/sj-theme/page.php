<?php
defined('ABSPATH') || exit;

get_header();

while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page'); ?>>
        <header class="sj-container sj-page-header">
            <h1><?php the_title(); ?></h1>
        </header>

        <div class="sj-container sj-section--tight">
            <div class="sj-content">
                <?php sj_the_content(); ?>
            </div>
        </div>
    </article>
    <?php
endwhile;

get_footer();
