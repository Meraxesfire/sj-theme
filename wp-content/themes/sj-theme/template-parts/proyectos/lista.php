<?php
defined('ABSPATH') || exit;

$sj_projects = $args['projects'] ?? [];
?>
<section class="sj-proyectos__trabajo" id="proyectos-lista" aria-labelledby="sj-proyectos-trabajo-title">
    <div class="sj-proyectos__intro">
        <h2 class="sj-proyectos__section-label sj-eyebrow" id="sj-proyectos-trabajo-title"><?php esc_html_e('Lista de nombres', 'sj-theme'); ?></h2>
        <p><?php esc_html_e('Desplázate despacio. Pulsa un nombre para abrir su ficha.', 'sj-theme'); ?></p>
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
                    <span class="sj-proyectos__sector"><?php echo esc_html('Maqueta · ' . $sj_project['sector']); ?></span>
                </button>
                <a class="sj-proyectos__fallback" data-proyectos-fallback href="#<?php echo esc_attr($sj_ficha_id); ?>">
                    <?php esc_html_e('Ver ficha de', 'sj-theme'); ?>
                    <?php echo esc_html($sj_project['name']); ?>
                </a>
            </article>
        <?php endforeach; ?>
    </div>
</section>

<?php foreach ($sj_projects as $sj_project) : ?>
    <?php get_template_part('template-parts/proyectos/dialog', null, ['project' => $sj_project]); ?>
<?php endforeach; ?>

<?php foreach ($sj_projects as $sj_project) : ?>
    <?php get_template_part('template-parts/proyectos/ficha', null, ['project' => $sj_project]); ?>
<?php endforeach; ?>
