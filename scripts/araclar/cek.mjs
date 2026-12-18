// Sunum turu: her adımın ekran görüntüsü + denetim. node cek.mjs <url> <çıktı klasörü>
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL('C:/dev/claude/thejarrus-site/node_modules/playwright-core/index.mjs').href);
const [url, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
const report = [];
const which = process.argv[4] ?? 'all';
for (const phone of [false, true]) {
  for (const scheme of ['light', 'dark']) {
    if (which !== 'all' && which !== `${phone ? 'telefon' : 'masa'}-${scheme}`) continue;
    const ctx = await browser.newContext({
      ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1920, height: 1080 } }),
      locale: 'tr-TR',
      colorScheme: scheme,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(url + '?tur=sunum', { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-presentation-card]', { timeout: 15000 });
    for (let i = 1; i <= 15; i++) {
      await page.waitForTimeout(i >= 10 && i <= 12 ? 2200 : 1000);
      const info = await page.evaluate(() => {
        const card = document.querySelector('[data-presentation-card]');
        const frame = document.querySelector('[data-presentation-frame]');
        const root = document.querySelector('[data-presentation-step]');
        const c = card.getBoundingClientRect();
        const f = frame?.getBoundingClientRect();
        const W = innerWidth;
        const H = innerHeight;
        const inside = c.left >= 0 && c.top >= 0 && c.right <= W + 0.5 && c.bottom <= H + 0.5;
        const overlap = f ? Math.max(0, Math.min(c.right, f.right) - Math.max(c.left, f.left)) * Math.max(0, Math.min(c.bottom, f.bottom) - Math.max(c.top, f.top)) : 0;
        return {
          step: Number(root.getAttribute('data-presentation-step')),
          title: card.querySelector('h2').textContent,
          counter: card.querySelector('span.font-mono')?.textContent,
          frame: f ? [Math.round(f.x), Math.round(f.y), Math.round(f.width), Math.round(f.height)] : null,
          card: [Math.round(c.x), Math.round(c.y), Math.round(c.width), Math.round(c.height)],
          inside,
          overlapPct: f ? Math.round((100 * overlap) / (f.width * f.height)) : 0,
          scroll: [scrollX, scrollY, document.documentElement.scrollWidth > W + 1],
        };
      });
      const name = `${phone ? 'telefon' : 'masa'}-${scheme}-${String(i).padStart(2, '0')}.png`;
      await page.screenshot({ path: `${out}/${name}` });
      report.push({ device: phone ? 'telefon' : 'masa', scheme, i, ...info });
      console.log(phone ? 'T' : 'M', scheme, i, info.step, info.title, info.counter, 'çerçeve', JSON.stringify(info.frame), 'kart', JSON.stringify(info.card), info.inside ? 'içinde' : 'TAŞIYOR', 'örtüşme%', info.overlapPct, JSON.stringify(info.scroll));
      if (i < 15) await page.keyboard.press(i % 3 === 0 ? 'Space' : i % 3 === 1 ? 'ArrowRight' : 'Enter');
    }
    // Geri ve Esc
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(300);
    const back = await page.evaluate(() => document.querySelector('[data-presentation-step]')?.getAttribute('data-presentation-step'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    const closed = await page.evaluate(() => document.querySelector('[data-presentation-step]') === null);
    console.log('geri →', back, 'esc kapandı', closed, 'hatalar', errors.length, errors.slice(0, 2).join(' | '));
    await ctx.close();
  }
}
await browser.close();
