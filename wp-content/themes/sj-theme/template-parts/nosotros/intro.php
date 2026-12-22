<?php
/**
 * Introducción, enfoque y misión de Nosotros.
 */
defined('ABSPATH') || exit;

$sj_lead_parts = [
    ['text' => 'Somos una agencia de marketing digital y publicidad en España. Creamos'],
    ['text' => 'soluciones innovadoras', 'keyword' => 'solid'],
    ['text' => 'donde la'],
    ['text' => 'estrategia', 'keyword' => 'outline'],
    ['text' => 'y la'],
    ['text' => 'creatividad', 'keyword' => 'ghost'],
    ['text' => 'trabajan en la misma dirección.'],
];
$sj_word_index = 0;
?>

<section class="sj-container sj-nosotros__hero" id="inicio" aria-labelledby="sj-nosotros-title">
    <p class="sj-eyebrow"><?php esc_html_e('Nosotros', 'sj-theme'); ?></p>
    <h1 id="sj-nosotros-title">
        <?php esc_html_e('Somos la línea', 'sj-theme'); ?><br>
        <span><?php esc_html_e('que conecta', 'sj-theme'); ?></span>
        <span class="sj-nosotros__hero-accent"><?php esc_html_e('ideas, marca y tecnología.', 'sj-theme'); ?></span>
    </h1>
</section>

<section class="sj-nosotros__lead-wrap" id="enfoque" data-sj-lead aria-label="<?php esc_attr_e('Nuestro enfoque', 'sj-theme'); ?>">
    <div class="sj-nosotros__lead-sticky">
        <div class="sj-container">
            <p class="sj-eyebrow"><?php esc_html_e('El enfoque', 'sj-theme'); ?></p>
            <p class="sj-nosotros__lead">
                <?php foreach ($sj_lead_parts as $sj_part) : ?>
                    <?php if (!empty($sj_part['keyword'])) : ?>
                        <span class="sj-nosotros__kw"><?php echo esc_html($sj_part['text']); ?></span>
                        <?php continue; ?>
                    <?php endif; ?>
                    <?php foreach (preg_split('/\s+/', trim($sj_part['text'])) as $sj_word) : ?>
                        <span class="sj-nosotros__word" style="--sj-word-index: <?php echo (int) $sj_word_index; ?>"><?php echo esc_html($sj_word); ?></span>
                        <?php $sj_word_index++; ?>
                    <?php endforeach; ?>
                <?php endforeach; ?>
            </p>
            <span class="sj-nosotros__lead-rule sj-nosotros__lead-rule--top" aria-hidden="true"></span>
            <span class="sj-nosotros__lead-rule sj-nosotros__lead-rule--bottom" aria-hidden="true"></span>
            <div class="sj-nosotros__lead-cluster" aria-hidden="true">
                <?php
                echo sj_media('monograma', [
                    'class' => 'sj-nosotros__lead-logo',
                    'alt' => '',
                    'width' => 623,
                    'height' => 623,
                    'decoding' => 'async',
                ]);
                ?>
            </div>
        </div>
    </div>
</section>

<section class="sj-container sj-section sj-nosotros__mission" id="mision" aria-labelledby="sj-nosotros-mission-title">
    <p class="sj-eyebrow" id="sj-nosotros-mission-title"><?php esc_html_e('Misión', 'sj-theme'); ?></p>

    <div class="sj-nosotros__mission-grid">
        <svg class="sj-nosotros__liquid-svg" aria-hidden="true" focusable="false" width="0" height="0">
            <filter id="sj-liquid-filter" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="noise" data-liquid-noise></feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" data-liquid-map></feDisplacementMap>
            </filter>
        </svg>

        <p class="sj-nosotros__quote-copy" id="sj-nosotros-mission-copy">
            <?php esc_html_e('No prometemos ruido.', 'sj-theme'); ?>
            <strong><?php esc_html_e('Definimos el punto de partida, trazamos la línea y construimos con criterio', 'sj-theme'); ?></strong>
            <?php esc_html_e('hasta que la idea se puede ver, medir y sostener. Trabajamos con marcas y pymes que necesitan ordenar su marketing, su identidad o su web.', 'sj-theme'); ?>
        </p>

        <div class="sj-nosotros__morph-wrap">
            <button
                class="sj-nosotros__morph"
                type="button"
                aria-expanded="false"
                aria-controls="sj-nosotros-mission-copy"
                aria-label="<?php esc_attr_e('Convertimos tus ideas en realidades', 'sj-theme'); ?>"
            >
                <span class="sj-nosotros__morph-stage" aria-hidden="true">
                    <span class="sj-nosotros__morph-text sj-nosotros__morph-text--before"><?php esc_html_e('Convertimos tus ideas en…', 'sj-theme'); ?></span>
                    <span class="sj-nosotros__morph-text sj-nosotros__morph-text--after"><?php esc_html_e('realidades', 'sj-theme'); ?></span>
                </span>
            </button>
            <span class="sj-nosotros__morph-hint" aria-hidden="true">
                <span class="sj-nosotros__morph-hint-hover"><?php esc_html_e('Pasa el cursor', 'sj-theme'); ?></span>
                <span class="sj-nosotros__morph-hint-touch"><?php esc_html_e('Toca para revelar', 'sj-theme'); ?></span>
            </span>
        </div>
    </div>

    <div class="sj-nosotros__stats" aria-label="<?php esc_attr_e('Capacidades de SJProline', 'sj-theme'); ?>">
        <ol class="sj-nosotros__stats-path">
            <svg class="sj-nosotros__stats-line" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path pathLength="1" d="M18 132 C 210 26 520 168 982 46" />
            </svg>
            <li class="sj-nosotros__stat">
                <span class="sj-nosotros__stat-node"><?php esc_html_e('8', 'sj-theme'); ?></span>
                <span class="sj-nosotros__stat-label"><?php esc_html_e('Servicios integrados', 'sj-theme'); ?></span>
            </li>
            <li class="sj-nosotros__stat">
                <span class="sj-nosotros__stat-node"><?php esc_html_e('360°', 'sj-theme'); ?></span>
                <span class="sj-nosotros__stat-label"><?php esc_html_e('Estrategia, diseño y tecnología', 'sj-theme'); ?></span>
            </li>
            <li class="sj-nosotros__stat">
                <span class="sj-nosotros__stat-node"><?php esc_html_e('1', 'sj-theme'); ?></span>
                <span class="sj-nosotros__stat-label"><?php esc_html_e('Equipo para marca, web y marketing', 'sj-theme'); ?></span>
            </li>
            <li class="sj-nosotros__stat">
                <span class="sj-nosotros__stat-node"><?php esc_html_e('ES', 'sj-theme'); ?></span>
                <span class="sj-nosotros__stat-label"><?php esc_html_e('Acompañamiento a marcas en España', 'sj-theme'); ?></span>
            </li>
        </ol>
    </div>
</section>
