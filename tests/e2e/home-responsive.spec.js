import { test, expect } from '@playwright/test';

test('la portada mantiene legible la frase principal en móvil sin desbordamientos', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios tamaños.');

  for (const viewport of [
    { width: 305, height: 568 },
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 640, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.addStyleTag({ content: 'html { scrollbar-gutter: stable; }' });
    await page.evaluate(() => document.fonts.ready);

    const layout = await page.locator('.sj-intro__title').evaluate((title) => {
      const highlight = title.querySelector('.sj-intro__title-highlight');
      const text = Array.from(highlight.childNodes).find((node) =>
        node.nodeType === Node.TEXT_NODE && node.textContent.includes('con tus clientes'));
      const start = text.textContent.indexOf('con tus clientes');
      const range = document.createRange();
      range.setStart(text, start);
      range.setEnd(text, start + 'con tus clientes'.length);
      const lines = Array.from(range.getClientRects()).filter((rect) => rect.width > 0);
      const bounds = title.getBoundingClientRect();
      const header = document.querySelector('.sj-header').getBoundingClientRect();

      return {
        lines: lines.length,
        titleBelowHeader: bounds.top >= header.bottom,
        titleInsideViewport: bounds.bottom <= window.innerHeight,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });

    expect(layout, `${viewport.width}px`).toEqual({
      lines: 1,
      titleBelowHeader: true,
      titleInsideViewport: true,
      overflow: false,
    });
  }
});
