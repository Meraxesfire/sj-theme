import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('@a11y la home no tiene violaciones críticas ni serias', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact));
  expect(blocking).toEqual([]);
});

for (const path of [
  '/contacto/',
  '/presupuesto/',
  '/blog/',
  '/category/uncategorized/',
  '/2026/11/13/hello-world/',
  '/?s=hello',
  '/?s=zzzzz',
]) {
  test(`@a11y ${path} no tiene violaciones críticas ni serias`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact));
    expect(blocking).toEqual([]);
  });
}
