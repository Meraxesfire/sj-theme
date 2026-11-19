<?php
defined('ABSPATH') || exit;

$sj_clients = [
    'Bicicletas Aljarafe',
    'BMF Competition',
    'Boutique Mac',
    'Fray Melitón',
    'Grupo Lima Sorda',
    'Helvetia Chile',
    'Lawine',
    'Lunaria Solutions',
    'Maramesa',
    'Mercedes Henares',
    'Mobilex',
    'Peña Bética',
    'Preparo Justicia',
    'The Bob Cut Lady',
    'VB Cárnicas',
];
?>
<section class="sj-home-section sj-proof" id="clientes" aria-labelledby="clientes-title">
    <div class="sj-container sj-proof__inner">
        <header class="sj-section-head">
            <p class="sj-eyebrow"><?php esc_html_e('03 — Confianza', 'sj-theme'); ?></p>
            <h2 id="clientes-title"><?php esc_html_e('Marcas que ya han definido', 'sj-theme'); ?> <span class="sj-proof__title-highlight"><?php esc_html_e('una linea de conexión Pro', 'sj-theme'); ?></span> <?php esc_html_e('con sus clientes', 'sj-theme'); ?></h2>
            <p class="sj-lead">
                <?php esc_html_e('No publicamos testimonios de relleno. Estas son algunas de las marcas y proyectos con los que hemos trabajado.', 'sj-theme'); ?>
            </p>
        </header>

        <ul class="sj-proof__list" aria-label="<?php esc_attr_e('Clientes y proyectos', 'sj-theme'); ?>">
            <?php foreach ($sj_clients as $sj_client) : ?>
                <li><?php echo esc_html($sj_client); ?></li>
            <?php endforeach; ?>
            <button class="sj-btn--third" type="button" onclick="location.href='proyectos/?utm_source=home&utm_medium=button&utm_campaign=ver_mas_clientes'"><span class="sj-proof__button-text"><?php esc_html_e('Ver más', 'sj-theme'); ?></span></button>
        </ul>
    </div>
</section>
