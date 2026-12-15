<?php
defined('ABSPATH') || exit;

$sj_privacy_link = sprintf(
    __('Acepto la <a href="%s">política de privacidad</a>.', 'sj-theme'),
    esc_url(home_url('/politica-de-privacidad/'))
);
?>
<section class="sj-container sj-form-hero" aria-labelledby="presupuesto-title">
    <div class="sj-form-hero__grid">
        <div>
            <p class="sj-eyebrow">Presupuesto</p>
            <h1 id="presupuesto-title" class="sj-form-title" aria-label="<?php echo esc_attr(__('Pongamos la conexión en marcha.', 'sj-theme')); ?>"><?php sj_form_render_title(__('Pongamos la conexión en marcha.', 'sj-theme'), __('conexión', 'sj-theme')); ?></h1>
            <p class="sj-form-hero__lead">Cuanto mejor entendamos el punto de partida, más precisa será la propuesta. No hace falta que lo tengas todo decidido.</p>
        </div>
        <aside class="sj-form-hero__aside">
            <p>Necesitamos tres cosas para empezar.</p>
            <ul>
                <li>Qué necesitas</li>
                <li>Qué plazo manejas</li>
                <li>Por dónde quieres empezar</li>
            </ul>
        </aside>
    </div>
</section>

<section class="sj-container sj-form-panel" aria-label="<?php echo esc_attr__('Formulario de presupuesto', 'sj-theme'); ?>">
    <div class="sj-form-panel__body">
        <form class="sj-form" method="post" action="<?php echo esc_url(sj_form_page_url('presupuesto')); ?>" aria-label="<?php echo esc_attr__('Formulario de presupuesto', 'sj-theme'); ?>" data-sj-form data-ajax-url="<?php echo esc_url(admin_url('admin-ajax.php')); ?>">
            <?php sj_form_render_status('presupuesto'); ?>
            <?php sj_form_render_hidden_fields('presupuesto'); ?>
            <div class="sj-form__row">
                <?php sj_form_render_input('presupuesto', 'nombre', __('Nombre', 'sj-theme'), 'text', true, 'name'); ?>
                <?php sj_form_render_input('presupuesto', 'empresa', __('Empresa', 'sj-theme'), 'text', false, 'organization'); ?>
            </div>
            <div class="sj-form__row">
                <?php sj_form_render_input('presupuesto', 'email', __('Email', 'sj-theme'), 'email', true, 'email'); ?>
                <?php sj_form_render_input('presupuesto', 'telefono', __('Teléfono', 'sj-theme'), 'tel', false, 'tel'); ?>
            </div>
            <div class="sj-form__row">
                <?php sj_form_render_select('presupuesto', 'servicio', __('Servicio', 'sj-theme'), true); ?>
                <?php sj_form_render_select('presupuesto', 'plazo', __('Plazo', 'sj-theme'), false); ?>
            </div>
            <?php sj_form_render_select('presupuesto', 'presupuesto', __('Presupuesto estimado', 'sj-theme'), false); ?>
            <?php sj_form_render_textarea('presupuesto', 'descripcion', __('Cuéntanos el proyecto', 'sj-theme'), true); ?>
            <?php sj_form_render_checkbox('presupuesto', 'privacidad', $sj_privacy_link); ?>
            <div class="sj-form__footer">
                <p>Usamos tus datos solo para preparar esta propuesta.</p>
                <button class="sj-btn sj-btn--primary" type="submit" data-sj-submit>Enviar solicitud</button>
            </div>
        </form>
    </div>
</section>
