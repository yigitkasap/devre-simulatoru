// Kur ve kontrol et: kurulan devrenin föy örneğiyle (seri kırpıcı) karşılaştırılması. Yer, kablo yolu ve
// parça adı önemsiz; düğüm yapısı, tür, değer (±%10) ve kutuplu parçanın yönü önemli; osiloskop ve voltmetre
// yok sayılır.

import { describe, expect, it } from 'vitest';
import { exampleDoc, type ExampleId } from '../src/examples';
import { devreKarsilastir } from '../src/model/devreKarsilastir';
import { pinPositions } from '../src/model/geometry';
import type { CircuitDoc, Part, Point, Rotation, Wire } from '../src/model/types';

const ref = exampleDoc('seri-kirpici')!;

const mapPart = (doc: CircuitDoc, label: string, f: (p: Part) => Part): CircuitDoc => ({ ...doc, parts: doc.parts.map((p) => (p.label === label ? f(p) : p)) });
const without = (doc: CircuitDoc, labels: string[], wires: string[] = []): CircuitDoc => ({
  ...doc,
  parts: doc.parts.filter((p) => !labels.includes(p.label)),
  wires: doc.wires.filter((w) => !wires.includes(w.id)),
});
const part = (id: string, type: Part['type'], label: string, x: number, y: number, props: Part['props'] = {}): Part => ({ id, type, label, x, y, rotation: 0, props });

describe('devreKarsilastir (seri kırpıcı)', () => {
  it('referansın kendisi doğru', () => {
    expect(devreKarsilastir(ref, ref)).toEqual({ dogru: true, hatalar: [] });
  });

  it('parçaların yeri, kablo yolları ve adları değişmiş ama düğümler aynı: doğru', () => {
    const moved: CircuitDoc = {
      ...ref,
      parts: ref.parts.map((p, i) => ({ ...p, x: p.x + 7, y: p.y + 3, label: p.type === 'resistor' ? 'R9' : p.type === 'diode' ? 'D7' : p.label, id: `q${i}` })),
      // Kablolar da aynı kaydırmayla; ayrıca doğrusal bir ara nokta eklenmiş (yol değişti).
      wires: ref.wires.map((w) => {
        const shifted = w.points.map((pt) => ({ x: pt.x + 7, y: pt.y + 3 }));
        return w.id === 'w6' ? { ...w, points: [shifted[0]!, { x: shifted[0]!.x + 4, y: shifted[0]!.y }, ...shifted.slice(1)] } : { ...w, points: shifted };
      }),
    };
    expect(devreKarsilastir(ref, moved)).toEqual({ dogru: true, hatalar: [] });
  });

  it('direncin uçları yer değiştirmiş: doğru', () => {
    expect(devreKarsilastir(ref, mapPart(ref, 'R1', (p) => ({ ...p, rotation: 270 }))).dogru).toBe(true);
  });

  it('diyot ters: "ters bağlı"', () => {
    const r = devreKarsilastir(ref, mapPart(ref, 'D1', (p) => ({ ...p, rotation: 0 })));
    expect(r.dogru).toBe(false);
    expect(r.hatalar).toEqual(['D1 ters bağlı']);
  });

  it('direnç eksik: "eksik"', () => {
    const r = devreKarsilastir(ref, without(ref, ['R1']));
    expect(r.dogru).toBe(false);
    expect(r.hatalar).toEqual(['10 kΩ direnç eksik']);
  });

  it('fazladan parça: "Fazladan … var"', () => {
    const extra: CircuitDoc = { ...ref, parts: [...ref.parts, part('x1', 'capacitor', 'C1', 40, 30, { capacitance: 10e-6, kind: 'electrolytic' })] };
    const r = devreKarsilastir(ref, extra);
    expect(r.dogru).toBe(false);
    expect(r.hatalar).toHaveLength(1);
    expect(r.hatalar[0]).toMatch(/^Fazladan .*kondansatör var \(C1\)$/);
  });

  it('yanlış değer: değer iletisi; ±%10 içindeki değer kabul', () => {
    const wrong = devreKarsilastir(ref, mapPart(ref, 'R1', (p) => ({ ...p, props: { ...p.props, resistance: 1000 } })));
    expect(wrong.dogru).toBe(false);
    expect(wrong.hatalar).toEqual(['R1 10 kΩ olmalı, sende 1 kΩ']);
    expect(devreKarsilastir(ref, mapPart(ref, 'R1', (p) => ({ ...p, props: { ...p.props, resistance: 10900 } }))).dogru).toBe(true);
    expect(devreKarsilastir(ref, mapPart(ref, 'R1', (p) => ({ ...p, props: { ...p.props, resistance: 11500 } }))).dogru).toBe(false);
  });

  it('bir kablo farklı düğüme: bağlantı iletisi (hangi parça olduğu söylenir)', () => {
    // R1'in alt ucu toprak yerine fonksiyon üretecinin OUT düğümüne (w4'ün ortasına T bağlantısı) gider.
    const rewired: CircuitDoc = { ...ref, wires: ref.wires.map((w) => (w.id === 'w3' ? { ...w, points: [{ x: 24, y: 4 }, { x: 28, y: 4 }, { x: 28, y: -12 }] } : w)) };
    const r = devreKarsilastir(ref, rewired);
    expect(r.dogru).toBe(false);
    expect(r.hatalar.length).toBeGreaterThan(0);
    expect(r.hatalar.join(' | ')).toMatch(/R1/);
    expect(r.hatalar.join(' | ')).toMatch(/yanlış düğümde|birleşmemeli|toprağa/);
  });

  it('osiloskop çıkarılmış ya da eklenmiş: doğru', () => {
    expect(devreKarsilastir(ref, without(ref, ['OSC1'], ['w4', 'w5', 'w6'])).dogru).toBe(true);
    const added: CircuitDoc = { ...ref, parts: [...ref.parts, part('x2', 'oscilloscope', 'OSC2', 60, 20), part('x3', 'voltmeter', 'V1', 60, 30)] };
    expect(devreKarsilastir(ref, added).dogru).toBe(true);
    // Referans da osiloskopsuz karşılaştırılabilir.
    expect(devreKarsilastir(without(ref, ['OSC1'], ['w4', 'w5', 'w6']), ref).dogru).toBe(true);
  });

  it('ortak toprak: toprak sembolü olmasa da şebeke topraklı COM toprak sayılır; topraksız COM sayılmaz', () => {
    expect(devreKarsilastir(ref, without(ref, ['GND1'])).dogru).toBe(true);
    const floating = mapPart(without(ref, ['GND1']), 'FG1', (p) => ({ ...p, props: { ...p.props, earthed: false } }));
    expect(devreKarsilastir(ref, floating).dogru).toBe(false);
  });

  it('boş tezgâh: bütün parçalar eksik', () => {
    const r = devreKarsilastir(ref, { ...ref, parts: [], wires: [] });
    expect(r.dogru).toBe(false);
    expect(r.hatalar).toHaveLength(3);
    expect(r.hatalar.every((h) => h.endsWith('eksik'))).toBe(true);
  });

  it('iletilerin ilk harfi büyük', () => {
    const r = devreKarsilastir(ref, { ...ref, parts: [], wires: [] });
    expect(r.hatalar).toContain('Fonksiyon üreteci eksik');
    expect(r.hatalar).toContain('Diyot eksik');
  });
});

// --- Föyün 17 devresi ---------------------------------------------------------------------------------

const FOY_IDS: ExampleId[] = [
  'diyot-dc',
  'diyot-karakteristigi',
  'yarim-dalga',
  'kopru-dogrultmac',
  'negatif-kenetleyici',
  'pozitif-kenetleyici',
  'gerilim-katlayici',
  'seri-kirpici',
  'paralel-kirpici',
  'cift-kirpici',
  'alt-kirpici',
  'jfet-karakteristik',
  'fet-yukseltec',
  'bjt-yukseltec',
  'mosfet-yukseltec',
  'bjt-anahtar',
  'bjt-anahtar-emetor',
];

const METER_TYPES: ReadonlyArray<Part['type']> = ['voltmeter', 'multimeter', 'oscilloscope'];
const shift = (pt: Point): Point => ({ x: pt.x + 7, y: pt.y + 3 });

/** Kimlikler, adlar, sıra ve yerler değişmiş; kablolar aynı kaydırmayla (bağlantılar aynı). */
function shuffled(doc: CircuitDoc): CircuitDoc {
  const n = doc.parts.length;
  return {
    ...doc,
    parts: [...doc.parts].reverse().map((p, i) => ({ ...p, id: `z${n - i}`, label: `X${i}`, x: p.x + 7, y: p.y + 3 })),
    wires: [...doc.wires].reverse().map((w) => ({ ...w, points: w.points.map(shift) })),
  };
}

/** İlk direnç (yoksa ilk diyot ya da kondansatör) silinmiş. */
function withoutResistor(doc: CircuitDoc): CircuitDoc {
  const victim = doc.parts.find((p) => p.type === 'resistor') ?? doc.parts.find((p) => p.type === 'diode' || p.type === 'capacitor')!;
  return { ...doc, parts: doc.parts.filter((p) => p !== victim) };
}

const isPolarTwoPin = (p: Part): boolean => ['diode', 'led', 'zener', 'schottky', 'battery'].includes(p.type) || (p.type === 'capacitor' && p.props.kind === 'electrolytic');

/**
 * İlk kutuplu parçanın iki ucu yer değiştirmiş. İki uçlu kutuplu parça (diyot, LED, elektrolitik kondansatör, pil)
 * 180° döndürülür (uç yerleri takas olur, kablolar yerinde kalır). Yükselteçlerde böyle parça yoktur: DC güç
 * kaynağının 1. çıkışının + ve − ucuna giden kabloların uçları takas edilir.
 */
function reversedFirstPolar(doc: CircuitDoc): CircuitDoc {
  const two = doc.parts.find(isPolarTwoPin);
  if (two) return { ...doc, parts: doc.parts.map((p) => (p === two ? { ...p, rotation: ((p.rotation + 180) % 360) as Rotation } : p)) };
  const supply = doc.parts.find((p) => p.type === 'dcsupply')!;
  const [plus, minus] = pinPositions(supply) as [Point, Point, Point, Point];
  const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;
  const wires: Wire[] = doc.wires.map((w) => ({ ...w, points: w.points.map((pt) => (same(pt, plus) ? minus : same(pt, minus) ? plus : pt)) }));
  return { ...doc, wires };
}

/** İlk voltmetre / multimetre / osiloskop silinmiş; hiç yoksa tezgâha bir voltmetre eklenmiş. */
function withoutMeter(doc: CircuitDoc): CircuitDoc {
  const meter = doc.parts.find((p) => METER_TYPES.includes(p.type));
  if (!meter) return { ...doc, parts: [...doc.parts, part('x9', 'voltmeter', 'V9', 90, 40)] };
  return { ...doc, parts: doc.parts.filter((p) => p !== meter) };
}

describe.each(FOY_IDS)('devreKarsilastir: %s', (id) => {
  const foy = exampleDoc(id)!;

  it('referansın kendisi doğru', () => {
    expect(devreKarsilastir(foy, foy)).toEqual({ dogru: true, hatalar: [] });
  });

  it('parça kimlikleri, adları, sırası ve yerleri karışık kopya doğru', () => {
    expect(devreKarsilastir(foy, shuffled(foy))).toEqual({ dogru: true, hatalar: [] });
  });

  it('bir direnç silinmiş: "eksik"', () => {
    const r = devreKarsilastir(foy, withoutResistor(foy));
    expect(r.dogru).toBe(false);
    expect(r.hatalar.join(' | ')).toMatch(/eksik/);
    expect(r.hatalar[0]![0]).toBe(r.hatalar[0]![0]!.toLocaleUpperCase('tr'));
  });

  it('ilk kutuplu parçanın uçları yer değiştirmiş: "ters"', () => {
    const r = devreKarsilastir(foy, reversedFirstPolar(foy));
    expect(r.dogru).toBe(false);
    expect(r.hatalar.join(' | ')).toMatch(/ters/);
  });

  it('bir ölçü aleti silinmiş (ya da eklenmiş): doğru', () => {
    expect(devreKarsilastir(foy, withoutMeter(foy)).dogru).toBe(true);
    expect(devreKarsilastir(withoutMeter(foy), foy).dogru).toBe(true);
  });
});

describe.each([
  ['diyot-dc', 'A1'],
  ['jfet-karakteristik', 'A1'],
] as const)('devreKarsilastir: %s ampermetresi kısa devredir', (id, label) => {
  const foy = exampleDoc(id)!;
  const meter = foy.parts.find((p) => p.label === label)!;
  const [a, b] = pinPositions(meter) as [Point, Point];
  const wired: CircuitDoc = { ...foy, parts: foy.parts.filter((p) => p !== meter), wires: [...foy.wires, { id: 'wA', points: [a, b] }] };

  it('ampermetre yerine tel konmuş: doğru (iki yönde)', () => {
    expect(devreKarsilastir(foy, wired).dogru).toBe(true);
    expect(devreKarsilastir(wired, foy).dogru).toBe(true);
  });

  it('ampermetre silinip yerine tel konmamış (devre kopuk): doğru değil', () => {
    expect(devreKarsilastir(foy, { ...foy, parts: foy.parts.filter((p) => p !== meter) }).dogru).toBe(false);
  });

  it('voltmetre silinmiş: doğru', () => {
    expect(devreKarsilastir(foy, { ...foy, parts: foy.parts.filter((p) => p.type !== 'voltmeter') }).dogru).toBe(true);
  });
});

describe('devreKarsilastir: anahtar (yarım dalga)', () => {
  const foy = exampleDoc('yarim-dalga')!;

  it('kapalı anahtar (S4) yerine tel: doğru', () => {
    const s4 = foy.parts.find((p) => p.label === 'S4')!;
    const [a, b] = pinPositions(s4) as [Point, Point];
    const wired: CircuitDoc = { ...foy, parts: foy.parts.filter((p) => p !== s4), wires: [...foy.wires, { id: 'wS', points: [a, b] }] };
    expect(devreKarsilastir(foy, wired).dogru).toBe(true);
  });

  it('açık anahtarlar (S1–S3) ve arkalarındaki filtre kondansatörleri hiç konmamış (filtresiz yarım dalga): doğru', () => {
    expect(devreKarsilastir(foy, without(foy, ['S1', 'S2', 'S3', 'C1', 'C2', 'C3'])).dogru).toBe(true);
  });

  it('anahtarsız, boşta duran kondansatör: fazladan parça sayılır', () => {
    expect(devreKarsilastir(foy, without(foy, ['S1', 'S2', 'S3'])).dogru).toBe(false);
  });

  it('açık anahtar kapatılmış (C1 devreye girmiş): doğru değil', () => {
    expect(devreKarsilastir(foy, mapPart(foy, 'S1', (p) => ({ ...p, props: { ...p.props, closed: true } }))).dogru).toBe(false);
  });
});

// --- Küçük, elle kurulmuş devreler: eşdeğer kaynaklar ve transistör uç değişimi -----------------------------

const wire = (id: string, ...pts: Array<[number, number]>): Wire => ({ id, points: pts.map(([x, y]) => ({ x, y })) });
const turned = (p: Part, rotation: Rotation): Part => ({ ...p, rotation });

/** Kaynak + 1 kΩ direnç + toprak. Kaynağın (+ / OUT) ucu direncin bir ucuna, (− / COM) ucu toprağa gider. */
function sourceCircuit(src: 'battery' | 'dcsupply' | 'acsource' | 'funcgen', props: Part['props'] = {}): CircuitDoc {
  const wiresBySource: Record<typeof src, Wire[]> = {
    battery: [wire('a', [-4, 0], [-4, -6], [18, -6], [18, 0]), wire('c', [4, 0], [4, 8], [10, 8])],
    acsource: [wire('a', [-4, 0], [-4, -6], [18, -6], [18, 0]), wire('c', [4, 0], [4, 8], [10, 8])],
    dcsupply: [wire('a', [5, -3], [5, -6], [18, -6], [18, 0]), wire('c', [5, -1], [8, -1], [8, 8], [10, 8])],
    funcgen: [wire('a', [5, -2], [5, -6], [18, -6], [18, 0]), wire('c', [5, 2], [8, 2], [8, 8], [10, 8])],
  };
  return {
    version: 1,
    parts: [part('s', src, src === 'battery' ? 'B1' : src === 'dcsupply' ? 'PS1' : src === 'funcgen' ? 'FG1' : 'AC1', 0, 0, props), part('r', 'resistor', 'R1', 14, 0, { resistance: 1000 }), part('g', 'ground', 'GND1', 10, 8)],
    wires: [...wiresBySource[src], wire('b', [10, 0], [10, 8])],
  };
}

describe('devreKarsilastir: eşdeğer kaynaklar', () => {
  it('pil ile DC güç kaynağının 1. çıkışı aynı türdür (değer = gerilim)', () => {
    const pil = sourceCircuit('battery', { voltage: 9 });
    expect(devreKarsilastir(pil, sourceCircuit('dcsupply', { voltage1: 9, voltage2: 0 })).dogru).toBe(true);
    expect(devreKarsilastir(sourceCircuit('dcsupply', { voltage1: 9, voltage2: 0 }), pil).dogru).toBe(true);
    const wrong = devreKarsilastir(pil, sourceCircuit('dcsupply', { voltage1: 12, voltage2: 0 }));
    expect(wrong.dogru).toBe(false);
    expect(wrong.hatalar.join(' | ')).toMatch(/olmalı/);
  });

  it('fonksiyon üreteci ile AC kaynak aynı türdür; dalga biçimi, frekans ve genlik karşılaştırılmaz', () => {
    const ac = sourceCircuit('acsource', { amplitude: 5, frequency: 50 });
    const fg = sourceCircuit('funcgen', { waveform: 'square', frequency: 2000, amplitude: 1 });
    expect(devreKarsilastir(ac, fg).dogru).toBe(true);
    expect(devreKarsilastir(fg, ac).dogru).toBe(true);
  });

  it('fonksiyon üreteci yok: "Fonksiyon üreteci eksik"', () => {
    const r = devreKarsilastir(sourceCircuit('funcgen'), { ...sourceCircuit('funcgen'), parts: sourceCircuit('funcgen').parts.filter((p) => p.type !== 'funcgen') });
    expect(r.hatalar).toEqual(['Fonksiyon üreteci eksik']);
  });
});

/** Transistör + 2 direnç + pil + toprak. `swapped`: kollektör (D) ile emetörün (S) kabloları yer değiştirmiş. */
function transistorCircuit(type: 'npn' | 'nmos' | 'njfet', swapped: boolean): CircuitDoc {
  const label = type === 'npn' ? 'Q1' : type === 'nmos' ? 'M1' : 'J1';
  const upper = swapped ? wire('a', [2, 4], [4, 4], [4, -4], [6, -4]) : wire('a', [2, -4], [6, -4]);
  const lower = swapped ? wire('c', [2, -4], [-2, -4], [-2, 12], [2, 12]) : wire('c', [2, 4], [2, 12]);
  return {
    version: 1,
    parts: [
      part('q', type, label, 0, 0),
      part('r1', 'resistor', 'R1', 10, -4, { resistance: 1000 }),
      part('r2', 'resistor', 'R2', -10, 0, { resistance: 10000 }),
      turned(part('b1', 'battery', 'B1', 20, 0, { voltage: 9 }), 90),
      part('g', 'ground', 'GND1', 2, 12),
    ],
    wires: [upper, lower, wire('b', [14, -4], [20, -4]), wire('d', [20, 4], [20, 12], [2, 12]), wire('e', [-6, 0], [-4, 0])],
  };
}

describe('devreKarsilastir: transistörde uç değişimi', () => {
  it('aynı devre doğru', () => {
    for (const type of ['npn', 'nmos', 'njfet'] as const) expect(devreKarsilastir(transistorCircuit(type, false), transistorCircuit(type, false)).dogru).toBe(true);
  });

  it('BJT: kollektör ve emetör yer değiştirmiş', () => {
    const r = devreKarsilastir(transistorCircuit('npn', false), transistorCircuit('npn', true));
    expect(r.hatalar).toEqual(["Q1'in kolektör ve emetörü yer değiştirmiş"]);
  });

  it('MOSFET: drain ve source yer değiştirmiş', () => {
    const r = devreKarsilastir(transistorCircuit('nmos', false), transistorCircuit('nmos', true));
    expect(r.hatalar).toEqual(["M1'in drain ve source'u yer değiştirmiş"]);
  });

  it('JFET: kanal ve kapı eklemleri D/S\'e göre simetrik modellendiği için D↔S değişimi kabul edilir', () => {
    expect(devreKarsilastir(transistorCircuit('njfet', false), transistorCircuit('njfet', true)).dogru).toBe(true);
  });
});

describe('Değer denetimi kapalı (tasarım deneyleri, ?degerler=0)', () => {
  it('direnç değeri farklıysa varsayılanda hata, degerler:false ile doğru', () => {
    const ref = exampleDoc('bjt-yukseltec')!;
    const kopya = JSON.parse(JSON.stringify(ref)) as typeof ref;
    const r = kopya.parts.find((p) => p.type === 'resistor')!;
    (r.props as Record<string, unknown>).resistance = Number((r.props as Record<string, number>).resistance) * 2.15;
    expect(devreKarsilastir(ref, kopya).dogru).toBe(false);
    expect(devreKarsilastir(ref, kopya, { degerler: false })).toEqual({ dogru: true, hatalar: [] });
    expect(devreKarsilastir(ref, kopya).dogru).toBe(false);
  });
});

describe('Değer denetimi kapalıyken iletiler değer söylemez', () => {
  it('eksik parça iletisinde değer yok', () => {
    const ref = exampleDoc('bjt-yukseltec')!;
    const bos = { ...ref, parts: [], wires: [] } as typeof ref;
    const { hatalar } = devreKarsilastir(ref, bos, { degerler: false });
    expect(hatalar.join(' ')).not.toMatch(/ V\b|Ω|F\b/);
    expect(devreKarsilastir(ref, bos).hatalar.join(' ')).toMatch(/12 V/);
  });
});

describe('Referansta boşta ucu kalan parça beklenmez', () => {
  it('yarım dalga: açık anahtarların arkasındaki filtre kondansatörleri eksik sayılmaz', () => {
    const ref = exampleDoc('yarim-dalga')!;
    const bos = { ...ref, parts: [], wires: [] } as typeof ref;
    const { hatalar } = devreKarsilastir(ref, bos);
    expect(hatalar.join(' ')).not.toMatch(/kondansatör/);
  });
  it('JFET: 0 V taranan çıkış iletisinde "0 V" yazmaz', () => {
    const ref = exampleDoc('jfet-karakteristik')!;
    const bos = { ...ref, parts: [], wires: [] } as typeof ref;
    expect(devreKarsilastir(ref, bos).hatalar.join(' ')).not.toMatch(/\b0 V/);
  });
});
