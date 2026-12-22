<?php
defined('ABSPATH') || exit;

$sj_privacy_link = sprintf(
    __('Acepto la <a href="%s">política de privacidad</a>.', 'sj-theme'),
    esc_url(home_url('/politica-de-privacidad/'))
);
?>
<section class="sj-container sj-form-hero" aria-labelledby="contacto-title">
    <div class="sj-form-hero__grid">
        <div>
            <p class="sj-eyebrow">Contacto</p>
            <h1 id="contacto-title" class="sj-form-title" aria-label="<?php echo esc_attr(__('Hablemos de tu próxima línea de conexión.', 'sj-theme')); ?>"><?php sj_form_render_title(__('Hablemos de tu próxima línea de conexión.', 'sj-theme'), __('línea de conexión', 'sj-theme')); ?></h1>
            <p class="sj-form-hero__lead">SJProline es una agencia de marketing digital, branding y diseño web en España. Cuéntanos qué necesitas y te responderemos por este formulario.</p>
            <div class="sj-form-hero__social">
                <?php get_template_part('template-parts/components/social-links', null, ['context' => 'contacto']); ?>
            </div>
        </div>
    </div>
</section>

<section class="sj-container sj-form-panel" aria-label="<?php echo esc_attr__('Formulario de contacto', 'sj-theme'); ?>">
    <div class="sj-form-panel__body">
        <form class="sj-form" method="post" action="<?php echo esc_url(sj_form_page_url('contacto')); ?>" aria-label="<?php echo esc_attr__('Formulario de contacto', 'sj-theme'); ?>" data-sj-form data-ajax-url="<?php echo esc_url(admin_url('admin-ajax.php')); ?>">
            <?php sj_form_render_status('contacto'); ?>
            <?php sj_form_render_hidden_fields('contacto'); ?>
            <div class="sj-form__row">
                <?php sj_form_render_input('contacto', 'nombre', __('Nombre', 'sj-theme'), 'text', true, 'name'); ?>
                <?php sj_form_render_input('contacto', 'email', __('Email', 'sj-theme'), 'email', true, 'email'); ?>
            </div>
            <div class="sj-form__row">
                <?php sj_form_render_input('contacto', 'telefono', __('Teléfono', 'sj-theme'), 'tel', false, 'tel'); ?>
                <?php sj_form_render_input('contacto', 'asunto', __('Asunto', 'sj-theme'), 'text', true, 'off'); ?>
            </div>
            <?php sj_form_render_textarea('contacto', 'mensaje', __('Mensaje', 'sj-theme'), true); ?>
            <?php sj_form_render_checkbox('contacto', 'privacidad', $sj_privacy_link); ?>
            <div class="sj-form__footer">
                <p>Usamos tus datos solo para responder a esta conversación. También puedes escribirnos a <a href="mailto:info@sjproline.com">info@sjproline.com</a>.</p>
                <button class="sj-btn sj-btn--primary" type="submit" data-sj-submit>Enviar mensaje</button>
            </div>
        </form>
    </div>
</section>
