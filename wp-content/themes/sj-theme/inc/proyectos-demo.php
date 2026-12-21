<?php
defined('ABSPATH') || exit;

function sj_proyectos_demo(): array
{
    $need = 'Contenido pendiente de definir.';
    $answer = 'Contenido pendiente de definir.';
    $result = 'Contenido pendiente de definir.';

    return [
        [
            'id' => 'arkhe-psicologia',
            'index' => '01',
            'name' => "Arkhe Psicología",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => "Arkhe Psicología"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'bicicletas-aljarafe',
            'index' => '02',
            'name' => "Bicicletas Aljarafe",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => "Bicicletas Aljarafe"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'canete-sevilla',
            'index' => '03',
            'name' => "Cañete Sevilla",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => "Cañete Sevilla"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'carolina-tovar-de-sousa',
            'index' => '04',
            'name' => "Carolina Tovar de Sousa",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => "Carolina Tovar de Sousa"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'clinica-dental-cid',
            'index' => '05',
            'name' => "Clínica Dental Cid",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => "Clínica Dental Cid"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'clinica-dental-parque-goya',
            'index' => '06',
            'name' => "Clínica Dental Parque Goya",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => "Clínica Dental Parque Goya"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'clinical-trainers',
            'index' => '07',
            'name' => "Clinical Trainers",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => "Clinical Trainers"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'dentyarte',
            'index' => '08',
            'name' => "Dentyarte",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => "Dentyarte"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'estanterias-para-furgonetas',
            'index' => '09',
            'name' => "Estanterías para Furgonetas",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => "Estanterías para Furgonetas"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'excellent-staff',
            'index' => '10',
            'name' => "Excellent Staff",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => "Excellent Staff"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'grupo-adriano',
            'index' => '11',
            'name' => "Grupo Adriano",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => "Grupo Adriano"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'iovi',
            'index' => '12',
            'name' => "IOVI",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => "IOVI"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'luzya-multiservicios',
            'index' => '13',
            'name' => "Luzya Multiservicios",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => "Luzya Multiservicios"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'maramesa',
            'index' => '14',
            'name' => "Maramesa",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => "Maramesa"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'migalfonquivir',
            'index' => '15',
            'name' => "Migalfonquivir",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => "Migalfonquivir"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'minimo-marketing',
            'index' => '16',
            'name' => "Mínimo Marketing",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => "Mínimo Marketing"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'origen-sf',
            'index' => '17',
            'name' => "Origen SF",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => "Origen SF"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'palma-clinic',
            'index' => '18',
            'name' => "Palma Clinic",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => "Palma Clinic"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'palmapol',
            'index' => '19',
            'name' => "Palmapol",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => "Palmapol"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'preparo-justicia',
            'index' => '20',
            'name' => "Preparo Justicia",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => "Preparo Justicia"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'tekipo-sport',
            'index' => '21',
            'name' => "Tekipo Sport",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img1.png', 'title' => "Tekipo Sport"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'wewow-agency',
            'index' => '22',
            'name' => "Wewow Agency",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/tekipo_img3.png', 'title' => "Wewow Agency"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img4.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'grupo-lima-sorda',
            'index' => '23',
            'name' => "Grupo Lima Sorda",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img1.png', 'title' => "Grupo Lima Sorda"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/luzya_img3.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
        [
            'id' => 'helvetia-chile',
            'index' => '24',
            'name' => "Helvetia Chile",
            'slides' => [
                ['cover' => true, 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img1.png', 'title' => "Helvetia Chile"],
                ['label' => 'El punto de partida', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img2.png', 'title' => 'Punto de partida.', 'text' => $need],
                ['label' => 'La respuesta', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img3.png', 'title' => 'La respuesta.', 'text' => $answer],
                ['label' => 'Resultado', 'image' => SJ_THEME_URI . '/assets/img/proyectos/palmaclinic_img4.png', 'title' => 'Resultado.', 'text' => $result],
            ],
        ],
    ];
}
