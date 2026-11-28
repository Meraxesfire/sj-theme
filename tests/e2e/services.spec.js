import { test, expect } from '@playwright/test';

test('el título de servicios mantiene conectar con contorno azul', async ({ page }) => {
  await page.goto('/');
  const heading = page.locator('#servicios-title');
  await expect(heading).toHaveAccessibleName('Ocho formas de conectar con tus clientes.');
  const word = heading.locator('.sj-services__title-outline');
  await expect(word).toHaveText('conectar');
  const styles = await word.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      supported: CSS.supports('-webkit-text-stroke', '1px blue'),
      color: style.color,
      strokeWidth: style.webkitTextStrokeWidth,
      strokeColor: style.webkitTextStrokeColor,
    };
  });
  if (styles.supported) {
    expect(styles.color).toBe('rgba(0, 0, 0, 0)');
    expect(styles.strokeWidth).toBe('2px');
    expect(styles.strokeColor).toBe('rgb(55, 114, 255)');
  } else {
    expect(styles.color).not.toBe('rgba(0, 0, 0, 0)');
  }
});

test('una línea de conexión cruza conectar sin rellenarla', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El hover requiere escritorio.');
  await page.goto('/');
  const word = page.locator('.sj-services__title-outline');
  const effect = page.locator('.sj-services__title-text');
  expect(await effect.evaluate((element) => getComputedStyle(element, '::before').animationName)).toBe('none');
  await word.hover();
  const styles = await effect.evaluate((element) => ({
    line: getComputedStyle(element, '::before').animationName,
    point: getComputedStyle(element, '::after').animationName,
    lineColor: getComputedStyle(element, '::before').backgroundColor,
    pointColor: getComputedStyle(element, '::after').backgroundColor,
    lineShadow: getComputedStyle(element, '::before').boxShadow,
    pointShadow: getComputedStyle(element, '::after').boxShadow,
    lineZ: Number(getComputedStyle(element, '::before').zIndex),
    textZ: Number(getComputedStyle(element.querySelector('.sj-services__title-outline')).zIndex),
    wordColor: getComputedStyle(element.querySelector('.sj-services__title-outline')).color,
  }));
  expect(styles.line).toBe('sj-intro-connection-line');
  expect(styles.point).toBe('sj-intro-connection-point');
  expect(styles.lineColor).toBe('rgb(255, 255, 255)');
  expect(styles.pointColor).toBe('rgb(255, 255, 255)');
  expect(styles.lineShadow).toContain('rgb(255, 255, 255)');
  expect(styles.pointShadow).toContain('rgb(255, 255, 255)');
  expect(styles.lineZ).toBeLessThan(styles.textZ);
  expect(styles.wordColor).toBe('rgba(0, 0, 0, 0)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await effect.evaluate((element) => getComputedStyle(element, '::before').animationName)).toBe('none');
  expect(await word.evaluate((element) => getComputedStyle(element).color)).toBe('rgba(0, 0, 0, 0)');
});

test('las tarjetas de servicios son azules, legibles y no tienen numeración', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.sj-service__link');
  await expect(cards).toHaveCount(8);
  await expect(page.locator('.sj-service__num')).toHaveCount(0);
  const first = cards.first();
  await expect(first).toHaveAttribute('href', /\/servicios\/#marketing-digital$/);
  await expect(cards.last()).toHaveAttribute('href', /\/servicios\/#consultoria$/);
  await expect(first.locator('.sj-service__title')).toHaveText('Marketing digital');
  await expect(page.locator('.sj-service__link[href$="#diseno-web"] .sj-service__title')).toHaveText('Desarrollo web/app');
  const colors = await first.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    title: getComputedStyle(element.querySelector('.sj-service__title')).color,
    text: getComputedStyle(element.querySelector('.sj-service__text')).color,
    textPlate: getComputedStyle(element.querySelector('.sj-service__text')).backgroundColor,
    fontSize: getComputedStyle(element.querySelector('.sj-service__text')).fontSize,
    fontWeight: getComputedStyle(element.querySelector('.sj-service__text')).fontWeight,
    cta: getComputedStyle(element.querySelector('.sj-service__cta')).color,
  }));
  expect(colors).toEqual({
    background: 'rgb(55, 114, 255)',
    title: 'rgb(11, 15, 26)',
    text: 'rgb(255, 255, 255)',
    textPlate: 'rgba(0, 0, 0, 0)',
    fontSize: '24px',
    fontWeight: '400',
    cta: 'rgb(11, 15, 26)',
  });
});

test('el hover de la tarjeta y el foco animan la línea detrás del título', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El hover requiere escritorio.');
  await page.goto('/');
  const card = page.locator('.sj-service__link').first();
  const title = card.locator('.sj-service__title-text');
  await card.hover({ position: { x: 10, y: 10 } });
  const state = await title.evaluate((element) => ({
    line: getComputedStyle(element, '::before').animationName,
    point: getComputedStyle(element, '::after').animationName,
    lineZ: Number(getComputedStyle(element, '::before').zIndex),
    textZ: Number(getComputedStyle(element.querySelector('.sj-service__title-foreground')).zIndex),
    lineColor: getComputedStyle(element, '::before').backgroundColor,
    pointColor: getComputedStyle(element, '::after').backgroundColor,
    lineShadow: getComputedStyle(element, '::before').boxShadow,
    pointShadow: getComputedStyle(element, '::after').boxShadow,
  }));
  expect(state.line).toBe('sj-intro-connection-line');
  expect(state.point).toBe('sj-intro-connection-point');
  expect(state.lineZ).toBeLessThan(state.textZ);
  expect(state.lineColor).toBe('rgb(247, 247, 247)');
  expect(state.pointColor).toBe('rgb(247, 247, 247)');
  expect(state.lineShadow).toContain('rgb(247, 247, 247)');
  expect(state.pointShadow).toContain('rgb(247, 247, 247)');
  await page.mouse.move(0, 0);
  await card.focus();
  await expect.poll(() => title.evaluate((element) => getComputedStyle(element, '::before').animationName))
    .toBe('sj-intro-connection-line');
  const focusOutline = await card.evaluate((element) => ({
    color: getComputedStyle(element).outlineColor,
    width: getComputedStyle(element).outlineWidth,
    offset: getComputedStyle(element).outlineOffset,
  }));
  expect(focusOutline).toEqual({ color: 'rgb(11, 15, 26)', width: '3px', offset: '-4px' });
});

test('la línea no se anima con movimiento reducido', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El hover requiere escritorio.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const card = page.locator('.sj-service__link').first();
  await card.hover();
  const title = card.locator('.sj-service__title-text');
  expect(await title.evaluate((element) => getComputedStyle(element, '::before').animationName)).toBe('none');
});

test('la flecha muestra un halo circular al pasar el cursor o enfocar la tarjeta', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El hover requiere escritorio.');
  await page.goto('/');
  const card = page.locator('.sj-service__link').first();
  const arrow = card.locator('.sj-service__arrow');
  await expect(arrow).toHaveAttribute('aria-hidden', 'true');
  expect(await arrow.evaluate((element) => getComputedStyle(element, '::before').opacity)).toBe('0');
  await card.hover({ position: { x: 10, y: 10 } });
  await expect.poll(() => arrow.evaluate((element) => Number(getComputedStyle(element, '::before').opacity))).toBeCloseTo(0.6, 2);
  const styles = await arrow.evaluate((element) => {
    const halo = getComputedStyle(element, '::before');
    return {
      background: halo.backgroundColor,
      shadow: halo.boxShadow,
      radius: halo.borderRadius,
      width: halo.width,
      height: halo.height,
      filter: halo.filter,
      delay: halo.transitionDelay,
      duration: halo.transitionDuration,
      arrowTransform: getComputedStyle(element).transform,
    };
  });
  expect(styles.background).toBe('rgb(247, 247, 247)');
  expect(styles.shadow).toContain('rgb(247, 247, 247)');
  expect(styles.radius).toBe('50%');
  expect(styles.width).toBe('18px');
  expect(styles.height).toBe('18px');
  expect(styles.filter).toBe('blur(2px)');
  expect(styles.delay).toBe('0.1s');
  expect(styles.duration).toBe('1.5s');
  expect(styles.arrowTransform).not.toBe('none');
  await page.mouse.move(0, 0);
  await card.focus();
  await expect.poll(() => arrow.evaluate((element) => Number(getComputedStyle(element, '::before').opacity))).toBeCloseTo(0.6, 2);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reduced = await arrow.evaluate((element) => {
    const halo = getComputedStyle(element, '::before');
    return { duration: halo.transitionDuration, delay: halo.transitionDelay };
  });
  expect(parseFloat(reduced.duration)).toBeLessThan(0.001);
  expect(parseFloat(reduced.delay)).toBe(0);
});

test('las tarjetas mantienen la misma altura y alinean los títulos en cada fila', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se comprueban varios anchos explícitamente.');

  for (const width of [768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const layout = await page.locator('.sj-service').evaluateAll((cards) => {
      const data = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        const title = card.querySelector('.sj-service__title').getBoundingClientRect();
        const text = card.querySelector('.sj-service__text').getBoundingClientRect();
        const cta = card.querySelector('.sj-service__cta').getBoundingClientRect();
        return {
          top: Math.round(rect.top),
          height: rect.height,
          titleTop: title.top,
          textTop: text.top,
          ctaTop: cta.top,
        };
      });
      const heights = data.map((item) => item.height);
      const rows = new Map();
      const textRows = new Map();
      const ctaRows = new Map();

      data.forEach((item) => {
        const tops = rows.get(item.top) || [];
        tops.push(item.titleTop);
        rows.set(item.top, tops);
        const textTops = textRows.get(item.top) || [];
        textTops.push(item.textTop);
        textRows.set(item.top, textTops);
        const ctaTops = ctaRows.get(item.top) || [];
        ctaTops.push(item.ctaTop);
        ctaRows.set(item.top, ctaTops);
      });

      return {
        heightSpread: Math.max(...heights) - Math.min(...heights),
        rowSpread: Math.max(...Array.from(rows.values()).map((tops) => Math.max(...tops) - Math.min(...tops))),
        textSpread: Math.max(...Array.from(textRows.values()).map((tops) => Math.max(...tops) - Math.min(...tops))),
        ctaSpread: Math.max(...Array.from(ctaRows.values()).map((tops) => Math.max(...tops) - Math.min(...tops))),
      };
    });

    expect(layout.heightSpread, `${width}px`).toBeLessThanOrEqual(1);
    expect(layout.rowSpread, `${width}px`).toBeLessThanOrEqual(1);
    expect(layout.textSpread, `${width}px`).toBeLessThanOrEqual(1);
    expect(layout.ctaSpread, `${width}px`).toBeLessThanOrEqual(1);
  }
});
