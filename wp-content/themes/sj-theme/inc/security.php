<?php
defined('ABSPATH') || exit;

add_filter('xmlrpc_enabled', '__return_false');
add_filter('the_generator', '__return_empty_string');

function sj_remove_pingback_header(array $headers): array
{
    unset($headers['X-Pingback']);

    return $headers;
}

add_filter('wp_headers', 'sj_remove_pingback_header');
