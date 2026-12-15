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

function sj_form_render_title(string $title, string $highlight = ''): void
{
    $words = preg_split('/\s+/u', trim($title)) ?: [];
    $lastWord = count($words) - 1;
    $letterIndex = 0;
    $highlightStart = null;
    $highlightEnd = null;

    if ($highlight !== '') {
        $normalize = static function (string $value): string {
            $lower = function_exists('mb_strtolower') ? mb_strtolower($value, 'UTF-8') : $value;
            return preg_replace('/[^\p{L}\p{N}]+/u', '', $lower) ?: '';
        };

        $needle = array_map($normalize, preg_split('/\s+/u', trim($highlight)) ?: []);
        $haystack = array_map($normalize, $words);
        $needleLength = count($needle);

        for ($index = 0; $index <= count($haystack) - $needleLength; $index++) {
            if (array_slice($haystack, $index, $needleLength) === $needle) {
                $highlightStart = $index;
                $highlightEnd = $index + $needleLength - 1;
                break;
            }
        }
    }

    echo '<span class="sj-form-title__visual" aria-hidden="true">';

    foreach ($words as $wordIndex => $word) {
        if ($highlightStart !== null && $wordIndex === $highlightStart) {
            echo '<span class="sj-form-title__highlight">';
        }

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

        echo '</span>';

        if ($highlightEnd !== null && $wordIndex === $highlightEnd) {
            echo '</span>';
        }

        if ($wordIndex !== $lastWord) {
            echo ' ';
        }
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

function sj_form_email_logo_url(): string
{
    $logo = sj_media_url('logo_light');

    if (!is_string($logo) || $logo === '') {
        return SJ_THEME_URI . '/assets/img/logo-sjproline-light.png';
    }

    return $logo;
}

function sj_form_email_meta(string $kind): array
{
    if ($kind === 'presupuesto') {
        return [
            'eyebrow' => __('Nueva solicitud · Presupuesto', 'sj-theme'),
            'title' => __('Ha llegado una nueva solicitud de presupuesto.', 'sj-theme'),
            'intro' => __('Alguien ha rellenado el formulario de presupuesto de la web. Aquí tienes los detalles para preparar la propuesta.', 'sj-theme'),
            'footer' => __('Este mensaje se ha generado automáticamente desde el formulario de presupuesto.', 'sj-theme'),
        ];
    }

    return [
        'eyebrow' => __('Nuevo mensaje · Contacto', 'sj-theme'),
        'title' => __('Ha entrado una nueva línea de conexión.', 'sj-theme'),
        'intro' => __('Alguien ha rellenado el formulario de contacto de la web. Aquí tienes los detalles.', 'sj-theme'),
        'footer' => __('Este mensaje se ha generado automáticamente desde el formulario de contacto.', 'sj-theme'),
    ];
}

function sj_form_email_text(string $kind, array $values): string
{
    $kinds = sj_form_kinds();
    $labels = sj_form_labels($kind);
    $lines = [
        $kinds[$kind]['label'] ?? $kind,
        sj_form_page_url($kind),
        '',
    ];

    foreach ($labels as $key => $label) {
        if ($key === 'privacidad' || ($values[$key] ?? '') === '') {
            continue;
        }

        $value = (string) $values[$key];
        if (in_array($key, ['servicio', 'presupuesto', 'plazo'], true)) {
            $value = sj_form_option_label($key, $value);
        }

        $lines[] = $label . ': ' . $value;
    }

    $lines[] = '';
    $lines[] = __('Privacidad: aceptada', 'sj-theme');

    return implode("\n", $lines);
}

function sj_form_email_html(string $kind, array $values): string
{
    $meta = sj_form_email_meta($kind);
    $labels = sj_form_labels($kind);
    $logo_url = esc_url(sj_form_email_logo_url());
    $site_url = esc_url(home_url('/'));
    $site_host = wp_parse_url(home_url('/'), PHP_URL_HOST);
    $site_host = is_string($site_host) && $site_host !== '' ? $site_host : 'sjproline.com';
    $preheader = esc_html($meta['intro']);
    $eyebrow = esc_html($meta['eyebrow']);
    $title = esc_html($meta['title']);
    $intro = esc_html($meta['intro']);
    $footer = esc_html($meta['footer']);
    $reply_note = esc_html__('Puedes responder directamente a este correo: la persona quedará como destinataria (Reply-To).', 'sj-theme');
    $privacy_label = esc_html__('Privacidad aceptada', 'sj-theme');

    $rows_html = '';
    foreach ($labels as $key => $label) {
        if ($key === 'privacidad' || $key === 'mensaje' || $key === 'descripcion') {
            continue;
        }

        $value = (string) ($values[$key] ?? '');
        if ($value === '') {
            continue;
        }

        if (in_array($key, ['servicio', 'presupuesto', 'plazo'], true)) {
            $value = sj_form_option_label($key, $value);
        }

        $safe_value = esc_html($value);
        if ($key === 'email') {
            $safe_value = '<a href="' . esc_url('mailto:' . $value) . '" style="color:#5b8cff;text-decoration:none;">' . esc_html($value) . '</a>';
        }

        $rows_html .= '<tr>'
            . '<td width="36%" style="padding:14px 16px;background:#151b2a;border:1px solid rgba(255,255,255,0.08);border-radius:10px;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;letter-spacing:0.12em;text-transform:uppercase;color:#9aa3b2;vertical-align:top;">' . esc_html($label) . '</td>'
            . '<td width="64%" style="padding:14px 16px;background:#0b0f1a;border:1px solid rgba(255,255,255,0.08);border-radius:10px;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#f7f7f7;font-weight:500;vertical-align:top;">' . $safe_value . '</td>'
            . '</tr>';
    }

    $message_key = $kind === 'presupuesto' ? 'descripcion' : 'mensaje';
    $message_label = $labels[$message_key] ?? __('Mensaje', 'sj-theme');
    $message_raw = (string) ($values[$message_key] ?? '');
    $message_html = nl2br(esc_html($message_raw));
    $message_block = '';
    if ($message_raw !== '') {
        $message_block = '<tr><td style="padding:10px 36px 28px 36px;">'
            . '<p style="margin:0 0 10px 0;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9aa3b2;">' . esc_html($message_label) . '</p>'
            . '<div style="padding:22px 20px;background:#0b0f1a;border:1px solid rgba(255,255,255,0.08);border-left:4px solid #3772ff;border-radius:10px;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:16px;line-height:1.8;color:#f7f7f7;">' . $message_html . '</div>'
            . '</td></tr>';
    }

    return '<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark light">
  <meta name="supported-color-schemes" content="dark light">
  <title>' . $eyebrow . '</title>
</head>
<body style="margin:0;padding:0;background:#0b0f1a;color:#f7f7f7;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">' . $preheader . '</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0f1a;background-color:#0b0f1a;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;">
          <tr>
            <td style="padding:8px 4px 24px 4px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <img src="' . $logo_url . '" alt="SJ Proline" width="150" style="display:block;width:150px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;">
                  </td>
                  <td align="right" style="vertical-align:middle;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;letter-spacing:0.14em;text-transform:uppercase;color:#9aa3b2;">
                    <a href="' . $site_url . '" style="color:#9aa3b2;text-decoration:none;">' . esc_html($site_host) . '</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#101625;background-color:#101625;border:1px solid rgba(255,255,255,0.10);border-radius:20px;overflow:hidden;">
              <div style="height:4px;line-height:4px;font-size:0;background:#3772ff;background:linear-gradient(90deg,#3772ff 0%,#5b8cff 45%,#ff5a36 100%);">&nbsp;</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:36px 36px 10px 36px;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;">
                    <p style="margin:0 0 14px 0;font-size:12px;line-height:1.4;letter-spacing:0.16em;text-transform:uppercase;color:#5b8cff;font-weight:700;">' . $eyebrow . '</p>
                    <h1 style="margin:0;font-family:\'Clash Display\',Arial Black,Helvetica,sans-serif;font-size:34px;line-height:1.12;letter-spacing:-0.02em;color:#f7f7f7;font-weight:600;">' . $title . '</h1>
                    <p style="margin:16px 0 0 0;font-size:16px;line-height:1.75;color:#9aa3b2;">' . $intro . '</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:24px 36px 8px 36px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0 10px;">
                      ' . $rows_html . '
                    </table>
                  </td>
                </tr>
                ' . $message_block . '
                <tr>
                  <td style="padding:0 36px 32px 36px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding-top:20px;border-top:1px solid rgba(255,255,255,0.10);font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:#9aa3b2;">
                          <span style="display:inline-block;padding:6px 10px;background:rgba(55,114,255,0.12);border-radius:999px;color:#5b8cff;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;font-weight:700;">' . $privacy_label . '</span>
                          <p style="margin:14px 0 0 0;">' . $reply_note . '</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 6px 0 6px;font-family:\'Satoshi\',Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#6f7a8a;text-align:center;">
              <p style="margin:0;color:#9aa3b2;font-weight:500;">SJ Proline · Marketing digital, branding y desarrollo web</p>
              <p style="margin:6px 0 0 0;"><a href="' . $site_url . '" style="color:#5b8cff;text-decoration:none;">www.sjproline.com</a></p>
              <p style="margin:14px 0 0 0;">' . $footer . '</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>';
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

    $message = sj_form_email_html($kind, $values);
    $alt_body = sj_form_email_text($kind, $values);
    $headers = [
        'Content-Type: text/html; charset=UTF-8',
        'Reply-To: ' . $values['email'],
    ];

    $set_alt_body = static function ($phpmailer) use ($alt_body): void {
        if (is_object($phpmailer) && is_callable([$phpmailer, 'addCustomHeader']) && property_exists($phpmailer, 'AltBody')) {
            $phpmailer->AltBody = $alt_body;
        }
    };

    add_action('phpmailer_init', $set_alt_body);
    try {
        $sent = wp_mail(sj_form_recipients($kind), $subject, $message, $headers);
    } finally {
        remove_action('phpmailer_init', $set_alt_body);
    }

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
