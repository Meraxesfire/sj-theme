<?php
defined('ABSPATH') || exit;

$sj_project = $args['project'];
$sj_ficha_id = 'sj-proyecto-ficha-' . $sj_project['id'];
$sj_title_id = 'sj-proyecto-ficha-title-' . $sj_project['id'];
?>
<section class="sj-proyectos__ficha" id="<?php echo esc_attr($sj_ficha_id); ?>" aria-labelledby="<?php echo esc_attr($sj_title_id); ?>">
    <p class="sj-proyectos__eyebrow sj-eyebrow"><?php esc_html_e('Maqueta · Sector', 'sj-theme'); ?> <?php echo esc_html($sj_project['sector']); ?></p>
    <h2 id="<?php echo esc_attr($sj_title_id); ?>"><?php echo esc_html($sj_project['name']); ?></h2>

    <?php foreach ($sj_project['slides'] as $sj_slide) : ?>
        <article class="sj-proyectos__ficha-slide">
            <img src="<?php echo esc_url($sj_slide['image']); ?>" alt="" width="900" height="360">
            <?php if (!empty($sj_slide['cover'])) : ?>
                <h3><?php echo esc_html($sj_slide['title']); ?></h3>
            <?php else : ?>
                <p class="sj-proyectos__ficha-label"><?php echo esc_html($sj_slide['label']); ?></p>
                <h3><?php echo esc_html($sj_slide['title']); ?></h3>
                <p><?php echo esc_html($sj_slide['text']); ?></p>
            <?php endif; ?>
        </article>
    <?php endforeach; ?>

    <p><?php esc_html_e('Ficha de demostración con datos ficticios.', 'sj-theme'); ?></p>
    <a class="sj-btn sj-btn--ghost" href="#proyectos-lista"><?php esc_html_e('Volver a la lista', 'sj-theme'); ?></a>
</section>
