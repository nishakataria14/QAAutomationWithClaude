// Exploratory scan: collects real observations (a11y, console, network, SEO basics, timing).
// Output: reports/findings.json
const { chromium, devices } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE_URL || 'https://playwright.dev';
const pages = ['/', '/docs/intro', '/docs/writing-tests', '/community/welcome'];

(async () => {
  const browser = await chromium.launch();
  const out = { base: BASE, scannedAt: new Date().toISOString(), pages: [] };
  for (const [label, ctxOpts] of [
    ['desktop', {}],
    ['mobile', devices['Pixel 7']],
  ]) {
    const ctx = await browser.newContext(ctxOpts);
    for (const p of pages) {
      const page = await ctx.newPage();
      const consoleMsgs = [];
      const failed = [];
      const badStatus = [];
      page.on('console', (m) => {
        if (['error', 'warning'].includes(m.type())) consoleMsgs.push(`${m.type()}: ${m.text()}`);
      });
      page.on('pageerror', (e) => consoleMsgs.push(`pageerror: ${e.message}`));
      page.on('requestfailed', (r) => failed.push(r.url()));
      page.on('response', (r) => {
        if (r.status() >= 400) badStatus.push(`${r.status()} ${r.url()}`);
      });
      const res = await page.goto(BASE + p, { waitUntil: 'load' });
      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
        .analyze();
      const meta = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name=description]')?.content || null,
        h1Count: document.querySelectorAll('h1').length,
        lang: document.documentElement.lang || null,
        imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        horizontalScroll: document.documentElement.scrollWidth > window.innerWidth,
        nav: (() => {
          const n = performance.getEntriesByType('navigation')[0];
          return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) };
        })(),
      }));
      out.pages.push({
        viewport: label,
        path: p,
        status: res.status(),
        meta,
        console: consoleMsgs,
        failedRequests: failed,
        badStatus,
        a11y: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          sample: v.nodes[0]?.html?.slice(0, 160),
        })),
      });
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  fs.mkdirSync(path.join(__dirname, '..', 'reports'), { recursive: true });
  fs.writeFileSync(
    path.join(__dirname, '..', 'reports', 'findings.json'),
    JSON.stringify(out, null, 2),
  );
  console.log('Wrote reports/findings.json');
})();
