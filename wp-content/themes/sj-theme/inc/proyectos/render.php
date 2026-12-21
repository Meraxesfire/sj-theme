<?php
defined('ABSPATH') || exit;

function sj_proyectos_image_fallback(): string
{
    return SJ_THEME_URI . '/assets/img/proyecto-placeholder.png';
}

function sj_proyectos_image_url(int $attachment_id, string $size = 'large'): string
{
    if ($attachment_id > 0) {
        $url = wp_get_attachment_image_url($attachment_id, $size);
        if (is_string($url) && $url !== '') {
            return $url;
        }
    }

    return sj_proyectos_image_fallback();
}

function sj_proyectos_project_from_post(\WP_Post $post, int $index): array
{
    $title = get_the_title($post);
    $thumb_id = (int) get_post_thumbnail_id($post);
    $cover = sj_proyectos_image_url($thumb_id, 'large');

    $s2_text = trim((string) get_post_meta($post->ID, '_sj_slide2_text', true));
    $s3_text = trim((string) get_post_meta($post->ID, '_sj_slide3_text', true));
    $s2_img  = sj_proyectos_image_url((int) get_post_meta($post->ID, '_sj_slide2_image', true), 'large');
    $s3_img  = sj_proyectos_image_url((int) get_post_meta($post->ID, '_sj_slide3_image', true), 'large');

    if ($s2_text === '') {
        $s2_text = __('Contenido pendiente de definir.', 'sj-theme');
    }
    if ($s3_text === '') {
        $s3_text = __('Contenido pendiente de definir.', 'sj-theme');
    }

    return [
        'id'     => (string) $post->post_name,
        'index'  => sprintf('%02d', $index),
        'name'   => $title,
        'slides' => [
            [
                'cover' => true,
                'image' => $cover,
                'title' => $title,
            ],
            [
                'label' => __('Punto de partida', 'sj-theme'),
                'image' => $s2_img,
                'title' => __('Punto de partida', 'sj-theme'),
                'text'  => $s2_text,
            ],
            [
                'label' => __('El resultado', 'sj-theme'),
                'image' => $s3_img,
                'title' => __('El resultado', 'sj-theme'),
                'text'  => $s3_text,
            ],
        ],
    ];
}

function sj_proyectos_get_items(): array
{
    $posts = get_posts([
        'post_type'        => 'proyecto',
        'post_status'      => 'publish',
        'numberposts'      => -1,
        'orderby'          => ['menu_order' => 'ASC', 'title' => 'ASC'],
        'suppress_filters' => false,
    ]);

    if ($posts === []) {
        return [];
    }

    $items = [];
    foreach (array_values($posts) as $i => $post) {
        if ($post instanceof \WP_Post) {
            $items[] = sj_proyectos_project_from_post($post, $i + 1);
        }
    }

    return $items;
}
