<?php
defined('ABSPATH') || exit;
?>
<section class="sj-home-cta" aria-labelledby="cta-title">
    <div class="sj-container sj-home-cta__inner">
        <div class="sj-home-cta__content">
            <p class="sj-eyebrow"><?php esc_html_e('04 — Siguiente paso', 'sj-theme'); ?></p>
            <h2 id="cta-title"><?php esc_html_e('¿Tienes', 'sj-theme'); ?> <span class="sj-home-cta__highlight"><?php esc_html_e('una línea que trazar', 'sj-theme'); ?></span>?</h2>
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
            <div class="sj-home-cta__social">
                <?php get_template_part('template-parts/components/social-links', null, ['context' => 'home']); ?>
            </div>
        </div>
        <div class="sj-home-cta__monogram-area">
            <?php
            echo sj_media('monograma', [
                'class' => 'sj-home-cta__monogram',
                'alt' => '',
                'width' => 623,
                'height' => 623,
            ]);
            ?>
        </div>
    </div>
</section>
