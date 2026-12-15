<?php
defined('ABSPATH') || exit;

get_header();

while (have_posts()) :
    the_post();
    ?>
    <article <?php post_class('sj-page sj-entry'); ?>>
        <header class="sj-container sj-page-header">
            <div class="sj-meta">
                <?php sj_posted_on(); ?>
                <?php sj_entry_meta(); ?>
            </div>
            <h1><?php the_title(); ?></h1>
            <?php if (has_post_thumbnail()) : ?>
                <div class="sj-entry__media">
                    <?php the_post_thumbnail('sj-hero', ['loading' => 'eager']); ?>
                </div>
            <?php endif; ?>
        </header>

        <div class="sj-container sj-section--tight">
            <div class="sj-content sj-entry__content">
                <?php sj_the_content(); ?>
            </div>

            <?php
            the_post_navigation([
                'class' => 'sj-entry__navigation',
                'aria_label' => __('Navegación entre entradas', 'sj-theme'),
                'prev_text' => esc_html__('Anterior', 'sj-theme'),
                'next_text' => esc_html__('Siguiente', 'sj-theme'),
            ]);
            ?>

            <?php
            $sj_categories = wp_get_post_categories(get_the_ID(), ['fields' => 'ids']);
            $sj_related = new WP_Query([
                'post_type' => 'post',
                'posts_per_page' => 3,
                'post__not_in' => [get_the_ID()],
                'category__in' => $sj_categories,
                'no_found_rows' => true,
                'ignore_sticky_posts' => true,
            ]);
            ?>
            <section class="sj-related" aria-labelledby="sj-related-title">
                <h2 id="sj-related-title"><?php esc_html_e('Sigue leyendo', 'sj-theme'); ?></h2>
                <?php if ($sj_related->have_posts()) : ?>
                    <div class="sj-post-list sj-post-list--compact">
                        <?php
                        while ($sj_related->have_posts()) :
                            $sj_related->the_post();
                            get_template_part('template-parts/components/card', 'post', ['heading_level' => 3]);
                        endwhile;
                        ?>
                    </div>
                <?php else : ?>
                    <p class="sj-related__empty"><?php esc_html_e('Todavía no hay entradas relacionadas.', 'sj-theme'); ?></p>
                <?php endif; ?>
                <?php wp_reset_postdata(); ?>
            </section>

            <aside class="sj-entry__cta" aria-labelledby="sj-entry-cta-title">
                <h2 id="sj-entry-cta-title"><?php esc_html_e('¿Hablamos de tu proyecto?', 'sj-theme'); ?></h2>
                <p class="sj-lead">
                    <?php esc_html_e('Cuéntanos qué necesitas. Te respondemos con una propuesta clara, sin humo y sin compromiso.', 'sj-theme'); ?>
                </p>
                <div class="sj-actions">
                    <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                        <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
                    </a>
                    <a class="sj-btn sj-btn--ghost" href="<?php echo esc_url(home_url('/contacto/')); ?>">
                        <?php esc_html_e('Hablemos', 'sj-theme'); ?>
                    </a>
                </div>
            </aside>
        </div>
    </article>
    <?php
endwhile;

get_footer();
