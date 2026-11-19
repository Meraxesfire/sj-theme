# QA — Fase 5: Contacto y presupuesto

**Estado:** pendiente
**Objetivo:** captar solicitudes cualificadas con formularios propios.
**Criterio de cierre:** ambos formularios envían correo real, funcionan con y sin JS, y los estados son accesibles.

## Contacto

- [ ] Página `/contacto/` con formulario.
- [ ] Campos: nombre, email, teléfono opcional, asunto, mensaje, acepto privacidad.
- [ ] Destinatario `info@sjproline.com`.
- [ ] Label visible en todos los campos.
- [ ] Validación en servidor.
- [ ] Sanitización.
- [ ] Nonce.
- [ ] Honeypot.
- [ ] Trampa de tiempo.
- [ ] Límite de frecuencia.
- [ ] `Reply-To` con el email del usuario.
- [ ] Asunto con prefijo `[Web]`.
- [ ] Sin guardar datos en la base de datos.
- [ ] Estado de éxito con `aria-live`.
- [ ] Estado de error con `aria-live`.
- [ ] Funciona sin JS.
- [ ] Con JS valida y envía por `fetch`.

## Presupuesto

- [ ] Modal global de presupuesto.
- [ ] Landing `/presupuesto/` con el mismo formulario.
- [ ] Campos: nombre, empresa opcional, email, teléfono opcional, servicio, presupuesto estimado, plazo, descripción, acepto privacidad.
- [ ] Destinatario `julio.cacela@sjproline.com`.
- [ ] Mismas reglas de seguridad que contacto.
- [ ] El modal se abre desde el CTA de cabecera y los CTAs de la web.
- [ ] Fallback a `/presupuesto/` si `<dialog>` no está soportado.
- [ ] Sin guardar datos en la base de datos.

## Seguridad

- [ ] Nonce verificado en servidor.
- [ ] Honeypot vacío.
- [ ] Trampa de tiempo válida.
- [ ] Límite de frecuencia por IP.
- [ ] Capacidad no requerida para visitantes.
- [ ] Sin `eval` ni código remoto.
- [ ] Sin datos sensibles en logs.
- [ ] Sin captcha externo.

## Correo

- [ ] SMTP configurado en local con MailHog.
- [ ] SMTP configurado en staging.
- [ ] SMTP configurado en producción.
- [ ] Envío real probado.
- [ ] `Reply-To` correcto.
- [ ] Asunto correcto.
- [ ] Sin correos duplicados.
- [ ] Sin errores en el log.

## Accesibilidad y responsive

- [ ] Formularios navegables con teclado.
- [ ] Foco visible.
- [ ] Errores asociados al campo con `aria-describedby`.
- [ ] Mensajes con `aria-live`.
- [ ] 390, 768 y 1440 correctos.
- [ ] 320 sin overflow.
- [ ] axe sin críticos ni serios.

## Documentación

- [ ] `docs/qa/fase-5.md` actualizado.
- [ ] `docs/tasks.md` con F5 completadas.
- [ ] `GUIA-DEL-TEMA.md` con la configuración de correo.
- [ ] `docs/deploy.md` con SMTP.

## Evidencias

- Captura de contacto y presupuesto en 390, 768 y 1440.
- Correo recibido en MailHog.
- Correo recibido en producción.
- Salida de axe.
- Prueba sin JS.
- Prueba de spam con honeypot y tiempo.

## Firma

- [ ] Revisado por desarrollo.
- [ ] Revisado por el usuario.
- [ ] Fase cerrada.
