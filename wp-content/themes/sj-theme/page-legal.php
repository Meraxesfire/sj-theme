<?php
/**
 * Template Name: Páginas legales
 */
defined('ABSPATH') || exit;

get_header();

while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page sj-page--legal'); ?> data-header-collapse="0.25">
        <header class="sj-container sj-page-header">
            <h1><?php the_title(); ?></h1>
        </header>

        <div class="sj-container sj-section--tight">
            <div class="sj-content">
                <?php sj_legal_content(); ?>
            </div>
        </div>
    </article>
    <?php
endwhile;

get_footer();