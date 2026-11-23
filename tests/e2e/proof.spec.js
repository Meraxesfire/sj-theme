import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('el título resalta la frase solicitada con los colores de selección', async ({ page }) => {
  await page.goto('/');
  const heading = page.locator('.sj-proof h2');
  await expect(heading).toHaveAccessibleName('Marcas que ya han definido una linea de conexión Pro con sus clientes');
  const highlight = heading.locator('.sj-proof__title-highlight');
  await expect(highlight).toHaveText('una linea de conexión Pro');
  await expect(highlight).toHaveCSS('background-color', 'rgb(55, 114, 255)');
  await expect(highlight).toHaveCSS('color', 'rgb(11, 15, 26)');
  expect(await highlight.evaluate((element) => getComputedStyle(element, '::selection').backgroundColor)).toBe('rgb(247, 247, 247)');
});

test('el texto de Ver más se desplaza una vez al interactuar sin duplicar su nombre', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La prueba de hover requiere escritorio.');
  await page.goto('/');
  const button = page.getByRole('link', { name: 'Ver más', exact: true });
  const label = button.locator('.sj-proof__button-text');
  await expect(button).toHaveAttribute('href', /\/proyectos\/\?utm_source=home/);
  await expect(label).toHaveText('Ver más');

  const placement = await page.locator('.sj-proof').evaluate((section) => {
    const head = section.querySelector('.sj-section-head');
    const list = section.querySelector('.sj-proof__list');
    const actions = section.querySelector('.sj-proof__actions');
    return {
      inHead: head.contains(actions),
      beforeList: Boolean(actions.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING),
    };
  });
  expect(placement).toEqual({ inHead: true, beforeList: true });
  await expect(label).toHaveCSS('animation-name', 'none');
  await button.hover();
  await expect(label).toHaveCSS('animation-name', 'sj-proof-text-roll');
  await expect(label).toHaveCSS('animation-iteration-count', '1');
  const movement = await label.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation.pause();
    animation.currentTime = 200;
    const exit = new DOMMatrixReadOnly(getComputedStyle(element).transform).m42;
    animation.currentTime = 260;
    const entrance = new DOMMatrixReadOnly(getComputedStyle(element).transform).m42;
    return { exit, entrance };
  });
  expect(movement.exit).toBeLessThan(0);
  expect(movement.entrance).toBeGreaterThan(0);
  await page.mouse.move(0, 0);
  await expect(label).toHaveCSS('animation-name', 'none');
  await button.focus();
  await expect(button).toBeFocused();
  await expect(label).toHaveCSS('animation-name', 'sj-proof-text-roll');
});

test('Ver más permanece estático con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const button = page.getByRole('link', { name: 'Ver más', exact: true });
  await button.focus();
  await expect(button.locator('.sj-proof__button-text')).toHaveCSS('animation-name', 'none');
});

test('la sección de confianza usa fondo hueso, texto tinta y acento azul accesible', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('.sj-proof');
  await expect(section.locator('.sj-proof__list li')).toHaveCount(15);
  const colors = await section.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    title: getComputedStyle(element.querySelector('h2')).color,
    lead: getComputedStyle(element.querySelector('.sj-lead')).color,
    accent: getComputedStyle(element.querySelector('.sj-eyebrow')).color,
    client: getComputedStyle(element.querySelector('li')).color,
    border: getComputedStyle(element.querySelector('li')).borderBottomColor,
    buttonBackground: getComputedStyle(element.querySelector('.sj-btn--third')).backgroundColor,
    buttonText: getComputedStyle(element.querySelector('.sj-btn--third')).color,
  }));
  expect(colors).toEqual({
    background: 'rgb(247, 247, 247)',
    title: 'rgb(11, 15, 26)',
    lead: 'rgb(11, 15, 26)',
    accent: 'rgb(36, 86, 214)',
    client: 'rgb(11, 15, 26)',
    border: 'rgba(11, 15, 26, 0.18)',
    buttonBackground: 'rgb(55, 114, 255)',
    buttonText: 'rgb(11, 15, 26)',
  });
  const results = await new AxeBuilder({ page }).include('.sj-proof').analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
});

test('la sección de confianza no desborda en móvil, tableta ni escritorio', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios anchos.');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.locator('.sj-proof').evaluate((element) => ({
      page: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      section: element.scrollWidth > element.clientWidth,
    }));
    expect(overflow, `${width}px`).toEqual({ page: false, section: false });
  }
});
