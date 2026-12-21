<?php
defined('ABSPATH') || exit;

add_action('add_meta_boxes_proyecto', 'sj_proyectos_add_meta_boxes');
add_action('save_post_proyecto', 'sj_proyectos_save_meta', 10, 2);
add_action('admin_enqueue_scripts', 'sj_proyectos_admin_assets');

function sj_proyectos_add_meta_boxes(): void
{
    add_meta_box(
        'sj_proyecto_slides',
        __('Contenido del proyecto (diapositivas)', 'sj-theme'),
        'sj_proyectos_render_meta_box',
        'proyecto',
        'normal',
        'high'
    );
}

function sj_proyectos_admin_assets(string $hook): void
{
    $screen = function_exists('get_current_screen') ? get_current_screen() : null;
    if (!$screen || $screen->post_type !== 'proyecto') {
        return;
    }
    if (!in_array($hook, ['post.php', 'post-new.php'], true)) {
        return;
    }
    wp_enqueue_media();
    wp_add_inline_script('jquery', sj_proyectos_admin_js());
    wp_add_inline_style('wp-admin', sj_proyectos_admin_css());
}

function sj_proyectos_meta_fields(): array
{
    return [
        'sj_slide2_text' => ['type' => 'textarea'],
        'sj_slide2_image' => ['type' => 'image'],
        'sj_slide3_text' => ['type' => 'textarea'],
        'sj_slide3_image' => ['type' => 'image'],
    ];
}

function sj_proyectos_render_meta_box(\WP_Post $post): void
{
    wp_nonce_field('sj_proyecto_meta', 'sj_proyecto_meta_nonce');

    $s2_text = (string) get_post_meta($post->ID, '_sj_slide2_text', true);
    $s2_img  = (int) get_post_meta($post->ID, '_sj_slide2_image', true);
    $s3_text = (string) get_post_meta($post->ID, '_sj_slide3_text', true);
    $s3_img  = (int) get_post_meta($post->ID, '_sj_slide3_image', true);
    ?>
    <div class="sj-pm">
        <p class="sj-pm__intro">
            <?php esc_html_e('La diapositiva 1 usa el título y la imagen de portada (columna derecha). Aquí solo configuras las diapositivas 2 y 3.', 'sj-theme'); ?>
        </p>

        <div class="sj-pm__slide">
            <h3 class="sj-pm__slide-title"><span class="sj-pm__badge">2</span> <?php esc_html_e('Punto de partida', 'sj-theme'); ?></h3>
            <p class="sj-pm__field-label"><label for="sj_slide2_text"><?php esc_html_e('Texto', 'sj-theme'); ?></label></p>
            <textarea id="sj_slide2_text" name="sj_slide2_text" rows="4" class="large-text"><?php echo esc_textarea($s2_text); ?></textarea>
            <?php sj_proyectos_image_field('sj_slide2_image', $s2_img); ?>
        </div>

        <div class="sj-pm__slide">
            <h3 class="sj-pm__slide-title"><span class="sj-pm__badge">3</span> <?php esc_html_e('El resultado', 'sj-theme'); ?></h3>
            <p class="sj-pm__field-label"><label for="sj_slide3_text"><?php esc_html_e('Texto', 'sj-theme'); ?></label></p>
            <textarea id="sj_slide3_text" name="sj_slide3_text" rows="4" class="large-text"><?php echo esc_textarea($s3_text); ?></textarea>
            <?php sj_proyectos_image_field('sj_slide3_image', $s3_img); ?>
        </div>
    </div>
    <?php
}

function sj_proyectos_image_field(string $name, int $attachment_id): void
{
    $image_url = $attachment_id > 0 ? (string) wp_get_attachment_image_url($attachment_id, 'medium') : '';
    $has = $image_url !== '';
    ?>
    <div class="sj-pm__image" data-sj-image-field>
        <p class="sj-pm__field-label"><?php esc_html_e('Imagen', 'sj-theme'); ?></p>
        <div class="sj-pm__preview" style="<?php echo $has ? '' : 'display:none;'; ?>">
            <img src="<?php echo esc_url($image_url); ?>" alt="" />
        </div>
        <input type="hidden" name="<?php echo esc_attr($name); ?>" value="<?php echo esc_attr((string) $attachment_id); ?>" class="sj-pm__image-id" />
        <p class="sj-pm__image-actions">
            <button type="button" class="button sj-pm__pick"><?php esc_html_e('Elegir imagen', 'sj-theme'); ?></button>
            <button type="button" class="button-link sj-pm__remove" style="<?php echo $has ? '' : 'display:none;'; ?>"><?php esc_html_e('Quitar imagen', 'sj-theme'); ?></button>
        </p>
    </div>
    <?php
}

function sj_proyectos_save_meta(int $post_id, \WP_Post $post): void
{
    if (!isset($_POST['sj_proyecto_meta_nonce']) || !wp_verify_nonce((string) $_POST['sj_proyecto_meta_nonce'], 'sj_proyecto_meta')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (wp_is_post_revision($post_id)) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }

    $text_fields = ['sj_slide2_text', 'sj_slide3_text'];
    foreach ($text_fields as $field) {
        $value = isset($_POST[$field]) ? sanitize_textarea_field(wp_unslash((string) $_POST[$field])) : '';
        if ($value !== '') {
            update_post_meta($post_id, '_' . $field, $value);
        } else {
            delete_post_meta($post_id, '_' . $field);
        }
    }

    $image_fields = ['sj_slide2_image', 'sj_slide3_image'];
    foreach ($image_fields as $field) {
        $value = isset($_POST[$field]) ? absint($_POST[$field]) : 0;
        if ($value > 0) {
            update_post_meta($post_id, '_' . $field, $value);
        } else {
            delete_post_meta($post_id, '_' . $field);
        }
    }
}

function sj_proyectos_admin_css(): string
{
    return <<<'CSS'
.sj-pm__intro{margin:0 0 16px;color:#50575e}
.sj-pm__slide{padding:16px 0;border-top:1px solid #dcdcde}
.sj-pm__slide-title{margin:0 0 10px;font-size:14px}
.sj-pm__badge{display:inline-block;min-width:22px;padding:2px 6px;margin-right:6px;border-radius:3px;background:#2271b1;color:#fff;font-size:12px;line-height:1.4;text-align:center}
.sj-pm__field-label{margin:10px 0 4px;font-weight:600}
.sj-pm__image{margin-top:12px}
.sj-pm__preview img{display:block;max-width:280px;height:auto;margin:8px 0;border:1px solid #dcdcde}
.sj-pm__image-actions{margin:8px 0 0;display:flex;gap:12px;align-items:center}
.sj-pm__remove{color:#b32d2e}
CSS;
}

function sj_proyectos_admin_js(): string
{
    $title = wp_json_encode(__('Elegir imagen', 'sj-theme'));
    $button = wp_json_encode(__('Usar esta imagen', 'sj-theme'));
    return <<<JS
jQuery(function($){
  $(document).on('click', '.sj-pm__pick', function(e){
    e.preventDefault();
    var wrap = $(this).closest('[data-sj-image-field]');
    var frame = wp.media({ title: {$title}, button: { text: {$button} }, multiple: false, library: { type: 'image' } });
    frame.on('select', function(){
      var attachment = frame.state().get('selection').first().toJSON();
      var url = (attachment.sizes && attachment.sizes.medium ? attachment.sizes.medium.url : attachment.url);
      wrap.find('.sj-pm__image-id').val(attachment.id);
      wrap.find('.sj-pm__preview img').attr('src', url);
      wrap.find('.sj-pm__preview, .sj-pm__remove').show();
    });
    frame.open();
  });
  $(document).on('click', '.sj-pm__remove', function(e){
    e.preventDefault();
    var wrap = $(this).closest('[data-sj-image-field]');
    wrap.find('.sj-pm__image-id').val('');
    wrap.find('.sj-pm__preview img').attr('src', '');
    wrap.find('.sj-pm__preview, .sj-pm__remove').hide();
  });
});
JS;
}
