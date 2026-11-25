<?php
defined('ABSPATH') || exit;

$sj_services = sj_get_services();
?>
<section class="sj-servicios__cards-section" id="servicios-lista" data-rail-section aria-labelledby="sj-servicios-cards-title">
    <div class="sj-container">
        <h1 class="sj-servicios__cards-title" id="sj-servicios-cards-title">
            <?php esc_html_e('Ocho', 'sj-theme'); ?>
            <span class="sj-servicios__cards-title-accent"><?php esc_html_e('maneras de conectar.', 'sj-theme'); ?></span>
        </h1>
        <p class="sj-servicios__cards-subtitle" id="sj-servicios-cards-subtitle">
            <?php esc_html_e('Con tus clientes y contigo.', 'sj-theme'); ?>
        </p>

        <div class="sj-servicios__cards" data-servicios-cards>
            <?php foreach ($sj_services as $sj_service) : ?>
                <article
                    class="sj-servicio-card sj-servicio-card--tone-<?php echo esc_attr($sj_service['tone']); ?>"
                    id="<?php echo esc_attr($sj_service['slug']); ?>"
                    data-servicio-card
                    style="--sj-card-x: <?php echo esc_attr((string) $sj_service['x']); ?>%; --sj-card-y: <?php echo esc_attr((string) $sj_service['y']); ?>%; --sj-card-z: <?php echo esc_attr((string) $sj_service['z']); ?>; --sj-card-rotate: <?php echo esc_attr((string) $sj_service['rotate']); ?>deg"
                >
                    <h3 class="sj-servicio-card__title"><?php echo esc_html($sj_service['title']); ?></h3>
                    <a
                        class="sj-servicio-card__more"
                        href="#sj-servicio-detalle-<?php echo esc_attr($sj_service['slug']); ?>"
                        aria-haspopup="dialog"
                        aria-controls="sj-servicio-dialog"
                        data-service-more
                    >
                        <?php esc_html_e('Saber más', 'sj-theme'); ?>
                    </a>
                    <div class="sj-servicio-card__detail" id="sj-servicio-detalle-<?php echo esc_attr($sj_service['slug']); ?>">
                        <p class="sj-servicio-card__text"><?php echo esc_html($sj_service['text']); ?></p>
                        <ul class="sj-servicio-card__list">
                            <?php foreach ($sj_service['entregables'] as $sj_item) : ?>
                                <li><?php echo esc_html($sj_item); ?></li>
                            <?php endforeach; ?>
                        </ul>
                        <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>">
                            <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
                        </a>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<dialog class="sj-dialog sj-servicio-dialog" id="sj-servicio-dialog" data-servicio-dialog aria-labelledby="sj-servicio-dialog-title">
    <div class="sj-dialog__inner">
        <button class="sj-dialog__close" type="button" data-servicio-dialog-close aria-label="<?php esc_attr_e('Cerrar detalle del servicio', 'sj-theme'); ?>">×</button>
        <p class="sj-eyebrow sj-servicio-dialog__kicker" data-servicio-dialog-kicker><?php esc_html_e('Servicio', 'sj-theme'); ?></p>
        <h2 id="sj-servicio-dialog-title" data-servicio-dialog-title></h2>
        <p class="sj-dialog__need" data-servicio-dialog-text></p>
        <ul class="sj-servicio-dialog__list" data-servicio-dialog-list></ul>
        <div class="sj-dialog__footer">
            <span class="sj-servicio-dialog__hint"><?php esc_html_e('Cuéntanos qué necesitas', 'sj-theme'); ?></span>
            <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/presupuesto/')); ?>" data-servicio-dialog-cta>
                <?php esc_html_e('Pide presupuesto', 'sj-theme'); ?>
            </a>
        </div>
    </div>
</dialog>
