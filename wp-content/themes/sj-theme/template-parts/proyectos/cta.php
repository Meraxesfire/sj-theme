<?php
defined('ABSPATH') || exit;
?>
<section class="sj-proyectos__cta" id="proyectos-contacto" aria-labelledby="sj-proyectos-cta-title">
    <div class="sj-proyectos__cta-inner">
        <h2 id="sj-proyectos-cta-title"><?php esc_html_e('¿Tienes un proyecto en mente?', 'sj-theme'); ?></h2>
        <a class="sj-btn sj-proyectos__cta-button" href="<?php echo esc_url(home_url('/contacto/')); ?>">
            <?php esc_html_e('Contacta con nosotros', 'sj-theme'); ?>
        </a>
    </div>
</section>
