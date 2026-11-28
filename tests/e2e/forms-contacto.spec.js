import { test, expect } from '@playwright/test';

async function prepareForm(page) {
  await page.goto('/contacto/');
  await page.locator('[name="sj_form_time"]').evaluate((field) => {
    field.value = String(Math.floor(Date.now() / 1000) - 12);
  });
}

test('contacto muestra el formulario completo', async ({ page }) => {
  await page.goto('/contacto/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hablemos de tu próxima línea.');
  await expect(page.locator('.sj-form-panel h2')).toHaveCount(0);
  await expect(page.locator('.sj-form__field label:not(.sj-sr-only)')).toHaveCount(0);
  await expect(page.locator('#sj-contacto-nombre')).toHaveAttribute('placeholder', 'NOMBRE *');
  await expect(page.locator('#sj-contacto-email')).toHaveAttribute('placeholder', 'EMAIL *');
  await expect(page.locator('#sj-contacto-mensaje')).toHaveAttribute('placeholder', 'MENSAJE *');
  await expect(page.locator('#sj-contacto-nombre')).toBeVisible();
  await expect(page.locator('#sj-contacto-email')).toBeVisible();
  await expect(page.locator('#sj-contacto-asunto')).toBeVisible();
  await expect(page.locator('#sj-contacto-mensaje')).toBeVisible();
  await expect(page.locator('#sj-contacto-privacidad')).toBeVisible();

  await expect(page.locator('.sj-form-hero__aside')).toHaveCount(0);
  await expect(page.locator('[data-sj-phase]')).toHaveCount(0);
  await expect(page.locator('.sj-form-panel__head')).toHaveCount(0);

  const heroPad = await page.locator('.sj-form-hero').evaluate((node) => getComputedStyle(node).paddingBottom);
  expect(heroPad).toBe('24px');
});

test('contacto tiene letras que caen y campos sobre fondo oscuro', async ({ page }) => {
  await page.goto('/contacto/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveAttribute('aria-label', 'Hablemos de tu próxima línea.');
  await expect(page.locator('#contacto-title .sj-form-title__char')).toHaveCount(25);

  const animation = await page.locator('#contacto-title .sj-form-title__char').first().evaluate((node) => getComputedStyle(node).animationName);
  expect(animation).toBe('sj-letter-drop');

  const delays = await page.locator('#contacto-title .sj-form-title__char').evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).animationDelay));
  expect(new Set(delays).size).toBeGreaterThan(5);

  const panel = await page.locator('.sj-form-panel').evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(panel).toBe('rgba(0, 0, 0, 0)');

  const line = await page.locator('.sj-form-hero').evaluate((node) => getComputedStyle(node, '::after').content);
  expect(line).toBe('none');

  const styles = await page.locator('#sj-contacto-nombre').evaluate((field) => ({
    background: getComputedStyle(field).backgroundColor,
    border: getComputedStyle(field).borderBottomColor,
    color: getComputedStyle(field).color,
    weight: getComputedStyle(field).fontWeight,
    placeholder: getComputedStyle(field, '::placeholder').color,
    placeholderTransform: getComputedStyle(field, '::placeholder').textTransform
  }));
  expect(styles.background).toBe('rgba(0, 0, 0, 0)');
  expect(styles.border).toBe('rgba(255, 255, 255, 0.68)');
  expect(styles.color).toBe('rgb(255, 255, 255)');
  expect(styles.weight).toBe('700');
  expect(styles.placeholder).toBe('rgb(255, 255, 255)');
  expect(styles.placeholderTransform).toBe('uppercase');
});

test('contacto mantiene fija la posición de los campos al interactuar', async ({ page }) => {
  await page.goto('/contacto/');

  const fields = page.locator('#sj-contacto-nombre, #sj-contacto-email, #sj-contacto-telefono, #sj-contacto-asunto');
  const tops = () => fields.evaluateAll((nodes) => nodes.map((node) => Math.round((node.getBoundingClientRect().top + window.scrollY) * 100) / 100));

  const before = await tops();
  await page.locator('#sj-contacto-email').focus();
  await page.locator('#sj-contacto-nombre').fill('Prueba de posición');
  await expect(page.locator('#sj-contacto-email')).toHaveAttribute('aria-invalid', 'true');
  await page.locator('#sj-contacto-nombre').type(' añadido');

  expect(await tops()).toEqual(before);
});

test('contacto detiene sus animaciones con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contacto/');

  const animation = await page.locator('#contacto-title .sj-form-title__char').first().evaluate((node) => getComputedStyle(node).animationName);
  expect(animation).toBe('none');
});

test('contacto valida los campos obligatorios con JS', async ({ page }) => {
  await page.goto('/contacto/');
  await page.getByRole('button', { name: 'Enviar mensaje' }).click();

  await expect(page.locator('[data-sj-form-status]')).toContainText('Revisa los campos marcados');
  await expect(page.locator('#sj-contacto-nombre')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#sj-contacto-privacidad')).toHaveAttribute('aria-invalid', 'true');
});

test('contacto envía el formulario por ajax', async ({ page }) => {
  await prepareForm(page);

  await page.locator('#sj-contacto-nombre').fill('Prueba Web');
  await page.locator('#sj-contacto-email').fill(`prueba-contacto-${Date.now()}@example.com`);
  await page.locator('#sj-contacto-asunto').fill('Prueba automatizada');
  await page.locator('#sj-contacto-mensaje').fill('Mensaje de prueba para verificar el envío.');
  await page.locator('#sj-contacto-privacidad').check();
  await page.getByRole('button', { name: 'Enviar mensaje' }).click();

  await expect(page.locator('[data-sj-form-status]')).toContainText('Mensaje enviado');
});
