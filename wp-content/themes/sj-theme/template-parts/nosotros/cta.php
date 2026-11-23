<?php
defined('ABSPATH') || exit;
?>
<section class="sj-nosotros__cta" aria-labelledby="sj-nosotros-cta-title">
    <div class="sj-container sj-nosotros__cta-inner">
        <h2 id="sj-nosotros-cta-title"><?php esc_html_e('¿Ha llegado tu momento de combinar estrategia y', 'sj-theme'); ?> <mark><?php esc_html_e('creatividad', 'sj-theme'); ?></mark>?</h2>
        <div class="sj-nosotros__cta-actions">
            <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>"><?php esc_html_e('Pide presupuesto', 'sj-theme'); ?></a>
            <a class="sj-btn sj-btn--ghost" href="<?php echo esc_url(home_url('/contacto/')); ?>"><?php esc_html_e('Habla con nosotros', 'sj-theme'); ?></a>
        </div>
    </div>
</section>
