<?php
defined('ABSPATH') || exit;

$sj_services = [
    [
        'slug' => 'marketing-digital',
        'title' => 'Marketing digital',
        'text' => 'Estrategia, campañas y medición. Cada acción con una razón y un resultado que se pueda leer.',
    ],
    [
        'slug' => 'branding',
        'title' => 'Branding',
        'text' => 'Identidad, relato y sistema visual. Una marca que se reconoce y se sostiene en cualquier soporte.',
    ],
    [
        'slug' => 'social-media',
        'title' => 'Social media',
        'text' => 'Contenido y comunidad con criterio. Menos ruido, más conversación útil.',
    ],
    [
        'slug' => 'creatividad',
        'title' => 'Creatividad',
        'text' => 'Ideas, dirección de arte y piezas que no se olvidan. Creatividad al servicio del objetivo.',
    ],
    [
        'slug' => 'seo',
        'title' => 'SEO',
        'text' => 'Arquitectura, contenido y técnica. Para que te encuentren quienes ya están buscando.',
    ],
    [
        'slug' => 'sem',
        'title' => 'SEM',
        'text' => 'Campañas de pago con intención. Inversión medida y decisiones con datos.',
    ],
    [
        'slug' => 'diseno-web',
        'title' => 'Diseño web',
        'text' => 'Experiencias claras, rápidas y accesibles. Diseño que también funciona sin adornos.',
    ],
    [
        'slug' => 'tecnologia',
        'title' => 'Tecnología',
        'text' => 'Desarrollo, integraciones y mantenimiento. La parte invisible que hace que todo funcione.',
    ],
];
?>
<section class="sj-home-section sj-services" id="servicios" aria-labelledby="servicios-title">
    <div class="sj-container">
        <header class="sj-section-head">
            <p class="sj-eyebrow"><?php esc_html_e('01 — Servicios', 'sj-theme'); ?></p>
            <h2 id="servicios-title"><?php esc_html_e('Ocho formas de ', 'sj-theme'); ?><span class="sj-services__title-text"><span class="sj-services__title-outline"><?php esc_html_e('conectar', 'sj-theme'); ?></span></span><?php esc_html_e(' con tus clientes.', 'sj-theme'); ?></h2>
            <p class="sj-lead">
                <?php esc_html_e('Estrategia, diseño y tecnología en un mismo equipo. Lo que necesitas para que tu marca avance sin piezas sueltas.', 'sj-theme'); ?>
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
