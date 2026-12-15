# QA — Fase 5: Contacto y presupuesto

**Estado:** avance local completo; pendiente de F5-02 (modal global), SMTP real, correo en producción y revisión manual intermedia de ancho.
**Objetivo:** captar solicitudes cualificadas con formularios propios.
**Criterio de cierre:** ambos formularios envían correo real en producción, funcionan con y sin JS, y los estados son accesibles.

**Verificación 25/11/2026:** suite completa de 248 pruebas (199 superadas y 49 omitidas) a 2 workers tras las letras que caen, el formulario de líneas sin labels ni títulos, la retirada de fases en ambos formularios, la corrección final de contacto —sin listado, fase ni línea azul, con panel transparente y texto blanco con peso `400`—, el mismo formato en presupuesto con su lista lateral, la tipografía de campos y selects con opciones legibles, los huecos de error reservados y la maqueta local de proyectos; `lint:css`, `lint:js`, `test:unit`, `php -l` y `git diff --check` en verde. axe no devuelve violaciones críticas ni serias en `/contacto/` ni `/presupuesto/` en escritorio y móvil.

- [ ] El inicio de Contacto y Presupuesto se alinea con Proyectos y la cabecera compacta antes de solapar el texto; comprobado en local, pendiente de revisión visual.
- [x] Verificación actual de formularios: 01/12/2026 se ajustaron las expectativas de seis pruebas al CSS vigente —texto escrito con peso `400` y opciones de `15px`— sin modificar los estilos; suite completa en 320 pruebas, 262 superadas, 58 omitidas y 0 fallos.

## Contacto

- [x] Página `/contacto/` creada en local con ID `21` y plantilla `page-contacto.php`.
- [x] `template-parts/forms/contacto.php` con nombre, email, teléfono opcional, asunto, mensaje y acepto privacidad.
- [x] Sin `label` visible en todos los campos; el `placeholder` en mayúsculas indica cada campo y el `label` `.sj-sr-only` sigue sirviendo a lectores de pantalla.
- [x] Validación en servidor y sanitización por tipo de campo.
- [x] Nonce `sj_form_contacto`, honeypot `sj_website`, trampa de tiempo `sj_form_time` y límite de frecuencia por IP+email.
- [x] Tres destinatarios: `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.
- [x] `Reply-To` con el email del usuario y asunto `[Web] Contacto: …`.
- [x] Sin guardar datos en la base de datos.
- [x] Estado de éxito con `role="status"` y `aria-live="polite"`.
- [x] Estado de error con errores por campo, `aria-invalid` y `aria-describedby`.
- [x] Funciona sin JS mediante POST a la misma página y redirección con `?sj=ok`.
- [x] Con JS valida en cliente y envía por `fetch` a `admin-ajax.php` con `action=sj_form_submit`.

## Presupuesto

- [ ] Modal global de presupuesto; pendiente de `F5-02`.
- [x] Página `/presupuesto/` creada en local con ID `23` y plantilla `page-presupuesto.php`.
- [x] `template-parts/forms/presupuesto.php` con nombre, empresa opcional, email, teléfono opcional, servicio, presupuesto estimado, plazo, descripción y acepto privacidad.
- [x] El selector de servicios sale de `sj_get_services()`.
- [x] Tres destinatarios: `sergio.naranjo@sjproline.com`, `julio.cacela@sjproline.com` e `info@sjproline.com`.
- [x] Mismas reglas de seguridad que contacto.
- [x] Los CTAs de la web siguen enlazando con `/presupuesto/` hasta que exista el modal.
- [x] Sin guardar datos en la base de datos.

## Diseño y movimiento

- [x] Ambos `h1` tienen `aria-label` y sus letras `.sj-form-title__char` caen desde arriba con `sj-letter-drop`, retrasos distintos y deriva lateral determinista. Contacto resalta «línea de conexión» y presupuesto «conexión» con fondo azul, texto tinta y subrayado de 2 px que se dibuja de izquierda a derecha; con movimiento reducido el subrayado queda visible sin animación.
- [x] Contacto mantiene el escenario tinta sin listado lateral, fase ni línea azul sobre el formulario; usa panel transparente con líneas y placeholders blancos y texto escrito en blanco con peso `400`.
- [x] Presupuesto comparte escenario tinta y panel transparente con contacto, conserva su subtítulo lateral con la lista a 8 px y usa el mismo texto blanco con peso `400` en los campos.
- [x] El input y el select comparten familia, tamaño, peso e interlineado; las opciones conservan familia y peso y usan `15px` para leerse, con fondo blanco y texto tinta.
- [x] Ningún panel repite el título del formulario: ambos arrancan directamente con los campos.
- [x] Los campos son transparentes con una línea inferior, sin cajones ni `label` visible; el `placeholder` en mayúsculas indica el campo y el `label` `.sj-sr-only` sigue sirviendo a lectores de pantalla.
- [x] Ninguna plantilla declara `[data-sj-phase]`, `[data-sj-step]` ni contadores.
- [x] Los huecos de error se crean al inicializar y reservan 40 px de altura, de modo que enfocar, escribir y validar no desplaza los campos en eje Y.
- [x] Las animaciones usan solo `transform`, sin `opacity`, para mantener el contraste AA durante la transición.
- [x] `prefers-reduced-motion: reduce` desactiva títulos y mensajes.
- [x] axe pasa sin violaciones críticas ni serias tras eliminar los colores intermedios de las animaciones.

## Seguridad

- [x] Nonce verificado en servidor para ambos formularios.
- [x] Honeypot vacío; un POST con `sj_website=bot` devuelve «No se pudo enviar el mensaje.» y no envía correo.
- [x] Trampa de tiempo de 5 segundos.
- [x] Límite de frecuencia por IP+email con transients de 10 minutos.
- [x] Capacidad no requerida para visitantes; capacidades de administración comprobadas en ajustes del tema.
- [x] Sin `eval` ni código remoto.
- [x] Sin datos sensibles en logs.
- [x] Sin captcha externo.

## Correo

- [x] SMTP configurado en local con MailHog y el mu-plugin `wp-content/mu-plugins/sj-mailhog.php`.
- [x] `phpmailer_init` recibe `&$phpmailer` y usa host `mailhog`, puerto `1025`, sin autenticación.
- [x] `wp_mail_from` y `wp_mail_from_name` fijan `info@sjproline.com / SJProline` para evitar `Dirección no válida: wordpress@localhost`.
- [x] Envío real probado en local con subjects `[Web] Contacto: Prueba automatizada` y `[Web] Presupuesto: Prueba Web`.
- [x] Los tres destinatarios reciben cada mensaje.
- [x] `Reply-To` correcto con emails `example.com`.
- [x] Sin correos duplicados.
- [x] Plantilla HTML de notificación al propietario (logo SJ, cabecera con gradiente, campos en tarjeta, mensaje destacado, footer) + `AltBody` texto plano; mismo formato para contacto y presupuesto. Implementado en `inc/forms.php` (15/12/2026), subido a producción; pendiente verificación de render en buzón real.
- [ ] SMTP configurado y probado en staging.
- [ ] SMTP configurado y probado en producción.
- [ ] Correo real recibido en producción.

## Accesibilidad y responsive

- [x] Formularios navegables con teclado en las pruebas E2E de escritorio y móvil.
- [x] Foco visible heredado de los estilos globales.
- [x] Errores asociados al campo con `aria-describedby` y `aria-invalid`.
- [x] Mensajes con `role="status"` y `aria-live="polite"`.
- [x] axe sin violaciones críticas ni serias en escritorio y móvil.
- [x] Sin desbordamiento en las ejecuciones E2E de escritorio y móvil.
- [ ] Revisión visual manual en 768 y 1024 px; las capturas revisadas están a 1440 px.

## Documentación

- [x] `docs/qa/fase-5.md` actualizado.
- [x] `docs/tasks.md` con F5-01, F5-03…F5-11 y F5-13…F5-15 actualizados; F5-02 y F5-12 quedan pendientes.
- [x] `GUIA-DEL-TEMA.md` con la configuración de correo y los tres destinatarios.
- [x] `docs/deploy.md` con MailHog local, SMTP de producción y verificación de destinatarios.
- [x] `docs/guia-editor.md` con el uso real de los formularios y los tres destinatarios.
- [x] `AGENTS.md`, `docs/plan.md`, `docs/specs.md`, `docs/tests.md`, `docs/brand.md` y `docs/inspiracion.md` actualizados.

## Evidencias

- Captura inicial: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-1440.png`.
- Captura inicial: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-1440.png`.
- Captura del rediseño anterior: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-redesign-1440.png`.
- Captura del rediseño anterior: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-redesign-1440.png`.
- Captura con letras de contacto: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-letras-1440.png`.
- Captura con letras de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-letras-1440.png`.
- Captura con letras en móvil de contacto: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-letras-390.png`.
- Captura con letras en móvil de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-letras-390.png`.
- Captura final de contacto: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-tinta-1440.png`.
- Captura final de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-lineas-1440.png`.
- Captura final móvil de contacto: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-tinta-390.png`.
- Captura final móvil de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-lineas-390.png`.
- Captura del formato compartido final de contacto: `C:\Users\isaca\AppData\Local\Temp\opencode\contacto-tinta-final-1440.png`.
- Captura del formato compartido final de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-tinta-lista-final-1440.png`.
- Captura móvil del formato compartido final de presupuesto: `C:\Users\isaca\AppData\Local\Temp\opencode\presupuesto-tinta-lista-final-390.png`.
- Capturas de «Desarrollo web/app»: `home-servicios-desarrollo-final-1440.png` y `servicios-desarrollo-final-1440.png` en la misma carpeta.
- Correos recibidos en MailHog (`http://localhost:8025`, API `http://localhost:8025/api/v2/messages?limit=20`).
- Salida de axe: sin violaciones críticas ni serias.
- Prueba sin JS por POST directo y con JS por `fetch`.
- Prueba de spam con honeypot.
- Suite completa: 248 pruebas, 199 superadas y 49 omitidas.

## Firma

- [x] Revisado por desarrollo en local.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada tras modal global, SMTP real y QA de producción.
