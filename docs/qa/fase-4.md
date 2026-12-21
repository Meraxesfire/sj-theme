# QA — Fase 4: Proyectos (CPT + rejilla + modal)

**Estado:** CPT interno implementado en el tema; datos cargados en producción confirmados por el usuario. Pendiente de QA visual/técnica definitiva en versión actual.
**Objetivo:** mostrar los trabajos reales sin exponer URLs de clientes.
**Criterio de cierre:** crear, editar y publicar proyectos funciona; listado y modales de 3 diapositivas funcionan con teclado, ESC y sin JS; paginación correcta; axe limpio.

**Avance 25/11/2026:** `prototype/proyectos.html` y la maqueta local del tema usan cinco SVG ficticios y datos marcados como maqueta para revisar la lista con foco por scroll y el modal horizontal. No hay CPT, campos ni datos reales; ningún elemento de esta QA se considera cerrado por la maqueta.

## Maqueta local 25/11/2026

- [x] Página local `/proyectos/` creada y servida por `page-proyectos.php`.
- [x] Cinco nombres ficticios marcados como «Maqueta» en la lista y en las fichas.
- [x] Foco por scroll y al enfocar cada nombre.
- [x] Modales `<dialog>` con cuatro slides, contador para lectores de pantalla, flechas, ESC y retorno de foco.
- [x] Clase `sj-no-scroll` mientras el modal está abierto.
- [x] Fallback sin JS con cinco fichas accesibles y enlaces internos.
- [x] CSS y JS cargados solo en `/proyectos/`.
- [x] Sin overflow a 320, 390, 768, 1024 y 1440 px.
- [x] axe sin críticos ni serios con el modal cerrado y abierto.
- [x] Avance 26/11: último nombre centrable con cierre compacto en los tamaños probados; rail Inicio/Lista/Contacto sincronizado con sus anclas y CTA naranja a contacto disponible sin JS. Pendiente de revisión visual del usuario.
- [x] Lista hueso con nombres oscuros y acentos azules; cabecera adaptable, fallback sin JS y axe probados en local. Pendiente de revisión visual del usuario.
- [x] Hero tipográfico «Pensar. Crear. Conectar.» con nota «Del criterio a la prueba. Cinco trabajos de maqueta.», etiqueta «Datos ficticios de maqueta» y tres palabras reveladas por `clip-path` que siguen al puntero con `--sj-pointer-x`; sin conector, nodos ni miniaturas. E2E y axe en verde en desktop y mobile, sin overflow y con estado quieto y completo al reducir movimiento. Revisión visual aprobada por el usuario el 30/11/2026.
- [x] Relevo sticky y parallax: el hero queda fijado y la lista asciende sobre él; el manifiesto se desvanece y desplaza con `--sj-proyectos-exit` desde la posición de `#proyectos-lista`; con movimiento reducido el hero vuelve a `position: static`, sin transformación y con opacidad `1`. E2E, axe, rail y overflow a 320 en verde; suite completa en 320 pruebas, 262 superadas, 58 omitidas y 0 fallos tras F5-18. Revisión visual aprobada por el usuario el 30/11/2026.
- [ ] Modal sin líneas ni radio, fondo translúcido y flechas alineadas con el título; rueda, botones y teclado probados en local. Modal compactado y sin nota al pie: sin scroll vertical en tamaños probados, con respaldo para contenido que excepcionalmente no cabe. Pendiente de revisión visual del usuario.
- [ ] Modal sin borde y cierre azul sin círculo; transición horizontal suave y alternativa sin movimiento comprobadas en local. Pendiente de revisión visual del usuario.
- [ ] Inicio de Proyectos alineado con Contacto y Presupuesto; cabecera compacta al llegar el texto a su borde inferior, probado en local. Pendiente de revisión visual.
- [ ] Imagen activa ampliada hacia la izquierda y medida en cinco anchos; pendiente de revisión visual del usuario y contraste con cada imagen real.
- [x] CPT, campos, admin, datos reales y presentación definitiva implementados en el tema. Resta QA final de la versión actual.
- Capturas para revisión: `C:\Users\isaca\AppData\Local\Temp\opencode\proyectos-manifiesto-1440.png`, `proyectos-manifiesto-390.png`, `proyectos-final-768.png` y `proyectos-dialog-final-1440.png`; relevo parallax en `proyectos-parallax-1440-0.png`, `proyectos-parallax-1440-495.png`, `proyectos-parallax-1440-720.png`, `proyectos-parallax-390-0.png`, `proyectos-parallax-390-253.png` y `proyectos-parallax-390-464.png`.

## CPT y campos

- [x] `proyecto` registrado como privado (`inc/proyectos/cpt.php`).
- [x] `public => false`, `publicly_queryable => false`, `show_ui => true`, `show_in_rest => false`.
- [x] `has_archive => false` y `rewrite => false`.
- [x] Sin single ni archivo público.
- [x] Soporta título, imagen destacada, `page-attributes` y revisiones.
- [x] Campos implementados en `inc/proyectos/admin.php` y normalizados en `inc/proyectos/render.php`.
- [x] Campos/meta: `_thumbnail_id`, `_sj_slide2_text`, `_sj_slide2_image`, `_sj_slide3_text`, `_sj_slide3_image`, `menu_order`.
- [x] Sanitización: `sanitize_textarea_field` y `absint`.
- [x] Meta box con nonce `sj_proyecto_meta`.
- [x] Guardado con capacidad `edit_post`.
- [x] Media uploader con `wp.media`.
- [x] Orden nativo por `menu_order`.

## Admin

- [x] Crear proyecto.
- [x] Editar proyecto.
- [x] Publicar proyecto.
- [x] Guardar textos e imágenes de las diapositivas 2 y 3.
- [x] El campo Orden acepta números.
- [x] Los campos vacíos no rompen el render; muestran texto pendiente y placeholder de imagen.
- [x] `php -l` ejecutado sobre los archivos PHP tocados.
- [ ] Revisión final en el admin de producción con los datos reales.

## Listado y paginación

- [x] `/proyectos/` muestra los proyectos publicados del CPT.
- [x] Orden por `menu_order ASC, title ASC`.
- [x] Sin fallback demo: si no hay proyectos, no hay fichas.
- [x] Paginación de 6 proyectos por página con `?proyectos_pagina=N`.
- [x] Paginador visible solo cuando hay más de una página.
- [x] Contenido cargado en producción y 4 páginas confirmadas por el usuario.
- [ ] Revisión visual final de paginación en producción.

## Modal

- [x] El modal se renderiza solo en `/proyectos/`.
- [x] Tres diapositivas: portada, Punto de partida y El resultado.
- [x] La portada usa imagen destacada + título, sin banda inferior ni título duplicado.
- [x] Sin etiquetas pequeñas duplicadas en la ficha.
- [x] Si falta imagen se usa placeholder.
- [x] Navegación implementada en `assets/js/proyectos.js` y estilos en `assets/css/proyectos.css`.
- [ ] Verificación final de apertura/cierre, ESC, foco y teclado en versión actual.
- [ ] Verificación final con axe y responsive en versión actual.

## Fallback sin JS

- [x] Ficha alternativa implementada en `template-parts/proyectos/ficha.php`.
- [x] El detalle queda enlazable/anclado sin JS.
- [ ] Verificación final sin JS en versión actual.

## Accesibilidad y responsive

- [ ] Navegación completa con teclado.
- [ ] Foco visible.
- [ ] axe sin críticos ni serios.
- [ ] 390, 768 y 1440 correctos.
- [ ] 320 sin overflow.
- [ ] `prefers-reduced-motion` respetado.

## Documentación

- [ ] `docs/proyectos.md` actualizado.
- [ ] `docs/qa/fase-4.md` actualizado.
- [ ] `docs/tasks.md` con F4 completadas.
- [ ] `GUIA-DEL-TEMA.md` coherente.

## Evidencias

- Capturas de rejilla y modal en 390, 768 y 1440.
- Captura del admin con los campos.
- Salida de axe.
- Prueba de teclado y ESC.
- Prueba sin JS.

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
