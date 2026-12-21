import { describe, expect, it } from 'vitest';
import { exampleDoc, type ExampleId } from '../src/examples';
import { devreKarsilastir } from '../src/model/devreKarsilastir';
import { pinPositions } from '../src/model/geometry';
import type { CircuitDoc, Part, Point, Rotation } from '../src/model/types';
import { buildConnectivity, pinKey } from '../src/model/connectivity';

const prova: readonly [string, ExampleId, boolean][] = [
  ['d1-dc', 'diyot-dc', true],
  ['d1-xy', 'diyot-karakteristigi', true],
  ['d2-yarim', 'yarim-dalga', true],
  ['d2-kopru', 'kopru-dogrultmac', true],
  ['d3-negatif', 'negatif-kenetleyici', true],
  ['d3-pozitif', 'pozitif-kenetleyici', true],
  ['d3-katlayici', 'gerilim-katlayici', true],
  ['d4-13a', 'seri-kirpici', true],
  ['d4-13b', 'paralel-kirpici', true],
  ['d4-13c', 'cift-kirpici', true],
  ['d4-13d', 'alt-kirpici', true],
  ['d5-jfet', 'jfet-karakteristik', true],
  ['d6-fet', 'fet-yukseltec', false],
  ['d7-bjt', 'bjt-yukseltec', false],
  ['d8-mosfet', 'mosfet-yukseltec', true],
  ['d9-24', 'bjt-anahtar', true],
  ['d9-25', 'bjt-anahtar-emetor', true],
];


const shift = (p: Point) => ({ x: p.x + 19, y: p.y - 11 });

/** Parçayı boş alana alıp eski düğümlerine yeni uçlarından bağla. */
function reconnect(doc: CircuitDoc, part: Part, targets: readonly Point[]): CircuitDoc {
  const moved = { ...part, x: 201, y: 303 };
  const pins = pinPositions(moved);
  return {
    ...doc,
    parts: doc.parts.map((p) => p === part ? moved : p),
    wires: [...doc.wires, ...targets.map((target, i) => ({
      id: 'test-reconnect-' + i, points: [pins[i]!, target],
    }))],
  };
}

function swapPins(doc: CircuitDoc, part: Part, a: number, b: number): CircuitDoc {
  const pins = pinPositions(part);
  return reconnect(doc, part, pins.map((p, i) => i === a ? pins[b]! : i === b ? pins[a]! : p));
}

function movePin(doc: CircuitDoc, part: Part, index: number, target: Point): CircuitDoc {
  return reconnect(doc, part, pinPositions(part).map((p, i) => i === index ? target : p));
}
describe.each(prova)('%s (%s)', (_id, sim, degerler) => {
  const ref = exampleDoc(sim)!;
  const compare = (doc: CircuitDoc) => devreKarsilastir(ref, doc, { degerler });

  it('karışık kimlik, ad, konum ve sıra', () => {
    const copy: CircuitDoc = {
      ...ref,
      parts: [...ref.parts].reverse().map((p, i) => ({ ...p, ...shift(p), id: 'test-' + i, label: 'X' + i })),
      wires: [...ref.wires].reverse().map((w, i) => ({ id: 'wire-' + i, points: w.points.map(shift) })),
    };
    expect(compare(copy)).toEqual({ dogru: true, hatalar: [] });
  });

  it('kutuplu elemanın yönü', () => {
    const diode = ref.parts.find((p) => ['diode', 'zener', 'led'].includes(p.type));
    const transistor = ref.parts.find((p) => ['npn', 'nmos', 'njfet'].includes(p.type));
    const victim = diode ?? transistor!;
    expect(victim).toBeDefined();
    const doc = diode ? { ...ref, parts: ref.parts.map((p) => p === diode ? { ...p, rotation: ((p.rotation + 180) % 360) as Rotation } : p) }
      : swapPins(ref, victim, 0, victim.type === 'njfet' ? 1 : 2);
    const result = compare(doc);
    expect(result.dogru).toBe(false);
    expect(result.hatalar.join(' | ')).toMatch(diode ? new RegExp(victim.label + ' ters') : victim.type === 'njfet' ? new RegExp(victim.label + '.*gate ucu yanlış düğümde') : /yer değiştirmiş/);
  });

  it('yanlış değer veya eksik direnç', () => {
    // Gerilim katlayıcı yüksüz çizilmiştir; değerli elemanı kondansatördür.
    const victim = ref.parts.find((p) => p.type === 'resistor') ?? ref.parts.find((p) => p.type === 'capacitor')!;
    const key = victim.type === 'resistor' ? 'resistance' : 'capacitance';
    const result = compare({
      ...ref,
      parts: degerler
        ? ref.parts.map((p) => p === victim ? { ...p, props: { ...p.props, [key]: Number(p.props[key]) * 2 } } : p)
        : ref.parts.filter((p) => p !== victim),
    });
    expect(result.dogru).toBe(false);
    expect(result.hatalar.join(' | ')).toMatch(degerler ? /olmalı, sende/ : /direnç eksik/i);
    if (!degerler) expect(result.hatalar.join(' | ')).not.toMatch(/Ω|\d|olmalı, sende/);
  });

  it('yanlış düğüm, prob ve toprak klipsi', () => {
    const scope = ref.parts.find((p) => p.type === 'oscilloscope');
    const source = ref.parts.find((p) => p.type === 'funcgen' || p.type === 'dcsupply')!;
    const ground = ref.parts.find((p) => p.type === 'ground')!;
    if (scope) {
      const channel = buildConnectivity(ref).unconnectedPins.has(pinKey(scope.id, 0)) ? 1 : 0;
      const wrongProbe = compare(movePin(ref, scope, channel, pinPositions(ground)[0]!));
      expect(wrongProbe.dogru).toBe(false);
      expect(wrongProbe.hatalar).toHaveLength(1);
      expect(wrongProbe.hatalar[0]).toMatch(new RegExp('CH' + (channel + 1) + ' ucu yanlış düğümde: .+ olmalı'));
      const wrongClip = compare(movePin(ref, scope, 2, pinPositions(source)[0]!));
      expect(wrongClip.dogru).toBe(false);
      expect(wrongClip.hatalar.join(' | ')).toMatch(/Osiloskop toprak klipsi yanlış düğümde/);
      expect(wrongClip.hatalar.join(' | ')).toMatch(/birleşmemeli|toprağa bağlı olmamalı|ile birleşmeli/);
    } else {
      const resistor = ref.parts.find((p) => p.type === 'resistor')!;
      const result = compare(movePin(ref, resistor, 0, pinPositions(ground)[0]!));
      expect(result.dogru).toBe(false);
      expect(result.hatalar.join(' | ')).toMatch(/yanlış düğümde|birleşmemeli|toprağa bağlı olmamalı/);
    }
  });
});
