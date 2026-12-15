# QA — Fase 4: Proyectos (CPT + rejilla + modal)

**Estado:** pendiente de datos reales; maqueta local implementada en el tema el 25/11/2026.
**Objetivo:** mostrar los trabajos reales sin exponer URLs de clientes.
**Criterio de cierre:** crear, editar y publicar proyectos funciona; rejilla y modales funcionan con teclado, ESC y sin JS; campos opcionales se activan desde ajustes; axe limpio.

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
- [ ] CPT, campos, admin, datos reales y rejilla definitiva: siguen pendientes.
- Capturas para revisión: `C:\Users\isaca\AppData\Local\Temp\opencode\proyectos-manifiesto-1440.png`, `proyectos-manifiesto-390.png`, `proyectos-final-768.png` y `proyectos-dialog-final-1440.png`; relevo parallax en `proyectos-parallax-1440-0.png`, `proyectos-parallax-1440-495.png`, `proyectos-parallax-1440-720.png`, `proyectos-parallax-390-0.png`, `proyectos-parallax-390-253.png` y `proyectos-parallax-390-464.png`.

## CPT y campos

- [ ] `proyecto` registrado como privado.
- [ ] `public => false`, `show_ui => true`, `show_in_rest => true`.
- [ ] `has_archive => false` y `rewrite => false`.
- [ ] Sin single ni archivo público.
- [ ] Soporta título e imagen destacada.
- [ ] Campos definidos en `inc/proyectos/campos.php`.
- [ ] Meta registrada con `register_post_meta`.
- [ ] Sanitización por tipo de campo.
- [ ] Meta box con nonce.
- [ ] Guardado con capacidad `edit_post`.
- [ ] Media uploader con `wp.media`.
- [ ] Campos opcionales activables desde ajustes.
- [ ] `apply_filters('sj_project_fields', $fields)` disponible.

## Admin

- [ ] Crear proyecto.
- [ ] Editar proyecto.
- [ ] Publicar proyecto.
- [ ] Guardar campos de texto, número, URL y media.
- [ ] Validación de URL externa.
- [ ] El campo Orden acepta números.
- [ ] Los campos vacíos no rompen el render.
- [ ] Sin avisos PHP en el admin.

## Rejilla

- [ ] `/proyectos/` muestra los proyectos publicados.
- [ ] Orden por `_sj_order` ascendente.
- [ ] Fallback por fecha si no hay orden.
- [ ] 3 columnas en 1440.
- [ ] 2 columnas en 768.
- [ ] 1 columna en 390.
- [ ] Sin overflow en 320.
- [ ] Cada ficha es un `<button>`.
- [ ] `aria-haspopup="dialog"` y `aria-controls`.
- [ ] Imagen destacada con dimensiones y `alt`.
- [ ] Nombre, sector y año visibles.

## Modal

- [ ] `<dialog>` con `id="sj-project-{id}"`.
- [ ] `aria-labelledby` correcto.
- [ ] Abre con clic y con teclado.
- [ ] Cierra con botón.
- [ ] Cierra con ESC.
- [ ] Cierra con clic en el backdrop.
- [ ] Devuelve el foco al botón que abrió.
- [ ] Foco atrapado de forma nativa.
- [ ] Título, necesidad, media, gráfico, logo y enlace externo.
- [ ] Media de imagen o vídeo con controles.
- [ ] Logo y enlace externo solo si existen.
- [ ] Sin URLs públicas de clientes.
- [ ] Los modales solo se renderizan en `/proyectos/`.

## Fallback sin JS

- [ ] Panel `<section id="sj-project-panel-{id}">`.
- [ ] Visible con `:target`.
- [ ] Enlace «Ver ficha» en cada tarjeta.
- [ ] El panel y el `<dialog>` no comparten IDs.
- [ ] El contenido es equivalente al del modal.

## Gráficos

- [ ] Número grande.
- [ ] Barras.
- [ ] Línea.
- [ ] Donut.
- [ ] HTML/CSS/SVG, sin librerías.
- [ ] Dato accesible en texto o tabla.
- [ ] Decorativo con `aria-hidden`.
- [ ] Sin animaciones que ignoren reduced motion.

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
