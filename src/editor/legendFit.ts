// Tuvalin alt köşesindeki kutular (masaüstünde sol alttaki yakınlaştırma grubu, telefonda sağ alttaki gerilim
// çipi ve tam ekran düğmesi) devrenin üstüne binmesin: Sığdır kutuyu görünür alanın dışında sayar (devre kutuya
// değecekse alttan ya da yandan pay bırakılır). Saf işlevler (testler çağırır).

import type { Box } from '../model/catalog';
import { partBounds } from '../model/geometry';
import { GRID, type CircuitDoc } from '../model/types';
import { METER_DISPLAY, meterDisplayRect, partTextBoxes } from './PartView';
import { fitView, readableFit, type View } from './view';

/** Ekran dikdörtgeni (px, tuvalin sol üst köşesine göre). */
export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** Devrenin çizilen parçaları (ızgara biriminde): parça kutuları, ölçü aleti ekranları ve kablo parçaları. */
export interface CircuitShapes {
  readonly boxes: readonly Box[];
  readonly segments: readonly (readonly [number, number, number, number])[];
}

export function circuitShapes(doc: CircuitDoc): CircuitShapes {
  const boxes: Box[] = [];
  for (const part of doc.parts) {
    boxes.push(partBounds(part));
    if (METER_DISPLAY.has(part.type)) boxes.push(meterDisplayRect(part, false));
  }
  const segments: [number, number, number, number][] = [];
  for (const wire of doc.wires) {
    for (let i = 1; i < wire.points.length; i++) {
      const a = wire.points[i - 1]!;
      const b = wire.points[i]!;
      segments.push([a.x, a.y, b.x, b.y]);
    }
  }
  return { boxes, segments };
}

/**
 * Çizilen her şeyin kutusu (ızgara birimi): parçalar, ölçü ekranları, yazılar ve kablolar. Sığdırmanın kenar payı
 * bunun içinde değildir. `measure`: 11 px yazının genişliği (px).
 */
export function drawnBounds(doc: CircuitDoc, flipped: ReadonlySet<string>, measure?: (text: string) => number): Box | null {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const add = (b: Box) => {
    x0 = Math.min(x0, b.x);
    y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.w);
    y1 = Math.max(y1, b.y + b.h);
  };
  for (const part of doc.parts) {
    const flip = flipped.has(part.id);
    add(partBounds(part));
    if (METER_DISPLAY.has(part.type)) add(meterDisplayRect(part, flip));
    partTextBoxes(part, flip, measure).forEach(add);
  }
  for (const wire of doc.wires) for (const p of wire.points) add({ x: p.x, y: p.y, w: 0, h: 0 });
  return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Kutunun bir kısmı tuvalin dışında mı (1 px'e kadar taşma sayılmaz). */
export function boxOverflows(box: Box, view: View, width: number, height: number): boolean {
  const g = GRID * view.scale;
  return box.x * g + view.x < -1 || box.y * g + view.y < -1 || (box.x + box.w) * g + view.x > width + 1 || (box.y + box.h) * g + view.y > height + 1;
}

/** Devrenin bir parçası ya da kablosu, verilen görünümde ekran dikdörtgenine (pad px payla) değiyor mu. */
export function circuitHits(shapes: CircuitShapes, view: View, rect: Rect, pad = 6): boolean {
  const g = GRID * view.scale;
  const x0 = rect.x - pad;
  const y0 = rect.y - pad;
  const x1 = rect.x + rect.w + pad;
  const y1 = rect.y + rect.h + pad;
  const overlaps = (ax: number, ay: number, bx: number, by: number) => ax <= x1 && bx >= x0 && ay <= y1 && by >= y0;
  for (const b of shapes.boxes) {
    const ax = b.x * g + view.x;
    const ay = b.y * g + view.y;
    if (overlaps(ax, ay, ax + b.w * g, ay + b.h * g)) return true;
  }
  // Kablolar dik parçalardır: parçanın kutusu dikdörtgene değiyorsa kablo değer.
  for (const [xa, ya, xb, yb] of shapes.segments) {
    const ax = xa * g + view.x;
    const ay = ya * g + view.y;
    const bx = xb * g + view.x;
    const by = yb * g + view.y;
    if (overlaps(Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by))) return true;
  }
  return false;
}

/**
 * Kutuyu (ızgara biriminde) ekrana sığdıran görünüm; devre alt köşedeki kutuya değecekse ya alttan (kutunun
 * üst kenarına kadar) ya da yandan (sol alttaki kutuda sağ kenarına, sağ alttakinde sol kenarına kadar) pay
 * bırakılır: ikisinden devrenin daha büyük göründüğü seçilir.
 */
export function fitAvoiding(shapes: CircuitShapes, box: Box, width: number, height: number, padding: number, legend: Rect | null): View {
  const plain = fitView(box, width, height, padding);
  if (!legend || !circuitHits(shapes, plain, legend)) return plain;
  const gap = 8;
  const right = legend.x + legend.w / 2 > width / 2;
  const bottom = Math.max(0, height - legend.y + gap - padding);
  const side = Math.max(0, right ? width - legend.x + gap - padding : legend.x + legend.w + gap - padding);
  const above = fitView(box, width, Math.max(1, height - bottom), padding);
  const beside = fitView(box, Math.max(1, width - side), height, padding);
  if (above.scale >= beside.scale) return above;
  return right ? beside : { ...beside, x: beside.x + side };
}

/** Telefon: sağ alttaki tam ekran düğmesi (44 px, kenardan 10 px) ve solundaki gerilim çipi (en çok 120 px). */
export const PHONE_CORNER = { margin: 10, button: 44, gap: 8, chip: 120 } as const;

/** Telefonda Sığdır'ın dışarıda bıraktığı sağ alt köşe (tuvalin koordinatlarında). */
export function phoneCornerRect(width: number, height: number): Rect {
  const { margin, button, gap, chip } = PHONE_CORNER;
  const w = chip + gap + button;
  return { x: width - margin - w, y: height - margin - button, w, h: button };
}

/**
 * Telefonda okunur sığdırma (bkz. view.ts → readableFit): sığdırılmış görünüm okunur yakınlığın altındaysa
 * yakınlık `min` olur ve devre ortalanır. Devre o yakınlıkta alana sığıyor ama ortada sağ alttaki köşeye
 * (gerilim çipi, tam ekran düğmesi) değiyorsa yukarı, sola ya da sol üste yaslanır (değmeyen ilk konum).
 */
export function readableAvoiding(
  shapes: CircuitShapes,
  fitted: View,
  box: Box,
  width: number,
  height: number,
  top: number,
  padding: number,
  corner: Rect | null,
  min: number,
): View {
  const base = readableFit(fitted, box, width, height, top, min);
  if (base === fitted || !corner || !circuitHits(shapes, base, corner)) return base;
  const g = GRID * min;
  const fits = box.w * g <= width - 2 * padding && box.h * g <= height - top - 2 * padding;
  if (!fits) return base;
  const up = { ...base, y: top + padding - box.y * g };
  const left = { ...base, x: padding - box.x * g };
  return [up, left, { ...up, x: left.x }].find((v) => !circuitHits(shapes, v, corner)) ?? base;
}
