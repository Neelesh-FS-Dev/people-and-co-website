import { chromium, firefox, webkit } from 'playwright';

const BASE = process.env.PCO_BASE ?? 'http://localhost:4173';
const routes = ['/', '/the-space', '/menu', '/gallery', '/reservations'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const engines = { chromium, firefox, webkit };
const results = { overflow: [], errors: [], checks: [] };

const check = (name, ok, detail = '') => results.checks.push({ name, ok, detail });

async function run(engineName) {
  const engine = engines[engineName];
  const browser = await engine.launch();
  try {
    // 1. Width sweep: horizontal overflow and console errors per route.
    for (const w of widths) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
      await ctx.addInitScript(() => sessionStorage.setItem('pco-intro-seen', '1'));
      const page = await ctx.newPage();
      const errs = [];
      page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
      page.on('pageerror', (e) => errs.push(String(e)));
      for (const r of routes) {
        await page.goto(BASE + r, { waitUntil: 'networkidle' });
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > w) results.overflow.push({ engine: engineName, route: r, width: w, scrollWidth: sw });
      }
      if (errs.length) results.errors.push({ engine: engineName, width: w, errs });
      await ctx.close();
    }

    // 2. Intro: shows on first visit, skip removes it. Reduced motion: no intro.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
      const shown = await page.locator('.intro').count();
      check(`${engineName}: intro shows on first visit`, shown === 1, `count=${shown}`);
      await page.locator('.intro__skip').click({ timeout: 5000 });
      await page.waitForTimeout(300);
      check(`${engineName}: skip removes intro`, (await page.locator('.intro').count()) === 0);
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      check(`${engineName}: reduced motion skips intro`, (await page.locator('.intro').count()) === 0);
      await ctx.close();
    }

    // 3. Mobile menu: open, Escape closes, body scroll locked while open.
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      await ctx.addInitScript(() => sessionStorage.setItem('pco-intro-seen', '1'));
      await page.goto(BASE + '/the-space', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Menu' }).click();
      const open = await page.locator('#mobile-menu').evaluate((d) => d.open);
      check(`${engineName}: mobile menu opens`, open);
      const locked = await page.evaluate(() => document.documentElement.classList.contains('is-locked'));
      check(`${engineName}: scroll locked while menu open`, locked);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);
      const closed = await page.locator('#mobile-menu').evaluate((d) => !d.open);
      check(`${engineName}: Escape closes mobile menu`, closed);
      await ctx.close();
    }

    // 4. Gallery: filter, lightbox open with keyboard, arrow nav, Escape closes.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(() => sessionStorage.setItem('pco-intro-seen', '1'));
      const page = await ctx.newPage();
      await page.goto(BASE + '/gallery', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Food & Drink' }).click();
      const n = await page.locator('.masonry__item').count();
      check(`${engineName}: food filter shows 4 items`, n === 4, `count=${n}`);
      await page.getByRole('button', { name: 'Open image:' }).first().click();
      const lbOpen = await page.locator('.lightbox').evaluate((d) => d.open);
      check(`${engineName}: lightbox opens`, lbOpen);
      const cap1 = await page.locator('.lightbox figcaption').textContent();
      await page.keyboard.press('ArrowRight');
      const cap2 = await page.locator('.lightbox figcaption').textContent();
      check(`${engineName}: arrow key moves to next image`, cap1 !== cap2, `${cap1} -> ${cap2}`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      check(`${engineName}: Escape closes lightbox`, await page.locator('.lightbox').evaluate((d) => !d.open));
      await ctx.close();
    }

    // 5. Reservations: empty submit shows errors and focuses first invalid field; valid submit shows demo notice.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(() => sessionStorage.setItem('pco-intro-seen', '1'));
      const page = await ctx.newPage();
      await page.goto(BASE + '/reservations', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Reserve Your Table' }).click();
      const errCount = await page.locator('.field__error').count();
      check(`${engineName}: empty form shows errors`, errCount >= 4, `count=${errCount}`);
      const focused = await page.evaluate(() => document.activeElement?.id);
      check(`${engineName}: focus moves to first invalid field`, focused === 'f-name', `focused=${focused}`);
      await page.fill('#f-name', 'Test Guest');
      await page.fill('#f-phone', '9876543210');
      const tomorrow = new Date(Date.now() + 86400000);
      const iso = tomorrow.toISOString().slice(0, 10);
      await page.fill('#f-date', iso);
      await page.check('#f-consent');
      await page.getByRole('button', { name: 'Reserve Your Table' }).click();
      const demo = await page.locator('.form__status').textContent();
      check(`${engineName}: valid submit shows demo notice, no confirmation`, /Demonstration only/.test(demo) && !/Thank you/.test(demo));
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
}

const which = process.argv.slice(2);
for (const e of (which.length ? which : ['chromium'])) {
  try { await run(e); } catch (err) { results.checks.push({ name: `${e}: crashed`, ok: false, detail: String(err).slice(0, 300) }); }
}
const failed = results.checks.filter((c) => !c.ok);
console.log(JSON.stringify({ overflowCount: results.overflow.length, overflow: results.overflow.slice(0, 10), errorBatches: results.errors.length, errors: results.errors.slice(0, 5), checks: results.checks.length, failed }, null, 2));
