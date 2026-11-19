import { test, expect } from '@playwright/test';

test('el clic muestra dos anillos temporales sin bloquear la interacción', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto es para ratón.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const path of ['/', '/?s=prueba']) {
    await page.goto(path);
    await page.mouse.click(100, 400);
    const pulse = page.locator('.sj-click-pulse');
    await expect(pulse).toHaveCount(1);
    await expect(pulse).toHaveAttribute('aria-hidden', 'true');
    await expect(pulse).toHaveCSS('pointer-events', 'none');
    expect(await pulse.evaluate((element) => {
      const box = element.getBoundingClientRect();
      return {
        x: Math.round(box.left + box.width / 2),
        y: Math.round(box.top + box.height / 2),
        outer: getComputedStyle(element, '::before').borderTopColor,
        inner: getComputedStyle(element, '::after').borderTopColor,
      };
    })).toEqual({ x: 100, y: 400, outer: 'rgb(55, 114, 255)', inner: 'rgb(255, 255, 255)' });
    await expect(pulse).toHaveCount(0, { timeout: 2000 });
  }
});

test('no se anima con movimiento reducido ni con teclado', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto es para ratón.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.click(100, 400);
  await expect(page.locator('.sj-click-pulse')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => {
    const button = document.createElement('button');
    button.textContent = 'Prueba de teclado';
    document.body.prepend(button);
  });
  const button = page.getByRole('button', { name: 'Prueba de teclado' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.sj-click-pulse')).toHaveCount(0);
  await button.click();
  await expect(page.locator('.sj-click-pulse')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.sj-click-pulse')).toHaveCount(0);
});

test('el pulso no impide pulsar un control dentro de un diálogo modal', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto es para ratón.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => {
    const dialog = document.createElement('dialog');
    const button = document.createElement('button');
    button.textContent = 'Comprobar';
    button.addEventListener('click', () => { button.textContent = 'Pulsado'; });
    dialog.append(button);
    document.body.append(dialog);
    dialog.showModal();
  });
  const dialog = page.locator('dialog:modal');
  await dialog.getByRole('button').click();
  await expect(dialog.getByRole('button')).toHaveText('Pulsado');
  await expect(dialog.locator('.sj-click-pulse')).toHaveCount(1);
  await expect(dialog.locator('.sj-click-pulse')).toHaveCount(0, { timeout: 2000 });
});

test('un toque no crea el pulso', async ({ page }) => {
  test.skip(test.info().project.name !== 'mobile', 'Se prueba con pantalla táctil.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.touchscreen.tap(100, 400);
  await expect(page.locator('.sj-click-pulse')).toHaveCount(0);
});
