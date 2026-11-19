<?php
defined('ABSPATH') || exit;

add_action('admin_menu', 'sj_add_settings_page');
add_action('admin_init', 'sj_register_settings');

function sj_default_settings(): array
{
    return [
        'contact_email' => 'info@sjproline.com',
        'budget_email' => 'julio.cacela@sjproline.com',
        'enable_project_logo' => 1,
        'enable_project_secondary_metric' => 1,
        'enable_project_external_link' => 1,
    ];
}

function sj_get_settings(): array
{
    $options = get_option('sj_theme_settings', []);
    if (!is_array($options)) {
        $options = [];
    }

    return wp_parse_args($options, sj_default_settings());
}

function sj_get_setting(string $key, mixed $default = ''): mixed
{
    $options = sj_get_settings();

    return array_key_exists($key, $options) ? $options[$key] : $default;
}

function sj_add_settings_page(): void
{
    add_theme_page(
        __('Ajustes SJProline', 'sj-theme'),
        __('SJProline', 'sj-theme'),
        'manage_options',
        'sj-theme-settings',
        'sj_render_settings_page'
    );
}

function sj_register_settings(): void
{
    register_setting('sj_theme_settings', 'sj_theme_settings', [
        'type' => 'array',
        'sanitize_callback' => 'sj_sanitize_settings',
        'default' => sj_default_settings(),
    ]);

    add_settings_section(
        'sj_settings_contact',
        __('Correo', 'sj-theme'),
        'sj_settings_contact_intro',
        'sj-theme-settings'
    );

    add_settings_field(
        'contact_email',
        __('Email de contacto', 'sj-theme'),
        'sj_settings_text_field',
        'sj-theme-settings',
        'sj_settings_contact',
        ['key' => 'contact_email', 'type' => 'email']
    );

    add_settings_field(
        'budget_email',
        __('Email de presupuesto', 'sj-theme'),
        'sj_settings_text_field',
        'sj-theme-settings',
        'sj_settings_contact',
        ['key' => 'budget_email', 'type' => 'email']
    );

    add_settings_section(
        'sj_settings_projects',
        __('Proyectos', 'sj-theme'),
        'sj_settings_projects_intro',
        'sj-theme-settings'
    );

    add_settings_field(
        'enable_project_logo',
        __('Mostrar logo del cliente', 'sj-theme'),
        'sj_settings_checkbox_field',
        'sj-theme-settings',
        'sj_settings_projects',
        ['key' => 'enable_project_logo']
    );

    add_settings_field(
        'enable_project_secondary_metric',
        __('Mostrar métrica secundaria', 'sj-theme'),
        'sj_settings_checkbox_field',
        'sj-theme-settings',
        'sj_settings_projects',
        ['key' => 'enable_project_secondary_metric']
    );

    add_settings_field(
        'enable_project_external_link',
        __('Mostrar enlace externo', 'sj-theme'),
        'sj_settings_checkbox_field',
        'sj-theme-settings',
        'sj_settings_projects',
        ['key' => 'enable_project_external_link']
    );
}

function sj_settings_contact_intro(): void
{
    echo '<p>' . esc_html__('Direcciones que reciben los formularios. No se guardan datos en la base de datos.', 'sj-theme') . '</p>';
}

function sj_settings_projects_intro(): void
{
    echo '<p>' . esc_html__('Activa o desactiva los campos opcionales de las fichas de proyecto.', 'sj-theme') . '</p>';
}

function sj_settings_text_field(array $args): void
{
    $options = sj_get_settings();
    $key = $args['key'] ?? '';
    $type = $args['type'] ?? 'text';
    $value = $options[$key] ?? '';

    printf(
        '<input type="%s" id="%s" name="sj_theme_settings[%s]" value="%s" class="regular-text">',
        esc_attr($type),
        esc_attr($key),
        esc_attr($key),
        esc_attr($value)
    );
}

function sj_settings_checkbox_field(array $args): void
{
    $options = sj_get_settings();
    $key = $args['key'] ?? '';
    $value = !empty($options[$key]);

    printf(
        '<label><input type="checkbox" id="%s" name="sj_theme_settings[%s]" value="1" %s> %s</label>',
        esc_attr($key),
        esc_attr($key),
        checked($value, true, false),
        esc_html__('Activo', 'sj-theme')
    );
}

function sj_sanitize_settings(mixed $input): array
{
    $defaults = sj_default_settings();
    $input = is_array($input) ? $input : [];
    $output = [];

    $output['contact_email'] = isset($input['contact_email']) ? sanitize_email($input['contact_email']) : $defaults['contact_email'];
    if (!is_email($output['contact_email'])) {
        $output['contact_email'] = $defaults['contact_email'];
    }

    $output['budget_email'] = isset($input['budget_email']) ? sanitize_email($input['budget_email']) : $defaults['budget_email'];
    if (!is_email($output['budget_email'])) {
        $output['budget_email'] = $defaults['budget_email'];
    }

    foreach (['enable_project_logo', 'enable_project_secondary_metric', 'enable_project_external_link'] as $key) {
        $output[$key] = !empty($input[$key]) ? 1 : 0;
    }

    return $output;
}

function sj_render_settings_page(): void
{
    if (!current_user_can('manage_options')) {
        return;
    }
    ?>
    <div class="wrap">
        <h1><?php echo esc_html(get_admin_page_title()); ?></h1>
        <form action="options.php" method="post">
            <?php
            settings_fields('sj_theme_settings');
            do_settings_sections('sj-theme-settings');
            submit_button();
            ?>
        </form>
    </div>
    <?php
}
