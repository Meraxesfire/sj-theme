import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('el título del proceso resalta la frase final en azul y tinta', async ({ page }) => {
  await page.goto('/');
  const heading = page.locator('.sj-process h2');
  await expect(heading).toHaveAccessibleName('Cuatro pasos. Una línea de proceso.');
  const highlight = heading.locator('.sj-process__heading-highlight');
  await expect(highlight).toHaveText('Una línea de proceso');
  await expect(highlight).toHaveCSS('background-color', 'rgb(55, 114, 255)');
  await expect(highlight).toHaveCSS('color', 'rgb(11, 15, 26)');
  expect(await highlight.evaluate((element) => getComputedStyle(element, '::selection').backgroundColor)).toBe('rgb(247, 247, 247)');
});

test('la home no muestra proyectos destacados y mantiene el proceso en fondo hueso', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.sj-home-projects')).toHaveCount(0);
  const process = page.locator('.sj-process');
  await expect(process.locator('.sj-process__item')).toHaveCount(4);
  await expect(process.locator('.sj-eyebrow')).toHaveText('02 — Proceso');
  const colors = await process.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    title: getComputedStyle(element.querySelector('h2')).color,
    lead: getComputedStyle(element.querySelector('.sj-lead')).color,
    text: getComputedStyle(element.querySelector('.sj-process__text')).color,
    accent: getComputedStyle(element.querySelector('.sj-process__num')).color,
  }));
  expect(colors).toEqual({
    background: 'rgb(247, 247, 247)',
    title: 'rgb(11, 15, 26)',
    lead: 'rgb(11, 15, 26)',
    text: 'rgb(11, 15, 26)',
    accent: 'rgb(36, 86, 214)',
  });
});

test('la línea conecta los cuatro pasos y avanza con el scroll', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('.sj-process');
  const route = section.locator('.sj-process__route');
  await expect(route).toBeVisible();
  await expect(route).toHaveAttribute('aria-hidden', 'true');
  const readRoute = () => route.evaluate((svg) => {
    const path = svg.querySelector('.sj-process__route-progress');
    const dot = svg.querySelector('.sj-process__route-dot');
    return {
      length: path.getTotalLength(),
      offset: parseFloat(path.style.strokeDashoffset),
      dotX: Number(dot.getAttribute('cx')),
      dotY: Number(dot.getAttribute('cy')),
    };
  });

  await section.evaluate((element) => {
    window.scrollTo({ top: element.offsetTop - window.innerHeight * 0.75, behavior: 'instant' });
  });
  await expect.poll(async () => (await readRoute()).length).toBeGreaterThan(0);
  const start = await readRoute();
  await section.evaluate((element) => {
    window.scrollTo({ top: element.offsetTop + element.offsetHeight - window.innerHeight * 0.4, behavior: 'instant' });
  });
  await expect.poll(async () => (await readRoute()).offset).toBeLessThan(start.offset);
  const end = await readRoute();
  expect(end.offset).toBeLessThan(1);
  expect(Math.abs(end.dotX - start.dotX) + Math.abs(end.dotY - start.dotY)).toBeGreaterThan(20);
  await section.evaluate((element) => {
    window.scrollTo({ top: element.offsetTop - window.innerHeight * 0.75, behavior: 'instant' });
  });
  await expect.poll(async () => (await readRoute()).offset).toBeGreaterThan(end.offset + 20);
});

test('el recorrido pasa por los cuatro pasos en orden a 390, 768 y 1440 px', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente los tres anchos.');
  await page.goto('/');
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const route = page.locator('.sj-process__route-progress');
    await expect.poll(() => route.evaluate((path) => path.getTotalLength())).toBeGreaterThan(0);
    await expect.poll(() => route.evaluate((path) => {
      const svgWidth = path.ownerSVGElement.viewBox.baseVal.width;
      return Math.abs(svgWidth - path.closest('.sj-process__track').getBoundingClientRect().width);
    })).toBeLessThan(1);
    const distances = await route.evaluate((path) => {
      const bounds = path.closest('.sj-process__track').getBoundingClientRect();
      const steps = Array.from(document.querySelectorAll('.sj-process__item'), (item) => {
        const rect = item.getBoundingClientRect();
        const left = parseFloat(getComputedStyle(item, '::before').left);
        return { x: rect.left - bounds.left + left + 4.5, y: rect.top - bounds.top };
      });
      const length = path.getTotalLength();
      return steps.map((step) => {
        for (let distance = 0; distance <= length; distance += 0.5) {
          const point = path.getPointAtLength(distance);
          if (Math.hypot(point.x - step.x, point.y - step.y) < 1) return distance;
        }
        return null;
      });
    });
    expect(distances.every((distance) => distance !== null)).toBe(true);
    expect(distances[0]).toBeLessThan(distances[1]);
    expect(distances[1]).toBeLessThan(distances[2]);
    expect(distances[2]).toBeLessThan(distances[3]);
  }
});

test('con movimiento reducido conserva los cuatro pasos sin recorrido animado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.sj-process__item')).toHaveCount(4);
  await expect(page.locator('.sj-process__route')).toBeHidden();
});

test('la línea enlaza proceso y confianza con espacio equilibrado en cada ancho', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios anchos.');
  await page.goto('/');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const bridge = page.locator('.sj-process__bridge');
    await expect(bridge).toHaveAttribute('aria-hidden', 'true');
    const geometry = await bridge.evaluate((element) => {
      const step = document.querySelector('.sj-process__item:last-child');
      const proof = document.querySelector('.sj-proof__inner');
      const label = document.querySelector('.sj-proof .sj-eyebrow');
      const line = element.querySelector('.sj-process__bridge-line').getBoundingClientRect();
      const stepRect = step.getBoundingClientRect();
      return {
        gap: proof.getBoundingClientRect().top - stepRect.bottom,
        bridgeHeight: element.getBoundingClientRect().height,
        proofPadding: parseFloat(getComputedStyle(document.querySelector('.sj-proof')).paddingTop),
        start: line.left,
        routeX: stepRect.left + parseFloat(getComputedStyle(step, '::before').left) + 4.5,
        centerError: Math.abs(line.bottom - (stepRect.bottom + label.getBoundingClientRect().top) / 2),
      };
    });
    expect(geometry.bridgeHeight).toBeCloseTo(Math.min(72, Math.max(48, width * 0.06)) + 16, 0);
    expect(geometry.proofPadding).toBeCloseTo(Math.min(36, Math.max(24, width * 0.03)) + 16, 0);
    expect(geometry.gap).toBeCloseTo(geometry.bridgeHeight + geometry.proofPadding, 0);
    expect(Math.abs(geometry.start - geometry.routeX)).toBeLessThan(2);
    expect(geometry.centerError).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

    await bridge.evaluate((element) => window.scrollTo(0, window.scrollY + element.getBoundingClientRect().bottom - window.innerHeight * 0.55 + 5));
    await expect.poll(() => bridge.evaluate((element) => parseFloat(element.style.getPropertyValue('--sj-bridge-progress')))).toBeGreaterThan(0.99);
    await expect.poll(() => bridge.evaluate((element) => {
      const line = element.querySelector('.sj-process__bridge-line').getBoundingClientRect();
      const svg = document.querySelector('.sj-process__route');
      const dot = svg.querySelector('.sj-process__route-dot');
      const point = svg.createSVGPoint();
      point.x = Number(dot.getAttribute('cx'));
      point.y = Number(dot.getAttribute('cy'));
      const screen = point.matrixTransform(svg.getScreenCTM());
      return Math.hypot(screen.x - line.right, screen.y - line.bottom);
    })).toBeLessThan(2);
    await bridge.evaluate((element) => window.scrollTo(0, window.scrollY + element.getBoundingClientRect().top - window.innerHeight * 0.55 - 5));
    await expect.poll(() => bridge.evaluate((element) => parseFloat(element.style.getPropertyValue('--sj-bridge-progress')))).toBeLessThan(0.01);
  }
});

test('la conexión permanece visible sin movimiento y sin JavaScript', async ({ browser, page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const bridge = page.locator('.sj-process__bridge');
  await expect(bridge.locator('.sj-process__bridge-line')).toBeVisible();
  expect(await bridge.locator('.sj-process__bridge-line').evaluate((element) =>
    ['::before', '::after'].map((part) => getComputedStyle(element, part).transform))).toEqual(['none', 'none']);

  const context = await browser.newContext({ javaScriptEnabled: false });
  const noJsPage = await context.newPage();
  await noJsPage.goto('/');
  await expect(noJsPage.locator('.sj-process__bridge-line')).toBeVisible();
  expect(await noJsPage.locator('.sj-process__bridge-line').evaluate((element) =>
    ['::before', '::after'].map((part) => getComputedStyle(element, part).transform))).toEqual(['none', 'none']);
  await context.close();
});

test('el título recibe un destello al completar la banda y se reinicia al retroceder', async ({ page }) => {
  await page.goto('/');
  const step = page.locator('.sj-process__item').first();
  const title = step.locator('.sj-process__title');
  await expect(title).toHaveText('Escuchamos');
  expect(await title.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  const movePastBand = () => step.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    window.scrollTo({ top: rect.bottom + window.scrollY + 3 - window.innerHeight * 0.55, behavior: 'instant' });
  });
  await movePastBand();
  await expect(step).toHaveClass(/is-crossed/);
  expect(await title.evaluate((element) => getComputedStyle(element).animationName)).toBe('sj-process-title-glint');
  await expect(title).toHaveCSS('animation-duration', '1.1s');
  const startingPosition = await title.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation.pause();
    animation.currentTime = 0;
    return getComputedStyle(element).backgroundPosition;
  });
  expect(startingPosition).toBe('100% 0px');
  await title.evaluate((element) => element.getAnimations().forEach((animation) => animation.finish()));
  await expect(title).toHaveCSS('background-position', '0% 0px');
  await expect(title).toHaveCSS('color', 'rgb(247, 247, 247)');
  await step.evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55, behavior: 'instant' });
  });
  await expect(step).not.toHaveClass(/is-crossed/);
  expect(await title.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await movePastBand();
  await expect(step).toHaveClass(/is-crossed/);
  expect(await title.evaluate((element) => getComputedStyle(element).animationName)).toBe('sj-process-title-glint');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(step).not.toHaveClass(/is-crossed/);
  expect(await title.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' });
  await expect(step).toHaveClass(/is-crossed/);
  expect(await title.evaluate((element) => getComputedStyle(element).webkitTextFillColor)).not.toBe('rgba(0, 0, 0, 0)');
});

test('cada banda invierte sus colores al cruzarla y se restablece al retroceder', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('.sj-process__item');
  for (let index = 0; index < 4; index += 1) {
    const step = steps.nth(index);
    await step.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      window.scrollTo({ top: rect.top + window.scrollY + rect.height / 2 - window.innerHeight * 0.55, behavior: 'instant' });
    });
    await expect(step).not.toHaveClass(/is-crossed/);
    await step.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      window.scrollTo({ top: rect.bottom + window.scrollY + 3 - window.innerHeight * 0.55, behavior: 'instant' });
    });
    await expect(step).toHaveClass(/is-crossed/);
    const colors = await step.evaluate((element) => ({
      background: getComputedStyle(element).backgroundColor,
      title: getComputedStyle(element.querySelector('.sj-process__title')).color,
      text: getComputedStyle(element.querySelector('.sj-process__text')).color,
      number: getComputedStyle(element.querySelector('.sj-process__num')).color,
    }));
    expect(colors).toEqual({
      background: 'rgb(11, 15, 26)',
      title: 'rgb(247, 247, 247)',
      text: 'rgb(247, 247, 247)',
      number: 'rgb(91, 140, 255)',
    });
  }
  const results = await new AxeBuilder({ page }).include('.sj-process').analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.sj-process__item.is-crossed')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.sj-process__item.is-crossed')).toHaveCount(4);
  await steps.first().evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55, behavior: 'instant' });
  });
  await expect(page.locator('.sj-process__item.is-crossed')).toHaveCount(0);
});

test('las bandas ocupan el ancho y el punto alcanza cada paso mientras está visible', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente los tres anchos.');
  await page.goto('/');
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const steps = page.locator('.sj-process__item');
    for (let index = 0; index < 4; index += 1) {
      const step = steps.nth(index);
      const bounds = await step.boundingBox();
      expect(bounds.width).toBeCloseTo(width, 0);
      expect(bounds.x).toBeCloseTo(0, 0);
      await step.evaluate((element) => {
        window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55, behavior: 'instant' });
      });
      await expect.poll(() => step.evaluate((element) => {
        const track = element.closest('.sj-process__track');
        const dot = track.querySelector('.sj-process__route-dot');
        const route = track.querySelector('.sj-process__route');
        const point = route.createSVGPoint();
        point.x = Number(dot.getAttribute('cx'));
        point.y = Number(dot.getAttribute('cy'));
        const dotScreen = point.matrixTransform(route.getScreenCTM());
        const rect = element.getBoundingClientRect();
        const nodeX = rect.left + parseFloat(getComputedStyle(element, '::before').left) + 4.5;
        return Math.hypot(dotScreen.x - nodeX, dotScreen.y - rect.top);
      })).toBeLessThan(3);
    }
  }
});

test.describe('proceso sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('muestra la lista y la conexión estática', async ({ page }) => {
    await page.goto('/');
    const list = page.locator('.sj-process__list');
    await expect(list.locator('.sj-process__item')).toHaveCount(4);
    await expect(page.locator('.sj-process__route')).toBeHidden();
    expect(await list.evaluate((element) => getComputedStyle(element).borderTopStyle)).toBe('solid');
  });
});
