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

test('/category/ muestra el listado de la categoría', async ({ page }) => {
  await page.goto('/category/uncategorized/');
  await expect(page.locator('h1')).toHaveText('Uncategorized');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.sj-post-card').first()).toBeVisible();
  await expect(page.locator('.sj-header__cta')).toHaveAttribute('href', /\/presupuesto\/$/);
});

test('la entrada muestra contenido, categoría, relacionados y CTA', async ({ page }) => {
  await page.goto('/2026/11/13/hello-world/');
  await expect(page.locator('h1')).toHaveText('Hello world!');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.sj-meta__date')).toBeVisible();
  await expect(page.locator('.sj-meta__categories')).toBeVisible();
  await expect(page.locator('.sj-entry__content')).toBeVisible();
  await expect(page.locator('.sj-related')).toBeVisible();
  await expect(page.locator('.sj-related__empty')).toBeVisible();
  await expect(page.locator('.sj-entry__cta a[href$="/presupuesto/"]')).toBeVisible();
  await expect(page.locator('.comment-list')).toHaveCount(0);
  await expect(page.locator('.sj-meta__author')).toHaveCount(0);
  await expect(page.locator('.sj-meta__tags')).toHaveCount(0);
});

test('la búsqueda muestra resultados y estado vacío accesible', async ({ page }) => {
  await page.goto('/?s=hello');
  await expect(page.locator('h1')).toContainText('Resultados para');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('searchbox')).toBeVisible();
  await expect(page.locator('.sj-post-card').first()).toBeVisible();

  await page.goto('/?s=zzzzz');
  await expect(page.locator('.sj-search__empty')).toBeVisible();
});

test('las plantillas del blog no desbordan en móvil ni en tablet', async ({ page }) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 800 });

    for (const path of ['/blog/', '/category/uncategorized/', '/?s=hello', '/2026/11/13/hello-world/']) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${path} a ${width} px`).toBeLessThanOrEqual(0);
    }
  }
});
