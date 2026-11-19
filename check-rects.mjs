import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
for (const target of [0, 500, 1000, 1080, 1161, 1500]) {
  await page.evaluate((y) => window.scrollTo(0, y), target);
  await page.waitForTimeout(200);
  console.log(target, JSON.stringify(await page.evaluate(() => {
    const pick = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height) }; };
    return {
      scrollY: Math.round(window.scrollY),
      innerHeight: window.innerHeight,
      scene: pick('.sj-intro'),
      stage: pick('.sj-intro__stage'),
      under: pick('.sj-intro__under'),
      content: pick('.sj-intro__content'),
      hero: pick('.sj-hero'),
      h1: pick('.sj-intro h1'),
      stagePosition: getComputedStyle(document.querySelector('.sj-intro__stage')).position,
      underPosition: getComputedStyle(document.querySelector('.sj-intro__under')).position,
      contentVisibility: getComputedStyle(document.querySelector('.sj-intro__content')).visibility
    };
  })));
}
await browser.close();
