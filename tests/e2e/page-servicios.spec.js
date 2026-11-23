import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la plantilla Servicios tiene un único h1 y un rail sin índices', async ({ page }) => {
  await page.goto('/servicios/');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveAccessibleName('Servicios');
  await expect(page.locator('.sj-servicios__rail-node')).toHaveCount(3);
  await expect(page.locator('.sj-servicios__rail-index')).toHaveCount(0);
  await expect(page.locator('.sj-servicios__rail-nav a')).toHaveText(['Inicio', 'Servicios', 'Contacto']);
  await expect(page.locator('[data-rail-section]')).toHaveCount(3);
  await expect(page.locator('.sj-servicios__rail-nav a[aria-current="location"]')).toHaveText('Inicio');
});

test('las etiquetas del rail llevan exactamente al nodo', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El salto del rail se comprueba solo en escritorio.');
  await page.goto('/servicios/');

  const links = page.locator('.sj-servicios__rail-nav a');
  const count = await links.count();

  for (let index = 0; index < count; index += 1) {
    const href = await links.nth(index).getAttribute('href');
    await links.nth(index).click();
    await page.waitForTimeout(900);

    const state = await page.evaluate((selector) => {
      const node = document.querySelector(`[data-rail-node="${selector}"]`);
      const progress = document.querySelector('.sj-servicios__rail-progress');
      const fraction = Number.parseFloat(getComputedStyle(node).getPropertyValue('--sj-rail-node')) / 100;
      const value = Number.parseFloat(getComputedStyle(progress).getPropertyValue('--sj-scroll')) || 0;
      const activeNode = document.querySelector('[data-rail-node].is-active');
      const activeLink = document.querySelector('[data-rail-link].is-active');

      return {
        fraction,
        value,
        activeNode: activeNode ? activeNode.getAttribute('data-rail-node') : null,
        activeLink: activeLink ? activeLink.getAttribute('href') : null
      };
    }, href);

    expect(Math.abs(state.value - state.fraction)).toBeLessThan(0.01);
    expect(state.activeNode).toBe(href);
    expect(state.activeLink).toBe(href);
  }
});

test('los ocho cuadros se reparten en capas irregulares y solapadas', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría de capas se comprueba solo en escritorio.');
  await page.goto('/servicios/');

  await expect(page.locator('[data-servicio-card]')).toHaveCount(8);
  await expect(page.locator('[data-servicios-cards]')).toHaveClass(/has-cards/);

  const layout = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('[data-servicio-card]'));
    const rects = cards.map((card) => card.getBoundingClientRect());
    const overlap = rects.some((first, firstIndex) => rects.some((second, secondIndex) => (
      firstIndex !== secondIndex
      && first.left < second.right
      && second.left < first.right
      && first.top < second.bottom
      && second.top < first.bottom
    )));

    return {
      overlap,
      positions: new Set(rects.map((rect) => Math.round(rect.top))).size,
      layers: new Set(cards.map((card) => getComputedStyle(card).zIndex)).size,
      position: getComputedStyle(cards[0]).position,
      display: getComputedStyle(document.querySelector('[data-servicios-cards]')).display
    };
  });

  expect(layout.position).toBe('absolute');
  expect(layout.display).toBe('block');
  expect(layout.overlap).toBe(true);
  expect(layout.positions).toBeGreaterThan(3);
  expect(layout.layers).toBe(8);
});

test('el foco trae el cuadro al frente', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La capa activa se comprueba solo en escritorio.');
  await page.goto('/servicios/');

  const card = page.locator('#branding');
  const baseLayer = await card.evaluate((element) => Number(getComputedStyle(element).zIndex));

  await card.locator('[data-service-more]').focus();
  const focusedLayer = await card.evaluate((element) => Number(getComputedStyle(element).zIndex));

  expect(baseLayer).toBe(5);
  expect(focusedLayer).toBe(30);
});

test('Saber más abre un modal con descripción y CTA a presupuesto', async ({ page }) => {
  await page.goto('/servicios/');

  const trigger = page.locator('#marketing-digital [data-service-more]');
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
  await expect(trigger).toHaveAttribute('aria-controls', 'sj-servicio-dialog');
  await trigger.click();

  const dialog = page.locator('[data-servicio-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-servicio-dialog-title]')).toHaveText('Marketing digital');
  await expect(dialog.locator('[data-servicio-dialog-text]')).toContainText('Estrategia, campañas y medición');
  await expect(dialog.locator('[data-servicio-dialog-list] li')).toHaveCount(3);
  await expect(dialog.locator('[data-servicio-dialog-cta]')).toHaveAttribute('href', /\/presupuesto\/$/);
  await expect(dialog.locator('[data-servicio-dialog-close]')).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('un enlace desde home selecciona el servicio solicitado', async ({ page }) => {
  await page.goto('/servicios/#consultoria');

  await expect(page.locator('#consultoria')).toHaveClass(/is-selected/);
  const layer = await page.locator('#consultoria').evaluate((element) => Number(getComputedStyle(element).zIndex));
  expect(layer).toBe(30);
});

test('todos los servicios enlazan con presupuesto', async ({ page }) => {
  await page.goto('/servicios/');

  const links = page.locator('[data-servicio-card] .sj-servicio-card__detail a.sj-btn[href$="/presupuesto/"]');
  await expect(links).toHaveCount(8);
  for (const link of await links.all()) {
    await expect(link).toHaveText('Pide presupuesto');
  }
});

test('Blog solo aparece como enlace en el footer', async ({ page }) => {
  for (const path of ['/', '/servicios/']) {
    await page.goto(path);
    await expect(page.locator('a[href$="/blog/"]')).toHaveCount(1);
    await expect(page.locator('.sj-footer a[href$="/blog/"]')).toHaveCount(1);
  }
});

test('sin JavaScript los ocho servicios y su detalle siguen visibles', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://localhost:8080/servicios/');

  await expect(page.locator('[data-servicio-card]')).toHaveCount(8);
  await expect(page.locator('[data-servicio-card]:visible')).toHaveCount(8);
  await expect(page.locator('.sj-servicio-card__detail:visible')).toHaveCount(8);
  await expect(page.locator('[data-service-more]:visible')).toHaveCount(0);
  await expect(page.locator('[data-servicio-dialog]')).toBeHidden();
  await context.close();
});

test('la página Servicios no tiene overflow horizontal', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La prueba de anchos fijos se ejecuta solo en escritorio.');
  await page.goto('/servicios/');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow a ${width} px`).toBeLessThanOrEqual(1);
  }
});

test('@a11y la página Servicios no tiene violaciones críticas ni serias', async ({ page }) => {
  await page.goto('/servicios/');
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact));
  expect(blocking).toEqual([]);
});
