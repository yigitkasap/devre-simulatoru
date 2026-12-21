// Kur ve kontrol et (sınav provası): öğrencinin kurduğu devreyi föy örneğiyle (referans) karşılaştırır.
//
// Karşılaştırma şemanın görünümüne değil bağlantı yapısına bakar: parçaların yeri, kabloların yolu ve
// parça adları (R1, R2…) önemsizdir. İki devre aynıdır, eğer referanstaki her parça kurulandaki aynı türden
// (ve ±%10 aynı değerli) bir parçayla birebir eşlenebiliyor ve bu eşlemede hangi uçların aynı düğümde
// olduğu iki tarafta da aynıysa.
//
// Kurallar:
//  - Voltmetre, multimetre ve osiloskop yok sayılır (ne parça sayılır ne de bağlantıyı değiştirir);
//    ampermetre kısa devredir (iki ucu aynı düğüm).
//  - Anahtar: kapalı anahtar tel (iki ucu aynı düğüm), açık anahtar yok sayılır. İki tarafta da aynı kural.
//  - Eşdeğer kaynaklar: pil ile DC güç kaynağının (kullanılan her çıkışı ayrı bir kaynak) çıkışı aynı türdür
//    (değer = gerilim, kutup önemli; referansta 0 V olan çıkış taranan bir değişkendir, değeri karşılaştırılmaz).
//    Fonksiyon üreteci (kullanılan çıkışı OUT ya da TTL, ile COM) ile AC kaynak aynı türdür; dalga biçimi,
//    frekans ve genlik karşılaştırılmaz.
//  - Ortak toprak: toprak sembolleri ve "şebeke toprağına bağlı" (earthed) cihazların COM uçları (fonksiyon
//    üreteci) simülatörün çözücüsündeki gibi tek bir toprak düğümüdür (gerçek labdaki ortak toprak). Yani
//    föyde fonksiyon üretecinin COM'u ayrıca toprak sembolüne bağlı çizilmemişse de öğrenci COM'u toprağa
//    bağlayarak (ya da hiç bağlamayarak) aynı devreyi kurmuş sayılır; "earthed" kapatılmışsa COM topraksızdır.
//  - Kutuplu parçalarda (diyot, LED, zener, elektrolitik kondansatör, pil…) uç sırası önemlidir; direnç,
//    kutupsuz kondansatör, bobin gibi kutupsuzlarda iki uç yer değiştirebilir.
//  - Transistörde C↔E (BJT) ve D↔S (MOSFET) yer değişimi ayrı iletiyle bildirilir. JFET'in kanalı ve kapı
//    eklemleri simülatörde D/S'e göre simetrik modellendiği için (sim/devices/fet.ts, channelCurrent) JFET'te
//    D↔S değişimi kabul edilir.
//  - Değerli türlerde (direnç, kondansatör, bobin, pil, DC güç kaynağı çıkışı, zener, potansiyometre) değer
//    referansın ±%10'u içinde olmalı. Diğer özellikler (model, renk, dalga biçimi, frekans…) karşılaştırılmaz.
//
// Eşleştirme geri izlemeli (backtracking) bir arama: en az "uyumsuzluk maliyetli" eşleme bulunur; maliyet 0
// ise devre doğrudur, değilse eşlemeden Türkçe hata iletileri çıkarılır.

import { tr } from '../i18n/tr';
import { DEVICE_MODELS } from '../sim/devices';
import type { DeviceType, PropValue } from '../sim/netlist';
import { formatSI } from '../sim/units';
import { CATALOG } from './catalog';
import { buildConnectivity } from './connectivity';
import type { CircuitDoc } from './types';

export interface DevreSonucu {
  readonly dogru: boolean;
  readonly hatalar: string[];
}

/** Karşılaştırma dışı ölçü aletleri. */
const IGNORED: ReadonlySet<DeviceType> = new Set(['voltmeter', 'multimeter', 'oscilloscope']);

/** İki ucu yer değiştirebilen (kutupsuz) iki uçlu türler; kondansatör ayrıca kendi türüne bakılır. */
const SYMMETRIC: ReadonlySet<DeviceType> = new Set(['resistor', 'inductor', 'pushbutton', 'fuse', 'lamp', 'ldr', 'ntc', 'speaker']);

/** Türün karşılaştırılan ana değeri (özellik anahtarı). */
const VALUE_KEY: Partial<Record<DeviceType, string>> = {
  resistor: 'resistance',
  capacitor: 'capacitance',
  inductor: 'inductance',
  battery: 'voltage',
  dcsupply: 'voltage1',
  zener: 'zenerVoltage',
  potentiometer: 'resistance',
};

/** Üç uçlu transistörlerde 1. ile 3. ucun (C↔E, D↔S) yer değiştirmesi: iletisi ve maliyeti (0: model simetrik). */
const SWAP: Partial<Record<DeviceType, { readonly kind: 'ce' | 'ds'; readonly cost: number }>> = {
  npn: { kind: 'ce', cost: 1 },
  pnp: { kind: 'ce', cost: 1 },
  nmos: { kind: 'ds', cost: 1 },
  pmos: { kind: 'ds', cost: 1 },
  njfet: { kind: 'ds', cost: 0 },
  pjfet: { kind: 'ds', cost: 0 },
};

/** Değer toleransı (referansın oranı). */
const TOLERANCE = 0.1;
/** Değer denetimi açık mı (tasarım deneylerinde değerleri öğrenci hesaplar: ?degerler=0). Çağrı süresince geçerli. */
let degerDenetimi = true;
/** Aramanın en çok düğüm sayısı (büyük ve simetrik devrelerde süreyi sınırlar). */
const SEARCH_LIMIT = 400_000;
/** Bir kontrolde en çok gösterilen ileti. */
const MAX_MESSAGES = 8;

const GROUND_KEY = '__toprak__';

/** Bir uç eşlemesi: referans ucu j → kurulan ucu map[j]; cost: "ters bağlı" sayılan eşleme 1. */
interface Perm {
  readonly map: readonly number[];
  readonly cost: number;
  /** C↔E ya da D↔S yer değişimi (iletisi "ters bağlı" yerine). */
  readonly swap?: 'ce' | 'ds';
}

interface Item {
  readonly label: string;
  /** Eşleşme türü: pil ile DC güç kaynağı çıkışı 'dc', AC kaynak ile fonksiyon üreteci 'ac'; diğerleri parça türü. */
  readonly kind: string;
  /** Değerin birimi ve gösterimi için tür (kaynaklarda 'battery' / 'acsource'). */
  readonly type: DeviceType;
  /** İletilerde parçanın türü adı (Türkçe, ilk harf büyük). */
  readonly name: string;
  readonly value: number | null;
  /** Uçların düğüm numaraları. */
  readonly nets: readonly number[];
  /** Uçların iletilerdeki adları (nets ile aynı sırada). */
  readonly pinNames: readonly string[];
  /** İki ucu yer değiştirebilir mi (kutupsuz iki uçlu). */
  readonly symmetric: boolean;
  /** Üç uçlu transistörde uç değişimi. */
  readonly swap: { readonly kind: 'ce' | 'ds'; readonly cost: number } | null;
}

interface Side {
  readonly items: readonly Item[];
  /** Toprak düğümünün numarası. */
  readonly ground: number;
}

function numberOf(type: DeviceType, key: string | undefined, props: Readonly<Record<string, PropValue>>): number | null {
  if (!key) return null;
  const own = props[key];
  if (typeof own === 'number' && Number.isFinite(own)) return own;
  const fallback = CATALOG[type].defaultProps[key];
  return typeof fallback === 'number' ? fallback : null;
}

function valueUnit(type: DeviceType): string {
  const key = VALUE_KEY[type];
  const def = key ? CATALOG[type].propDefs.find((d) => d.key === key) : undefined;
  return def && def.kind === 'number' ? def.unit : '';
}

function valueText(type: DeviceType, value: number | null): string {
  return value === null ? '' : formatSI(value, valueUnit(type), { trim: true });
}

/**
 * Referans değere göre ±%10 içinde mi (iki taraftan biri değersizse karşılaştırılmaz). Referansta 0 olan değer
 * (ör. taranan bir kaynak çıkışı) karşılaştırılmaz.
 */
function valueOk(ref: number | null, built: number | null): boolean {
  if (ref === null || built === null || ref === 0) return true;
  if (!degerDenetimi) return true;
  return Math.abs(built - ref) <= TOLERANCE * Math.abs(ref) + 1e-15;
}

/** Devreyi düğüm yapısına indirger: ölçü aletleri atılır, ampermetre kısa devre olur, toprak birleşir. */
/** `referans` (budama): boşta kalan ucu açık bir anahtara giden iki uçlu parça (ör. açık anahtarın arkasındaki filtre kondansatörü) devreyi değiştirmez, karşılaştırılmaz. */
function analyse(doc: CircuitDoc, referans = false): Side {
  const { netlist } = buildConnectivity(doc);
  const parent = new Map<string, string>();
  const find = (key: string): string => {
    let root = key;
    for (;;) {
      const p = parent.get(root);
      if (p === undefined) {
        parent.set(root, root);
        break;
      }
      if (p === root) break;
      root = p;
    }
    let cur = key;
    while (cur !== root) {
      const next = parent.get(cur)!;
      parent.set(cur, root);
      cur = next;
    }
    return root;
  };
  const union = (a: string, b: string) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  const closedSwitch = (props: Readonly<Record<string, PropValue>>): boolean => (props.closed ?? CATALOG.switch.defaultProps.closed) === true;

  find(GROUND_KEY);
  for (const link of netlist.links) union(link.a, link.b);
  for (const el of netlist.elements) {
    if (IGNORED.has(el.type)) continue;
    if (el.type === 'ammeter') {
      for (const pin of el.pins) union(pin, el.pins[0]!);
      continue;
    }
    if (el.type === 'ground') {
      for (const pin of el.pins) union(pin, GROUND_KEY);
      continue;
    }
    if (el.type === 'switch') {
      // Kapalı anahtar tel, açık anahtar yok.
      if (closedSwitch(el.props)) for (const pin of el.pins) union(pin, el.pins[0]!);
      continue;
    }
    const earth = DEVICE_MODELS[el.type].earthPin?.(el.props);
    if (earth !== null && earth !== undefined && el.pins[earth] !== undefined) union(el.pins[earth]!, GROUND_KEY);
  }

  // Düğüm başına bağlı uç sayısı (kullanılan kaynak çıkışlarını bulmak için).
  const pinCount = new Map<string, number>();
  for (const el of netlist.elements) {
    if (IGNORED.has(el.type) || el.type === 'ground') continue;
    if (el.type === 'switch' && !closedSwitch(el.props)) continue;
    for (const pin of el.pins) {
      const root = find(pin);
      pinCount.set(root, (pinCount.get(root) ?? 0) + 1);
    }
  }

  // Açık anahtarların uçlarının düğümleri: yalnız bunlara giden boşta uçlu parçalar budanır.
  const openRoots = new Set<string>();
  for (const el of netlist.elements) if (el.type === 'switch' && !closedSwitch(el.props)) for (const pin of el.pins) openRoots.add(find(pin));

  const ids = new Map<string, number>();
  const idOf = (key: string): number => {
    const root = find(key);
    let id = ids.get(root);
    if (id === undefined) {
      id = ids.size;
      ids.set(root, id);
    }
    return id;
  };
  const ground = idOf(GROUND_KEY);

  const parts = new Map(doc.parts.map((p) => [p.id, p] as const));
  const items: Item[] = [];
  for (const el of netlist.elements) {
    if (IGNORED.has(el.type) || el.type === 'ammeter' || el.type === 'ground' || el.type === 'switch') continue;
    const part = parts.get(el.id);
    const props = part?.props ?? el.props;
    const baseLabel = part?.label.trim() || tr.devices.names[el.type];
    const pinNames = tr.devices.pins[el.type];
    /** Elemanın bu ucu başka bir şeye bağlı mı (toprak dahil)? */
    const connected = (pinIndex: number): boolean => {
      const root = find(el.pins[pinIndex]!);
      if (root === find(GROUND_KEY)) return true;
      const own = el.pins.filter((p) => find(p) === root).length;
      return (pinCount.get(root) ?? 0) > own;
    };
    if (referans && el.pins.length === 2 && el.pins.some((p, i) => !connected(i) && openRoots.has(find(p)))) continue;

    if (el.type === 'dcsupply') {
      // İki çıkış birbirinden yalıtılmıştır: kullanılan her çıkış ayrı bir kaynaktır.
      for (let k = 0; k < 2; k++) {
        if (!connected(2 * k) && !connected(2 * k + 1)) continue;
        const key = `voltage${k + 1}`;
        items.push({
          label: k === 0 ? baseLabel : tr.embed.kur.secondOutput(baseLabel),
          kind: 'dc',
          type: 'battery',
          name: tr.devices.names.dcsupply,
          value: numberOf('dcsupply', key, props),
          nets: [idOf(el.pins[2 * k]!), idOf(el.pins[2 * k + 1]!)],
          pinNames: [pinNames[2 * k] ?? '+', pinNames[2 * k + 1] ?? '−'],
          symmetric: false,
          swap: null,
        });
      }
      continue;
    }
    if (el.type === 'funcgen') {
      // Kullanılan çıkış (OUT ya da TTL) ile COM bir AC kaynak gibi karşılaştırılır.
      const signal = !connected(0) && connected(1) ? 1 : 0;
      items.push({
        label: baseLabel,
        kind: 'ac',
        type: 'acsource',
        name: tr.devices.names.funcgen,
        value: null,
        nets: [idOf(el.pins[signal]!), idOf(el.pins[2]!)],
        pinNames: [pinNames[signal] ?? 'OUT', pinNames[2] ?? 'COM'],
        symmetric: false,
        swap: null,
      });
      continue;
    }

    const electrolytic = el.type === 'capacitor' && (props.kind ?? 'film') === 'electrolytic';
    const kind = el.type === 'battery' ? 'dc' : el.type === 'acsource' ? 'ac' : el.type;
    items.push({
      label: baseLabel,
      kind,
      type: el.type,
      name: tr.devices.names[el.type],
      value: numberOf(el.type, VALUE_KEY[el.type], props),
      nets: el.pins.map(idOf),
      pinNames,
      symmetric: el.pins.length === 2 && (SYMMETRIC.has(el.type) || (el.type === 'capacitor' && !electrolytic)),
      swap: el.pins.length === 3 ? (SWAP[el.type] ?? null) : null,
    });
  }
  return { items, ground };
}

/** Referans parçanın uç eşlemeleri: kutupsuzda iki uç serbest, kutupluda ters bağlama maliyetli. */
function permsOf(item: Item): readonly Perm[] {
  const n = item.nets.length;
  const identity: Perm = { map: Array.from({ length: n }, (_, i) => i), cost: 0 };
  if (item.type === 'potentiometer' && n === 3) return [identity, { map: [2, 1, 0], cost: 0 }];
  if (n === 3 && item.swap) return [identity, { map: [2, 1, 0], cost: item.swap.cost, swap: item.swap.kind }];
  if (n === 2) return [identity, { map: [1, 0], cost: item.symmetric ? 0 : 1 }];
  return [identity];
}

// Maliyetler: uç çifti ilişkisi tutmuyorsa 2, ters bağlı kutuplu parça 1, yanlış değer 1.
const PAIR_COST = 2;
const VALUE_COST = 1;

interface Assign {
  readonly b: number;
  readonly perm: Perm;
}

/** Referans parçaları kurulan parçalara en az maliyetle eşler (parça türü başına sayılar eşit olmalı). */
function search(ref: Side, built: Side): { readonly cost: number; readonly assign: readonly Assign[] } {
  const n = ref.items.length;
  // Sıra: önce toprağa ya da önceden yerleştirilmiş parçalarla düğüm paylaşanlar (erken budama).
  const order: number[] = [];
  const seen = new Set<number>([ref.ground]);
  while (order.length < n) {
    let pick = -1;
    let pickScore = -1;
    for (let i = 0; i < n; i++) {
      if (order.includes(i)) continue;
      const score = ref.items[i]!.nets.filter((net) => seen.has(net)).length;
      if (score > pickScore) {
        pick = i;
        pickScore = score;
      }
    }
    order.push(pick);
    for (const net of ref.items[pick]!.nets) seen.add(net);
  }

  const used: boolean[] = built.items.map(() => false);
  const cur: Assign[] = new Array<Assign>(n);
  let best = Infinity;
  let bestAssign: Assign[] = [];
  let nodes = 0;

  const relationCost = (r: number, b: number, perm: Perm, k: number): number => {
    const rn = ref.items[r]!.nets;
    const bn = built.items[b]!.nets;
    let c = 0;
    for (let j = 0; j < rn.length; j++) {
      const rj = rn[j]!;
      const bj = bn[perm.map[j]!]!;
      if ((rj === ref.ground) !== (bj === built.ground)) c += PAIR_COST;
      for (let j2 = 0; j2 < j; j2++) {
        if ((rj === rn[j2]) !== (bj === bn[perm.map[j2]!])) c += PAIR_COST;
      }
      for (let i = 0; i < k; i++) {
        const r2 = order[i]!;
        const a = cur[r2]!;
        const rn2 = ref.items[r2]!.nets;
        const bn2 = built.items[a.b]!.nets;
        for (let j2 = 0; j2 < rn2.length; j2++) {
          if ((rj === rn2[j2]) !== (bj === bn2[a.perm.map[j2]!])) c += PAIR_COST;
        }
      }
    }
    return c;
  };

  const place = (k: number, cost: number): void => {
    if (cost >= best) return;
    if (k === n) {
      best = cost;
      bestAssign = cur.slice();
      return;
    }
    const r = order[k]!;
    const ri = ref.items[r]!;
    const candidates: number[] = [];
    built.items.forEach((bi, b) => {
      if (!used[b] && bi.kind === ri.kind) candidates.push(b);
    });
    // Değeri tutanlar önce denenir: ilk bulunan eşleme genellikle en iyisidir.
    candidates.sort((x, y) => Number(valueOk(ri.value, built.items[y]!.value)) - Number(valueOk(ri.value, built.items[x]!.value)));
    for (const b of candidates) {
      const valueCost = valueOk(ri.value, built.items[b]!.value) ? 0 : VALUE_COST;
      for (const perm of permsOf(ri)) {
        if (++nodes > SEARCH_LIMIT) return;
        const c = cost + valueCost + perm.cost + relationCost(r, b, perm, k);
        if (c >= best) continue;
        cur[r] = { b, perm };
        used[b] = true;
        place(k + 1, c);
        used[b] = false;
        if (best === 0) return;
      }
    }
  };
  place(0, 0);
  return { cost: best, assign: bestAssign };
}

function lowerFirst(name: string): string {
  const second = name.charAt(1);
  return second !== '' && second === second.toLocaleLowerCase('tr') ? name.charAt(0).toLocaleLowerCase('tr') + name.slice(1) : name;
}

/** "10 kΩ direnç", "9 V pil", "diyot". */
function describe(item: Item): string {
  const v = degerDenetimi && item.value !== 0 ? valueText(item.type, item.value) : '';
  const name = lowerFirst(item.name);
  return v ? `${v} ${name}` : name;
}

/** Parça sayıları tutmuyorsa: eksik, fazla ve (aynı türde) yanlış değerli parçalar. */
function countDiff(ref: Side, built: Side) {
  const missing: Item[] = [];
  const extra: Item[] = [];
  const wrong: Array<{ ref: Item; built: Item }> = [];
  const kinds = new Set<string>([...ref.items.map((i) => i.kind), ...built.items.map((i) => i.kind)]);
  for (const kind of kinds) {
    const rs = ref.items.filter((i) => i.kind === kind);
    const bs = built.items.filter((i) => i.kind === kind);
    const free = new Set(bs);
    const restRef: Item[] = [];
    for (const r of rs) {
      let pick: Item | null = null;
      let pickDiff = Infinity;
      for (const b of free) {
        if (!valueOk(r.value, b.value)) continue;
        const diff = r.value === null || b.value === null ? 0 : Math.abs(b.value - r.value);
        if (diff < pickDiff) {
          pick = b;
          pickDiff = diff;
        }
      }
      if (pick) free.delete(pick);
      else restRef.push(r);
    }
    const restBuilt = [...free];
    const byValue = (a: Item, b: Item) => (a.value ?? 0) - (b.value ?? 0);
    restRef.sort(byValue);
    restBuilt.sort(byValue);
    const pairs = Math.min(restRef.length, restBuilt.length);
    for (let i = 0; i < pairs; i++) wrong.push({ ref: restRef[i]!, built: restBuilt[i]! });
    missing.push(...restRef.slice(pairs));
    extra.push(...restBuilt.slice(pairs));
  }
  return { missing, extra, wrong };
}

function wrongValueMessage(refItem: Item, builtItem: Item): string {
  return tr.embed.kur.wrongValue(builtItem.label, describeValueOnly(refItem), describeValueOnly(builtItem));
}

function describeValueOnly(item: Item): string {
  return valueText(item.type, item.value);
}

function groupMissing(items: readonly Item[]): string[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = describe(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([what, count]) => tr.embed.kur.missingPart(count, what));
}

/** "Q1'in" (sayıyla biten adlarda okunuşa göre iyelik eki); başka adlarda "Q parçasının". */
function genitive(label: string): string {
  const suffixes = ['ın', 'in', 'nin', 'ün', 'ün', 'in', 'nın', 'nin', 'in', 'un'];
  const last = /(\d)$/.exec(label);
  return last ? `${label}'${suffixes[Number(last[1])]!}` : `${label} parçasının`;
}

interface MappedPin {
  readonly name: string;
  readonly ground: boolean;
  readonly refNet: number;
  readonly builtNet: number;
}

/** Eşlemeden uç ilişkisi farklarını kısa iletilere çevirir (en çok uyumsuzluğu olan uç önce). */
function structureMessages(ref: Side, built: Side, assign: readonly Assign[]): string[] {
  const pins: MappedPin[] = [{ name: tr.embed.kur.ground, ground: true, refNet: ref.ground, builtNet: built.ground }];
  ref.items.forEach((ri, r) => {
    const a = assign[r]!;
    const bi = built.items[a.b]!;
    ri.nets.forEach((refNet, j) => {
      const bj = a.perm.map[j]!;
      pins.push({
        name: tr.embed.kur.pinOf(bi.label, bi.pinNames[bj] ?? `${bj + 1}. uç`),
        ground: false,
        refNet,
        builtNet: bi.nets[bj]!,
      });
    });
  });

  // Uyumsuz uç çiftleri: 'birleşmeli' (referansta aynı düğüm, kurulanda ayrı) ya da 'birleşmemeli'.
  interface Diff {
    readonly p: number;
    readonly q: number;
    readonly join: boolean;
    covered: boolean;
  }
  const diffs: Diff[] = [];
  for (let p = 0; p < pins.length; p++) {
    for (let q = p + 1; q < pins.length; q++) {
      const refSame = pins[p]!.refNet === pins[q]!.refNet;
      const builtSame = pins[p]!.builtNet === pins[q]!.builtNet;
      if (refSame !== builtSame) diffs.push({ p, q, join: refSame, covered: false });
    }
  }

  const out: string[] = [];
  for (;;) {
    const counts = new Array<number>(pins.length).fill(0);
    for (const d of diffs) {
      if (d.covered) continue;
      counts[d.p] = counts[d.p]! + 1;
      counts[d.q] = counts[d.q]! + 1;
    }
    // Toprak sahte ucu (0) suçlu seçilmez: her toprak farkında karşı taraf gerçek bir parçanın ucudur.
    let top = -1;
    let topCount = 0;
    for (let i = 1; i < counts.length; i++) {
      if (counts[i]! > topCount) {
        top = i;
        topCount = counts[i]!;
      }
    }
    if (top < 0) break;
    const mine = diffs.filter((d) => !d.covered && (d.p === top || d.q === top));
    const mates = mine.map((d) => ({ diff: d, mate: pins[d.p === top ? d.q : d.p]! }));
    for (const d of mine) d.covered = true;
    const self = pins[top]!;
    const joins = mates.filter((m) => m.diff.join);
    const splits = mates.filter((m) => !m.diff.join);
    if (joins.length > 0) {
      const m = joins[0]!.mate;
      out.push(m.ground ? tr.embed.kur.wrongNodeGround(self.name) : tr.embed.kur.wrongNode(self.name, m.name));
    } else {
      const m = splits[0]!.mate;
      out.push(m.ground ? tr.embed.kur.shouldNotGround(self.name) : tr.embed.kur.shouldNotJoin(self.name, m.name));
    }
  }
  return out;
}

/**
 * Kurulan devreyi referansla karşılaştırır. Doğruysa `dogru` true ve `hatalar` boş; değilse Türkçe, kısa,
 * kullanıcıya dönük hata iletileri (eksik / fazla parça, yanlış değer, ters bağlı, bağlantı farkı).
 */
export interface KarsilastirSecenek {
  /** false: direnç, kondansatör, kaynak gibi parçaların değerleri karşılaştırılmaz (yalnız tür, bağlantı, yön). */
  readonly degerler?: boolean;
}

export function devreKarsilastir(referans: CircuitDoc, kurulan: CircuitDoc, secenek: KarsilastirSecenek = {}): DevreSonucu {
  degerDenetimi = secenek.degerler !== false;
  try {
    return karsilastir(referans, kurulan);
  } finally {
    degerDenetimi = true;
  }
}

function karsilastir(referans: CircuitDoc, kurulan: CircuitDoc): DevreSonucu {
  const ref = analyse(referans, true);
  const built = analyse(kurulan, true);

  const diff = countDiff(ref, built);
  if (diff.missing.length > 0 || diff.extra.length > 0) {
    const hatalar = [
      ...groupMissing(diff.missing),
      ...diff.extra.map((item) => tr.embed.kur.extraPart(describe(item), item.label)),
      ...diff.wrong.map((w) => wrongValueMessage(w.ref, w.built)),
    ];
    return { dogru: false, hatalar: limit(hatalar) };
  }

  const { cost, assign } = search(ref, built);
  if (cost === 0) return { dogru: true, hatalar: [] };

  const hatalar: string[] = [];
  ref.items.forEach((_ri, r) => {
    const a = assign[r];
    if (!a) return;
    const bi = built.items[a.b]!;
    if (a.perm.cost > 0) {
      hatalar.push(
        a.perm.swap === 'ce' ? tr.embed.kur.swappedCE(genitive(bi.label)) : a.perm.swap === 'ds' ? tr.embed.kur.swappedDS(genitive(bi.label)) : tr.embed.kur.reversed(bi.label),
      );
    }
  });
  ref.items.forEach((ri, r) => {
    const a = assign[r];
    if (!a) return;
    const bi = built.items[a.b]!;
    if (!valueOk(ri.value, bi.value)) hatalar.push(wrongValueMessage(ri, bi));
  });
  if (assign.length === ref.items.length) hatalar.push(...structureMessages(ref, built, assign));
  return { dogru: false, hatalar: limit(hatalar) };
}

/** İletilerin ilk harfi büyük olur ("Fonksiyon üreteci eksik"); en çok MAX_MESSAGES ileti. */
function limit(messages: string[]): string[] {
  const capital = (s: string) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  const all = messages.map(capital);
  if (all.length <= MAX_MESSAGES) return all;
  return [...all.slice(0, MAX_MESSAGES), tr.embed.kur.moreDiffs(all.length - MAX_MESSAGES)];
}
