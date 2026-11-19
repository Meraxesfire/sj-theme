<?php
defined('ABSPATH') || exit;

function sj_skip_link(): void
{
    echo '<a class="sj-skip" href="#main">' . esc_html__('Saltar al contenido', 'sj-theme') . '</a>';
}

function sj_site_logo(): void
{
    printf(
        '<a class="sj-brand" href="%s" rel="home" aria-label="%s"><img class="sj-brand__logo--light" src="%s" alt="" width="1920" height="583" fetchpriority="high"><img class="sj-brand__logo--dark" src="%s" alt="" width="1925" height="586"></a>',
        esc_url(home_url('/')),
        esc_attr(get_bloginfo('name')),
        esc_url(SJ_THEME_URI . '/assets/img/logo-contraste-claro.png'),
        esc_url(SJ_THEME_URI . '/assets/img/logo-contraste-oscuro.png')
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
