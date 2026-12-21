<?php
defined('ABSPATH') || exit;

add_action('init', 'sj_proyectos_register_cpt');

function sj_proyectos_register_cpt(): void
{
    $labels = [
        'name'                  => __('Proyectos', 'sj-theme'),
        'singular_name'         => __('Proyecto', 'sj-theme'),
        'menu_name'             => __('Proyectos', 'sj-theme'),
        'name_admin_bar'        => __('Proyecto', 'sj-theme'),
        'add_new'               => __('Añadir proyecto', 'sj-theme'),
        'add_new_item'          => __('Añadir nuevo proyecto', 'sj-theme'),
        'edit_item'             => __('Editar proyecto', 'sj-theme'),
        'new_item'              => __('Nuevo proyecto', 'sj-theme'),
        'view_item'             => __('Ver proyecto', 'sj-theme'),
        'search_items'          => __('Buscar proyectos', 'sj-theme'),
        'not_found'             => __('No hay proyectos todavía.', 'sj-theme'),
        'not_found_in_trash'    => __('No hay proyectos en la papelera.', 'sj-theme'),
        'all_items'             => __('Todos los proyectos', 'sj-theme'),
        'featured_image'        => __('Imagen de portada (lista y diapositiva 1)', 'sj-theme'),
        'set_featured_image'    => __('Elegir imagen de portada', 'sj-theme'),
        'remove_featured_image' => __('Quitar imagen de portada', 'sj-theme'),
        'use_featured_image'    => __('Usar como imagen de portada', 'sj-theme'),
    ];

    register_post_type('proyecto', [
        'labels'              => $labels,
        'public'              => false,
        'publicly_queryable'  => false,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'show_in_rest'        => false,
        'has_archive'         => false,
        'rewrite'             => false,
        'query_var'           => false,
        'exclude_from_search' => true,
        'capability_type'     => 'post',
        'map_meta_cap'        => true,
        'supports'            => ['title', 'thumbnail', 'page-attributes', 'revisions'],
        'menu_icon'           => 'dashicons-portfolio',
        'menu_position'       => 20,
    ]);
}
