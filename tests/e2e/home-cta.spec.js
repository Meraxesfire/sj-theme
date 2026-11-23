import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('el monograma blanco transparente acompaña al CTA sin interferir con su contenido', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios anchos.');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const cta = page.locator('.sj-home-cta');
    const logo = cta.locator('.sj-home-cta__monogram');
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('src', /(monogram-sj\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
    await expect(logo).toHaveAttribute('alt', '');
    await expect(logo).toHaveAttribute('width', '623');
    await expect(logo).toHaveAttribute('height', '623');
    await expect(logo).toHaveCSS('filter', 'brightness(0) invert(1)');
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
    expect(await logo.evaluate((image) => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d');
      context.filter = getComputedStyle(image).filter;
      context.drawImage(image, 0, 0);
      return [[0, 0], [160, 320], [300, 100]].map(([x, y]) =>
        Array.from(context.getImageData(x, y, 1, 1).data));
    })).toEqual([[0, 0, 0, 0], [255, 255, 255, 255], [255, 255, 255, 255]]);
    const boxes = await cta.evaluate((element) => {
      const image = element.querySelector('.sj-home-cta__monogram').getBoundingClientRect();
      const content = element.querySelector('.sj-home-cta__content').getBoundingClientRect();
      return { image: { left: image.left, right: image.right, top: image.top, bottom: image.bottom }, content: { right: content.right, bottom: content.bottom } };
    });
    expect(boxes.image.left).toBeGreaterThanOrEqual(0);
    expect(boxes.image.right).toBeLessThanOrEqual(width);
    if (width >= 768) {
      expect(boxes.image.left).toBeGreaterThanOrEqual(boxes.content.right);
    } else {
      expect(boxes.image.top).toBeGreaterThanOrEqual(boxes.content.bottom);
    }
  }
});

test('el CTA resalta en blanco la frase final y mantiene el título accesible', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('.sj-home-cta');
  const heading = cta.locator('h2');
  await expect(heading).toHaveAccessibleName('¿Tienes una línea que trazar?');
  const highlight = heading.locator('.sj-home-cta__highlight');
  await expect(highlight).toHaveText('una línea que trazar');
  await expect(highlight).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(highlight).toHaveCSS('color', 'rgb(11, 15, 26)');
  expect(await highlight.evaluate((element) => getComputedStyle(element, '::selection').backgroundColor)).toBe('rgb(55, 114, 255)');
  await expect(cta.locator('.sj-actions a')).toHaveCount(2);
  const results = await new AxeBuilder({ page }).include('.sj-home-cta').analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
});

test('el monograma sigue al cursor y respeta el movimiento reducido', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto requiere un dispositivo con cursor.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const logo = page.locator('.sj-home-cta__monogram');
  const area = page.locator('.sj-home-cta__monogram-area');
  await logo.scrollIntoViewIfNeeded();
  const box = await area.boundingBox();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.3);
  await expect.poll(() => logo.evaluate((image) => {
    const matrix = new DOMMatrix(getComputedStyle(image).transform);
    return matrix.m41 > 12 && matrix.m42 < -7 && matrix.m13 < -0.15 && matrix.m23 < -0.1;
  })).toBe(true);

  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.7);
  await expect.poll(() => logo.evaluate((image) => {
    const matrix = new DOMMatrix(getComputedStyle(image).transform);
    return matrix.m41 < -12 && matrix.m42 > 7 && matrix.m13 > 0.15 && matrix.m23 > 0.1;
  })).toBe(true);

  await page.mouse.move(0, 0);
  await expect(logo).toHaveCSS('transform', 'none');
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.3);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(logo).toHaveCSS('transform', 'none');
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.7);
  await expect(logo).toHaveCSS('transform', 'none');
  expect(await logo.evaluate((image) => parseFloat(getComputedStyle(image).transitionDuration))).toBeLessThanOrEqual(0.001);
});

test('el monograma conserva el efecto anterior sin JavaScript', async ({ browser }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto requiere un dispositivo con cursor.');
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await page.goto('/');
  const logo = page.locator('.sj-home-cta__monogram');
  await logo.hover();
  await expect.poll(() => logo.evaluate((image) => Math.round(new DOMMatrix(getComputedStyle(image).transform).m42))).toBe(-8);
  await context.close();
});

test('el CTA no se desborda en móvil, tableta ni escritorio', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente los anchos.');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.locator('.sj-home-cta').evaluate((element) => ({
      page: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      section: element.scrollWidth > element.clientWidth,
    }));
    expect(overflow, `${width}px`).toEqual({ page: false, section: false });
  }
});
