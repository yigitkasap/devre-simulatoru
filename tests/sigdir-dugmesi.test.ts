// Telefonda "Devreyi ekrana sığdır" düğmesi: yalnız çizimin bir kısmı (parça, kablo, yazı) tuvalin dışındaysa.
import { describe, expect, it } from 'vitest';
import { boxOverflows, drawnBounds } from '../src/editor/legendFit';
import { partBounds } from '../src/model/geometry';
import { GRID } from '../src/model/types';
import { exampleDoc } from '../src/examples';

const led = exampleDoc('led-on-direnc')!;
const pot = exampleDoc('potansiyometre')!;
const none = new Set<string>();

describe('Sığdır düğmesinin ölçüsü', () => {
  it('kutu parçaları, kabloları ve yazıları kapsar; kenar payı eklemez', () => {
    const d = led;
    const b = drawnBounds(d, none, () => 0)!;
    const xs = [...d.parts.flatMap((p) => { const k = partBounds(p); return [k.x, k.x + k.w]; }), ...d.wires.flatMap((w) => w.points.map((p) => p.x))];
    expect(b.x).toBeLessThanOrEqual(Math.min(...xs));
    expect(b.x + b.w).toBeGreaterThanOrEqual(Math.max(...xs));
    expect(b.w).toBeLessThan(Math.max(...xs) - Math.min(...xs) + 2);
  });
  it('uzun yazı kutuyu genişletir', () => {
    const d = pot;
    expect(drawnBounds(d, none, () => 400)!.w).toBeGreaterThan(drawnBounds(d, none, () => 1)!.w + 10);
  });
  it('taşma: 1 px serbest, fazlası sayılır; boş devrede kutu yok', () => {
    const box = { x: 0, y: 0, w: 10, h: 10 };
    const boy = 10 * GRID;
    expect(boxOverflows(box, { x: 0, y: 0, scale: 1 }, boy, boy)).toBe(false);
    expect(boxOverflows(box, { x: 1, y: 0, scale: 1 }, boy, boy)).toBe(false);
    expect(boxOverflows(box, { x: 3, y: 0, scale: 1 }, boy, boy)).toBe(true);
    expect(boxOverflows(box, { x: 0, y: -3, scale: 1 }, boy, boy)).toBe(true);
    expect(drawnBounds({ ...led, parts: [], wires: [] }, none)).toBeNull();
  });
});
