<?php
defined('ABSPATH') || exit;

add_action('template_redirect', 'sj_handle_form_submission');
add_action('wp_ajax_sj_form_submit', 'sj_handle_ajax_form_submission');
add_action('wp_ajax_nopriv_sj_form_submit', 'sj_handle_ajax_form_submission');

function sj_form_kinds(): array
{
    return [
        'contacto' => [
            'label' => __('Contacto', 'sj-theme'),
            'page' => 'contacto',
            'subject' => __('Contacto', 'sj-theme'),
            'setting' => 'contact_emails',
        ],
        'presupuesto' => [
            'label' => __('Presupuesto', 'sj-theme'),
            'page' => 'presupuesto',
            'subject' => __('Presupuesto', 'sj-theme'),
            'setting' => 'budget_emails',
        ],
    ];
}

function sj_form_state(string $kind, ?array $state = null): array
{
    static $states = [];

    if ($state !== null) {
        $states[$kind] = $state;
    }

    return $states[$kind] ?? ['errors' => [], 'values' => [], 'status' => ''];
}

function sj_form_recipients(string $kind): array
{
    $kinds = sj_form_kinds();
    $setting = $kinds[$kind]['setting'] ?? 'contact_emails';
    $emails = sj_parse_email_list(sj_get_setting($setting, ''));

    if ($emails === []) {
        $emails = sj_parse_email_list(sj_default_settings()[$setting] ?? '');
    }

    return $emails;
}

function sj_form_page_url(string $kind): string
{
    $kinds = sj_form_kinds();
    $slug = $kinds[$kind]['page'] ?? 'contacto';

    return home_url('/' . $slug . '/');
}

function sj_form_labels(string $kind): array
{
    if ($kind === 'presupuesto') {
        return [
            'nombre' => __('Nombre', 'sj-theme'),
            'empresa' => __('Empresa', 'sj-theme'),
            'email' => __('Email', 'sj-theme'),
            'telefono' => __('Teléfono', 'sj-theme'),
            'servicio' => __('Servicio', 'sj-theme'),
            'presupuesto' => __('Presupuesto estimado', 'sj-theme'),
            'plazo' => __('Plazo', 'sj-theme'),
            'descripcion' => __('Cuéntanos el proyecto', 'sj-theme'),
            'privacidad' => __('Privacidad', 'sj-theme'),
        ];
    }

    return [
        'nombre' => __('Nombre', 'sj-theme'),
        'email' => __('Email', 'sj-theme'),
        'telefono' => __('Teléfono', 'sj-theme'),
        'asunto' => __('Asunto', 'sj-theme'),
        'mensaje' => __('Mensaje', 'sj-theme'),
        'privacidad' => __('Privacidad', 'sj-theme'),
    ];
}

function sj_form_select_options(string $key): array
{
    if ($key === 'servicio') {
        $options = ['' => __('Elige un servicio', 'sj-theme')];
        foreach (sj_get_services() as $service) {
            $options[$service['slug']] = $service['title'];
        }

        return $options;
    }

    if ($key === 'presupuesto') {
        return [
            '' => __('Elige una orientación', 'sj-theme'),
            'menos-3000' => __('Menos de 3.000 €', 'sj-theme'),
            '3000-10000' => __('3.000 € – 10.000 €', 'sj-theme'),
            '10000-25000' => __('10.000 € – 25.000 €', 'sj-theme'),
            'mas-25000' => __('Más de 25.000 €', 'sj-theme'),
            'por-definir' => __('Aún no lo sé', 'sj-theme'),
        ];
    }

    return [
        '' => __('Elige un plazo', 'sj-theme'),
        'lo-antes-posible' => __('Lo antes posible', 'sj-theme'),
        '1-3-meses' => __('Entre 1 y 3 meses', 'sj-theme'),
        '3-6-meses' => __('Entre 3 y 6 meses', 'sj-theme'),
        'mas-adelante' => __('Más adelante', 'sj-theme'),
    ];
}

function sj_form_option_label(string $key, string $value): string
{
    $options = sj_form_select_options($key);

    return $options[$value] ?? $value;
}

function sj_form_value(string $kind, string $key): string
{
    $state = sj_form_state($kind);

    return (string) ($state['values'][$key] ?? '');
}

function sj_form_error(string $kind, string $key): string
{
    $state = sj_form_state($kind);

    return (string) ($state['errors'][$key] ?? '');
}

function sj_form_render_error(string $kind, string $key): void
{
    $error = sj_form_error($kind, $key);
    if ($error === '') {
        return;
    }

    printf(
        '<span class="sj-form__error" id="sj-%s-%s-error">%s</span>',
        esc_attr($kind),
        esc_attr($key),
        esc_html($error)
    );
}

function sj_form_render_title(string $title): void
{
    $words = preg_split('/\s+/u', trim($title)) ?: [];
    $lastWord = count($words) - 1;
    $letterIndex = 0;

    echo '<span class="sj-form-title__visual" aria-hidden="true">';

    foreach ($words as $wordIndex => $word) {
        echo '<span class="sj-form-title__word">';
        $letters = preg_split('//u', $word, -1, PREG_SPLIT_NO_EMPTY) ?: [];

        foreach ($letters as $letter) {
            $delay = 20 + ((($letterIndex * 37 + 11) % 17) * 34);
            $drift = (($letterIndex * 19 + 5) % 11) - 5;

            printf(
                '<span class="sj-form-title__char" style="--sj-char-delay:%dms;--sj-char-drift:%d">%s</span>',
                $delay,
                $drift,
                esc_html($letter)
            );

            $letterIndex++;
        }

        echo '</span>' . ($wordIndex === $lastWord ? '' : ' ');
    }

    echo '</span>';
}

function sj_form_placeholder(string $label, bool $required): string
{
    $upper = function_exists('mb_strtoupper') ? mb_strtoupper($label, 'UTF-8') : strtoupper($label);

    return $upper . ($required ? ' *' : '');
}

function sj_form_render_input(string $kind, string $key, string $label, string $type = 'text', bool $required = false, string $autocomplete = ''): void
{
    $id = 'sj-' . $kind . '-' . $key;
    $error = sj_form_error($kind, $key);
    $described_by = $error === '' ? '' : $id . '-error';
    $attrs = '';

    if ($required) {
        $attrs .= ' required';
    }
    if ($autocomplete !== '') {
        $attrs .= ' autocomplete="' . esc_attr($autocomplete) . '"';
    }
    if ($error !== '') {
        $attrs .= ' aria-invalid="true"';
    }
    if ($described_by !== '') {
        $attrs .= ' aria-describedby="' . esc_attr($described_by) . '"';
    }

    printf('<div class="sj-form__field%s">', $error === '' ? '' : ' has-error');
    printf('<label class="sj-sr-only" for="%s">%s</label>', esc_attr($id), esc_html($label));
    printf(
        '<input id="%s" class="sj-form__input" type="%s" name="%s" value="%s" placeholder="%s" data-sj-field%s>',
        esc_attr($id),
        esc_attr($type),
        esc_attr($key),
        esc_attr(sj_form_value($kind, $key)),
        esc_attr(sj_form_placeholder($label, $required)),
        $attrs
    );
    sj_form_render_error($kind, $key);
    echo '</div>';
}

function sj_form_render_textarea(string $kind, string $key, string $label, bool $required = false): void
{
    $id = 'sj-' . $kind . '-' . $key;
    $error = sj_form_error($kind, $key);
    $described_by = $id . '-hint';
    $attrs = '';

    if ($required) {
        $attrs .= ' required';
    }
    if ($error !== '') {
        $described_by .= ' ' . $id . '-error';
        $attrs .= ' aria-invalid="true"';
    }

    printf('<div class="sj-form__field sj-form__field--wide%s">', $error === '' ? '' : ' has-error');
    printf('<label class="sj-sr-only" for="%s">%s</label>', esc_attr($id), esc_html($label));
    printf(
        '<textarea id="%s" class="sj-form__input sj-form__textarea" name="%s" rows="6" maxlength="2000" placeholder="%s" aria-describedby="%s" data-sj-field%s>%s</textarea>',
        esc_attr($id),
        esc_attr($key),
        esc_attr(sj_form_placeholder($label, $required)),
        esc_attr($described_by),
        $attrs,
        esc_textarea(sj_form_value($kind, $key))
    );
    printf('<span class="sj-form__hint" id="%s">%s <span data-sj-counter>0</span>/2000</span>', esc_attr($id . '-hint'), esc_html__('Máximo 2000 caracteres.', 'sj-theme'));
    sj_form_render_error($kind, $key);
    echo '</div>';
}

function sj_form_render_select(string $kind, string $key, string $label, bool $required = false): void
{
    $id = 'sj-' . $kind . '-' . $key;
    $error = sj_form_error($kind, $key);
    $described_by = $error === '' ? '' : $id . '-error';
    $attrs = '';

    if ($required) {
        $attrs .= ' required';
    }
    if ($error !== '') {
        $attrs .= ' aria-invalid="true"';
    }
    if ($described_by !== '') {
        $attrs .= ' aria-describedby="' . esc_attr($described_by) . '"';
    }

    printf('<div class="sj-form__field%s">', $error === '' ? '' : ' has-error');
    printf('<label class="sj-sr-only" for="%s">%s</label>', esc_attr($id), esc_html($label));
    printf('<select id="%s" class="sj-form__input sj-form__select" name="%s" data-sj-field%s>', esc_attr($id), esc_attr($key), $attrs);

    foreach (sj_form_select_options($key) as $value => $option_label) {
        $text = $value === '' ? sj_form_placeholder($label, $required) : $option_label;
        printf(
            '<option value="%s"%s>%s</option>',
            esc_attr($value),
            selected(sj_form_value($kind, $key), $value, false),
            esc_html($text)
        );
    }

    echo '</select>';
    sj_form_render_error($kind, $key);
    echo '</div>';
}

function sj_form_render_checkbox(string $kind, string $key, string $label_html): void
{
    $id = 'sj-' . $kind . '-' . $key;
    $error = sj_form_error($kind, $key);
    $checked = sj_form_value($kind, $key) === '1';
    $described_by = $error === '' ? '' : $id . '-error';
    $attrs = ' required';

    if ($error !== '') {
        $attrs .= ' aria-invalid="true" aria-describedby="' . esc_attr($described_by) . '"';
    }

    printf('<div class="sj-form__check%s">', $error === '' ? '' : ' has-error');
    printf(
        '<label for="%s"><input id="%s" type="checkbox" name="%s" value="1" data-sj-field%s> <span>%s</span></label>',
        esc_attr($id),
        esc_attr($id),
        esc_attr($key),
        $attrs,
        wp_kses_post($label_html)
    );
    sj_form_render_error($kind, $key);
    echo '</div>';
}

function sj_form_render_hidden_fields(string $kind): void
{
    wp_nonce_field('sj_form_' . $kind, 'sj_form_nonce');
    echo '<input type="hidden" name="action" value="sj_form_submit">';
    printf('<input type="hidden" name="sj_form_kind" value="%s">', esc_attr($kind));
    printf('<input type="hidden" name="sj_form_time" value="%d">', time());
    echo '<div class="sj-form__honeypot" aria-hidden="true"><label for="sj-website-' . esc_attr($kind) . '">' . esc_html__('Deja este campo vacío', 'sj-theme') . '</label><input id="sj-website-' . esc_attr($kind) . '" type="text" name="sj_website" tabindex="-1" autocomplete="off"></div>';
}

function sj_form_render_status(string $kind): void
{
    $state = sj_form_state($kind);
    $message = '';
    $type = '';
    $query_status = isset($_GET['sj']) ? sanitize_key(wp_unslash($_GET['sj'])) : '';

    if ($query_status === 'ok') {
        $message = __('Mensaje enviado. Te responderemos pronto.', 'sj-theme');
        $type = 'success';
    } elseif (($state['status'] ?? '') === 'error') {
        $message = (string) ($state['errors']['form'] ?? __('Revisa los campos marcados y vuelve a intentarlo.', 'sj-theme'));
        $type = 'error';
    }

    printf('<div class="sj-form__status%s" data-sj-form-status role="status" aria-live="polite">', $type === '' ? '' : ' is-' . $type);
    echo esc_html($message);
    echo '</div>';
}

function sj_form_rate_limit_ok(string $kind, array $values = []): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $identity = $values['email'] ?? '';
    $key = 'sj_form_limit_' . $kind . '_' . substr(wp_hash($ip . '|' . $identity . '|' . $kind), 0, 16);
    $count = (int) get_transient($key);

    if ($count >= 3) {
        return false;
    }

    set_transient($key, $count + 1, 10 * MINUTE_IN_SECONDS);

    return true;
}

function sj_form_process(string $kind, array $raw): array
{
    $errors = [];
    $values = [];
    $data = wp_unslash($raw);
    $labels = sj_form_labels($kind);
    $nonce = isset($data['sj_form_nonce']) ? sanitize_text_field($data['sj_form_nonce']) : '';

    if ($nonce === '' || !wp_verify_nonce($nonce, 'sj_form_' . $kind)) {
        $errors['form'] = __('No se pudo verificar el formulario. Recarga la página e inténtalo de nuevo.', 'sj-theme');
    }

    if (!empty($data['sj_website'])) {
        $errors['form'] = __('No se pudo enviar el mensaje.', 'sj-theme');
    }

    $time = isset($data['sj_form_time']) ? (int) $data['sj_form_time'] : 0;
    if ($time === 0 || time() - $time < 5) {
        $errors['form'] = __('Envío demasiado rápido. Vuelve a intentarlo en unos segundos.', 'sj-theme');
    }

    foreach ($labels as $key => $label) {
        if ($key === 'privacidad') {
            $values[$key] = !empty($data[$key]) ? '1' : '';
        } elseif ($key === 'email') {
            $values[$key] = isset($data[$key]) ? sanitize_email($data[$key]) : '';
        } elseif ($key === 'mensaje' || $key === 'descripcion') {
            $values[$key] = isset($data[$key]) ? sanitize_textarea_field($data[$key]) : '';
        } else {
            $values[$key] = isset($data[$key]) ? sanitize_text_field($data[$key]) : '';
        }
    }

    foreach ($labels as $key => $label) {
        if ($key === 'privacidad') {
            if ($values[$key] !== '1') {
                $errors[$key] = __('Necesitamos tu aceptación para poder responderte.', 'sj-theme');
            }
            continue;
        }

        if ($key === 'telefono' || $key === 'empresa' || ($kind === 'presupuesto' && ($key === 'presupuesto' || $key === 'plazo'))) {
            continue;
        }

        if ($values[$key] === '') {
            $errors[$key] = sprintf(__('Añade %s.', 'sj-theme'), strtolower($label));
            continue;
        }

        if ($key === 'email' && !is_email($values[$key])) {
            $errors[$key] = __('Escribe un email válido.', 'sj-theme');
        }

        if (in_array($key, ['servicio', 'presupuesto', 'plazo'], true)) {
            $options = sj_form_select_options($key);
            if (!array_key_exists($values[$key], $options) || $values[$key] === '') {
                $errors[$key] = __('Elige una opción válida.', 'sj-theme');
            }
        }
    }

    if ($errors !== []) {
        return ['ok' => false, 'errors' => $errors, 'values' => $values];
    }

    if (!sj_form_rate_limit_ok($kind, $values)) {
        return [
            'ok' => false,
            'errors' => ['form' => __('Has enviado varias solicitudes seguidas. Espera unos minutos antes de volver a intentarlo.', 'sj-theme')],
            'values' => $values,
        ];
    }

    $kinds = sj_form_kinds();
    $subject_detail = $kind === 'contacto' ? $values['asunto'] : $values['nombre'];
    $subject = '[Web] ' . $kinds[$kind]['subject'] . ': ' . $subject_detail;
    $subject = str_replace(["\r", "\n"], '', sanitize_text_field($subject));

    $lines = [
        sprintf(__('Formulario: %s', 'sj-theme'), $kinds[$kind]['label']),
        sprintf(__('Página: %s', 'sj-theme'), sj_form_page_url($kind)),
        '',
    ];

    foreach ($labels as $key => $label) {
        if ($key === 'privacidad' || $values[$key] === '') {
            continue;
        }
        if (in_array($key, ['servicio', 'presupuesto', 'plazo'], true)) {
            $lines[] = $label . ': ' . sj_form_option_label($key, $values[$key]);
        } else {
            $lines[] = $label . ': ' . $values[$key];
        }
    }

    $lines[] = __('Privacidad: aceptada', 'sj-theme');
    $headers = [
        'Content-Type: text/plain; charset=UTF-8',
        'Reply-To: ' . $values['email'],
    ];
    $sent = wp_mail(sj_form_recipients($kind), $subject, implode("\n", $lines), $headers);

    if (!$sent) {
        return [
            'ok' => false,
            'errors' => ['form' => __('No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.', 'sj-theme')],
            'values' => $values,
        ];
    }

    return ['ok' => true, 'errors' => [], 'values' => $values];
}

function sj_handle_form_submission(): void
{
    if (!is_page(['contacto', 'presupuesto'])) {
        return;
    }

    $kind = isset($_POST['sj_form_kind']) ? sanitize_key(wp_unslash($_POST['sj_form_kind'])) : '';
    if (!array_key_exists($kind, sj_form_kinds())) {
        return;
    }

    $result = sj_form_process($kind, $_POST);

    if ($result['ok']) {
        wp_safe_redirect(esc_url_raw(add_query_arg('sj', 'ok', sj_form_page_url($kind))));
        exit;
    }

    sj_form_state($kind, [
        'errors' => $result['errors'],
        'values' => $result['values'],
        'status' => 'error',
    ]);
}

function sj_handle_ajax_form_submission(): void
{
    $kind = isset($_POST['sj_form_kind']) ? sanitize_key(wp_unslash($_POST['sj_form_kind'])) : '';
    if (!array_key_exists($kind, sj_form_kinds())) {
        wp_send_json_error(['message' => __('Formulario no válido.', 'sj-theme')], 400);
    }

    $result = sj_form_process($kind, $_POST);

    if ($result['ok']) {
        wp_send_json_success(['message' => __('Mensaje enviado. Te responderemos pronto.', 'sj-theme')]);
    }

    wp_send_json_error([
        'message' => $result['errors']['form'] ?? __('Revisa los campos marcados y vuelve a intentarlo.', 'sj-theme'),
        'errors' => $result['errors'],
    ], 400);
}
