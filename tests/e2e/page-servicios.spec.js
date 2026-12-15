import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la plantilla Servicios abre en el bloque azul y tiene un rail sin índices', async ({ page }) => {
  await page.goto('/servicios/');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveAccessibleName('Ocho maneras de conectar.');
  await expect(page.locator('.sj-servicios__cards-title-accent')).toHaveText('maneras de conectar.');
  await expect(page.locator('#diseno-web .sj-servicio-card__title')).toHaveText('Desarrollo web/app');
  await expect(page.locator('[data-servicios-map-link][href="#diseno-web"]')).toHaveText('Desarrollo web/app');
  const accentColor = await page.locator('.sj-servicios__cards-title-accent').evaluate((element) => getComputedStyle(element).color);
  expect(accentColor).toBe('rgb(11, 15, 26)');
  await expect(page.locator('.sj-servicios__intro')).toHaveCount(0);
  await expect(page.locator('#servicios-inicio')).toHaveCount(0);
  await expect(page.locator('.sj-servicios__rail-node')).toHaveCount(3);
  await expect(page.locator('.sj-servicios__rail-index')).toHaveCount(0);
  await expect(page.locator('.sj-servicios__rail-nav a')).toHaveText(['Servicios', 'Conexión', 'Contacto']);
  await expect(page.locator('[data-rail-section]')).toHaveCount(3);

  const sectionIds = await page.locator('[data-rail-section]').evaluateAll((elements) => elements.map((element) => element.id));
  expect(sectionIds).toEqual(['servicios-lista', 'servicios-conexion', 'servicios-cta']);
  await expect(page.locator('.sj-servicios__rail-nav a[aria-current="location"]')).toHaveText('Servicios');
});

test('el bloque azul deja un remate inferior contenido sin acercar las tarjetas', async ({ page }) => {
  await page.goto('/servicios/');
  await page.evaluate(() => document.fonts.ready.then(() => true));

  const measureGap = () => page.evaluate(() => {
    const section = document.querySelector('.sj-servicios__cards-section').getBoundingClientRect();
    const container = document.querySelector('[data-servicios-cards]');
    const containerRect = container.getBoundingClientRect();
    const cardBottom = Math.max(...Array.from(container.querySelectorAll('[data-servicio-card]')).map((card) => {
      const style = getComputedStyle(card);

      return style.position === 'absolute'
        ? Number.parseFloat(style.top) + card.offsetHeight / 2
        : card.offsetTop + card.offsetHeight;
    }));

    return section.bottom - (containerRect.top + cardBottom);
  });

  const spacing = await page.evaluate(() => ({
    padding: Number.parseFloat(getComputedStyle(document.querySelector('.sj-servicios__cards-section')).paddingBottom),
    margin: Number.parseFloat(getComputedStyle(document.querySelector('[data-servicios-cards]')).marginBottom)
  }));
  const gap = await measureGap();

  expect(spacing.padding).toBeLessThanOrEqual(40);

  if (test.info().project.name === 'mobile') {
    expect(spacing.margin).toBe(0);
    expect(gap).toBeLessThanOrEqual(40);
  } else {
    expect(spacing.margin).toBeLessThan(0);
    expect(gap).toBeGreaterThanOrEqual(40);
    expect(gap).toBeLessThanOrEqual(160);

    await page.setViewportSize({ width: 981, height: 900 });
    const narrowGap = await measureGap();
    expect(narrowGap).toBeGreaterThanOrEqual(40);
    expect(narrowGap).toBeLessThanOrEqual(160);
  }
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

test('el bloque Cómo se conecta reparte los ocho servicios en tres estaciones', async ({ page }) => {
  await page.goto('/servicios/');

  const section = page.locator('#servicios-conexion');
  await expect(section).toBeVisible();
  await expect(section.locator('.sj-eyebrow')).toHaveText('Una sola línea que lo conecta todo');
  await expect(section.locator('h2')).toHaveAccessibleName('Cómo se conecta.');
  await expect(section.locator('.sj-servicios__conexion-lede')).toHaveText('Estrategia, forma y técnica en una misma línea.');
  const ledeStyle = await section.locator('.sj-servicios__conexion-lede').evaluate((element) => {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, color: style.color };
  });
  expect(ledeStyle.background).toBe('rgb(55, 114, 255)');
  expect(ledeStyle.color).toBe('rgb(255, 255, 255)');
  await expect(section.locator('.sj-servicios__conexion-lede-accent')).toHaveText('línea');
  const accentColor = await section.locator('.sj-servicios__conexion-lede-accent').evaluate((element) => getComputedStyle(element).color);
  expect(accentColor).toBe('rgb(11, 15, 26)');
  await expect(section.locator('[data-servicios-station]')).toHaveCount(3);
  await expect(section.locator('[data-servicios-station] h3')).toHaveText(['Pensar', 'Crear', 'Conectar']);
  await expect(section.locator('[data-servicios-map-link]')).toHaveCount(8);

  const hrefs = await section.locator('[data-servicios-map-link]').evaluateAll((elements) => elements.map((element) => element.getAttribute('href')));
  expect(new Set(hrefs).size).toBe(8);
  await expect(section.locator('.sj-servicios__map-line')).toHaveAttribute('aria-hidden', 'true');
});

test('el hover del mapa rellena solo el enlace apuntado de izquierda a derecha', async ({ page }) => {
  await page.goto('/servicios/');

  const links = page.locator('[data-servicios-map-link]');
  const link = links.nth(0);
  const fill = () => link.evaluate((element) => {
    const pseudo = getComputedStyle(element, '::before');
    const computed = getComputedStyle(element);

    return {
      transform: pseudo.transform,
      background: pseudo.backgroundColor,
      color: computed.color
    };
  });

  expect(await fill()).toMatchObject({ transform: 'matrix(0, 0, 0, 1, 0, 0)' });

  await link.hover();
  await expect(link).toHaveClass(/is-active/);
  await expect(page.locator('[data-servicios-map-link].is-active')).toHaveCount(1);
  await expect(links.nth(4)).not.toHaveClass(/is-active/);
  await expect(page.locator('[data-servicios-station="pensar"]')).toHaveClass(/is-active/);
  await expect.poll(fill).toEqual({
    transform: 'matrix(1, 0, 0, 1, 0, 0)',
    background: 'rgb(36, 86, 214)',
    color: 'rgb(247, 247, 247)'
  });
});

test('al enfocar un servicio del mapa se ilumina solo ese enlace y su estación', async ({ page }) => {
  await page.goto('/servicios/');

  const link = page.locator('[data-servicios-map-link][href="#seo"]');
  await link.focus();

  await expect(link).toHaveClass(/is-active/);
  await expect(page.locator('[data-servicios-map-link].is-active')).toHaveCount(1);
  await expect(page.locator('[data-servicios-station="pensar"]')).toHaveClass(/is-active/);
  await expect(page.locator('[data-servicios-station="crear"]')).not.toHaveClass(/is-active/);
  await expect(page.locator('[data-servicios-station="conectar"]')).not.toHaveClass(/is-active/);
});

test('el hover de la estación no añade fondo ni cambia el texto de Pensar, Crear y Conectar', async ({ page }) => {
  await page.goto('/servicios/');

  const station = page.locator('[data-servicios-station="crear"]');
  const stationColors = () => station.evaluate((element) => {
    const pseudo = getComputedStyle(element, '::before');

    return {
      content: pseudo.content,
      title: getComputedStyle(element.querySelector('.sj-servicios__station-title')).color,
      text: getComputedStyle(element.querySelector('.sj-servicios__station-text')).color,
      index: getComputedStyle(element.querySelector('.sj-servicios__station-index')).color
    };
  });

  expect(await stationColors()).toEqual({
    content: 'none',
    title: 'rgb(11, 15, 26)',
    text: 'rgb(11, 15, 26)',
    index: 'rgb(36, 86, 214)'
  });

  await station.hover();
  await expect.poll(stationColors).toEqual({
    content: 'none',
    title: 'rgb(11, 15, 26)',
    text: 'rgb(11, 15, 26)',
    index: 'rgb(36, 86, 214)'
  });

  const link = station.locator('[data-servicios-map-link]').first();
  await link.hover();
  await expect(link).toHaveCSS('color', 'rgb(247, 247, 247)');
  await expect.poll(stationColors).toMatchObject({
    content: 'none',
    title: 'rgb(11, 15, 26)',
    text: 'rgb(11, 15, 26)'
  });

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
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
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/servicios/');

  await expect(page.locator('[data-servicio-card]')).toHaveCount(8);
  await expect(page.locator('[data-servicio-card]:visible')).toHaveCount(8);
  await expect(page.locator('.sj-servicio-card__detail:visible')).toHaveCount(8);
  await expect(page.locator('[data-service-more]:visible')).toHaveCount(0);
  await expect(page.locator('[data-servicios-map-link]:visible')).toHaveCount(8);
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
