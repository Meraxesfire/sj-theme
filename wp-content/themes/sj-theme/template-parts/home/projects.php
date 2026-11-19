<?php
defined('ABSPATH') || exit;

$sj_projects = [
    [
        'sector' => 'Retail',
        'title' => 'Proyecto confidencial',
    ],
    [
        'sector' => 'Hostelería',
        'title' => 'Proyecto confidencial',
    ],
    [
        'sector' => 'Servicios profesionales',
        'title' => 'Proyecto confidencial',
    ],
];
?>
<section class="sj-home-section sj-home-projects" id="proyectos" aria-labelledby="proyectos-title">
    <div class="sj-container">
        <header class="sj-section-head">
            <p class="sj-eyebrow"><?php esc_html_e('02 — Proyectos', 'sj-theme'); ?></p>
            <h2 id="proyectos-title"><?php esc_html_e('Trabajos que conectan.', 'sj-theme'); ?></h2>
            <p class="sj-lead">
                <?php esc_html_e('Una selección de trabajos donde estrategia, diseño y tecnología se encuentran. Los casos completos se irán publicando con contexto y resultados.', 'sj-theme'); ?>
            </p>
        </header>

        <div class="sj-projects__grid">
            <?php foreach ($sj_projects as $sj_index => $sj_project) : ?>
                <a class="sj-project-card" href="<?php echo esc_url(home_url('/proyectos/')); ?>">
                    <div class="sj-project-card__media" aria-hidden="true">
                        <span class="sj-project-card__line"></span>
                        <span class="sj-project-card__num"><?php echo esc_html(str_pad((string) ($sj_index + 1), 2, '0', STR_PAD_LEFT)); ?></span>
                    </div>
                    <div class="sj-project-card__body">
                        <span class="sj-card__label"><?php echo esc_html($sj_project['sector']); ?></span>
                        <h3 class="sj-project-card__title"><?php echo esc_html($sj_project['title']); ?></h3>
                        <span class="sj-card__meta"><?php esc_html_e('Caso en preparación', 'sj-theme'); ?></span>
                        <span class="sj-card__cta"><?php esc_html_e('Ver proyectos', 'sj-theme'); ?></span>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>
