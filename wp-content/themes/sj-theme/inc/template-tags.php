<?php
defined('ABSPATH') || exit;

function sj_skip_link(): void
{
    echo '<a class="sj-skip" href="#main">' . esc_html__('Saltar al contenido', 'sj-theme') . '</a>';
}

function sj_site_logo(): void
{
    printf(
        '<a class="sj-brand" href="%s" rel="home" aria-label="%s">%s%s</a>',
        esc_url(home_url('/')),
        esc_attr(get_bloginfo('name')),
        sj_media('logo_contraste_claro', [
            'class' => 'sj-brand__logo--light',
            'alt' => '',
            'width' => 1920,
            'height' => 583,
            'loading' => '',
            'fetchpriority' => 'high',
        ]),
        sj_media('logo_contraste_oscuro', [
            'class' => 'sj-brand__logo--dark',
            'alt' => '',
            'width' => 1925,
            'height' => 586,
            'loading' => '',
        ])
    );
}

function sj_archive_title(): string
{
    if (is_home() && !is_front_page()) {
        return single_post_title('', false);
    }

    if (is_category()) {
        return single_cat_title('', false);
    }

    if (is_search()) {
        return sprintf(__('Resultados para «%s»', 'sj-theme'), get_search_query());
    }

    if (is_404()) {
        return __('Página no encontrada', 'sj-theme');
    }

    return get_the_archive_title();
}

function sj_posted_on(): void
{
    printf(
        '<time class="sj-meta__date" datetime="%s">%s</time>',
        esc_attr(get_the_date(DATE_W3C)),
        esc_html(get_the_date())
    );
}

function sj_render_split_title(string $title, string $highlight = ''): void
{
    $words = preg_split('/\s+/u', trim($title)) ?: [];
    $last_word = count($words) - 1;
    $letter_index = 0;
    $highlight_start = null;
    $highlight_end = null;

    if ($highlight !== '') {
        $normalize = static function (string $value): string {
            $lower = function_exists('mb_strtolower') ? mb_strtolower($value, 'UTF-8') : $value;
            return preg_replace('/[^\p{L}\p{N}]+/u', '', $lower) ?: '';
        };

        $needle = array_map($normalize, preg_split('/\s+/u', trim($highlight)) ?: []);
        $haystack = array_map($normalize, $words);
        $needle_length = count($needle);

        for ($index = 0; $index <= count($haystack) - $needle_length; $index++) {
            if (array_slice($haystack, $index, $needle_length) === $needle) {
                $highlight_start = $index;
                $highlight_end = $index + $needle_length - 1;
                break;
            }
        }
    }

    echo '<span class="sj-split-title" aria-hidden="true">';

    foreach ($words as $word_index => $word) {
        if ($highlight_start !== null && $word_index === $highlight_start) {
            echo '<span class="sj-split-title__highlight">';
        }

        echo '<span class="sj-split-title__word">';
        $letters = preg_split('//u', $word, -1, PREG_SPLIT_NO_EMPTY) ?: [];

        foreach ($letters as $letter) {
            $delay = 20 + ((($letter_index * 37 + 11) % 17) * 34);
            $drift = (($letter_index * 19 + 5) % 11) - 5;

            printf(
                '<span class="sj-split-title__char" style="--sj-char-delay:%dms;--sj-char-drift:%d">%s</span>',
                $delay,
                $drift,
                esc_html($letter)
            );

            $letter_index++;
        }

        echo '</span>';

        if ($highlight_end !== null && $word_index === $highlight_end) {
            echo '</span>';
        }

        if ($word_index !== $last_word) {
            echo ' ';
        }
    }

    echo '</span>';
}

function sj_entry_meta(): void
{
    $categories = get_the_category_list(', ');
    if ($categories) {
        echo '<span class="sj-meta__categories">' . wp_kses_post($categories) . '</span>';
    }
}

function sj_the_content(): void
{
    the_content();

    wp_link_pages([
        'before' => '<nav class="sj-page-links" aria-label="' . esc_attr__('Páginas', 'sj-theme') . '">',
        'after' => '</nav>',
    ]);
}

function sj_legal_wrap_sections(string $html): string
{
    if (!class_exists('DOMDocument') || trim($html) === '') {
        return $html;
    }

    $document = new DOMDocument();
    $previous_errors = libxml_use_internal_errors(true);
    $loaded = $document->loadHTML(
        '<?xml encoding="UTF-8"><div id="sj-legal-content">' . $html . '</div>',
        LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD
    );
    libxml_clear_errors();
    libxml_use_internal_errors($previous_errors);

    if (!$loaded) {
        return $html;
    }

    $root = null;
    foreach ($document->childNodes as $node) {
        if ($node instanceof DOMElement && $node->tagName === 'div' && $node->getAttribute('id') === 'sj-legal-content') {
            $root = $node;
            break;
        }
    }

    if (!$root) {
        return $html;
    }

    $nodes = [];
    foreach ($root->childNodes as $node) {
        $nodes[] = $node;
    }

    $details = null;
    $body = null;

    foreach ($nodes as $node) {
        $is_heading = $node instanceof DOMElement && in_array(strtolower($node->tagName), ['h1', 'h2'], true);

        if ($is_heading) {
            $heading = $document->createElement('h2');
            foreach ($node->attributes as $attribute) {
                if (in_array($attribute->name, ['class', 'id'], true)) {
                    $heading->setAttribute($attribute->name, $attribute->value);
                }
            }
            while ($node->firstChild) {
                $heading->appendChild($node->firstChild);
            }

            $summary = $document->createElement('summary');
            $summary->setAttribute('class', 'sj-legal__summary');
            $summary->appendChild($heading);

            $details = $document->createElement('details');
            $details->setAttribute('class', 'sj-legal__item');

            $body = $document->createElement('div');
            $body->setAttribute('class', 'sj-legal__body');

            $root->insertBefore($details, $node);
            $details->appendChild($summary);
            $details->appendChild($body);
            $root->removeChild($node);
            continue;
        }

        if ($details && $body) {
            $body->appendChild($node);
        }
    }

    $empty_items = [];
    foreach ($root->childNodes as $item) {
        if (!$item instanceof DOMElement || $item->tagName !== 'details') {
            continue;
        }

        $has_content = false;
        foreach ($item->childNodes as $child) {
            if ($child instanceof DOMElement && $child->getAttribute('class') === 'sj-legal__body') {
                foreach ($child->childNodes as $node) {
                    if ($node instanceof DOMElement || trim($node->textContent) !== '') {
                        $has_content = true;
                        break 2;
                    }
                }
            }
        }

        if (!$has_content) {
            $empty_items[] = $item;
        }
    }

    foreach ($empty_items as $item) {
        $root->removeChild($item);
    }

    foreach ($root->childNodes as $item) {
        if ($item instanceof DOMElement && $item->tagName === 'details') {
            $item->setAttribute('open', 'open');
            break;
        }
    }

    $output = '';
    foreach ($root->childNodes as $node) {
        $output .= $document->saveHTML($node);
    }

    return $output;
}

function sj_legal_content(): void
{
    ob_start();
    the_content();
    $content = ob_get_clean();

    echo sj_legal_wrap_sections($content);

    wp_link_pages([
        'before' => '<nav class="sj-page-links" aria-label="' . esc_attr__('Páginas', 'sj-theme') . '">',
        'after' => '</nav>',
    ]);
}
