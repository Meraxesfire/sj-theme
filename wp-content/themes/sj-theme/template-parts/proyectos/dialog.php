<?php
defined('ABSPATH') || exit;

$sj_project = $args['project'];
$sj_dialog_id = 'sj-proyecto-dialog-' . $sj_project['id'];
$sj_title_id = 'sj-proyecto-title-' . $sj_project['id'];
$sj_total = count($sj_project['slides']);
?>
<dialog class="sj-dialog sj-dialog--proyecto" id="<?php echo esc_attr($sj_dialog_id); ?>" aria-labelledby="<?php echo esc_attr($sj_title_id); ?>" data-proyecto-dialog>
    <div class="sj-dialog__inner">
        <button class="sj-dialog__close" type="button" data-proyectos-close aria-label="<?php esc_attr_e('Cerrar ficha', 'sj-theme'); ?>">&times;</button>
        <p class="sj-dialog__meta"><?php esc_html_e('Maqueta · Sector', 'sj-theme'); ?> <?php echo esc_html($sj_project['sector']); ?></p>
        <div class="sj-dialog__heading">
            <h2 id="<?php echo esc_attr($sj_title_id); ?>"><?php echo esc_html($sj_project['name']); ?></h2>
            <div class="sj-dialog__controls">
                <button class="sj-dialog__arrow" type="button" data-proyecto-prev aria-label="<?php esc_attr_e('Anterior', 'sj-theme'); ?>">&larr;</button>
                <button class="sj-dialog__arrow" type="button" data-proyecto-next aria-label="<?php esc_attr_e('Siguiente', 'sj-theme'); ?>">&rarr;</button>
            </div>
        </div>
        <span class="sj-sr-only" aria-live="polite" aria-atomic="true" data-proyectos-counter><?php echo esc_html(sprintf(__('Diapositiva 1 de %d', 'sj-theme'), $sj_total)); ?></span>

        <div class="sj-dialog__slides" data-proyectos-slides tabindex="0" aria-label="<?php echo esc_attr(sprintf(__('Diapositivas de %s', 'sj-theme'), $sj_project['name'])); ?>">
            <?php foreach ($sj_project['slides'] as $sj_slide) : ?>
                <?php if (!empty($sj_slide['cover'])) : ?>
                    <article class="sj-dialog__slide sj-dialog__slide--cover" style="--sj-dialog-slide-image: url('<?php echo esc_url($sj_slide['image']); ?>');">
                        <h3><?php echo esc_html($sj_slide['title']); ?></h3>
                    </article>
                <?php else : ?>
                    <article class="sj-dialog__slide">
                        <span class="sj-dialog__slide-media" style="--sj-dialog-slide-image: url('<?php echo esc_url($sj_slide['image']); ?>');" aria-hidden="true"></span>
                        <div class="sj-dialog__slide-text">
                            <p class="sj-dialog__slide-label"><?php echo esc_html($sj_slide['label']); ?></p>
                            <h3><?php echo esc_html($sj_slide['title']); ?></h3>
                            <p><?php echo esc_html($sj_slide['text']); ?></p>
                        </div>
                    </article>
                <?php endif; ?>
            <?php endforeach; ?>
        </div>
    </div>
</dialog>
