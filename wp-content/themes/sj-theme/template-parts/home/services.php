<?php
defined('ABSPATH') || exit;

$sj_services = sj_get_services();
?>
<section class="sj-home-section sj-services" id="servicios" aria-labelledby="servicios-title">
    <div class="sj-container">
        <header class="sj-section-head">
            <p class="sj-eyebrow"><?php esc_html_e('01 — Servicios', 'sj-theme'); ?></p>
            <h2 id="servicios-title"><?php esc_html_e('Ocho formas de ', 'sj-theme'); ?><span class="sj-services__title-text"><span class="sj-services__title-outline"><?php esc_html_e('conectar', 'sj-theme'); ?></span></span><?php esc_html_e(' con tus clientes.', 'sj-theme'); ?></h2>
            <p class="sj-lead">
                <?php esc_html_e('SJProline es una agencia de marketing digital en España. ', 'sj-theme'); ?><b><?php esc_html_e('Estrategia, diseño y tecnología', 'sj-theme'); ?></b><?php esc_html_e(' en un mismo equipo para que tu ', 'sj-theme'); ?><b><?php esc_html_e('marca', 'sj-theme'); ?></b><?php esc_html_e(' avance sin piezas sueltas.', 'sj-theme'); ?>
            </p>
        </header>

        <ul class="sj-services__grid">
            <?php foreach ($sj_services as $sj_service) : ?>
                <li class="sj-service">
                    <a class="sj-service__link" href="<?php echo esc_url(home_url('/servicios/#' . $sj_service['slug'])); ?>">
                        <h3 class="sj-service__title"><span class="sj-service__title-text"><span class="sj-service__title-foreground"><?php echo esc_html($sj_service['title']); ?></span></span></h3>
                        <p class="sj-service__text"><?php echo esc_html($sj_service['text']); ?></p>
                        <span class="sj-service__cta">
                            <?php esc_html_e('Ver servicio', 'sj-theme'); ?>
                            <span class="sj-service__arrow" aria-hidden="true">&rarr;</span>
                        </span>
                    </a>
                </li>
            <?php endforeach; ?>
        </ul>
    </div>
</section>
