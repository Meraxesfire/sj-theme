import { test, expect } from '@playwright/test';

test('la home abre con la intro y el video debajo de la cortina', async ({ page }) => {
  await page.goto('/');

  const intro = page.locator('[data-intro]');
  const video = page.locator('.sj-intro__video');

  await expect(intro).toBeVisible();
  await expect(intro).toHaveClass(/sj-intro--active/);
  await expect(page.locator('.sj-intro__curtain')).toHaveCount(2);
  await expect(page.locator('.sj-intro__logo')).toHaveCount(1);
  await expect(page.locator('.sj-intro__hint')).toHaveText('Desliza para abrir');
  await expect(video).toHaveCount(1);
  await expect(video).toHaveAttribute('data-intro-video', '');
  await expect(video).toHaveAttribute('loop', '');
  await expect(video).toHaveAttribute('playsinline', '');
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video).toHaveAttribute('poster', /(hero-sjproline-poster\.webp|wp-content\/uploads\/[^?#]+\.(?:webp|jpe?g|png))$/);
  await expect(video.locator('source')).toHaveAttribute('src', /(hero-sjproline\.mp4|wp-content\/uploads\/[^?#]+\.mp4)$/);

  const title = page.locator('.sj-intro h1');
  await expect(title).toHaveCount(1);
  await expect(title).toHaveClass(/sj-intro__title/);
  const titleLogo = title.locator('.sj-intro__title-logo');
  await expect(titleLogo).toHaveAttribute('alt', 'SJProline');
  await expect(titleLogo).toHaveAttribute('src', /(logo-sjproline-dark\.png|wp-content\/uploads\/[^?#]+\.(?:png|jpe?g|webp))$/);
  await expect(titleLogo).toHaveAttribute('width', '1920');
  await expect(titleLogo).toHaveAttribute('height', '583');
  await expect(title).toHaveAccessibleName(/SJProline\s+La\s+línea\s+que te conecta con tus clientes/);
  await expect(title).toHaveText(/La\s+línea\s+que te\s+conecta\s+con tus clientes/);
  const outlinedWord = title.locator('.sj-intro__title-outline');
  await expect(outlinedWord).toHaveText('línea');
  expect(await outlinedWord.evaluate((element) => {
    const style = getComputedStyle(element);
    return CSS.supports('-webkit-text-stroke', '1px blue')
      && style.color === 'rgba(0, 0, 0, 0)'
      && style.webkitTextStrokeWidth === '2px'
      && style.webkitTextStrokeColor === 'rgb(55, 114, 255)';
  })).toBe(true);
});

test('la frase final conserva los colores de la selección de texto', async ({ page }) => {
  await page.goto('/');
  const phrase = page.locator('.sj-intro__title-highlight');
  await expect(phrase).toHaveText(/^\s*conecta\s+con tus clientes\s*$/);
  const colors = await phrase.evaluate((element) => {
    const style = getComputedStyle(element);
    const selection = getComputedStyle(element, '::selection');
    return {
      background: style.backgroundColor,
      color: style.color,
      selectionBackground: selection.backgroundColor,
      selectionColor: selection.color,
    };
  });
  expect(colors).toEqual({
    background: 'rgb(55, 114, 255)',
    color: 'rgb(11, 15, 26)',
    selectionBackground: 'rgb(247, 247, 247)',
    selectionColor: 'rgb(11, 15, 26)',
  });
});

test('la pista de apertura se ve al cargar y al volver al inicio', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios tamaños.');

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 900 },
    { width: 900, height: 600 },
    { width: 1440, height: 768 },
    { width: 1440, height: 900 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const intro = page.locator('[data-intro]');
    const hint = page.locator('.sj-intro__hint');
    await expect(intro).toHaveClass(/sj-intro--active/);
    await expect(hint).toBeVisible();
    const checkHint = async () => {
      await expect.poll(() => hint.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return {
          top: rect.top >= 0,
          bottom: rect.bottom <= window.innerHeight,
          opacity: Number(getComputedStyle(element).opacity),
        };
      })).toEqual({ top: true, bottom: true, opacity: 1 });
    };
    await checkHint();
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await expect.poll(() => hint.evaluate((element) => Number(getComputedStyle(element).opacity))).toBeLessThan(0.05);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await checkHint();
  }
});

test('el título ocupa gran parte del viewport sin recortarse', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios tamaños de pantalla.');
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 768, height: 900 },
    { width: 900, height: 600 },
    { width: 1101, height: 900 },
    { width: 1200, height: 700 },
    { width: 1440, height: 768 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const intro = page.locator('[data-intro]');
    const title = page.locator('.sj-intro__title');
    await expect(page.locator('.sj-intro__signature')).toHaveCount(0);
    await page.evaluate(() => {
      const element = document.querySelector('[data-intro]');
      window.scrollTo({ top: element.offsetHeight - window.innerHeight + element.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    });
    await expect.poll(() => intro.evaluate((element) => element.querySelector('[data-intro-curtain="left"]').style.transform)).not.toBe('');
    const geometry = await title.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const header = document.querySelector('.sj-header').getBoundingClientRect();
      const logo = element.querySelector('.sj-intro__title-logo').getBoundingClientRect();
      const text = element.querySelector('.sj-intro__title-text').getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(element.querySelector('.sj-intro__title-foreground'));
      const lines = Array.from(range.getClientRects()).filter((rect) => rect.width > 0);
      return {
        left: bounds.left,
        right: bounds.right,
        top: bounds.top,
        bottom: bounds.bottom,
        headerBottom: header.bottom,
        logoWidth: logo.width,
        logoRight: logo.right,
        logoBottom: logo.bottom,
        textTop: text.top,
        textLeft: text.left,
        widestLine: Math.max(...lines.map((rect) => rect.width)),
        align: getComputedStyle(element).textAlign,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    expect(geometry.align).toBe(viewport.width <= 640 ? 'center' : 'left');
    expect(geometry.left).toBeGreaterThanOrEqual(0);
    expect(geometry.right).toBeLessThanOrEqual(viewport.width);
    expect(geometry.top).toBeGreaterThanOrEqual(geometry.headerBottom);
    expect(geometry.bottom).toBeLessThanOrEqual(viewport.height);
    expect(geometry.logoWidth).toBeGreaterThan(160);
    if (viewport.width >= 768) expect(geometry.logoWidth).toBeGreaterThan(200);
    if (viewport.width === 1440 && viewport.height === 900) expect(geometry.logoWidth).toBeGreaterThan(420);
    expect(geometry.right - geometry.logoRight).toBeGreaterThanOrEqual(11);
    expect(geometry.logoRight).toBeLessThan(geometry.right);
    expect(geometry.logoBottom).toBeLessThan(geometry.textTop);
    if (viewport.width <= 640) {
      expect(geometry.textLeft).toBeGreaterThanOrEqual(geometry.left);
    } else {
      expect(Math.abs(geometry.left - geometry.textLeft)).toBeLessThan(1);
    }
    expect(geometry.widestLine / viewport.width).toBeGreaterThan(0.7);
    expect(geometry.overflow).toBe(false);
  }
});

test('el logo queda centrado en el espacio visible bajo la cabecera', async ({ page }) => {
  await page.goto('/');

  const centers = await page.evaluate(() => {
    const logo = document.querySelector('.sj-intro__logo').getBoundingClientRect();
    const header = document.querySelector('.sj-header').getBoundingClientRect();

    return {
      logo: logo.top + logo.height / 2,
      available: header.bottom + (window.innerHeight - header.bottom) / 2,
    };
  });

  expect(Math.abs(centers.logo - centers.available)).toBeLessThan(2);
});

test('el texto dibuja una línea con un punto al pasar el cursor', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'El efecto requiere un dispositivo con hover.');
  await page.goto('/');
  await page.evaluate(() => {
    const intro = document.querySelector('[data-intro]');
    window.scrollTo({ top: intro.offsetHeight - window.innerHeight, behavior: 'instant' });
  });

  const text = page.locator('.sj-intro__title-text');
  await expect(text).toHaveText(/La\s+línea\s+que te\s+conecta\s+con tus clientes/);
  expect(await text.evaluate((element) => getComputedStyle(element, '::before').animationName)).toBe('none');
  await text.hover();
  const animations = await text.evaluate((element) => ({
    line: getComputedStyle(element, '::before').animationName,
    point: getComputedStyle(element, '::after').animationName,
  }));
  expect(animations.line).toBe('sj-intro-connection-line');
  expect(animations.point).toBe('sj-intro-connection-point');
  const halfway = await text.evaluate((element) => {
    element.getAnimations({ subtree: true }).forEach((animation) => {
      animation.pause();
      animation.currentTime = 600;
    });
    const line = getComputedStyle(element, '::before');
    const point = getComputedStyle(element, '::after');
    const foreground = getComputedStyle(element.querySelector('.sj-intro__title-foreground'));
    const width = element.getBoundingClientRect().width;

    return {
      lineEnd: new DOMMatrixReadOnly(line.transform).a * width,
      pointPosition: parseFloat(point.left),
      opacity: Number(point.opacity),
      lineTop: parseFloat(line.top),
      fontSize: parseFloat(getComputedStyle(element).fontSize),
      lineOpacity: Number(line.opacity),
      lineShadow: line.boxShadow,
      lineZIndex: Number(line.zIndex),
      foregroundZIndex: Number(foreground.zIndex),
      isolation: getComputedStyle(element).isolation,
    };
  });
  expect(halfway.pointPosition).toBeGreaterThan(0);
  expect(halfway.pointPosition).toBeLessThan(await text.evaluate((element) => element.getBoundingClientRect().width));
  expect(Math.abs(halfway.lineEnd - halfway.pointPosition)).toBeLessThan(1);
  expect(halfway.opacity).toBeGreaterThan(0);
  expect(halfway.opacity).toBeLessThan(1);
  expect(halfway.lineOpacity).toBeGreaterThan(0);
  expect(halfway.lineOpacity).toBeLessThan(1);
  expect(halfway.lineShadow).not.toBe('none');
  expect(halfway.lineTop / halfway.fontSize).toBeCloseTo(0.52, 1);
  expect(halfway.isolation).toBe('isolate');
  expect(halfway.lineZIndex).toBeLessThan(halfway.foregroundZIndex);
});

test('el texto no anima la línea con movimiento reducido', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'La prueba de hover requiere escritorio.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const text = page.locator('.sj-intro__title-text');
  await text.hover();
  const animations = await text.evaluate((element) => ({
    line: getComputedStyle(element, '::before').animationName,
    point: getComputedStyle(element, '::after').animationName,
  }));
  expect(animations.line).toBe('none');
  expect(animations.point).toBe('none');
});

test('al hacer scroll se abre la cortina y queda visible el video', async ({ page }) => {
  await page.goto('/');

  const state = await page.evaluate(async () => {
    const intro = document.querySelector('[data-intro]');
    const left = document.querySelector('[data-intro-curtain="left"]');
    const right = document.querySelector('[data-intro-curtain="right"]');
    const hint = document.querySelector('[data-intro-hint]');
    const video = document.querySelector('.sj-intro__video');
    const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const maxScroll = intro.offsetTop + intro.offsetHeight - viewportHeight;

    window.scrollTo({ top: maxScroll, behavior: 'instant' });
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      leftRight: left.getBoundingClientRect().right,
      rightLeft: right.getBoundingClientRect().left,
      viewportWidth: window.innerWidth,
      hintOpacity: Number(hint.style.opacity || 1),
      videoDisplay: getComputedStyle(video).display,
      videoPaused: video.paused,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });

  expect(state.leftRight).toBeLessThan(1);
  expect(state.rightLeft).toBeGreaterThan(state.viewportWidth - 1);
  expect(state.hintOpacity).toBeLessThan(0.05);
  expect(state.videoDisplay).not.toBe('none');
  expect(state.videoPaused).toBe(false);
  expect(state.overflow).toBe(false);
});

test('no hay overflow horizontal en 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');

  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
});

test.describe('intro sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('muestra el video estático sin cortinas ni logo', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-intro]')).toHaveCount(1);
    await expect(page.locator('.sj-intro__video')).toHaveCount(1);
    await expect(page.locator('.sj-intro__curtain').first()).toBeHidden();
    await expect(page.locator('.sj-intro__logo')).toBeHidden();
    await expect(page.locator('.sj-intro h1')).toHaveCount(1);
  });
});

test.describe('intro con movimiento reducido', () => {
  test.use({ reducedMotion: 'reduce' });

  test('oculta el video y muestra el póster', async ({ page }) => {
    await page.goto('/');

    const video = page.locator('.sj-intro__video');

    expect(await video.evaluate((element) => getComputedStyle(element).display)).toBe('none');
    expect(await page.locator('.sj-intro__under').evaluate((element) => getComputedStyle(element).backgroundImage)).toContain('hero-sjproline-poster.webp');
    await expect(page.locator('.sj-intro__curtain').first()).toBeHidden();
    await expect(page.locator('.sj-intro__logo')).toBeHidden();
  });
});
