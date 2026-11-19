<?php
defined('ABSPATH') || exit;

function sj_is_local_environment(): bool
{
    if (function_exists('wp_get_environment_type') && wp_get_environment_type() !== 'production') {
        return true;
    }

    $host = wp_parse_url(home_url(), PHP_URL_HOST);

    return is_string($host) && in_array($host, ['localhost', '127.0.0.1', '::1'], true);
}

add_filter('robots_txt', 'sj_local_robots_txt', 10, 2);

function sj_local_robots_txt(string $output, bool $public): string
{
    if (!sj_is_local_environment()) {
        return $output;
    }

    return "User-agent: *\nDisallow: /\n";
}

add_filter('wp_robots', 'sj_local_robots');

function sj_local_robots(array $robots): array
{
    if (sj_is_local_environment()) {
        $robots['noindex'] = true;
        $robots['nofollow'] = true;
    }

    return $robots;
}
