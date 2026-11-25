import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la página Nosotros usa el contenido real y el rail con Enfoque', async ({ page }) => {
  await page.goto('/nosotros/');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Somos la línea');
  await expect(page.locator('.sj-nosotros__hero-accent')).toContainText('ideas, marca y tecnología.');
  await expect(page.getByRole('button', { name: 'Convertimos tus ideas en realidades' })).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__morph-stage')).toContainText('Convertimos tus ideas en…');
  await expect(page.locator('.sj-nosotros__morph-stage')).toContainText('realidades');
  await expect(page.locator('.sj-nosotros__kw')).toHaveCount(3);
  await expect(page.locator('#enfoque')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__rail-nav a')).toHaveCount(5);
  await expect(page.locator('.sj-nosotros__rail-nav a[href="#inicio"]')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__rail-nav a[href="#enfoque"]')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__rail-nav a.is-active')).toHaveText('Inicio');
  await expect(page.locator('.sj-nosotros__rail-node.is-active')).toHaveAttribute('data-rail-node', '#inicio');
  await expect(page.locator('.sj-nosotros__rail-nav a[href="#enfoque"]')).not.toHaveAttribute('aria-current', 'location');
  await expect(page.locator('.sj-nosotros__disciplina')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__services-panel')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__services-num')).toHaveCount(0);
  await expect(page.locator('#disciplinas h2')).toHaveText('Estrategia, forma y técnica.');
  await expect(page.getByRole('link', { name: /Ver servicios/ })).toHaveAttribute('href', /\/servicios\/$/);
  await expect(page.locator('.sj-nosotros__stats')).toBeVisible();
  await expect(page.locator('.sj-nosotros__stats-grid')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__stats-path')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__stats-line path')).toHaveAttribute('pathLength', '1');
  await expect(page.locator('.sj-nosotros__stats-note')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('Ejemplo visual · sustituir por datos reales antes de publicar');
  await expect(page.locator('.sj-nosotros__stat')).toHaveCount(4);
  await expect(page.locator('.sj-nosotros__process-highlight')).toHaveText('Una dirección.');
  await expect(page.locator('#proceso h2')).toHaveText('Cuatro pasos. Una dirección.');
  await expect(page.locator('#proceso')).not.toContainText('El mismo método de la portada');
  await expect(page.locator('.sj-nosotros__step')).toHaveCount(4);
  await expect(page.locator('.sj-nosotros__step-num')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Pide presupuesto' }).first()).toHaveAttribute('href', /\/presupuesto\/$/);
  await expect(page.locator('body')).not.toContainText('01 — Misión');
  await expect(page.locator('body')).not.toContainText('02 — Servicios');
  await expect(page.locator('body')).not.toContainText('03 — Proceso');
  await expect(page.locator('body')).not.toContainText('90%');
  await expect(page.locator('body')).not.toContainText('resultados garantizados');
});

test('el rail vertical se oculta en móvil', async ({ page }) => {
  test.skip(test.info().project.name !== 'mobile', 'El rail solo se oculta por debajo de 760 px.');
  await page.goto('/nosotros/');
  await expect(page.locator('.sj-nosotros__rail')).toBeHidden();
  await expect(page.locator('.sj-nosotros__shell')).toHaveCSS('margin-left', '0px');
  await expect(page.locator('.sj-nosotros__shell')).toHaveCSS('padding-top', '0px');
});

test('el rail ilumina el enlace de la sección visible', async ({ page }) => {
  await page.goto('/nosotros/');

  await expect(page.locator('.sj-nosotros__rail-node')).toHaveCount(5);
  await expect(page.locator('.sj-nosotros__rail-dot')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__rail-nav a')).toHaveText(['Inicio', 'Enfoque', 'Misión', 'Disciplinas', 'Proceso']);
  const navDot = await page.locator('.sj-nosotros__rail-nav a').first().evaluate((element) => getComputedStyle(element, '::before').content);
  expect(navDot).toBe('none');
  const fractions = await page.locator('.sj-nosotros__rail-node').evaluateAll((elements) => elements.map((element) => Number.parseFloat(getComputedStyle(element).getPropertyValue('--sj-rail-node'))));
  expect(fractions).toEqual([0, 25, 50, 75, 100]);
  await expect(page.locator('.sj-nosotros__rail-nav a.is-active')).toHaveText('Inicio');
  await expect(page.locator('.sj-nosotros__rail-node.is-active')).toHaveAttribute('data-rail-node', '#inicio');
  const initialProgress = await page.locator('.sj-nosotros__rail-progress').evaluate((element) => Number(element.style.getPropertyValue('--sj-scroll')));
  expect(initialProgress).toBe(0);

  for (const id of ['#inicio', '#enfoque', '#mision', '#disciplinas', '#proceso']) {
    await page.evaluate((target) => {
      document.querySelector(target).scrollIntoView({ block: 'start', behavior: 'instant' });
    }, id);

    const active = page.locator('.sj-nosotros__rail-nav a.is-active');
    await expect(active).toHaveCount(1);
    await expect(active).toHaveAttribute('href', id);
    await expect(active).toHaveAttribute('aria-current', 'location');

    const activeNode = page.locator('.sj-nosotros__rail-node.is-active');
    await expect(activeNode).toHaveCount(1);
    await expect(activeNode).toHaveAttribute('data-rail-node', id);

    const expectedFraction = await activeNode.evaluate((element) => Number.parseFloat(getComputedStyle(element).getPropertyValue('--sj-rail-node')) / 100);
    await expect.poll(async () => {
      const progress = await page.locator('.sj-nosotros__rail-progress').evaluate((element) => Number(element.style.getPropertyValue('--sj-scroll')));
      return Math.abs(progress - expectedFraction);
    }).toBeLessThan(0.01);
  }

  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  await expect(page.locator('.sj-nosotros__rail-nav a.is-active')).toHaveText('Inicio');
  await expect(page.locator('.sj-nosotros__rail-node.is-active')).toHaveAttribute('data-rail-node', '#inicio');
  await expect(page.locator('.sj-nosotros__rail-nav a[aria-current]')).toHaveText('Inicio');
  await expect.poll(async () => page.locator('.sj-nosotros__rail-progress').evaluate((element) => Number(element.style.getPropertyValue('--sj-scroll')))).toBe(0);
});

test('el rail separa por igual inicio, Enfoque y el resto de nodos', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría del rail vertical se mide en escritorio.');
  await page.goto('/nosotros/');

  const centers = await page.locator('.sj-nosotros__rail-node').evaluateAll((elements) => elements.map((element) => {
    const rect = element.getBoundingClientRect();
    return rect.top + rect.height / 2;
  }));
  expect(centers).toHaveLength(5);
  const gaps = centers.slice(1).map((center, index) => center - centers[index]);
  expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(2);
  expect(gaps[0]).toBeGreaterThan(60);

  const lineHeight = await page.locator('.sj-nosotros__rail-line').evaluate((element) => element.getBoundingClientRect().height);
  expect(lineHeight).toBeGreaterThan(420);
});

test('el menú del rail baja sin solapar la línea en viewports cortos', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría del rail vertical se mide en escritorio.');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/nosotros/');

  const layout = await page.evaluate(() => {
    const line = document.querySelector('.sj-nosotros__rail-line').getBoundingClientRect();
    const nav = document.querySelector('.sj-nosotros__rail-nav').getBoundingClientRect();

    return { gap: nav.top - line.bottom, bottom: nav.bottom };
  });

  expect(layout.gap).toBeGreaterThanOrEqual(16);
  expect(layout.bottom).toBeLessThanOrEqual(720);
});

test('el enlace Inicio del rail vuelve al hero', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El rail solo se muestra en escritorio.');
  await page.goto('/nosotros/');
  await page.evaluate(() => {
    const target = document.querySelector('#proceso');
    window.scrollTo({ top: target.offsetTop, behavior: 'instant' });
  });

  await page.locator('.sj-nosotros__rail-nav a[href="#inicio"]').click();

  await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await expect(page.locator('.sj-nosotros__rail-nav a.is-active')).toHaveText('Inicio');
  await expect(page.locator('.sj-nosotros__rail-node.is-active')).toHaveAttribute('data-rail-node', '#inicio');
});

test('el hero reduce tamaño, dibuja la línea desde arriba y resalta con contorno azul', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La animación del hero se comprueba en escritorio.');
  await page.goto('/nosotros/');

  const heroStyles = await page.locator('.sj-nosotros__hero').evaluate((element) => {
    const style = getComputedStyle(element, '::before');
    return {
      name: style.animationName,
      duration: style.animationDuration,
      origin: style.transformOrigin,
      width: style.width,
      border: style.borderLeftWidth,
      background: style.backgroundColor,
      shadow: style.boxShadow,
    };
  });
  const textAnimation = await page.locator('.sj-nosotros__hero h1 span').first().evaluate((element) => getComputedStyle(element).animationName);
  const fontSize = await page.locator('.sj-nosotros__hero h1').evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize));
  expect(heroStyles.name).toBe('sj-nosotros-line');
  expect(heroStyles.duration).toBe('2.6s');
  expect(heroStyles.origin).toMatch(/(^|\s)0(px|%)/);
  expect(heroStyles.width).toBe('3px');
  expect(heroStyles.border).toBe('0px');
  expect(heroStyles.background).toBe('rgb(55, 114, 255)');
  expect(heroStyles.shadow).toContain('rgba(55, 114, 255, 0.55)');
  expect(textAnimation).toBe('none');
  expect(fontSize).toBeLessThanOrEqual(112);

  const accent = page.locator('.sj-nosotros__hero-accent');
  await expect(accent).toHaveCSS('color', 'rgb(91, 140, 255)');
  await accent.hover();
  await expect(page.locator('.sj-nosotros__hero')).not.toHaveClass(/is-accent-hover/);
  await expect(accent).toHaveCSS('color', 'rgba(0, 0, 0, 0)');
  const hover = await accent.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      stroke: style.webkitTextStrokeColor,
      width: style.webkitTextStrokeWidth,
      after: getComputedStyle(element, '::after').content,
    };
  });
  expect(hover.stroke).toBe('rgb(55, 114, 255)');
  expect(hover.width).toBe('1.5px');
  expect(hover.after).toBe('none');
});

test('el enfoque apila keywords, cierra con el monograma y enmarca con dos líneas', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La animación de scroll se prueba en escritorio.');
  await page.goto('/nosotros/');

  const lead = page.locator('[data-sj-lead]');
  await expect(lead).toHaveClass(/sj-lead--ready/);
  await expect(page.locator('#enfoque')).toHaveCSS('background-color', 'rgb(247, 247, 247)');
  await expect(page.locator('#enfoque')).toHaveCSS('color', 'rgb(11, 15, 26)');

  const colors = await page.locator('.sj-nosotros__kw').evaluateAll((elements) => elements.map((element) => getComputedStyle(element).color));
  expect(new Set(colors).size).toBe(1);
  const shadow = await page.locator('.sj-nosotros__kw').first().evaluate((element) => getComputedStyle(element).textShadow);
  expect(shadow).toBe('none');

  await page.evaluate(() => {
    const section = document.querySelector('[data-sj-lead]');
    window.scrollTo({ top: section.offsetTop + window.innerHeight, behavior: 'instant' });
  });

  await expect.poll(() => lead.evaluate((element) => Number(element.style.getPropertyValue('--sj-lead-progress')) || 0)).toBe(1);

  const stickyTop = await page.locator('.sj-nosotros__lead-sticky').evaluate((element) => element.getBoundingClientRect().top);
  const missionTop = await page.locator('#mision').evaluate((element) => element.getBoundingClientRect().top);
  expect(Math.abs(stickyTop)).toBeLessThan(2);
  expect(missionTop).toBeGreaterThan(800);

  const positions = await page.locator('.sj-nosotros__kw').evaluateAll((elements) => elements.map((element) => {
    const rect = element.getBoundingClientRect();
    return { x: Math.round(rect.left), y: Math.round(rect.top), bottom: rect.bottom, right: rect.right, centerY: rect.top + rect.height / 2 };
  }));
  expect(new Set(positions.map((position) => position.x)).size).toBe(1);
  expect(new Set(positions.map((position) => position.y)).size).toBe(3);

  const logo = page.locator('.sj-nosotros__lead-logo');
  await expect(logo).toHaveAttribute('src', /(monogram-sj\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
  await expect(logo).toHaveCSS('filter', 'brightness(0)');
  await expect.poll(() => logo.evaluate((element) => Number(getComputedStyle(element).opacity))).toBeGreaterThan(0.5);
  const logoBox = await logo.boundingBox();
  expect(logoBox).not.toBeNull();
  expect(logoBox.width).toBeGreaterThan(300);
  expect(Math.abs(logoBox.width - logoBox.height)).toBeLessThan(4);
  expect(logoBox.x).toBeLessThan(1000);
  const stackCenter = (Math.min(...positions.map((position) => position.y)) + Math.max(...positions.map((position) => position.bottom))) / 2;
  expect(Math.abs((logoBox.y + logoBox.height / 2) - stackCenter)).toBeLessThan(2);
  const logoTransform = await logo.evaluate((element) => getComputedStyle(element).transform);
  expect(logoTransform).not.toBe('none');

  const cluster = page.locator('.sj-nosotros__lead-cluster');
  await expect(page.locator('.sj-nosotros__lead-icon')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__lead-rule')).toHaveCount(2);

  const rules = await page.locator('.sj-nosotros__lead-rule').evaluateAll((elements) => elements.map((element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const node = getComputedStyle(element, '::after');
    return {
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
      opacity: Number(style.opacity),
      transform: style.transform,
      background: style.backgroundColor,
      nodeWidth: node.width,
      nodeHeight: node.height,
      nodeRadius: node.borderRadius,
      nodeBackground: node.backgroundColor,
    };
  }));
  const stackTop = Math.min(...positions.map((position) => position.y));
  const stackBottom = Math.max(...positions.map((position) => position.bottom));
  expect(rules[0].y).toBeLessThan(stackTop);
  expect(rules[1].y).toBeGreaterThan(stackBottom);
  expect(rules[0].x).toBeCloseTo(rules[1].x, 0);
  expect(rules[0].width).toBeGreaterThan(0);
  expect(Math.abs(rules[0].width - rules[1].width)).toBeLessThan(2);
  expect(rules[0].height).toBe(2);
  expect(rules[1].height).toBe(2);
  expect(rules[0].background).toBe('rgb(36, 86, 214)');
  expect(rules[1].background).toBe('rgb(36, 86, 214)');
  expect(rules[0].nodeWidth).toBe('8px');
  expect(rules[0].nodeHeight).toBe('8px');
  expect(rules[0].nodeRadius).toBe('50%');
  expect(rules[0].nodeBackground).toBe('rgb(36, 86, 214)');
  expect(rules[1].nodeBackground).toBe('rgb(36, 86, 214)');
  expect(rules[0].transform).not.toBe('none');
  expect(rules[0].opacity).toBeGreaterThan(0.5);

  const logoOpacity = await logo.evaluate((element) => Number(getComputedStyle(element).opacity));
  expect(Math.abs(rules[0].opacity - logoOpacity)).toBeLessThan(0.02);

  const clusterOpacity = await cluster.evaluate((element) => Number(getComputedStyle(element).opacity));
  expect(clusterOpacity).toBeGreaterThan(0.5);
});

test('la cabecera cambia al logo negro sobre los bloques claros de Nosotros', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El muestreo de contraste se comprueba en escritorio.');
  await page.goto('/nosotros/');

  for (const selector of ['#enfoque', '#disciplinas']) {
    await page.evaluate((target) => {
      const section = document.querySelector(target);
      window.scrollTo({ top: section.offsetTop + 20, behavior: 'instant' });
    }, selector);

    await expect(page.locator('.sj-header')).toHaveClass(/is-light/);
    await expect(page.locator('.sj-brand__logo--dark')).toBeVisible();
    await expect(page.locator('.sj-brand__logo--dark')).toHaveAttribute('src', /(logo-contraste-oscuro\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
  }
});

test('la misión mantiene el agua animada, revela realidades y deja el eyebrow a la izquierda', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría y el filtro se comprueban en escritorio.');
  await page.goto('/nosotros/');

  await expect(page.locator('#mision > .sj-eyebrow')).toHaveCSS('text-align', 'left');
  const missionGap = await page.locator('.sj-nosotros__mission-grid').evaluate((grid) => {
    const copy = grid.querySelector('.sj-nosotros__quote-copy').getBoundingClientRect();
    const morphWrap = grid.querySelector('.sj-nosotros__morph-wrap').getBoundingClientRect();
    return morphWrap.top - copy.bottom;
  });
  expect(missionGap).toBeGreaterThanOrEqual(24);
  const beforeFilter = await page.locator('.sj-nosotros__morph-text--before').evaluate((element) => getComputedStyle(element).filter);
  const afterFilter = await page.locator('.sj-nosotros__morph-text--after').evaluate((element) => getComputedStyle(element).filter);
  expect(beforeFilter).toContain('sj-liquid-filter');
  expect(afterFilter).toBe('none');

  const morph = page.getByRole('button', { name: /Convertimos tus ideas en realidades/ });
  const revealStart = Date.now();
  await morph.hover();
  await expect(morph).not.toHaveClass(/is-revealed/);

  await expect
    .poll(async () => Number(await page.locator('[data-liquid-map]').getAttribute('scale')))
    .toBeGreaterThan(5);
  await expect(morph).toHaveClass(/is-revealed/, { timeout: 5000 });
  const revealElapsed = Date.now() - revealStart;
  expect(revealElapsed).toBeGreaterThan(800);
  expect(revealElapsed).toBeLessThan(1600);
  await expect(morph).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.sj-nosotros__morph-text--after')).toHaveText('realidades');
  const firstFrequency = await page.locator('[data-liquid-noise]').getAttribute('baseFrequency');
  await page.waitForTimeout(220);
  const secondFrequency = await page.locator('[data-liquid-noise]').getAttribute('baseFrequency');
  expect(firstFrequency).not.toBe(secondFrequency);

  const morphBox = await morph.boundingBox();
  const copyBox = await page.locator('#sj-nosotros-mission-copy').boundingBox();
  expect(morphBox).not.toBeNull();
  expect(copyBox).not.toBeNull();
  expect(morphBox.y - (copyBox.y + copyBox.height)).toBeGreaterThanOrEqual(24);

  const section = await page.locator('#mision').boundingBox();
  const grid = await page.locator('.sj-nosotros__mission-grid').boundingBox();
  expect(section).not.toBeNull();
  expect(grid).not.toBeNull();
  expect(Math.abs((grid.x + grid.width / 2) - (section.x + section.width / 2))).toBeLessThan(24);
});

test('la misión revela realidades al enfocar y al hacer clic', async ({ page }) => {
  await page.goto('/nosotros/');

  const morph = page.getByRole('button', { name: /Convertimos tus ideas en realidades/ });
  const copy = page.locator('#sj-nosotros-mission-copy');
  const hint = page.locator('.sj-nosotros__morph-hint');
  await expect(morph).toHaveAttribute('aria-expanded', 'false');
  await expect(copy).toBeVisible();
  await expect(hint).toHaveCount(1);
  await expect(hint).toBeVisible();
  await expect(hint).toHaveCSS('opacity', '0.72');

  await morph.focus();
  await expect(morph).toHaveClass(/has-interacted/);
  await expect(hint).toHaveCSS('opacity', '0');
  await expect(morph).toHaveClass(/is-revealed/, { timeout: 5000 });
  await expect(morph).toHaveAttribute('aria-expanded', 'true', { timeout: 5000 });
  await expect(page.locator('.sj-nosotros__mission-grid')).toHaveClass(/is-revealed/);
  await expect(copy).toHaveCSS('opacity', '1');

  await morph.blur();
  await morph.click();
  await expect(morph).toHaveClass(/is-open/);
  await expect(page.locator('.sj-nosotros__morph-text--after')).toBeVisible({ timeout: 5000 });
});

test('la misión dibuja la línea de cifras al entrar en viewport', async ({ page }) => {
  await page.goto('/nosotros/');

  const stats = page.locator('.sj-nosotros__stats');
  await expect(stats).not.toHaveClass(/is-visible/);
  await expect(page.locator('.sj-nosotros__stats-line path')).not.toHaveCSS('stroke-dashoffset', '0px');
  await stats.scrollIntoViewIfNeeded();
  await expect(stats).toHaveClass(/is-visible/);
  await expect(stats).toHaveCSS('border-top-width', '0px');
  await expect(stats).toHaveCSS('padding-top', '0px');
  const statsMargin = await stats.evaluate((element) => Number.parseFloat(getComputedStyle(element).marginTop));
  expect(statsMargin).toBeLessThanOrEqual(48);
  await expect(page.locator('.sj-nosotros__stats-note')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__stats-line path')).toHaveCSS('stroke-dashoffset', '0px');
  await expect(page.locator('.sj-nosotros__stat').first()).toHaveCSS('opacity', '1');
});

test('servicios usa un panel azul con gráfico, apariciones y CTA de contraste', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La interacción del CTA se comprueba en escritorio.');
  await page.goto('/nosotros/');

  await expect(page.locator('#disciplinas')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('.sj-nosotros__services-panel')).toHaveCSS('background-color', 'rgb(55, 114, 255)');
  await expect(page.locator('#disciplinas h2')).toHaveText('Estrategia, forma y técnica.');
  await expect(page.locator('#disciplinas h2')).toHaveCSS('color', 'rgb(247, 247, 247)');
  const lede = page.locator('.sj-nosotros__services-lede');
  await expect(lede).toContainText('Del encuadre inicial a lo que se ve, se mide y se sostiene.');
  await expect(lede).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(lede).toHaveCSS('border-left-color', 'rgb(36, 86, 214)');
  await expect(lede).toHaveCSS('color', 'rgb(11, 15, 26)');
  await expect(lede).toHaveCSS('font-weight', '600');
  await expect(page.locator('.sj-nosotros__services-num')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__services-graphic svg path')).toHaveCount(3);
  await expect(page.locator('.sj-nosotros__services-graphic svg circle')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__services-node')).toHaveCount(0);
  await expect(page.locator('.sj-nosotros__services-graphic path').first()).toHaveAttribute('pathLength', '1');
  await expect(page.locator('.sj-nosotros__services-cta')).toHaveCount(1);
  await expect(page.locator('.sj-nosotros__services-cta')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('.sj-nosotros__services-cta-arrow path')).toHaveAttribute('d', 'M6 18 18 6M9 6h9v9');

  const panel = page.locator('.sj-nosotros__services-panel');
  await panel.scrollIntoViewIfNeeded();
  await expect(panel).toHaveClass(/is-visible/);

  const cta = page.locator('.sj-nosotros__services-cta');
  await cta.hover();
  await expect(panel).toHaveClass(/is-cta-hover/);
  await expect(cta).toHaveCSS('background-color', 'rgb(11, 15, 26)');
  await expect(cta).toHaveCSS('color', 'rgb(247, 247, 247)');
  await expect(page.locator('.sj-nosotros__services-cta-kicker')).toHaveCSS('color', 'rgb(91, 140, 255)');
  const arrow = page.locator('.sj-nosotros__services-cta-arrow');
  await expect(arrow).toHaveCSS('color', 'rgb(247, 247, 247)');
  const transform = await arrow.evaluate((element) => getComputedStyle(element).transform);
  expect(transform).not.toBe('none');
});

test('el proceso mantiene el título a la izquierda y solo cambia el activo a blanco', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría del proceso se comprueba en escritorio.');
  await page.goto('/nosotros/');

  const head = await page.locator('.sj-nosotros__process-head').boundingBox();
  const steps = await page.locator('.sj-nosotros__steps').boundingBox();
  expect(head).not.toBeNull();
  expect(steps).not.toBeNull();
  expect(head.x + head.width).toBeLessThan(steps.x);
  await expect(page.locator('.sj-nosotros__process-head')).toHaveCSS('position', 'sticky');
  await expect(page.locator('.sj-nosotros__process-highlight')).toHaveCSS('background-color', 'rgb(55, 114, 255)');
  await expect(page.locator('.sj-nosotros__process-highlight')).toHaveCSS('color', 'rgb(11, 15, 26)');
  await expect(page.locator('.sj-nosotros__step-num')).toHaveCount(0);

  const second = page.locator('.sj-nosotros__step').nth(1);
  await second.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(second).toHaveClass(/is-active/);
  await expect(second).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(second.locator('h3')).toHaveCSS('color', 'rgb(11, 15, 26)');
});

test('los botones finales están centrados en Y dentro del bloque azul', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La geometría se mide en escritorio.');
  await page.goto('/nosotros/');

  const block = await page.locator('.sj-nosotros__cta').boundingBox();
  const actions = await page.locator('.sj-nosotros__cta-actions').boundingBox();
  expect(block).not.toBeNull();
  expect(actions).not.toBeNull();
  const blockCenter = block.y + block.height / 2;
  const actionsCenter = actions.y + actions.height / 2;
  expect(Math.abs(actionsCenter - blockCenter)).toBeLessThan(24);
});

test('los botones finales invierten el contraste al pasar el cursor', async ({ page }) => {
  await page.goto('/nosotros/');

  const primary = page.getByRole('link', { name: 'Pide presupuesto' }).last();
  const ghost = page.getByRole('link', { name: 'Habla con nosotros' }).last();
  await primary.scrollIntoViewIfNeeded();

  await primary.hover();
  await expect(primary).toHaveCSS('background-color', 'rgb(247, 247, 247)');
  await expect(primary).toHaveCSS('color', 'rgb(11, 15, 26)');

  await ghost.hover();
  await expect(ghost).toHaveCSS('background-color', 'rgb(11, 15, 26)');
  await expect(ghost).toHaveCSS('color', 'rgb(247, 247, 247)');
});

test('la página Nosotros no tiene overflow en 320, 768 ni 1440 px', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La prueba de anchos fijos se ejecuta solo en escritorio.');
  await page.goto('/nosotros/');

  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow a ${width} px`).toBeLessThanOrEqual(1);
  }
});

test('@a11y la página Nosotros no tiene violaciones críticas ni serias', async ({ page }) => {
  await page.goto('/nosotros/');
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact));
  expect(blocking).toEqual([]);
});
