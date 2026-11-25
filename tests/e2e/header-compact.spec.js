import { test, expect } from '@playwright/test';

async function scrollPastIntro(page) {
  await page.evaluate(() => {
    const intro = document.querySelector('[data-intro]');
    window.scrollTo({ top: intro.getBoundingClientRect().bottom + window.scrollY + 40, behavior: 'instant' });
  });
}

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
