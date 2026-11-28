<?php
defined('ABSPATH') || exit;

function sj_proyectos_demo(): array
{
    $images = [
        SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png',
        SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png',
        SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png',
        SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png',
        SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png',
        SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png',
        SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png',
        SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png',
        SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png',
        SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png',
        SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png',
    ];
    $need = 'Texto de muestra para explicar la necesidad. Se sustituirá por contenido real cuando esté disponible.';
    $answer = 'Texto de muestra para explicar la solución y el papel de cada elemento.';
    $result = 'Texto de muestra para describir el cambio. Sin cifras inventadas.';

    return [
        [
            'id' => 'tekipo',
            'index' => '01',
            'name' => 'Tekipo',
            'sector' => 'Deporte',
            'slides' => [
                ['cover' => true, 'image' => $images[0], 'title' => 'Una línea nueva.'],
                ['label' => 'El punto de partida', 'image' => $images[1], 'title' => 'Orden dentro del ruido.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => $images[2], 'title' => 'Sistema, no piezas.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => $images[7], 'title' => 'Más claridad.', 'text' => $result],
            ],
        ],
        [
            'id' => 'luzya',
            'index' => '02',
            'name' => 'Luzya',
            'sector' => 'Tecnología',
            'slides' => [
                ['cover' => true, 'image' => $images[3], 'title' => 'Ver el producto.'],
                ['label' => 'El punto de partida', 'image' => $images[4], 'title' => 'Una promesa poco nítida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => $images[5], 'title' => 'Lenguaje y sistema.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => $images[6], 'title' => 'Una historia continua.', 'text' => $result],
            ],
        ],
        [
            'id' => 'palmaclinic',
            'index' => '03',
            'name' => 'Palmaclinic',
            'sector' => 'Medicina',
            'slides' => [
                ['cover' => true, 'image' => $images[7], 'title' => 'Rumbo claro.'],
                ['label' => 'El punto de partida', 'image' => $images[8], 'title' => 'Muchas piezas, poco relato.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => $images[9], 'title' => 'Una experiencia continua.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => $images[0], 'title' => 'Menos fricción.', 'text' => $result],
            ],
        ],
        [
            'id' => 'ambar',
            'index' => '04',
            'name' => 'Ámbar',
            'sector' => 'Retail',
            'slides' => [
                ['cover' => true, 'image' => $images[3], 'title' => 'Calidez con criterio.'],
                ['label' => 'El punto de partida', 'image' => $images[4], 'title' => 'Identidad dispersa.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => $images[0], 'title' => 'Un sistema reconocible.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => $images[1], 'title' => 'Coherencia en cada punto.', 'text' => $result],
            ],
        ],
        [
            'id' => 'orbita',
            'index' => '05',
            'name' => 'Órbita',
            'sector' => 'Servicios',
            'slides' => [
                ['cover' => true, 'image' => $images[4], 'title' => 'Todo en su órbita.'],
                ['label' => 'El punto de partida', 'image' => $images[0], 'title' => 'Canales sin centro.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => $images[1], 'title' => 'Una dirección compartida.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => $images[2], 'title' => 'Más foco.', 'text' => $result],
            ],
        ],
    ];
}
