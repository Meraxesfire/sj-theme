<?php
defined('ABSPATH') || exit;

$sj_fases = [
    'pensar' => [
        'index' => '01',
        'title' => 'Pensar',
        'text' => 'Antes de dibujar, entendemos el negocio y elegimos la dirección.',
    ],
    'crear' => [
        'index' => '02',
        'title' => 'Crear',
        'text' => 'Convertimos la dirección en identidad, contenido y experiencia.',
    ],
    'conectar' => [
        'index' => '03',
        'title' => 'Conectar',
        'text' => 'Ponemos todo en circulación y medimos lo que vuelve.',
    ],
];
$sj_servicios_conexion = sj_get_services();
?>
<section class="sj-servicios__conexion" id="servicios-conexion" data-rail-section aria-labelledby="sj-servicios-conexion-title">
    <div class="sj-container">
        <div class="sj-servicios__conexion-header">
            <p class="sj-eyebrow"><?php esc_html_e('Una sola línea que lo conecta todo', 'sj-theme'); ?></p>
            <h2 class="sj-servicios__conexion-title" id="sj-servicios-conexion-title">
                <?php esc_html_e('Cómo se conecta.', 'sj-theme'); ?>
            </h2>
            <p class="sj-servicios__conexion-lede">
                <?php esc_html_e('Estrategia, forma y técnica en una misma ', 'sj-theme'); ?><span class="sj-servicios__conexion-lede-accent"><?php esc_html_e('línea', 'sj-theme'); ?></span><?php esc_html_e('.', 'sj-theme'); ?>
            </p>
        </div>

        <div class="sj-servicios__map" data-servicios-map>
            <svg class="sj-servicios__map-line" viewBox="0 0 600 2" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M0 1 H600"></path>
                <path class="sj-servicios__map-trace" d="M0 1 H600"></path>
            </svg>

            <?php foreach ($sj_fases as $sj_fase_id => $sj_fase) : ?>
                <article class="sj-servicios__station" data-servicios-station="<?php echo esc_attr($sj_fase_id); ?>">
                    <span class="sj-servicios__station-marker" aria-hidden="true"></span>
                    <p class="sj-servicios__station-index" aria-hidden="true"><?php echo esc_html($sj_fase['index']); ?></p>
                    <h3 class="sj-servicios__station-title"><?php echo esc_html($sj_fase['title']); ?></h3>
                    <p class="sj-servicios__station-text"><?php echo esc_html($sj_fase['text']); ?></p>
                    <ul class="sj-servicios__map-links">
                        <?php foreach ($sj_servicios_conexion as $sj_service) : ?>
                            <?php if ($sj_service['fase'] !== $sj_fase_id) { continue; } ?>
                            <li>
                                <a
                                    class="sj-servicios__map-link"
                                    href="#<?php echo esc_attr($sj_service['slug']); ?>"
                                    data-servicios-map-link
                                    data-servicios-phase="<?php echo esc_attr($sj_fase_id); ?>"
                                >
                                    <?php echo esc_html($sj_service['title']); ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>
