<?php
defined('ABSPATH') || exit;

$sj_pasos = [
    ['title' => 'Escuchamos', 'text' => 'Entendemos el punto de partida, el contexto y lo que de verdad hay que resolver.'],
    ['title' => 'Trazamos', 'text' => 'Definimos estrategia, alcance y criterios. La línea antes del ruido.'],
    ['title' => 'Ejecutamos', 'text' => 'Diseñamos, escribimos y construimos con criterio y trato directo.'],
    ['title' => 'Medimos', 'text' => 'Revisamos lo que funciona, lo ajustamos y dejamos el sistema preparado para seguir.'],
];
?>
<section class="sj-container sj-section sj-nosotros__proceso" id="proceso" aria-labelledby="sj-nosotros-proceso-title">
    <div class="sj-nosotros__process-head">
        <p class="sj-eyebrow"><?php esc_html_e('Proceso', 'sj-theme'); ?></p>
        <h2 id="sj-nosotros-proceso-title"><?php esc_html_e('Cuatro pasos.', 'sj-theme'); ?> <mark class="sj-nosotros__process-highlight"><?php esc_html_e('Una dirección.', 'sj-theme'); ?></mark></h2>
    </div>
    <ol class="sj-nosotros__steps">
        <?php foreach ($sj_pasos as $sj_index => $sj_paso) : ?>
            <li class="sj-nosotros__step<?php echo 0 === $sj_index ? ' is-active' : ''; ?>">
                <h3><?php echo esc_html($sj_paso['title']); ?></h3>
                <p><?php echo esc_html($sj_paso['text']); ?></p>
            </li>
        <?php endforeach; ?>
    </ol>
</section>
