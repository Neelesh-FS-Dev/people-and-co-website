// Usage: PCO_BASE=http://localhost:4173 npm run lighthouse
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const BASE = process.env.PCO_BASE ?? 'http://localhost:4173';
const chrome = await chromeLauncher.launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless=new', '--no-sandbox'],
});
const out = {};
try {
  for (const [name, preset] of [['desktop', 'desktop'], ['mobile', undefined]]) {
    const flags = {
      port: chrome.port, output: 'json', logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...(preset ? { preset } : {}),
    };
    const r = await lighthouse(BASE + '/', flags);
    out[name] = Object.fromEntries(Object.entries(r.lhr.categories).map(([k, v]) => [k, Math.round((v.score ?? 0) * 100)]));
    out[name].LCP = r.lhr.audits['largest-contentful-paint']?.displayValue;
    out[name].CLS = r.lhr.audits['cumulative-layout-shift']?.displayValue;
  }
} finally {
  await chrome.kill();
}
console.log(JSON.stringify(out, null, 1));
