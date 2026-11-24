import { chromium } from 'playwright';
const BASE = process.env.PCO_BASE ?? 'http://localhost:4173';
const routes = ['/', '/the-space', '/menu', '/gallery', '/reservations'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const b = await chromium.launch();
const issues = [];
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 } });
  await ctx.addInitScript(() => sessionStorage.setItem('pco-intro-seen', '1'));
  const page = await ctx.newPage();
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-in')));
    await page.waitForTimeout(250);
    const res = await page.evaluate(() => {
      const out = [];
      const vw = document.documentElement.clientWidth;
      const visible = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
      // 1. Buttons: text centred and not wrapped to a second line unexpectedly.
      document.querySelectorAll('.btn').forEach((el) => {
        if (!visible(el)) return;
        const r = el.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(el);
        const t = range.getBoundingClientRect();
        const dx = Math.abs((t.left + t.right) / 2 - (r.left + r.right) / 2);
        const dy = Math.abs((t.top + t.bottom) / 2 - (r.top + r.bottom) / 2);
        if (dx > 3 || dy > 3) out.push({ kind: 'btn-offcentre', text: el.textContent.trim().slice(0, 30), dx: Math.round(dx), dy: Math.round(dy) });
        if (r.height > 70) out.push({ kind: 'btn-tall-wrap', text: el.textContent.trim().slice(0, 30), h: Math.round(r.height) });
        if (r.right > vw + 1 || r.left < -1) out.push({ kind: 'btn-offscreen', text: el.textContent.trim().slice(0, 30) });
      });
      // 2. Any visible element poking past the viewport.
      document.querySelectorAll('main *, header *, footer *').forEach((el) => {
        if (!visible(el) || el.closest('.intro,.masonry,.strip,.hero__media,.page-hero__media,.reserve__media,.intro__mask')) return;
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1) out.push({ kind: 'past-right', tag: el.tagName, cls: String(el.className).slice(0, 40), right: Math.round(r.right) });
      });
      // 3. Grid siblings overlapping each other.
      const grids = ['.pair', '.bites', '.menu-grid', '.chapter__grid', '.split', '.reserve-layout', '.site-footer__grid', '.masonry', '.mood__body', '.cta-band'];
      grids.forEach((g) => {
        document.querySelectorAll(g).forEach((grid) => {
          const kids = [...grid.children].filter(visible);
          for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
            const a = kids[i].getBoundingClientRect(), c = kids[j].getBoundingClientRect();
            const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left);
            const oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
            if (ox > 4 && oy > 4) out.push({ kind: 'overlap', grid: g, a: kids[i].className.toString().slice(0, 30), b: kids[j].className.toString().slice(0, 30), ox: Math.round(ox), oy: Math.round(oy) });
          }
        });
      });
      // 5. Buttons crowding the element above them (ignores buttons already in a spacing wrapper).
      document.querySelectorAll('.btn').forEach((el) => {
        if (!visible(el) || el.closest('.cta-row,.cta-band,.filters,.lightbox__controls,.mobile-menu,.site-header')) return;
        const prev = el.previousElementSibling;
        if (!prev || !visible(prev)) return;
        const gap = el.getBoundingClientRect().top - prev.getBoundingClientRect().bottom;
        if (gap < 16) out.push({ kind: 'btn-crowded', text: el.textContent.trim().slice(0, 30), gap: Math.round(gap) });
      });
      // 4. Text clipped inside its own box.
      document.querySelectorAll('h1,h2,h3,p,.btn,.eyebrow,figcaption').forEach((el) => {
        if (!visible(el)) return;
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow === 'visible') out.push({ kind: 'text-overflow', tag: el.tagName, text: el.textContent.trim().slice(0, 30) });
      });
      return out;
    });
    res.forEach(i => issues.push({ w, route: r, ...i }));
  }
  await ctx.close();
}
await b.close();
const byKind = {};
issues.forEach(i => { byKind[i.kind] = (byKind[i.kind] || 0) + 1; });
console.log(JSON.stringify({ total: issues.length, byKind }, null, 1));
console.log(JSON.stringify(issues.slice(0, 60), null, 1));
