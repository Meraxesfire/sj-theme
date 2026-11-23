import { test, expect } from '@playwright/test';

test('el enlace Blog del footer abre el listado de entradas', async ({ page }) => {
  await page.goto('/');
  const footerBlog = page.locator('.sj-footer__menu a', { hasText: 'Blog' });
  await expect(footerBlog).toHaveAttribute('href', /\/blog\/$/);
  await footerBlog.click();
  await expect(page).toHaveURL(/\/blog\/$/);
  await expect(page.locator('h1')).toHaveText('Blog');
});

test('/blog/ muestra el listado neutro con entradas', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('.sj-page-header .sj-eyebrow')).toHaveText('Blog');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.locator('.sj-post-card').first()).toBeVisible();
  await expect(page.locator('.sj-post-card__title a').first()).toHaveAttribute('href', /\/\d{4}\/\d{2}\/\d{2}\//);
  await expect(page.locator('.sj-header__cta')).toHaveAttribute('href', /\/presupuesto\/$/);
});
