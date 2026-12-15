import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la maqueta de proyectos muestra la lista con cinco fichas marcadas como maqueta', async ({ page }) => {
  await page.goto('/proyectos/');

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveAccessibleName('Pensar. Crear. Conectar.');
  await expect(page.locator('.sj-proyectos__hero .sj-proyectos__eyebrow')).toHaveText('Proyectos · maqueta local');
  await expect(page.locator('.sj-proyectos__hero-note')).toHaveText('Del criterio a la prueba. Cinco trabajos de maqueta.');
  await expect(page.locator('[data-proyectos-item]')).toHaveCount(5);
  await expect(page.locator('.sj-proyectos__name')).toHaveText(['Tekipo', 'Luzya', 'Palmaclinic', 'Ámbar', 'Órbita']);

  const triggers = page.locator('[data-proyectos-open]');
  await expect(triggers).toHaveCount(5);

  for (const trigger of await triggers.all()) {
    const id = await trigger.getAttribute('aria-controls');
    await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(page.locator(`#${id}`)).toHaveAttribute('aria-labelledby');
    await expect(page.locator(`#${id} .sj-dialog__meta`)).toContainText('Maqueta');
  }
});

test('el hero es un manifiesto tipográfico sin conector ni miniaturas', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proyectos/');

  const hero = page.locator('[data-proyectos-manifesto]');
  await expect(hero).toHaveCount(1);
  await expect(hero.locator('.sj-proyectos__word-text')).toHaveText(['Pensar.', 'Crear.', 'Conectar.']);
  await expect(hero.locator('.sj-proyectos__word-reveal').first()).toHaveCSS('animation-name', 'sj-proyectos-word-in');
  await expect(page.locator('.sj-proyectos__connector')).toHaveCount(0);
  await expect(page.locator('.sj-proyectos__hero-thumb')).toHaveCount(0);
  await expect(page.locator('.sj-proyectos__hero-node')).toHaveCount(0);

  const before = await hero.evaluate((element) => getComputedStyle(element).getPropertyValue('--sj-pointer-x').trim());
  expect(before).toBe('0');
  await page.mouse.move(1200, 300);
  await expect.poll(() => hero.evaluate((element) => getComputedStyle(element).getPropertyValue('--sj-pointer-x').trim())).not.toBe('0');
});

test('el manifiesto queda completo y quieto con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');

  const hero = page.locator('[data-proyectos-manifesto]');
  const word = hero.locator('.sj-proyectos__word-reveal').first();
  await expect(hero).toHaveCSS('position', 'static');
  await expect(hero.locator('.sj-proyectos__hero-top')).toHaveCSS('transform', 'none');
  await expect(hero.locator('.sj-proyectos__hero-top')).toHaveCSS('opacity', '1');
  await expect(word).toHaveCSS('animation-name', 'none');
  await expect(word).toHaveCSS('clip-path', 'none');
  await expect(hero.locator('.sj-proyectos__word-text').first()).toHaveCSS('transform', 'none');

  await page.mouse.move(1200, 300);
  await expect.poll(() => hero.evaluate((element) => getComputedStyle(element).getPropertyValue('--sj-pointer-x').trim())).toBe('0');
});

test('la lista asciende sobre el hero con parallax al hacer scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);

  const stage = page.locator('.sj-proyectos__stage');
  const hero = page.locator('[data-proyectos-manifesto]');
  const before = await page.evaluate(() => ({
    listTop: document.querySelector('#proyectos-lista').getBoundingClientRect().top,
    heroPosition: getComputedStyle(document.querySelector('[data-proyectos-manifesto]')).position
  }));

  expect(before.heroPosition).toBe('sticky');
  await page.evaluate(() => window.scrollTo({ top: 720, behavior: 'instant' }));
  await expect.poll(async () => Number(await stage.evaluate((element) => getComputedStyle(element).getPropertyValue('--sj-proyectos-exit').trim()))).toBeGreaterThan(0.9);

  const after = await page.evaluate(() => ({
    heroTop: document.querySelector('[data-proyectos-manifesto]').getBoundingClientRect().top,
    listTop: document.querySelector('#proyectos-lista').getBoundingClientRect().top
  }));

  expect(after.heroTop).toBeLessThan(2);
  expect(after.listTop).toBeLessThan(before.listTop - 300);
  await expect(hero.locator('.sj-proyectos__hero-top')).toHaveCSS('opacity', '0');
});

test('el manifiesto cabe sin overflow en móvil', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);

  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow a ${width}px`).toBeLessThanOrEqual(1);

    const right = await page.locator('[data-proyectos-manifesto]').evaluate((element) => {
      const words = Array.from(element.querySelectorAll('.sj-proyectos__word-text'));
      const heroRight = element.getBoundingClientRect().right;
      return Math.max(...words.map((word) => word.getBoundingClientRect().right)) - heroRight;
    });
    expect(right, `manifiesto a ${width}px`).toBeLessThanOrEqual(1);
  }
});

test('la lista usa fondo hueso, texto tinta y acentos azules con cabecera adaptable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);
  const section = page.locator('#proyectos-lista');
  await expect(section).toHaveCSS('background-color', 'rgb(247, 247, 247)');
  const widths = await section.evaluate((element) => ({
    section: element.getBoundingClientRect().width,
    shell: document.querySelector('.sj-proyectos__shell').getBoundingClientRect().width
  }));
  expect(Math.abs(widths.section - widths.shell)).toBeLessThan(1);
  await expect(section.locator('.sj-proyectos__index').first()).toHaveCSS('color', 'rgb(36, 86, 214)');
  await expect(section.locator('.sj-proyectos__trigger').nth(1)).toHaveCSS('color', 'rgb(80, 88, 101)');

  await page.locator('[data-proyectos-open]').first().focus();
  await expect(page.locator('[data-proyectos-item]').first()).toHaveClass(/is-active/);
  await expect(page.locator('[data-proyectos-open]').first()).toHaveCSS('color', 'rgb(11, 15, 26)');
  await expect(page.locator('[data-proyectos-item]').first().locator('.sj-proyectos__image')).toHaveCSS('opacity', '0.85');

  await page.evaluate(() => {
    const section = document.querySelector('#proyectos-lista').getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + section.top + 50, behavior: 'instant' });
  });
  await expect(page.locator('.sj-header')).toHaveClass(/is-light/);
  await expect(page.locator('.sj-brand__logo--dark')).toBeVisible();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('.sj-header')).not.toHaveClass(/is-light/);
  await expect(page.locator('.sj-brand__logo--light')).toBeVisible();
});

test('la imagen activa se prolonga hacia la izquierda sin mover su extremo derecho', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const item = page.locator('[data-proyectos-item]').first();
    await item.locator('[data-proyectos-open]').focus();
    const geometry = await item.evaluate((element) => {
      const trigger = element.querySelector('.sj-proyectos__trigger').getBoundingClientRect();
      const name = element.querySelector('.sj-proyectos__name').getBoundingClientRect();
      const image = element.querySelector('.sj-proyectos__image').getBoundingClientRect();
      return {
        left: image.left - trigger.left,
        right: image.right - trigger.left,
        nameLeft: name.left - trigger.left,
        nameRight: name.right - trigger.left,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    });
    const oldLeft = width <= 420 ? width * 0.28
      : width <= 760 ? width * 0.32 : Math.max(150, Math.min(width * 0.31, 480));
    const oldRight = oldLeft + (width <= 420 ? width * 0.66
      : width <= 760 ? width * 0.58 : Math.min(width * 0.4, 500));
    expect(geometry.left, `borde izquierdo a ${width}px`).toBeLessThan(oldLeft - 20);
    expect(Math.abs(geometry.right - oldRight), `borde derecho a ${width}px`).toBeLessThan(1);
    expect(geometry.left).toBeLessThan(geometry.nameRight - 10);
    expect(geometry.right).toBeGreaterThan(geometry.nameLeft);
    expect(geometry.overflow).toBeLessThanOrEqual(1);
  }
});

test('el nombre activo conserva el color tinta sobre la imagen sin mezcla', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);
  const item = page.locator('[data-proyectos-item]').first();
  await item.locator('[data-proyectos-open]').focus();
  const name = item.locator('.sj-proyectos__name');
  await expect(name).toHaveCSS('mix-blend-mode', 'normal');
  await expect(name).toHaveCSS('color', 'rgb(11, 15, 26)');
  await expect(item.locator('.sj-proyectos__image')).toHaveCSS('opacity', '0.85');
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(name).toHaveCSS('mix-blend-mode', 'normal');
});

test('el proyecto activo con imagen conserva apertura y retorno de foco por teclado', async ({ page }) => {
  await page.goto('/proyectos/');
  const trigger = page.locator('[data-proyectos-open]').first();
  const title = await trigger.locator('.sj-proyectos__name').textContent();
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('[data-proyecto-dialog]').first();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('h2')).toHaveText(title);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('el último proyecto alcanza el centro sin espacio excesivo en el cierre', async ({ page }) => {
  await page.goto('/proyectos/');

  for (const [width, height] of [[320, 900], [390, 844], [768, 900], [1024, 768], [1440, 900], [1440, 1400]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    const geometry = await page.evaluate(() => {
      const last = document.querySelector('[data-proyectos-item]:last-child').getBoundingClientRect();
      const target = window.scrollY + last.top + last.height / 2 - window.innerHeight / 2;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: target, behavior: 'instant' });
      return { target, excess: maxScroll - target };
    });

    expect(geometry.excess, `espacio tras el centrado a ${width} × ${height}`).toBeGreaterThanOrEqual(0);
    expect(geometry.excess, `espacio tras el centrado a ${width} × ${height}`).toBeLessThan(200);
    await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - geometry.target), `scroll al último proyecto a ${width} × ${height}`).toBeLessThan(2);
    await expect(page.locator('[data-proyectos-item].is-active .sj-proyectos__name')).toHaveText('Órbita');
  }

  const cta = page.locator('#proyectos-contacto a');
  await expect(cta).toHaveText('Contacta con nosotros');
  await expect(cta).toHaveAttribute('href', /\/contacto\/$/);
  await expect(cta).toHaveCSS('background-color', 'rgb(255, 90, 54)');
});

test('el rail enlaza con cada sección y alcanza su nodo exacto', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El rail se oculta en móvil.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');

  const links = page.locator('.sj-proyectos__rail-nav a');
  await expect(links).toHaveText(['Inicio', 'Lista', 'Contacto']);
  const targets = ['#proyectos-inicio', '#proyectos-lista', '#proyectos-contacto'];
  for (const [index, target] of targets.entries()) {
    await expect(links.nth(index)).toHaveAttribute('href', target);
    await links.nth(index).click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));
    await expect(links.nth(index)).toHaveAttribute('aria-current', 'location');
    await expect(page.locator(`.sj-proyectos__rail-node[data-rail-node="${target}"]`)).toHaveClass(/is-active/);
    await expect.poll(() => page.evaluate((href) => {
      const node = document.querySelector(`[data-rail-node="${href}"]`);
      const progress = document.querySelector('.sj-proyectos__rail-progress');
      return Math.abs(Number.parseFloat(getComputedStyle(progress).getPropertyValue('--sj-scroll'))
        - Number.parseFloat(getComputedStyle(node).getPropertyValue('--sj-rail-node')) / 100);
    }, target)).toBeLessThan(0.01);
    const state = await page.locator(target).evaluate((section) => {
      const top = window.scrollY + section.getBoundingClientRect().top
        - Number.parseFloat(getComputedStyle(section).scrollMarginTop);
      return { scroll: window.scrollY, expected: Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight)) };
    });
    expect(Math.abs(state.scroll - state.expected)).toBeLessThanOrEqual(2);
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(links.first()).toHaveAttribute('aria-current', 'location');
});

test('el último enlace del rail funciona en ventanas altas', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El rail se oculta en móvil.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[1024, 768], [1440, 900], [1440, 1400]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.locator('.sj-proyectos__rail-nav a[href="#proyectos-contacto"]').click();
    await expect(page.locator('.sj-proyectos__rail-nav a[aria-current="location"]')).toHaveText('Contacto');
    await expect(page.locator('.sj-proyectos__rail-node.is-active')).toHaveAttribute('data-rail-node', '#proyectos-contacto');
    await expect(page.locator('#proyectos-contacto a')).toBeInViewport();
    await expect.poll(() => page.locator('.sj-proyectos__rail-progress').evaluate((element) => (
      Number.parseFloat(getComputedStyle(element).getPropertyValue('--sj-scroll'))
    ))).toBeCloseTo(1, 2);
  }
});

test('el rail no cambia de sección antes de alcanzar su ancla', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El rail se oculta en móvil.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.evaluate(() => {
    const section = document.querySelector('#proyectos-contacto');
    const top = Math.min(document.documentElement.scrollHeight - window.innerHeight, window.scrollY + section.getBoundingClientRect().top
      - Number.parseFloat(getComputedStyle(section).scrollMarginTop));
    window.scrollTo({ top: top - 20, behavior: 'instant' });
  });
  await expect(page.locator('.sj-proyectos__rail-nav a[aria-current="location"]')).toHaveText('Lista');
  await expect(page.locator('.sj-proyectos__rail-node.is-active')).toHaveAttribute('data-rail-node', '#proyectos-lista');
  await page.evaluate(() => window.scrollBy({ top: 40, behavior: 'instant' }));
  await expect(page.locator('.sj-proyectos__rail-nav a[aria-current="location"]')).toHaveText('Contacto');
  await expect(page.locator('.sj-proyectos__rail-node.is-active')).toHaveAttribute('data-rail-node', '#proyectos-contacto');
  await page.evaluate(() => window.scrollBy({ top: -40, behavior: 'instant' }));
  await expect(page.locator('.sj-proyectos__rail-nav a[aria-current="location"]')).toHaveText('Lista');
});

test('el rail mantiene nodos y enlaces separados en distintos tamaños de escritorio', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El rail se oculta en móvil.');
  await page.goto('/proyectos/');
  for (const [width, height] of [[1024, 720], [1440, 900], [1440, 1400]]) {
    await page.setViewportSize({ width, height });
    const geometry = await page.evaluate(() => {
      const line = document.querySelector('.sj-proyectos__rail-line').getBoundingClientRect();
      const nav = document.querySelector('.sj-proyectos__rail-nav').getBoundingClientRect();
      const nodes = Array.from(document.querySelectorAll('.sj-proyectos__rail-node'), (node) => {
        const rect = node.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      return { bottom: line.bottom, navTop: nav.top, nodes };
    });
    expect(geometry.navTop - geometry.bottom).toBeGreaterThanOrEqual(10);
    expect(Math.abs((geometry.nodes[1] - geometry.nodes[0]) - (geometry.nodes[2] - geometry.nodes[1]))).toBeLessThan(2);
  }
});

test('la ficha abre con teclado, recorre cuatro slides y devuelve el foco', async ({ page }) => {
  await page.goto('/proyectos/');

  const trigger = page.locator('[data-proyectos-open]').first();
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Enter');

  const dialog = page.locator('[data-proyecto-dialog]').first();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('h2')).toHaveText('Tekipo');
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 1 de 4');
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveClass(/sj-sr-only/);
  await expect(dialog.locator('[data-proyecto-prev]')).toBeDisabled();
  await expect(dialog.locator('[data-proyecto-next]')).toBeEnabled();
  await expect(dialog.locator('.sj-dialog__close')).toBeFocused();

  await dialog.locator('[data-proyecto-next]').click();
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 2 de 4');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 3 de 4');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('el modal alinea flechas y título, elimina marcos y usa fondo translúcido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  await expect(dialog).toHaveCSS('border-radius', '0px');
  await expect(dialog).toHaveCSS('border-top-width', '0px');
  const close = dialog.locator('[data-proyectos-close]');
  await expect(close).toHaveCSS('border-top-width', '0px');
  await expect(close).toHaveCSS('border-radius', '0px');
  await expect(close).toHaveCSS('color', 'rgb(91, 140, 255)');
  await expect(close).toHaveCSS('width', '44px');
  await expect(close).toHaveCSS('height', '44px');
  const styles = await dialog.evaluate((element) => {
    const title = element.querySelector('h2').getBoundingClientRect();
    const controls = element.querySelector('.sj-dialog__controls').getBoundingClientRect();
    const arrow = getComputedStyle(element.querySelector('.sj-dialog__arrow'));
    return {
      difference: Math.abs(title.top + title.height / 2 - controls.top - controls.height / 2),
      border: arrow.borderTopWidth,
      background: getComputedStyle(element).backgroundColor,
      bar: element.querySelector('.sj-dialog__bar') !== null
    };
  });
  expect(styles.difference).toBeLessThan(2);
  expect(styles.border).toBe('0px');
  await expect(dialog.locator('.sj-dialog__note')).toHaveCount(0);
  expect(styles.bar).toBe(false);
  expect(styles.background).toBe('rgba(16, 22, 37, 0.94)');
});

test('el desplazamiento horizontal es suave y respeta movimiento reducido', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  const slides = dialog.locator('[data-proyectos-slides]');
  await expect(slides).toHaveCSS('scroll-behavior', 'smooth');
  if (test.info().project.name === 'desktop') {
    const intermediate = await dialog.evaluate(async (element) => {
      const track = element.querySelector('[data-proyectos-slides]');
      element.querySelector('[data-proyecto-next]').click();
      const deadline = performance.now() + 1500;
      while (track.scrollLeft === 0 && performance.now() < deadline) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
      return { position: track.scrollLeft, width: track.clientWidth };
    });
    expect(intermediate.position).toBeGreaterThan(0);
    expect(intermediate.position).toBeLessThan(intermediate.width);
  } else {
    await dialog.locator('[data-proyecto-next]').click();
  }
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 2 de 4');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(slides).toHaveCSS('scroll-behavior', 'auto');
  const reduced = await dialog.evaluate((element) => {
    const track = element.querySelector('[data-proyectos-slides]');
    element.querySelector('[data-proyecto-next]').click();
    return { position: track.scrollLeft, width: track.clientWidth };
  });
  expect(reduced.position).toBeGreaterThan(reduced.width * 1.8);
});

test('las pulsaciones rápidas avanzan durante la transición', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  await dialog.evaluate((element) => {
    element.querySelector('[data-proyecto-next]').click();
    element.querySelector('[data-proyecto-next]').click();
  });
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 3 de 4');
});

test('la rueda vertical y las flechas recorren el modal sin desplazar la página', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La rueda se prueba en escritorio; móvil usa controles táctiles.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  const status = dialog.locator('[data-proyectos-counter]');
  const originalY = await page.evaluate(() => window.scrollY);
  await dialog.locator('[data-proyectos-slides]').hover();
  await page.mouse.wheel(0, 120);
  await expect(status).toHaveText('Diapositiva 2 de 4');
  await page.waitForTimeout(500);
  await page.mouse.wheel(0, 120);
  await expect(status).toHaveText('Diapositiva 3 de 4');
  await dialog.locator('[data-proyecto-next]').click();
  await expect(status).toHaveText('Diapositiva 4 de 4');
  await expect(dialog.locator('[data-proyecto-next]')).toBeDisabled();
  await page.waitForTimeout(500);
  await dialog.locator('[data-proyectos-slides]').hover();
  await page.mouse.wheel(0, -120);
  await expect(status).toHaveText('Diapositiva 3 de 4');
  expect(await page.evaluate(() => window.scrollY)).toBe(originalY);
});

test('el trackpad acumula movimientos pequeños y reinicia el bloqueo al cerrar', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La rueda se prueba en escritorio.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proyectos/');
  const trigger = page.locator('[data-proyectos-open]').first();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  const status = dialog.locator('[data-proyectos-counter]');
  await trigger.click();
  await dialog.evaluate((element) => {
    for (const deltaY of [15, 15, 15]) {
      element.dispatchEvent(new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true }));
    }
  });
  await expect(status).toHaveText('Diapositiva 2 de 4');
  await page.keyboard.press('Escape');
  await trigger.click();
  const zoomAllowed = await dialog.evaluate((element) => element.dispatchEvent(
    new WheelEvent('wheel', { deltaY: 120, ctrlKey: true, bubbles: true, cancelable: true })
  ));
  expect(zoomAllowed).toBe(true);
  await expect(status).toHaveText('Diapositiva 2 de 4');
  await dialog.evaluate((element) => {
    element.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, bubbles: true, cancelable: true }));
  });
  await expect(status).toHaveText('Diapositiva 1 de 4');
  await expect(dialog.locator('[data-proyecto-prev]')).toBeDisabled();
});

test('el modal cabe sin scroll vertical y muestra todas las diapositivas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  for (const [width, height] of [[320, 568], [390, 844], [768, 768], [900, 500], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    for (const trigger of await page.locator('[data-proyectos-open]').all()) {
      await trigger.click();
      const dialog = page.locator('dialog[data-proyecto-dialog][open]');
      await expect(dialog.locator('.sj-dialog__note')).toHaveCount(0);
      const dimensions = await dialog.evaluate((element) => ({
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight,
        slides: Array.from(element.querySelectorAll('.sj-dialog__slide'), (slide) => ({
          height: slide.clientHeight,
          scrollHeight: slide.scrollHeight
        }))
      }));
      expect(dimensions.scrollHeight - dimensions.clientHeight, `${width}x${height}`).toBeLessThanOrEqual(1);
      for (const slide of dimensions.slides) {
        expect(slide.scrollHeight - slide.height, `contenido ${width}x${height}`).toBeLessThanOrEqual(1);
      }
      await dialog.locator('[data-proyectos-close]').click();
    }
  }
});

test('la rueda cambia de diapositiva en una ventana baja', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La prueba de rueda se ejecuta en escritorio.');
  await page.setViewportSize({ width: 900, height: 500 });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  await dialog.locator('[data-proyectos-slides]').hover();
  await page.mouse.wheel(0, 120);
  await expect(dialog.locator('[data-proyectos-counter]')).toHaveText('Diapositiva 2 de 4');
  await expect.poll(() => dialog.evaluate((element) => element.scrollTop)).toBe(0);
});

test('si el texto excede el espacio, el modal permite acceder al final', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/');
  await page.locator('[data-proyectos-open]').first().click();
  const dialog = page.locator('[data-proyecto-dialog]').first();
  await dialog.locator('.sj-dialog__slide-text p:last-child').first().evaluate((element) => {
    element.textContent = 'Texto extenso de prueba. '.repeat(80) + 'Fin del contenido.';
  });
  await dialog.locator('[data-proyecto-next]').click();
  const geometry = await dialog.evaluate((element) => ({
    scrollHeight: element.scrollHeight,
    clientHeight: element.clientHeight
  }));
  expect(geometry.scrollHeight).toBeGreaterThan(geometry.clientHeight);
  await dialog.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  await expect.poll(() => dialog.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  const visible = await dialog.evaluate((element) => {
    const text = element.querySelectorAll('.sj-dialog__slide-text p:last-child')[0].getBoundingClientRect();
    const bounds = element.getBoundingClientRect();
    return text.bottom <= bounds.bottom + 1;
  });
  expect(visible).toBe(true);
});

test('sin JavaScript la lista de nombres sigue teniendo fichas accesibles', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, javaScriptEnabled: false });
  const noJsPage = await context.newPage();
  await noJsPage.goto('/proyectos/');

  await expect(noJsPage.locator('[data-proyectos-item]')).toHaveCount(5);
  await expect(noJsPage.locator('[data-proyectos-open]').first()).toBeHidden();
  await expect(noJsPage.locator('[data-proyectos-fallback]')).toHaveCount(5);
  await expect(noJsPage.locator('[data-proyectos-fallback]').first()).toBeVisible();
  await expect(noJsPage.locator('[data-proyectos-fallback]').first()).toHaveCSS('color', 'rgb(36, 86, 214)');
  await expect(noJsPage.locator('[data-proyecto-dialog]').first()).toBeHidden();
  await expect(noJsPage.locator('#proyectos-contacto a')).toHaveAttribute('href', /\/contacto\/$/);
  await context.close();
});

test('la maqueta de proyectos no tiene overflow horizontal', async ({ page }) => {
  await page.goto('/proyectos/');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow a ${width} px`).toBeLessThanOrEqual(1);
    if (width <= 760) {
      await expect(page.locator('.sj-proyectos__rail')).toBeHidden();
    } else {
      await expect(page.locator('.sj-proyectos__rail')).toBeVisible();
    }
  }
});

test('@a11y la maqueta de proyectos no tiene violaciones críticas ni serias', async ({ page }) => {
  await page.goto('/proyectos/');

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);

  await page.locator('#proyectos-contacto').scrollIntoViewIfNeeded();
  const ctaResults = await new AxeBuilder({ page }).analyze();
  expect(ctaResults.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);

  await page.locator('[data-proyectos-open]').first().click();
  await page.waitForTimeout(350);
  const dialogResults = await new AxeBuilder({ page }).analyze();
  expect(dialogResults.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact))).toEqual([]);
});
