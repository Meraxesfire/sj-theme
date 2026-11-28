<?php
/**
 * Template Name: Presupuesto
 */
defined('ABSPATH') || exit;

get_header();
?>
<?php while (have_posts()) : ?>
    <?php the_post(); ?>
    <article <?php post_class('sj-page sj-form-page sj-form-page--presupuesto'); ?> data-header-collapse="0.25" data-header-collapse-target=".sj-form-hero .sj-eyebrow" data-header-collapse-edge="top" data-header-collapse-offset="header">
        <?php get_template_part('template-parts/forms/presupuesto'); ?>
    </article>
<?php endwhile; ?>
<?php
get_footer();
