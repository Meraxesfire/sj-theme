import { test, expect } from '@playwright/test';

async function prepareForm(page) {
  await page.goto('/presupuesto/');
  await page.locator('[name="sj_form_time"]').evaluate((field) => {
    field.value = String(Math.floor(Date.now() / 1000) - 12);
  });
}

test('presupuesto muestra el formulario completo', async ({ page }) => {
  await page.goto('/presupuesto/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pongamos la conexión en marcha.');
  await expect(page.locator('.sj-form-panel h2')).toHaveCount(0);
  await expect(page.locator('.sj-form__field label:not(.sj-sr-only)')).toHaveCount(0);
  await expect(page.locator('#sj-presupuesto-nombre')).toHaveAttribute('placeholder', 'NOMBRE *');
  await expect(page.locator('#sj-presupuesto-empresa')).toHaveAttribute('placeholder', 'EMPRESA');
  await expect(page.locator('#sj-presupuesto-descripcion')).toHaveAttribute('placeholder', 'CUÉNTANOS EL PROYECTO *');
  await expect(page.locator('#sj-presupuesto-servicio option').first()).toHaveText('SERVICIO *');
  await expect(page.locator('#sj-presupuesto-nombre')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-email')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-servicio')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-presupuesto')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-plazo')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-descripcion')).toBeVisible();
  await expect(page.locator('#sj-presupuesto-privacidad')).toBeVisible();

  const gap = await page.locator('.sj-form-hero__aside ul').evaluate((node) => getComputedStyle(node).marginTop);
  expect(gap).toBe('8px');
});

test('presupuesto tiene letras que caen, lista lateral y campos sobre fondo oscuro', async ({ page }) => {
  await page.goto('/presupuesto/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveAttribute('aria-label', 'Pongamos la conexión en marcha.');
  await expect(page.locator('#presupuesto-title .sj-form-title__char')).toHaveCount(27);
  await expect(page.locator('.sj-form-hero__aside li')).toHaveCount(3);
  await expect(page.locator('.sj-form-panel__head')).toHaveCount(0);
  await expect(page.locator('[data-sj-phase]')).toHaveCount(0);
  await expect(page.locator('[data-sj-step]')).toHaveCount(0);

  const animation = await page.locator('#presupuesto-title .sj-form-title__char').first().evaluate((node) => getComputedStyle(node).animationName);
  expect(animation).toBe('sj-letter-drop');

  const delays = await page.locator('#presupuesto-title .sj-form-title__char').evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).animationDelay));
  expect(new Set(delays).size).toBeGreaterThan(5);

  const panel = await page.locator('.sj-form-panel').evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(panel).toBe('rgba(0, 0, 0, 0)');

  const styles = await page.locator('#sj-presupuesto-nombre').evaluate((field) => ({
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
  expect(styles.weight).toBe('400');
  expect(styles.placeholder).toBe('rgb(255, 255, 255)');
  expect(styles.placeholderTransform).toBe('uppercase');
});

test('presupuesto resalta «conexión» con fondo azul y subrayado animado', async ({ page }) => {
  await page.goto('/presupuesto/');

  const highlight = page.locator('#presupuesto-title .sj-form-title__highlight');
  await expect(highlight).toHaveCount(1);
  await expect(highlight).toHaveText('conexión');

  const styles = await highlight.evaluate((node) => ({
    background: getComputedStyle(node).backgroundColor,
    color: getComputedStyle(node).color,
    animation: getComputedStyle(node).animationName
  }));
  expect(styles.background).toBe('rgb(55, 114, 255)');
  expect(styles.color).toBe('rgb(11, 15, 26)');
  expect(styles.animation).toBe('sj-form-title-underline');
  await expect.poll(() => highlight.evaluate((node) => getComputedStyle(node).backgroundSize)).toBe('100% 2px');
});

test('presupuesto usa la misma tipografía en campos y selects, con opciones legibles', async ({ page }) => {
  await page.goto('/presupuesto/');

  const typography = await page.locator('#sj-presupuesto-nombre, #sj-presupuesto-servicio, #sj-presupuesto-servicio option').evaluateAll((nodes) => nodes.map((node) => {
    const style = getComputedStyle(node);
    return {
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      letterSpacing: style.letterSpacing
    };
  }));

  expect(typography[1]).toEqual(typography[0]);
  for (const option of typography.slice(2)) {
    expect(option.fontFamily).toBe(typography[0].fontFamily);
    expect(option.fontWeight).toBe(typography[0].fontWeight);
    expect(Number.parseFloat(option.fontSize)).toBeGreaterThan(Number.parseFloat(typography[0].fontSize));
  }
});

test('presupuesto mantiene fija la posición de los campos al interactuar', async ({ page }) => {
  await page.goto('/presupuesto/');

  const fields = page.locator('#sj-presupuesto-nombre, #sj-presupuesto-empresa, #sj-presupuesto-email, #sj-presupuesto-telefono');
  const tops = () => fields.evaluateAll((nodes) => nodes.map((node) => Math.round((node.getBoundingClientRect().top + window.scrollY) * 100) / 100));

  const before = await tops();
  await page.locator('#sj-presupuesto-email').focus();
  await page.locator('#sj-presupuesto-nombre').fill('Prueba de posición');
  await expect(page.locator('#sj-presupuesto-email')).toHaveAttribute('aria-invalid', 'true');
  await page.locator('#sj-presupuesto-nombre').type(' añadido');

  expect(await tops()).toEqual(before);
});

test('presupuesto detiene la caída de letras con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/presupuesto/');

  const animation = await page.locator('#presupuesto-title .sj-form-title__char').first().evaluate((node) => getComputedStyle(node).animationName);
  expect(animation).toBe('none');

  const underline = await page.locator('#presupuesto-title .sj-form-title__highlight').evaluate((node) => ({
    animation: getComputedStyle(node).animationName,
    size: getComputedStyle(node).backgroundSize
  }));
  expect(underline.animation).toBe('none');
  expect(underline.size).toBe('100% 2px');
});

test('presupuesto valida los campos obligatorios con JS', async ({ page }) => {
  await page.goto('/presupuesto/');
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();

  await expect(page.locator('[data-sj-form-status]')).toContainText('Revisa los campos marcados');
  await expect(page.locator('#sj-presupuesto-nombre')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#sj-presupuesto-servicio')).toHaveAttribute('aria-invalid', 'true');
});

test('presupuesto envía el formulario por ajax', async ({ page }) => {
  await prepareForm(page);

  await page.locator('#sj-presupuesto-nombre').fill('Prueba Web');
  await page.locator('#sj-presupuesto-email').fill(`prueba-presupuesto-${Date.now()}@example.com`);
  await page.locator('#sj-presupuesto-servicio').selectOption({ index: 1 });
  await page.locator('#sj-presupuesto-plazo').selectOption({ index: 1 });
  await page.locator('#sj-presupuesto-presupuesto').selectOption({ index: 1 });
  await page.locator('#sj-presupuesto-descripcion').fill('Proyecto de prueba para verificar el envío.');
  await page.locator('#sj-presupuesto-privacidad').check();
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();

  await expect(page.locator('[data-sj-form-status]')).toContainText('Mensaje enviado');
});
