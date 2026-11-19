<?php
defined('ABSPATH') || exit;

get_header();
?>
<section class="sj-container sj-404">
    <p class="sj-eyebrow"><?php esc_html_e('Error 404', 'sj-theme'); ?></p>
    <h1><?php esc_html_e('La línea se ha cortado.', 'sj-theme'); ?></h1>
    <p>
        <?php esc_html_e('No encontramos esa página. Puede que haya cambiado de sitio o que el enlace ya no exista.', 'sj-theme'); ?>
    </p>
    <div class="sj-actions">
        <a class="sj-btn sj-btn--primary" href="<?php echo esc_url(home_url('/')); ?>">
            <?php esc_html_e('Volver al inicio', 'sj-theme'); ?>
        </a>
        <a class="sj-btn sj-btn--ghost" href="<?php echo esc_url(home_url('/proyectos/')); ?>">
            <?php esc_html_e('Ver proyectos', 'sj-theme'); ?>
        </a>
    </div>
</section>
<?php
get_footer();
