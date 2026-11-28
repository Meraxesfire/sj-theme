<?php
defined('ABSPATH') || exit;
?>
<section class="sj-blog-cta" aria-labelledby="sj-blog-cta-title">
    <div class="sj-container sj-blog-cta__inner">
        <p class="sj-eyebrow"><?php esc_html_e('Siguiente paso', 'sj-theme'); ?></p>
        <h2 id="sj-blog-cta-title">
            <?php esc_html_e('Traza la línea', 'sj-theme'); ?>
            <mark><?php esc_html_e('con nosotros', 'sj-theme'); ?></mark>.
        </h2>
        <div class="sj-actions">
            <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
            </a>
            <a class="sj-btn sj-btn--ghost" href="<?php echo esc_url(home_url('/contacto/')); ?>">
                <?php esc_html_e('Hablemos', 'sj-theme'); ?>
            </a>
        </div>
    </div>
</section>
