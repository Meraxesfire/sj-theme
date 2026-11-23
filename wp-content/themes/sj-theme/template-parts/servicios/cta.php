<?php
defined('ABSPATH') || exit;
?>
<section class="sj-servicios__cta" id="servicios-cta" data-rail-section aria-labelledby="sj-servicios-cta-title">
    <div class="sj-container sj-servicios__cta-inner">
        <h2 id="sj-servicios-cta-title">
            <?php esc_html_e('Traza la línea', 'sj-theme'); ?>
            <mark><?php esc_html_e('con nosotros', 'sj-theme'); ?></mark>.
        </h2>
        <div class="sj-servicios__cta-actions">
            <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
            </a>
            <a class="sj-btn sj-btn--ghost" href="<?php echo esc_url(home_url('/contacto/')); ?>">
                <?php esc_html_e('Habla con nosotros', 'sj-theme'); ?>
            </a>
        </div>
    </div>
</section>
