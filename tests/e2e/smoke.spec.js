import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la home responde y tiene skip link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('.sj-skip')).toHaveCount(1);
  await expect(page.locator('main#main')).toHaveCount(1);
});

test('los medios fijos usan rutas del tema o de la biblioteca y conservan sus atributos', async ({ page }) => {
  await page.goto('/');
  const fixed = [
    ['.sj-brand__logo--light', '1920', '583', '', 'high'],
    ['.sj-brand__logo--dark', '1925', '586', '', ''],
    ['.sj-intro__title-logo', '1920', '583', 'SJProline', 'high'],
    ['.sj-home-cta__monogram', '623', '623', '', ''],
    ['.sj-footer__brand img', '132', '40', null, ''],
  ];
  for (const [selector, width, height, alt, fetchpriority] of fixed) {
    const image = page.locator(selector).first();
    await expect(image).toHaveAttribute('src', /\/(assets\/img|wp-content\/uploads)\//);
    await expect(image).toHaveAttribute('width', width);
    await expect(image).toHaveAttribute('height', height);
    if (alt === null) {
      await expect(image).toHaveAttribute('alt', /./);
    } else {
      await expect(image).toHaveAttribute('alt', alt);
    }
    if (fetchpriority) {
      await expect(image).toHaveAttribute('fetchpriority', fetchpriority);
    }
  }
  const video = page.locator('.sj-intro__video');
  await expect(video).toHaveAttribute('poster', /\/(assets\/img|wp-content\/uploads)\//);
  await expect(video.locator('source')).toHaveAttribute('src', /\/(assets\/video|wp-content\/uploads)\//);
  await expect(video.locator('source')).toHaveAttribute('type', 'video/mp4');
  await expect(page.locator('link[rel="icon"]').first()).toHaveAttribute('href', /\/(assets\/img|wp-content\/uploads)\//);
  await page.goto('/nosotros/');
  await expect(page.locator('.sj-nosotros__lead-logo')).toHaveAttribute('src', /\/(assets\/img|wp-content\/uploads)\//);
});

test('el menú principal tiene cinco enlaces y conserva el CTA de presupuesto', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('.sj-nav a');
  await expect(links).toHaveText(['Home', 'Nosotros', 'Servicios', 'Contacto', 'Proyectos']);
  await expect(page.locator('.sj-mobile nav ul a')).toHaveText(['Home', 'Nosotros', 'Servicios', 'Contacto', 'Proyectos']);
  await expect(page.locator('.sj-header__cta')).toHaveAttribute('href', /\/presupuesto\/$/);
  await expect(page.locator('.sj-mobile .sj-btn')).toHaveAttribute('href', /\/presupuesto\/$/);
});

test('la cabecera transparente se integra con la cortina al cargar la home', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('.sj-header');
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(header.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const background = await page.locator('.sj-intro__curtain--left').evaluate((element) => getComputedStyle(element).backgroundColor);
  await expect(page.locator('body')).toHaveCSS('background-color', background);
});

test('el logo adapta su contraste con la cabecera compacta transparente', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const header = page.locator('.sj-header');
  const inner = page.locator('.sj-header__inner');
  const logo = page.locator('.sj-header .sj-brand, .sj-header .custom-logo-link');
  await expect(logo.locator('img:visible')).toHaveCSS('height', '32px');
  await expect(logo).toHaveCSS('filter', 'none');
  await page.locator('.sj-process').evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + 150, behavior: 'instant' });
  });
  await expect(header).toHaveClass(/is-condensed/);
  await expect(header).toHaveClass(/is-light/);
  await expect(header.locator('.sj-brand__logo--dark')).toBeVisible();
  await expect(header.locator('.sj-brand__logo--light')).toBeHidden();
  await expect(inner).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(logo).toHaveCSS('filter', 'none');
  await expect(logo.locator('img:visible')).toHaveCSS('height', '32px');
});

test('el logo cambia de contraste con la cabecera compacta y al volver arriba', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('.sj-header');
  const inner = page.locator('.sj-header__inner');
  const lightLogo = header.locator('.sj-brand__logo--light');
  const darkLogo = header.locator('.sj-brand__logo--dark');
  await expect(lightLogo).toBeVisible();
  await expect(darkLogo).toBeHidden();
  await expect(lightLogo).toHaveAttribute('src', /(logo-contraste-claro\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
  await expect(darkLogo).toHaveAttribute('src', /(logo-contraste-oscuro\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
  await page.locator('.sj-process').evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + 150, behavior: 'instant' });
  });
  await expect(header).toHaveClass(/is-condensed/);
  await expect(header).toHaveClass(/is-light/);
  await expect(lightLogo).toBeHidden();
  await expect(darkLogo).toBeVisible();
  await expect(inner).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  if (test.info().project.name === 'desktop') {
    await expect(header).not.toHaveClass(/is-condensed/);
  }
  await expect(header).not.toHaveClass(/is-light/);
  await expect(lightLogo).toBeVisible();
  await expect(darkLogo).toBeHidden();
  await expect.poll(() => lightLogo.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
});

test('la navegación de escritorio no se solapa con el logo ni el CTA', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El menú de escritorio se muestra desde 1025 px.');
  for (const width of [1025, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const boxes = await page.locator('.sj-header__inner').evaluate((inner) => {
      const rect = (selector) => {
        const element = inner.querySelector(selector);
        const box = element.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
      };
      return {
        logo: rect('.sj-brand, .custom-logo-link'),
        links: Array.from(inner.querySelectorAll('.sj-nav a'), (link) => {
          const box = link.getBoundingClientRect();
          return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
        }),
        actions: rect('.sj-header__actions')
      };
    });
    expect(boxes.links[0].left, `logo, ${width}px`).toBeGreaterThanOrEqual(boxes.logo.right);
    expect(boxes.links.at(-1).right, `CTA, ${width}px`).toBeLessThanOrEqual(boxes.actions.left);
    for (let index = 1; index < boxes.links.length; index += 1) {
      expect(boxes.links[index].left, `enlaces, ${width}px`).toBeGreaterThanOrEqual(boxes.links[index - 1].right);
      expect(boxes.links[index].top, `fila, ${width}px`).toBe(boxes.links[0].top);
    }
  }
});

test('la navegación adapta el contraste también con la cabecera compacta', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El menú de escritorio se muestra desde 1025 px.');
  await page.goto('/');
  const header = page.locator('.sj-header');
  const link = page.locator('.sj-nav a').first();
  await expect(header).not.toHaveClass(/is-light/);
  await expect(header).not.toHaveClass(/is-condensed/);
  await expect(link).toHaveCSS('color', 'rgb(247, 247, 247)');
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(link).toHaveCSS('font-family', /Clash Display/);
  await page.locator('.sj-process').evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + 150, behavior: 'instant' });
  });
  await expect(header).toHaveClass(/is-condensed/);
  await expect(header).toHaveClass(/is-light/);
  await expect(page.locator('.sj-nav')).toBeHidden();
  await expect(page.locator('.sj-burger')).toBeVisible();
  await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const results = await new AxeBuilder({ page }).include('.sj-header').analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(page.locator('.sj-burger')).toBeVisible();
  await page.emulateMedia({ forcedColors: 'none' });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(header).not.toHaveClass(/is-condensed/);
  await expect(link).toHaveCSS('color', 'rgb(247, 247, 247)');
  await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('el subrayado hover de la navegación usa el naranja de marca', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El menú de escritorio se muestra desde 1025 px.');
  await page.goto('/');
  const header = page.locator('.sj-header');
  const links = page.locator('.sj-nav li > a');
  const active = links.first();
  const link = links.nth(1);
  await active.evaluate((element) => element.parentElement.classList.add('current-menu-item'));
  await link.evaluate((element) => element.parentElement.classList.remove('current-menu-item', 'current_page_item'));
  await expect(header).not.toHaveClass(/is-light/);
  await expect(link).toHaveCSS('text-decoration-line', 'none');
  await expect(link).toHaveCSS('text-decoration-color', 'rgb(247, 247, 247)');
  await expect(active).toHaveCSS('text-decoration-line', 'underline');
  await expect(active).toHaveCSS('text-decoration-color', 'rgb(247, 247, 247)');
  await link.hover();
  await expect(link).toHaveCSS('text-decoration-line', 'underline');
  await expect(link).toHaveCSS('text-decoration-color', 'rgb(255, 90, 54)');
  await page.emulateMedia({ forcedColors: 'active' });
  const forced = await link.evaluate((element) => {
    const style = getComputedStyle(element);
    return { color: style.color, decoration: style.textDecorationColor };
  });
  expect(forced.decoration).toBe(forced.color);
  await page.emulateMedia({ forcedColors: 'none' });
  await header.evaluate((element) => element.classList.add('is-light'));
  await expect(header).toHaveClass(/is-light/);
  await expect(link).toHaveCSS('color', 'rgb(11, 15, 26)');
  await expect(link).toHaveCSS('text-decoration-color', 'rgb(184, 58, 30)');
});

test('el menú móvil conserva un fondo legible al abrirse sobre la zona clara', async ({ page }) => {
  test.skip(test.info().project.name !== 'mobile', 'El menú desplegable se prueba en móvil.');
  await page.goto('/');
  await page.locator('.sj-process').evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + 150, behavior: 'instant' });
  });
  await expect(page.locator('.sj-header')).toHaveClass(/is-condensed/);
  await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const burger = page.locator('.sj-burger');
  await burger.click();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');
  const mobile = page.locator('.sj-mobile');
  await expect(mobile).toBeVisible();
  await expect(mobile).toHaveCSS('background-color', 'rgb(16, 22, 37)');
  const results = await new AxeBuilder({ page }).include('.sj-header').analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(burger).toBeFocused();
});

test('la cabecera mantiene tamaño y colores al desplazarse sobre el mismo fondo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const header = page.locator('.sj-header');
  const snapshot = () => header.evaluate((element) => {
    const inner = element.querySelector('.sj-header__inner');
    const logo = element.querySelector('.sj-brand img:not([class*="--dark"])');
    const link = element.querySelector('.sj-nav a');
    return {
      height: inner.getBoundingClientRect().height,
      padding: getComputedStyle(inner).paddingBlock,
      background: getComputedStyle(inner).backgroundColor,
      logoHeight: getComputedStyle(logo).height,
      color: getComputedStyle(link).color,
    };
  });
  const top = await snapshot();
  await page.evaluate(() => window.scrollTo({ top: 100, behavior: 'instant' }));
  await expect.poll(snapshot).toEqual(top);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(snapshot).toEqual(top);
});

test('no hay overflow horizontal en móvil', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test.describe('cabecera sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mantiene una superficie oscura y navegación legible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.sj-header__inner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.78)');
    await expect(page.locator('.sj-nav a').first()).toHaveCSS('color', 'rgb(247, 247, 247)');
    await expect(page.locator('.sj-nav a')).toHaveCount(5);
    await expect(page.locator('.sj-header__cta')).toHaveAttribute('href', /\/presupuesto\/$/);
    await expect(page.locator('.sj-brand__logo--light')).toBeVisible();
    await expect(page.locator('.sj-brand__logo--dark')).toBeHidden();
  });
});
