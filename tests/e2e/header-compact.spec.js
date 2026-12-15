import { test, expect } from '@playwright/test';

async function scrollPastIntro(page) {
  await page.evaluate(() => {
    const intro = document.querySelector('[data-intro]');
    window.scrollTo({ top: intro.getBoundingClientRect().bottom + window.scrollY + 40, behavior: 'instant' });
  });
}

test('Contacto, Proyectos y Presupuesto alinean el inicio y compactan antes del texto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const routes = [
    { path: '/contacto/', eyebrow: '.sj-form-hero .sj-eyebrow', title: '#contacto-title' },
    { path: '/proyectos/', eyebrow: '.sj-proyectos__hero .sj-eyebrow', title: '#sj-proyectos-title' },
    { path: '/presupuesto/', eyebrow: '.sj-form-hero .sj-eyebrow', title: '#presupuesto-title' }
  ];

  for (const width of [320, 390, 768, 1024, 1025, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const positions = [];
    for (const route of routes) {
      await page.goto(route.path);
      const header = page.locator('.sj-header');
      const geometry = await page.evaluate(({ eyebrow, title }) => {
        const inner = document.querySelector('.sj-header__inner').getBoundingClientRect();
        return {
          first: document.querySelector(eyebrow).getBoundingClientRect().top + window.scrollY,
          title: document.querySelector(title).getBoundingClientRect().top + window.scrollY,
          headerBottom: inner.bottom
        };
      }, route);
      positions.push(geometry);
      if (width <= 1024) {
        await expect(header).toHaveClass(/is-condensed/);
        continue;
      }

      await expect(header).not.toHaveClass(/is-condensed/);
      const threshold = geometry.first - geometry.headerBottom;
      expect(threshold).toBeGreaterThan(10);
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), threshold - 8);
      await expect(header).not.toHaveClass(/is-condensed/);
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), threshold + 2);
      await expect(header).toHaveClass(/is-condensed/);
      await expect(page.locator('.sj-nav')).toBeHidden();
      await expect(page.locator('.sj-burger')).toBeVisible();
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), threshold - 8);
      await expect(header).not.toHaveClass(/is-condensed/);
    }

    for (const position of positions.slice(1)) {
      expect(Math.abs(position.first - positions[0].first), `primer texto a ${width}px`).toBeLessThan(1);
      expect(Math.abs(position.title - positions[0].title), `título a ${width}px`).toBeLessThan(1);
    }
  }
});

test('el umbral de las tres páginas sigue el texto al cambiar la altura del viewport', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El umbral por scroll se prueba en escritorio.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/contacto/', '/proyectos/', '/presupuesto/']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    for (const height of [600, 1400]) {
      await page.setViewportSize({ width: 1440, height });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      const { threshold, maxScroll } = await page.evaluate(() => {
        const trigger = document.querySelector('[data-header-collapse]');
        const text = document.querySelector(trigger.dataset.headerCollapseTarget);
        return {
          threshold: text.getBoundingClientRect().top + window.scrollY
            - document.querySelector('.sj-header__inner').getBoundingClientRect().bottom,
          maxScroll: document.documentElement.scrollHeight - window.innerHeight
        };
      });
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), threshold - 8);
      await expect(page.locator('.sj-header')).not.toHaveClass(/is-condensed/);
      if (maxScroll < threshold + 2) {
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
        await expect(page.locator('.sj-header')).not.toHaveClass(/is-condensed/);
        continue;
      }
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), threshold + 2);
      await expect(page.locator('.sj-header')).toHaveClass(/is-condensed/);
    }
  }
});

test('las tres páginas mantienen navegación legible sin JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  for (const path of ['/contacto/', '/proyectos/', '/presupuesto/']) {
    await page.goto(path);
    await expect(page.locator('.sj-nav')).toBeVisible();
    await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.78)');
    await expect(page.locator('h1')).toBeVisible();
  }
  await context.close();
});

test.describe('cabecera compacta en escritorio', () => {
  test('pliega el menú y mantiene el CTA con texto al terminar la intro de dos viewports', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'El umbral de portada se prueba en escritorio.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const header = page.locator('.sj-header');
    const inner = page.locator('.sj-header__inner');
    const nav = page.locator('.sj-nav');
    const burger = page.locator('.sj-burger');
    const cta = page.locator('.sj-header__cta');

    await expect(header).not.toHaveClass(/is-condensed/);
    await expect(nav).toBeVisible();
    await expect(burger).toBeHidden();
    await expect(cta.locator('.sj-header__cta-text')).toBeVisible();
    await expect(cta).toHaveAccessibleName('Pide presupuesto');
    const ctaLeft = (await cta.boundingBox()).x;

    await page.evaluate(() => window.scrollTo({ top: window.innerHeight + 40, behavior: 'instant' }));

    await expect(header).not.toHaveClass(/is-condensed/);
    await expect(nav).toBeVisible();

    await scrollPastIntro(page);

    await expect(header).toHaveClass(/is-condensed/);
    await expect(nav).toBeHidden();
    await expect(burger).toBeVisible();
    await expect(cta.locator('.sj-header__cta-text')).toBeVisible();
    await expect(cta.locator('svg')).toHaveCount(0);
    await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(inner).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    const compactCtaLeft = (await cta.boundingBox()).x;
    expect(Math.abs(compactCtaLeft - ctaLeft)).toBeLessThanOrEqual(1);

    const styles = await cta.evaluate((element) => {
      const computed = getComputedStyle(element);
      return {
        background: computed.backgroundColor,
        boxShadow: computed.boxShadow,
        width: element.getBoundingClientRect().width,
        height: element.getBoundingClientRect().height,
      };
    });

    expect(styles.background).toBe('rgb(55, 114, 255)');
    expect(styles.boxShadow).not.toBe('none');
    expect(styles.width).toBeGreaterThan(44);
    expect(styles.height).toBeGreaterThanOrEqual(44);
    await expect(cta).toHaveAccessibleName('Pide presupuesto');

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    await expect(header).not.toHaveClass(/is-condensed/);
    await expect(nav).toBeVisible();
    await expect(burger).toBeHidden();
  });

  test('compalta en Nosotros al pasar el primer viewport', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'El umbral de portada se prueba en escritorio.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/nosotros/');

    const header = page.locator('.sj-header');
    await expect(page.locator('[data-intro]')).toHaveCount(0);
    await expect(page.locator('[data-header-collapse]')).toHaveAttribute('data-header-collapse', '1');
    await expect(header).not.toHaveClass(/is-condensed/);

    await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'instant' }));
    await expect(header).not.toHaveClass(/is-condensed/);

    await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.1, behavior: 'instant' }));
    await expect(header).toHaveClass(/is-condensed/);
    await expect(page.locator('.sj-nav')).toBeHidden();
    await expect(page.locator('.sj-burger')).toBeVisible();
  });

  test('compalta en Servicios al salir la franja tinta de 64 px del nav', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'El umbral de portada se prueba en escritorio.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/servicios/');

    const header = page.locator('.sj-header');
    const collapse = page.locator('[data-header-collapse]');
    await expect(collapse).toHaveAttribute('data-header-collapse-target', '#servicios-lista');
    await expect(collapse).toHaveAttribute('data-header-collapse-edge', 'top');
    await expect(header).not.toHaveClass(/is-condensed/);

    const bounds = await page.evaluate(() => {
      const section = document.querySelector('#servicios-lista');
      return {
        top: section.getBoundingClientRect().top + window.scrollY,
        viewport: window.innerHeight
      };
    });

    expect(bounds.top).toBeLessThan(bounds.viewport);

    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), bounds.top - 8);
    await expect(header).not.toHaveClass(/is-condensed/);
    await expect(page.locator('.sj-nav')).toBeVisible();

    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), bounds.top + 8);
    await expect(header).toHaveClass(/is-condensed/);
    await expect(page.locator('.sj-nav')).toBeHidden();
    await expect(page.locator('.sj-burger')).toBeVisible();
  });

  test('la plantilla genérica declara el umbral anticipado de 0,25', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'El umbral de portada se prueba en escritorio.');
    await page.goto('/sample-page/');
    await expect(page.locator('[data-header-collapse]')).toHaveAttribute('data-header-collapse', '0.25');
  });

  test('el menú compacto responde a ESC y devuelve el foco', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'El umbral de portada se prueba en escritorio.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await scrollPastIntro(page);

    const burger = page.locator('.sj-burger');
    await expect(burger).toBeVisible();
    await burger.click();
    await expect(burger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#sj-mobile')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(burger).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#sj-mobile')).toBeHidden();
    await expect(burger).toBeFocused();
  });
});

test.describe('cabecera compacta en móvil', () => {
  test('muestra la hamburguesa y el CTA azul juntos desde el inicio', async ({ page }) => {
    test.skip(test.info().project.name !== 'mobile', 'El compacto por ancho se prueba en móvil.');
    await page.goto('/');

    const header = page.locator('.sj-header');
    const inner = page.locator('.sj-header__inner');
    const burger = page.locator('.sj-burger');
    const cta = page.locator('.sj-header__cta');

    await expect(header).toHaveClass(/is-condensed/);
    await expect(burger).toBeVisible();
    await expect(cta).toBeVisible();
    await expect(cta.locator('.sj-header__cta-text')).toBeVisible();
    await expect(cta.locator('svg')).toHaveCount(0);
    await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(inner).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    const geometry = await page.evaluate(() => {
      const actions = document.querySelector('.sj-header__actions').getBoundingClientRect();
      const button = document.querySelector('.sj-burger').getBoundingClientRect();
      const budget = document.querySelector('.sj-header__cta').getBoundingClientRect();
      return {
        gap: button.left - budget.right,
        inside: budget.left >= actions.left && button.right <= actions.right,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });

    expect(geometry.gap).toBeGreaterThanOrEqual(0);
    expect(geometry.gap).toBeLessThanOrEqual(16);
    expect(geometry.inside).toBe(true);
    expect(geometry.overflow).toBe(false);
  });

  test('mantiene logo, hamburguesa y CTA en una sola fila en móvil estrecho', async ({ page }) => {
    test.skip(test.info().project.name !== 'mobile', 'El compacto por ancho se prueba en móvil.');
    await page.goto('/');

    for (const width of [305, 320, 360, 390, 393]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(() => document.fonts.ready);

      const geometry = await page.evaluate(() => {
        const brand = document.querySelector('.sj-brand, .sj-header .custom-logo-link').getBoundingClientRect();
        const actions = document.querySelector('.sj-header__actions').getBoundingClientRect();
        const inner = document.querySelector('.sj-header__inner').getBoundingClientRect();

        return {
          sameRow: Math.abs(brand.top + brand.height / 2 - actions.top - actions.height / 2) <= 1,
          innerHeight: Math.round(inner.height),
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      });

      expect(geometry.sameRow, `misma fila, ${width}px`).toBe(true);
      expect(geometry.innerHeight, `altura, ${width}px`).toBeLessThanOrEqual(64);
      expect(geometry.overflow, `overflow, ${width}px`).toBe(false);
    }
  });
});

test.describe('cabecera compacta sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mantiene la navegación como lista y el CTA como enlace', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.sj-nav')).toBeVisible();
    await expect(page.locator('.sj-nav a').first()).toBeVisible();
    await expect(page.locator('.sj-burger')).toBeHidden();
    await expect(page.locator('.sj-header__cta')).toHaveText('Pide presupuesto');
    await expect(page.locator('.sj-header__cta')).toHaveAttribute('href', /\/presupuesto\/$/);
  });
});
