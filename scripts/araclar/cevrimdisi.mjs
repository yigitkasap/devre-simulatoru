// Çevrimdışı deneme: localhost dışındaki bütün istekler kesilir. node cevrimdisi.mjs <port>
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL('C:/dev/claude/thejarrus-site/node_modules/playwright-core/index.mjs').href);
const port = process.argv[2];
const base = `http://localhost:${port}/devre-simulatoru/`;
const browser = await chromium.launch({ channel: 'msedge' });
const out = [];
let external = 0;
for (const phone of [false, true]) {
  const ctx = await browser.newContext(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3, locale: 'tr-TR' } : { viewport: { width: 1920, height: 1080 }, locale: 'tr-TR' });
  await ctx.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return r.continue();
    external += 1;
    return r.abort('internetdisconnected');
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(base + '?tur=sunum', { waitUntil: 'networkidle' });
  const card = await page.waitForSelector('[data-presentation-card]', { timeout: 15000 }).then(() => true).catch(() => false);
  const titles = [];
  let framed = 0;
  for (let i = 1; card && i <= 15; i++) {
    await page.waitForTimeout(i >= 10 && i <= 12 ? 2000 : 900);
    const r = await page.evaluate(() => ({ t: document.querySelector('[data-presentation-card] h2')?.textContent, f: !!document.querySelector('[data-presentation-frame]'), s: document.querySelector('[data-presentation-step]')?.getAttribute('data-presentation-step') }));
    titles.push(`${r.s}${r.f ? '' : '○'}`);
    if (r.f) framed += 1;
    if (i < 15) await page.keyboard.press('ArrowRight');
  }
  await page.screenshot({ path: `${process.env.CEKIM}/cevrimdisi-${phone ? 'telefon' : 'masa'}-15.png` });
  out.push(`${phone ? 'telefon' : 'masaüstü'}: kart ${card ? 'açıldı' : 'AÇILMADI'}, adımlar ${titles.join(' ')}, çerçeveli ${framed}/13, hata ${errs.length}${errs.length ? ' · ' + errs.slice(0, 2).join(' | ') : ''}`);
  await ctx.close();
}
await browser.close();
console.log(out.join('\n'));
console.log('kesilen dış istek', external);
