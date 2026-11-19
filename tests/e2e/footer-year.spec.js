import { test, expect } from '@playwright/test';

test('el año del pie se actualiza con el calendario en distintas páginas', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-07-01T12:00:00Z') });
  for (const path of ['/', '/?s=prueba']) {
    await page.goto(path);
    await expect(page.locator('[data-footer-year]')).toHaveText('2026');
  }
  await page.clock.setSystemTime(new Date('2027-07-01T12:00:00Z'));
  await page.clock.runFor(60_000);
  await expect(page.locator('[data-footer-year]')).toHaveText('2027');
});

test('el año del pie existe sin JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('[data-footer-year]')).toHaveText(/^\d{4}$/);
  await context.close();
});

test('el año respeta la zona horaria del sitio al cambiar de año', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-31T23:30:00Z') });
  await page.goto('/');
  const year = page.locator('[data-footer-year]');
  for (const [timezone, expected] of [['Europe/Madrid', '2027'], ['+05:30', '2027'], ['-05:00', '2026']]) {
    await year.evaluate((element, value) => {
      element.dataset.timezone = value;
      document.dispatchEvent(new Event('visibilitychange'));
    }, timezone);
    await expect(year).toHaveText(expected);
  }
});
