# QA — Fase 4: Proyectos (CPT + rejilla + modal)

**Estado:** pendiente
**Objetivo:** mostrar los trabajos reales sin exponer URLs de clientes.
**Criterio de cierre:** crear, editar y publicar proyectos funciona; rejilla y modales funcionan con teclado, ESC y sin JS; campos opcionales se activan desde ajustes; axe limpio.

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
