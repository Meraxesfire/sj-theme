<?php
defined('ABSPATH') || exit;

add_action('wp_head', 'sj_geo_schema', 20);

function sj_geo_schema(): void
{
    if (is_admin() || !is_singular('page') || sj_is_local_environment()) {
        return;
    }

    $schema = [];

    if (is_page_template('page-servicios.php')) {
        $services = sj_get_services();
        $items = [];
        $position = 1;
        foreach ($services as $service) {
            $items[] = [
                '@type' => 'ListItem',
                'position' => $position++,
                'item' => [
                    '@type' => 'Service',
                    'name' => $service['title'],
                    'description' => $service['text'],
                    'url' => home_url('/servicios/#' . $service['slug']),
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => get_bloginfo('name'),
                        'url' => home_url('/'),
                    ],
                    'areaServed' => 'ES',
                    'availableLanguage' => ['es'],
                ],
            ];
        }
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'ItemList',
            'name' => 'Servicios de SJProline',
            'url' => home_url('/servicios/'),
            'itemListElement' => $items,
        ];
    }

    if (empty($schema)) {
        return;
    }

    echo '<script type="application/ld+json">' . wp_json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>' . "\n";
}
