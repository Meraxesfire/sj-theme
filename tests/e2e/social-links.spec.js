import { test, expect } from '@playwright/test';

const socialLinks = {
  Instagram: 'https://www.instagram.com/sjproline/',
  Facebook: 'https://www.facebook.com/p/SJ-Proline-100063455951227/',
};

const contexts = [
  { path: '/', selector: '.sj-social--home' },
  { path: '/contacto/', selector: '.sj-social--contacto' },
];

for (const { path, selector } of contexts) {
  test(`las RRSS aparecen en ${path} con enlaces seguros y accesibles`, async ({ page }) => {
    await page.goto(path);

    const block = page.locator(selector);
    await expect(block).toBeVisible();
    await expect(block.locator('.sj-social__label')).toHaveText('Síguenos');
    await expect(block.locator('.sj-social__link')).toHaveCount(2);

    for (const [network, url] of Object.entries(socialLinks)) {
      const link = block.getByRole('link', { name: `${network} de SJProline (se abre en una nueva ventana)` });
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');

      const box = await link.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }

    const footer = page.locator('.sj-social--footer');
    await expect(footer.locator('.sj-social__link')).toHaveCount(2);
    await expect(footer.getByRole('link', { name: 'Instagram de SJProline (se abre en una nueva ventana)' })).toHaveAttribute('href', socialLinks.Instagram);
    await expect(footer.getByRole('link', { name: 'Facebook de SJProline (se abre en una nueva ventana)' })).toHaveAttribute('href', socialLinks.Facebook);
  });
}

test('las RRSS no generan overflow horizontal', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'Se prueban explícitamente varios anchos.');

  for (const path of ['/', '/contacto/']) {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow, `${path} a ${width}px`).toBe(false);
    }
  }
});
