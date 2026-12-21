<?php
defined('ABSPATH') || exit;

$sj_all = $args['projects'] ?? [];
$sj_per_page = 6;
$sj_total = count($sj_all);
$sj_total_pages = max(1, (int) ceil($sj_total / $sj_per_page));
$sj_paged = isset($_GET['proyectos_pagina']) ? max(1, (int) $_GET['proyectos_pagina']) : 1;
$sj_paged = min($sj_paged, $sj_total_pages);
$sj_offset = ($sj_paged - 1) * $sj_per_page;
$sj_projects = array_slice($sj_all, $sj_offset, $sj_per_page);
$sj_base_url = get_permalink();
?>
<section class="sj-proyectos__trabajo" id="proyectos-lista" aria-labelledby="sj-proyectos-trabajo-title">
    <div class="sj-proyectos__intro">
        <div class="sj-proyectos__intro-head" data-sj-reveal>
            <h2 class="sj-sr-only" id="sj-proyectos-trabajo-title"><?php esc_html_e('Clientes', 'sj-theme'); ?></h2>
            <p class="sj-proyectos__intro-lead">
                <?php
                $sj_lead_words = preg_split('/\s+/u', trim(__('Estos son algunos de los clientes que han confiado en SJ Proline para dar forma a su marca, su presencia digital y su comunicación.', 'sj-theme')));
                $sj_accent_words = ['marca,', 'presencia', 'digital', 'comunicación.'];
                foreach ($sj_lead_words as $sj_i => $sj_word) {
                    $sj_is_accent = in_array($sj_word, $sj_accent_words, true);
                    printf(
                        '<span class="sj-proyectos__lead-word%s" style="--sj-word-i:%d">%s</span> ',
                        $sj_is_accent ? ' is-accent' : '',
                        (int) $sj_i,
                        esc_html($sj_word)
                    );
                }
                ?>
            </p>
        </div>
        <p class="sj-proyectos__intro-hint"><?php esc_html_e('Pulsa un nombre para abrir su ficha.', 'sj-theme'); ?></p>
    </div>

    <div class="sj-proyectos__lista" data-proyectos-lista>
        <?php foreach ($sj_projects as $sj_project) : ?>
            <?php
            $sj_dialog_id = 'sj-proyecto-dialog-' . $sj_project['id'];
            $sj_ficha_id = 'sj-proyecto-ficha-' . $sj_project['id'];
            $sj_image = $sj_project['slides'][0]['image'];
            ?>
            <article class="sj-proyectos__item" data-proyectos-item data-proyecto="<?php echo esc_attr($sj_project['id']); ?>">
                <button
                    class="sj-proyectos__trigger"
                    type="button"
                    data-proyectos-open
                    data-open="<?php echo esc_attr($sj_dialog_id); ?>"
                    aria-haspopup="dialog"
                    aria-controls="<?php echo esc_attr($sj_dialog_id); ?>"
                >
                    <span class="sj-proyectos__image" style="--sj-proyectos-image: url('<?php echo esc_url($sj_image); ?>');" aria-hidden="true"></span>
                    <span class="sj-proyectos__index"><?php echo esc_html($sj_project['index']); ?></span>
                    <span class="sj-proyectos__name"><?php echo esc_html($sj_project['name']); ?></span>
                </button>
                <a class="sj-proyectos__fallback" data-proyectos-fallback href="#<?php echo esc_attr($sj_ficha_id); ?>">
                    <?php esc_html_e('Ver ficha de', 'sj-theme'); ?>
                    <?php echo esc_html($sj_project['name']); ?>
                </a>
            </article>
        <?php endforeach; ?>
    </div>

    <?php if ($sj_total_pages > 1) : ?>
        <nav class="sj-proyectos__pager" aria-label="<?php esc_attr_e('Paginación de proyectos', 'sj-theme'); ?>">
            <?php if ($sj_paged > 1) : ?>
                <a class="sj-proyectos__pager-arrow" href="<?php echo esc_url(add_query_arg('proyectos_pagina', $sj_paged - 1, $sj_base_url) . '#proyectos-lista'); ?>" aria-label="<?php esc_attr_e('Página anterior', 'sj-theme'); ?>">
                    <span class="sj-proyectos__pager-arrow-icon" aria-hidden="true">&larr;</span>
                    <span class="sj-proyectos__pager-arrow-text"><?php esc_html_e('Anterior', 'sj-theme'); ?></span>
                </a>
            <?php else : ?>
                <span class="sj-proyectos__pager-arrow is-disabled" aria-hidden="true">
                    <span class="sj-proyectos__pager-arrow-icon">&larr;</span>
                    <span class="sj-proyectos__pager-arrow-text"><?php esc_html_e('Anterior', 'sj-theme'); ?></span>
                </span>
            <?php endif; ?>

            <ol class="sj-proyectos__pager-pages">
                <?php for ($sj_i = 1; $sj_i <= $sj_total_pages; $sj_i++) : ?>
                    <?php $sj_is_current = $sj_i === $sj_paged; ?>
                    <li>
                        <a class="sj-proyectos__pager-page<?php echo $sj_is_current ? ' is-active' : ''; ?>" href="<?php echo esc_url(add_query_arg('proyectos_pagina', $sj_i, $sj_base_url) . '#proyectos-lista'); ?>"<?php echo $sj_is_current ? ' aria-current="page"' : ''; ?> aria-label="<?php echo esc_attr(sprintf(__('Página %d', 'sj-theme'), $sj_i)); ?>">
                            <span class="sj-proyectos__pager-num"><?php echo esc_html(sprintf('%02d', $sj_i)); ?></span>
                            <span class="sj-proyectos__pager-line" aria-hidden="true"></span>
                        </a>
                    </li>
                <?php endfor; ?>
            </ol>

            <?php if ($sj_paged < $sj_total_pages) : ?>
                <a class="sj-proyectos__pager-arrow" href="<?php echo esc_url(add_query_arg('proyectos_pagina', $sj_paged + 1, $sj_base_url) . '#proyectos-lista'); ?>" aria-label="<?php esc_attr_e('Página siguiente', 'sj-theme'); ?>">
                    <span class="sj-proyectos__pager-arrow-text"><?php esc_html_e('Siguiente', 'sj-theme'); ?></span>
                    <span class="sj-proyectos__pager-arrow-icon" aria-hidden="true">&rarr;</span>
                </a>
            <?php else : ?>
                <span class="sj-proyectos__pager-arrow is-disabled" aria-hidden="true">
                    <span class="sj-proyectos__pager-arrow-text"><?php esc_html_e('Siguiente', 'sj-theme'); ?></span>
                    <span class="sj-proyectos__pager-arrow-icon">&rarr;</span>
                </span>
            <?php endif; ?>
        </nav>
        <p class="sj-sr-only" aria-live="polite"><?php echo esc_html(sprintf(__('Página %1$d de %2$d', 'sj-theme'), $sj_paged, $sj_total_pages)); ?></p>
    <?php endif; ?>
</section>

<?php foreach ($sj_projects as $sj_project) : ?>
    <?php get_template_part('template-parts/proyectos/dialog', null, ['project' => $sj_project]); ?>
<?php endforeach; ?>

<?php foreach ($sj_projects as $sj_project) : ?>
    <?php get_template_part('template-parts/proyectos/ficha', null, ['project' => $sj_project]); ?>
<?php endforeach; ?>
