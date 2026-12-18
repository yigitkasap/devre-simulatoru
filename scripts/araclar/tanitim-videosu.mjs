// Tanıtım videosu (jarrus.ai c81): canlı sitede boş tuvalden LED devresi kurulumu → simülasyon → 3B tezgâh →
// Karta aktar (PCB). CDP ekran yayınıyla JPEG kareler (zaman damgalı) kaydedilir; ffmpeg 30 fps H.264'e çevirir.
// node kayit.mjs <klasör>
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL('C:/dev/claude/thejarrus-site/node_modules/playwright-core/index.mjs').href);
const DIR = process.argv[2];
mkdirSync(`${DIR}/kare`, { recursive: true });
const URL0 = 'https://yigitkasap.github.io/devre-simulatoru/';
const browser = await chromium.launch({ channel: 'msedge' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5, locale: 'tr-TR', colorScheme: 'light' });
await ctx.addInitScript(() => {
  try {
    localStorage.setItem('devre-simulatoru:hosgeldin', '1');
  } catch {}
  // Kayıtta görünen imleç (başsız tarayıcıda gerçek imleç çizilmez).
  window.addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div');
    c.innerHTML = '<svg width="28" height="28" viewBox="0 0 28 28"><path d="M4 2 L4 22 L9.5 17 L13 25 L16.5 23.5 L13 15.8 L20.5 15.8 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: '2147483647', pointerEvents: 'none', transform: 'translate(-100px,-100px)', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.35))' });
    document.documentElement.appendChild(c);
    const ring = document.createElement('div');
    Object.assign(ring.style, { position: 'fixed', left: '0', top: '0', width: '34px', height: '34px', marginLeft: '-17px', marginTop: '-17px', borderRadius: '50%', border: '3px solid rgba(37,99,235,.65)', zIndex: '2147483646', pointerEvents: 'none', opacity: '0', transition: 'opacity .35s, transform .35s' });
    document.documentElement.appendChild(ring);
    window.addEventListener('mousemove', (e) => (c.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 2}px)`), true);
    window.addEventListener('mousedown', (e) => {
      ring.style.transition = 'none';
      ring.style.opacity = '1';
      ring.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(.6)`;
      requestAnimationFrame(() => {
        ring.style.transition = 'opacity .45s, transform .45s';
        ring.style.opacity = '0';
        ring.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(1.4)`;
      });
    }, true);
  });
});
const page = await ctx.newPage();
await page.goto(URL0, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

// Ekran yayını.
const cdp = await ctx.newCDPSession(page);
const frames = [];
// Kareler ekran görüntüsü döngüsüyle (ekran yayını kareleri CSS pikselinde, 1280×720 kalıyordu; ekran
// görüntüsü ölçeği uygular: 1920×1080).
let capturing = false;
let loop = Promise.resolve();
const startCapture = () => {
  capturing = true;
  loop = (async () => {
    while (capturing) {
      const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, optimizeForSpeed: true }).catch(() => null);
      if (r) frames.push({ t: Date.now() / 1000, data: r.data });
    }
  })();
};
let mouse = { x: 640, y: 360 };
const move = async (x, y, ms = 600) => {
  const steps = Math.max(8, Math.round(ms / 16));
  const from = { ...mouse };
  for (let i = 1; i <= steps; i++) {
    const k = i / steps;
    const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    await page.mouse.move(from.x + (x - from.x) * e, from.y + (y - from.y) * e);
    await page.waitForTimeout(ms / steps);
  }
  mouse = { x, y };
};
const center = async (loc) => {
  const b = await loc.boundingBox();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
const clickAt = async (loc, ms = 650) => {
  const p = await center(loc);
  await move(p.x, p.y, ms);
  await page.waitForTimeout(120);
  await page.mouse.down();
  await page.waitForTimeout(60);
  await page.mouse.up();
};
const screen = (gx, gy) =>
  page.evaluate(([x, y]) => {
    const svg = document.querySelector('svg.schematic');
    const g = svg.querySelector('g[transform]');
    const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/);
    const r = svg.getBoundingClientRect();
    return { x: r.left + Number(m[1]) + x * 10 * Number(m[3]), y: r.top + Number(m[2]) + y * 10 * Number(m[3]) };
  }, [gx, gy]);

await page.mouse.move(mouse.x, mouse.y);
startCapture();
const t0 = Date.now();
const marks = {};
const mark = (name) => {
  marks[name] = Date.now() / 1000;
  console.log(`${((Date.now() - t0) / 1000).toFixed(1)} s · ${name}`);
};
await page.waitForTimeout(900);

// 1) Parçalar: Parça ekle, adını yaz, Enter (açık parçanın boştaki ucuna bağlanır).
const nb = page.getByRole('complementary', { name: /^Defter/ });
for (const name of ['pil', 'direnç', 'LED']) {
  await clickAt(nb.getByRole('button', { name: /Parça ekle/ }).first(), name === 'pil' ? 750 : 420);
  await page.waitForTimeout(250);
  const box = page.getByRole('combobox', { name: /Parça ekle/ }).or(page.getByRole('textbox', { name: /Parça ekle/ })).first();
  await box.pressSequentially(name, { delay: 60 });
  await page.waitForTimeout(250);
  await box.press('Enter');
  await page.waitForTimeout(550);
}
await page.keyboard.press('Escape');
mark('parçalar');
// Devre ekrana sığsın (büyük ve okunaklı).
await clickAt(page.getByRole('button', { name: 'Devreyi ekrana sığdır' }), 600);
await page.waitForTimeout(700);
// 2) Kablo: LED1'in boştaki ucundan B1'in − ucuna.
const a = await screen(6, -12);
const b = await screen(4, 0);
await move(a.x, a.y, 650);
await page.waitForTimeout(200);
await page.mouse.down();
await move(b.x, b.y, 850);
await page.waitForTimeout(150);
await page.mouse.up();
await page.waitForTimeout(500);
mark('kablo');
// 3) Oynat: LED yanar, akım okları.
await clickAt(page.getByRole('button', { name: 'Oynat', exact: true }).first(), 750);
await page.waitForTimeout(2200);
mark('oynat');
// 4) 3B tezgâh.
await clickAt(page.locator('header').getByRole('group', { name: 'Görünüm' }).getByRole('button', { name: /^3B/ }), 750);
mark('3B tık');
await page.waitForFunction(() => window.__tezgah !== undefined, null, { timeout: 15000 }).catch(() => {});
await page.getByText('3B tezgâh yükleniyor').waitFor({ state: 'detached', timeout: 20000 }).catch(() => {});
await page.waitForTimeout(700);
mark('3B hazır');
await move(860, 420, 1100);
await page.waitForTimeout(1100);
// 5) Karta aktar → Baskı devre (PCB).
await clickAt(page.locator('main').getByRole('button', { name: 'Karta aktar', exact: true }), 750);
mark('karta tık');
await page.waitForTimeout(1500);
const karta = page.getByRole('dialog', { name: 'Karta aktar' });
await clickAt(karta.getByRole('tab', { name: /Baskı devre/ }), 650);
mark('pcb tık');
await karta.getByText('Üretime hazır').waitFor({ timeout: 20000 }).catch(() => {});
await page.waitForTimeout(600);
mark('pcb hazır');
await move(700, 420, 1000);
await page.waitForTimeout(1300);
capturing = false;
await loop;
await page.waitForTimeout(300);
await browser.close();

// Kesilen aralıklar: 3B'nin ve Karta aktar'ın yüklenmesi (bekleme ekranı görünmesin); süreden düşülür.
const cuts = [
  [marks['3B tık'] + 0.45, marks['3B hazır'] - 0.1],
  [marks['karta tık'] + 0.35, marks['pcb tık'] - 0.75],
  [marks['pcb tık'] + 0.3, marks['pcb hazır'] - 0.1],
].filter(([a, b]) => b > a);
console.log('kesilen', cuts.map(([a, b]) => (b - a).toFixed(1)).join(' + '), 's');
const kept = frames.filter((f) => !cuts.some(([a, b]) => f.t > a && f.t < b));
const shift = (t) => t - cuts.filter(([, b]) => b <= t).reduce((s, [a, b]) => s + (b - a), 0);
frames.length = 0;
for (const f of kept) frames.push({ ...f, t: shift(f.t) });
// Kareler ve süreleri (ffconcat).
let list = 'ffconcat version 1.0\n';
frames.forEach((f, i) => {
  const name = `kare/${String(i).padStart(5, '0')}.jpg`;
  writeFileSync(`${DIR}/${name}`, Buffer.from(f.data, 'base64'));
  const next = frames[i + 1]?.t ?? f.t + 0.5;
  list += `file '${name}'\nduration ${Math.max(0.001, next - f.t).toFixed(4)}\n`;
});
list += `file 'kare/${String(frames.length - 1).padStart(5, '0')}.jpg'\n`;
writeFileSync(`${DIR}/liste.txt`, list);
console.log(`${frames.length} kare · ${(frames[frames.length - 1].t - frames[0].t).toFixed(1)} s`);
