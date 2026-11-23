<?php
/**
 * Template Name: Página genérica
 */
defined('ABSPATH') || exit;

$sj_sections = apply_filters('sj_generic_page_sections', [], get_the_ID());

get_header();

while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page sj-page--generic'); ?> data-header-collapse="0.25">
        <header class="sj-container sj-page-header">
            <p class="sj-eyebrow"><?php esc_html_e('SJProline', 'sj-theme'); ?></p>
            <h1><?php the_title(); ?></h1>
        </header>

        <?php if (is_array($sj_sections) && $sj_sections) : ?>
            <?php foreach ($sj_sections as $sj_section) : ?>
                <?php if (empty($sj_section['title']) || empty($sj_section['content'])) : ?>
                    <?php continue; ?>
                <?php endif; ?>
                <section class="sj-container sj-section--tight">
                    <h2><?php echo esc_html($sj_section['title']); ?></h2>
                    <div class="sj-content"><?php echo wp_kses_post($sj_section['content']); ?></div>
                </section>
            <?php endforeach; ?>
        <?php endif; ?>
    </article>
    <?php
endwhile;

get_footer();
