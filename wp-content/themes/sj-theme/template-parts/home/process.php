<?php
defined('ABSPATH') || exit;

$sj_steps = [
    [
        'title' => 'Escuchamos',
        'text' => 'Entendemos el punto de partida, el contexto y lo que de verdad hay que resolver.',
    ],
    [
        'title' => 'Trazamos',
        'text' => 'Definimos estrategia, alcance y criterios. La línea antes del ruido.',
    ],
    [
        'title' => 'Ejecutamos',
        'text' => 'Diseñamos, escribimos y construimos con un equipo pequeño y directo.',
    ],
    [
        'title' => 'Medimos',
        'text' => 'Revisamos lo que funciona, lo ajustamos y dejamos el sistema preparado para seguir.',
    ],
];
?>
<section class="sj-home-section sj-process" id="proceso" aria-labelledby="proceso-title">
    <div class="sj-container">
        <header class="sj-section-head">
            <p class="sj-eyebrow"><?php esc_html_e('02 — Proceso', 'sj-theme'); ?></p>
            <h2 id="proceso-title"><?php esc_html_e('Cuatro pasos.', 'sj-theme'); ?> <span class="sj-process__heading-highlight"><?php esc_html_e('Una línea de proceso', 'sj-theme'); ?></span>.</h2>
            <p class="sj-lead">
                <?php esc_html_e('Un método claro para no perder el rumbo entre la idea y el resultado.', 'sj-theme'); ?>
            </p>
        </header>
    </div>

        <div class="sj-process__track">
            <svg class="sj-process__route" aria-hidden="true" focusable="false">
                <path class="sj-process__route-base"></path>
                <path class="sj-process__route-progress"></path>
                <circle class="sj-process__route-halo" r="10"></circle>
                <circle class="sj-process__route-dot" r="4"></circle>
            </svg>
            <ol class="sj-process__list">
                <?php foreach ($sj_steps as $sj_index => $sj_step) : ?>
                    <li class="sj-process__item">
                        <span class="sj-process__num"><?php echo esc_html(str_pad((string) ($sj_index + 1), 2, '0', STR_PAD_LEFT)); ?></span>
                        <h3 class="sj-process__title"><?php echo esc_html($sj_step['title']); ?></h3>
                        <p class="sj-process__text"><?php echo esc_html($sj_step['text']); ?></p>
                    </li>
                <?php endforeach; ?>
            </ol>
        </div>
    <div class="sj-process__bridge" aria-hidden="true">
        <span class="sj-process__bridge-line"></span>
    </div>
</section>
