// Arayüzdeki TÜM metinler. Dil şimdilik yalnızca Türkçe.
//
// Yazım notları:
//   - Fizik terimleri: "gerilim" (voltaj değil), "akım", "iç direnç", "toprak", "kısa devre", "ön direnç".
//   - Bileşen adlarına (R1, B1...) ek, okunuşa göre i18n/ek.ts ile getirilir (R1’in, R2’nin, R6’yı);
//     uzun cümlelerde "R1 direncinin", "B1 pilinin" gibi yapılar da kullanılır.
//   - Sayılar src/sim/units.ts ile Türkçe biçimde (4,7 kΩ) yazılır.
//   - Formüllerdeki alt simgeler `_{...}` ile işaretlenir (R_{iç}); ekranda editor/Rich.tsx
//     bunları gerçek alt simge (<sub>) olarak çizer.

import { SITE_NAME } from '../config';
import type { Diagnostic } from '../sim/diagnostics';
import type { ExampleFolderId, ExampleGroupId, ExampleId } from '../examples';
import type { FaultScenarioId } from '../examples/faultScenarios';
import { LOGIC_CHIPS, SEG7_PINS, chipPinLabel, type LogicChipType } from '../model/logicChips';
import type { DeviceType } from '../sim/netlist';
import { formatNumber, formatSI } from '../sim/units';
import { ek, toDative } from './ek';

/** 74HC kapılarının veri sayfası ve 4,5 V'taki tipik t_pd'si; 74LS'lerin veri sayfası ve t_PLH / t_PHL'si. */
const HC_DOCS: Record<string, readonly [string, string]> = {
  '00': ['SCLS181H', '9'],
  '02': ['SCLS076G', '9'],
  '04': ['SCLS078H', '9'],
  '08': ['SCLS081J', '10'],
  '32': ['SCLS200F', '10'],
  '86': ['SCLS100F', '12'],
};
const LS_DOCS: Record<string, readonly [string, string, string]> = {
  '00': ['SN74LS00', 'SDLS025D', '9 / 10'],
  '02': ['SN74LS02', 'SDLS027', '10 / 10'],
  '04': ['SN74LS04', 'SDLS029C', '9 / 10'],
  '08': ['SN74LS08', 'SDLS033', '8 / 10'],
  '32': ['SN74LS32', 'SDLS100', '14 / 14'],
  '86A': ['SN74LS86A', 'SDLS124', '12 / 10 (öbür giriş 1 iken 20 / 13)'],
};
const HC_COMMON =
  'CMOS, 2–6 V (mutlak en çok 7 V). Eşikler beslemeyle değişir: 4,5 V’ta 1 için en az 3,15 V, 0 için en çok 1,35 V. Çıkış 4,5 V’ta 4 mA’de tipik 4,3 V / 0,17 V; ' +
  'çıkış başına en çok 25 mA. Girişler akım çekmez: boşta bırakılan giriş belirsizdir.';
const LS_COMMON =
  'TTL, 4,75–5,25 V (mutlak en çok 7 V). Girişte 1 için en az 2 V, 0 için en çok 0,8 V. 0’a çekilen giriş 0,4 mA verir: boştaki giriş ≈ 2,6 V’ta kalır ve 1 okunur. ' +
  'Çıkış 1’de 0,4 mA’de tipik 3,4 V, 0’da 4 mA’de 0,25 V; kısa devre akımı 20–100 mA.';
const LOGIC_MODEL_NOTES: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(HC_DOCS).map(([n, [doc, tpd]]) => [`74HC${n}`, `74HC${n} (TI SN74HC${n}, ${doc}): ${HC_COMMON} Yayılma gecikmesi 4,5 V’ta tipik ${tpd} ns.`]),
  ),
  ...Object.fromEntries(
    Object.entries(LS_DOCS).map(([n, [name, doc, tpd]]) => [`74LS${n}`, `74LS${n} (TI ${name}, ${doc}): ${LS_COMMON} Gecikme t_{PLH} / t_{PHL} tipik ${tpd} ns.`]),
  ),
  '74HC74':
    `74HC74 (TI SN74HC74, SCLS094F): ${HC_COMMON} CLK, P̅R̅E̅ ya da C̅L̅R̅ → Q gecikmesi 4,5 V’ta tipik 20 ns; en çok 31 MHz (4,5 V, 25 °C). Kurulum ve tutma süreleri modellenmez.`,
  '74LS74A':
    `74LS74A (TI SN74LS74A, SDLS119): ${LS_COMMON} P̅R̅E̅ ve C̅L̅R̅ iki birim yüktür (0,8 mA). Gecikme t_{PLH} 13 / t_{PHL} 25 ns (tipik); en çok 25 MHz. Kurulum ve tutma süreleri modellenmez.`,
  CD4017B:
    'CD4017B (TI, SCHS027C): CMOS, 3–18 V (mutlak en çok 20 V). 5 V’ta 1 için en az 3,5 V, 0 için en çok 1,5 V. Çıkış 5 V’ta 1 mA verirken tipik 4,6 V, 3,2 mA’de 2,5 V: ' +
    'zayıf bir çıkıştır, bir LED’e ancak birkaç mA verir. CLK → Q gecikmesi 5 V’ta tipik 325 ns; en çok 2,5 MHz (5 V).',
  CD4511B:
    'CD4511B (TI, SCHS072B): CMOS, 3–18 V (mutlak en çok 20 V). Segment çıkışları npn: 5 V’ta 0 mA’de 4,55 V, 10 mA’de 4,10 V, 20 mA’de 3,75 V (tipik); en çok 25 mA. ' +
    'Her segmente ön direnç koy. Veri → segment gecikmesi 5 V’ta tipik 520–660 ns.',
  'SC56-11EWA':
    'Kingbright SC56-11EWA: 14,2 mm (0,56″) ortak katotlu, yüksek verimli kırmızı. Segment başına 10 mA’de tipik 1,9 V (en çok 2,3 V); sürekli akım en çok 30 mA, ters gerilim en çok 5 V. ' +
    'Bacaklar: a 7, b 6, c 4, d 2, e 1, f 9, g 10, DP 5, ortak katot 3 ve 8.',
};

/**
 * Yanan ya da aşırı akımdaki LED için önerinin bağlamı (editor/messages.ts → ledAdvice): seri ön direnç
 * var ama küçük, ön direnç kısa devre edilmiş ya da hiç ön direnç yok.
 */
export type LedAdvice =
  | { readonly kind: 'no-resistor' }
  | { readonly kind: 'resistor' | 'resistor-shorted'; readonly label: string };

export interface DiagnosticContext {
  /** Bileşenin tuvaldeki adı (R1, B2...). */
  label(id: string): string;
  /** Bileşenin türü. */
  type(id: string): DeviceType | undefined;
  /** LED'in ön direnç durumu (verilmezse "ön direnç ekle" önerilir). */
  ledAdvice?(ledId: string): LedAdvice;
}

/** LED mesajlarının düzeltme cümlesi: bağlama göre ön direnç ekle, büyüt ya da kısa devresini kaldır. */
function ledFix(advice: LedAdvice | undefined, forwardVoltage: number): string {
  const vf = `(Bu LED için V_{f} ≈ ${formatSI(forwardVoltage, 'V', { trim: true })}, I için 20 mA seçebilirsin.)`;
  if (advice?.kind === 'resistor-shorted') {
    return `Akımı sınırlaması gereken ${advice.label} kısa devre edilmiş: iki ucu aynı noktaya bağlı, akım ${ek(advice.label, 'i')} atlayıp kablodan geçiyor. ${ek(advice.label, 'in')} uçlarını birleştiren kabloyu kaldır.`;
  }
  if (advice?.kind === 'resistor') {
    return `${advice.label} ön direnci bu gerilim için küçük: ${ek(advice.label, 'i')} büyüt, R = (V_{kaynak} − V_{f}) / I. ${vf}`;
  }
  return `Seri bir ön direnç ekle: R = (V_{kaynak} − V_{f}) / I. ${vf}`;
}

const DEVICE_NAMES: Record<DeviceType, string> = {
  battery: 'Pil',
  acsource: 'AC kaynak',
  funcgen: 'Fonksiyon üreteci',
  dcsupply: 'DC güç kaynağı',
  ground: 'Toprak',
  resistor: 'Direnç',
  capacitor: 'Kondansatör',
  inductor: 'Bobin',
  transformer: 'Transformatör',
  diode: 'Diyot',
  zener: 'Zener diyot',
  led: 'LED',
  npn: 'NPN transistör',
  pnp: 'PNP transistör',
  njfet: 'N kanallı JFET',
  pjfet: 'P kanallı JFET',
  nmos: 'N kanallı MOSFET',
  pmos: 'P kanallı MOSFET',
  switch: 'Anahtar',
  relay: 'Röle',
  motor: 'DC motor',
  potentiometer: 'Potansiyometre',
  ldr: 'LDR (fotodirenç)',
  ntc: 'NTC termistör',
  lamp: 'Akkor lamba',
  opamp: 'İşlemsel yükselteç',
  arduino: 'Arduino Uno',
  timer555: '555 zamanlayıcı',
  speaker: 'Hoparlör',
  buzzer: 'Buzzer (aktif)',
  fuse: 'Sigorta',
  voltmeter: 'Voltmetre',
  multimeter: 'Multimetre',
  currentsource: 'Akım kaynağı',
  pushbutton: 'Basmalı düğme',
  spdt: 'Çift yollu anahtar',
  bridge: 'Köprü diyot',
  schottky: 'Schottky diyot',
  ammeter: 'Ampermetre',
  oscilloscope: 'Osiloskop',
  tank: 'Su haznesi',
  reg7805: 'Gerilim regülatörü',
  lm317: 'Ayarlı regülatör',
  opto: 'Optokuplör',
  scr: 'Tristör',
  ic7400: '4 × NAND kapısı',
  ic7402: '4 × NOR kapısı',
  ic7404: '6 × DEĞİL kapısı',
  ic7408: '4 × VE kapısı',
  ic7432: '4 × VEYA kapısı',
  ic7486: '4 × ÖZEL VEYA kapısı',
  ic7474: '2 × D flip-flop',
  cd4017: 'Onluk sayıcı',
  cd4511: 'BCD → 7 segment kod çözücü',
  seg7: '7 segment gösterge',
};

/** "R1 direnci", "B1 pili" gibi tamlamalar için tür adının küçük harfli, belirtme durumlu hali. */
const DEVICE_GENITIVE: Record<DeviceType, string> = {
  battery: 'pilinin',
  acsource: 'AC kaynağının',
  funcgen: 'fonksiyon üretecinin',
  dcsupply: 'güç kaynağının',
  ground: 'toprak sembolünün',
  resistor: 'direncinin',
  capacitor: 'kondansatörünün',
  inductor: 'bobininin',
  transformer: 'transformatörünün',
  diode: 'diyotunun',
  zener: 'zener diyotunun',
  led: 'LED’inin',
  npn: 'transistörünün',
  pnp: 'transistörünün',
  njfet: 'JFET’inin',
  pjfet: 'JFET’inin',
  nmos: 'MOSFET’inin',
  pmos: 'MOSFET’inin',
  switch: 'anahtarının',
  relay: 'rölesinin',
  motor: 'motorunun',
  potentiometer: 'potansiyometresinin',
  ldr: 'LDR’sinin',
  ntc: 'termistörünün',
  lamp: 'lambasının',
  opamp: 'işlemsel yükseltecinin',
  arduino: 'Arduino kartının',
  timer555: '555 zamanlayıcısının',
  speaker: 'hoparlörünün',
  buzzer: 'buzzerının',
  fuse: 'sigortasının',
  voltmeter: 'voltmetresinin',
  multimeter: 'multimetresinin',
  currentsource: 'akım kaynağının',
  pushbutton: 'basmalı düğmesinin',
  spdt: 'çift yollu anahtarının',
  bridge: 'köprü diyodunun',
  schottky: 'Schottky diyodunun',
  ammeter: 'ampermetresinin',
  oscilloscope: 'osiloskobunun',
  tank: 'su haznesinin',
  reg7805: 'gerilim regülatörünün',
  lm317: 'ayarlı regülatörünün',
  opto: 'optokuplörünün',
  scr: 'tristörünün',
  ic7400: 'NAND entegresinin',
  ic7402: 'NOR entegresinin',
  ic7404: 'DEĞİL entegresinin',
  ic7408: 'VE entegresinin',
  ic7432: 'VEYA entegresinin',
  ic7486: 'ÖZEL VEYA entegresinin',
  ic7474: 'flip-flop entegresinin',
  cd4017: 'sayıcının',
  cd4511: 'kod çözücünün',
  seg7: 'göstergenin',
};

const PIN_NAMES: Record<DeviceType, readonly string[]> = {
  battery: ['+ ucu', '− ucu'],
  acsource: ['+ ucu', '− ucu'],
  funcgen: ['çıkış (OUT) ucu', 'TTL darbe çıkışı', 'ortak ucu (COM)'],
  dcsupply: ['1. çıkışının + ucu', '1. çıkışının − ucu', '2. çıkışının + ucu', '2. çıkışının − ucu'],
  ground: ['ucu'],
  resistor: ['1. ucu', '2. ucu'],
  capacitor: ['+ ucu', '− ucu'],
  inductor: ['1. ucu', '2. ucu'],
  transformer: ['birincil sargının noktalı (•) ucu', 'birincil sargının öbür ucu', 'ikincil sargının noktalı (•) ucu', 'ikincil sargının öbür ucu'],
  diode: ['anot ucu', 'katot ucu'],
  zener: ['anot ucu', 'katot ucu'],
  led: ['anot ucu', 'katot ucu'],
  npn: ['kollektör (C) ucu', 'baz (B) ucu', 'emetör (E) ucu'],
  pnp: ['kollektör (C) ucu', 'baz (B) ucu', 'emetör (E) ucu'],
  njfet: ['drain (D) ucu', 'gate (G) ucu', 'source (S) ucu'],
  pjfet: ['drain (D) ucu', 'gate (G) ucu', 'source (S) ucu'],
  nmos: ['drain (D) ucu', 'gate (G) ucu', 'source (S) ucu'],
  pmos: ['drain (D) ucu', 'gate (G) ucu', 'source (S) ucu'],
  switch: ['1. ucu', '2. ucu'],
  motor: ['+ ucu', '− ucu'],
  potentiometer: ['1. ucu', 'orta ucu (sürgü)', '3. ucu'],
  ldr: ['1. ucu', '2. ucu'],
  ntc: ['1. ucu', '2. ucu'],
  lamp: ['1. ucu', '2. ucu'],
  arduino: ['5V ucu', '3V3 ucu', 'GND ucu (güç başlığı)', 'A0 analog girişi', 'A1 analog girişi', 'A2 analog girişi', 'A3 analog girişi', 'A4 analog girişi', 'A5 analog girişi', 'D2 pini', 'D3 pini (PWM ~)', 'D4 pini', 'D5 pini (PWM ~)', 'D6 pini (PWM ~)', 'D7 pini', 'D8 pini', 'D9 pini (PWM ~)', 'D10 pini (PWM ~)', 'D11 pini (PWM ~)', 'D12 pini', 'D13 pini (kart üstü L LED’i)', 'GND ucu (dijital başlık)'],
  timer555: ['GND ucu (1)', 'TRIG (tetik) ucu (2)', 'OUT (çıkış) ucu (3)', 'RESET ucu (4)', 'CONT (kontrol) ucu (5)', 'THRES (eşik) ucu (6)', 'DISCH (deşarj) ucu (7)', 'VCC ucu (8)'],
  opamp: ['eviren girişi (−)', 'evirmeyen girişi (+)', 'çıkışı', 'pozitif besleme ucu (V+)', 'negatif besleme ucu (V−)'],
  speaker: ['1. ucu', '2. ucu'],
  buzzer: ['+ ucu', '− ucu'],
  fuse: ['1. ucu', '2. ucu'],
  relay: ['sargısının 1. ucu', 'sargısının 2. ucu', 'kontağının ortak ucu (C)', 'normalde açık kontak ucu (NA)', 'normalde kapalı kontak ucu (NK)'],
  voltmeter: ['+ ucu', '− ucu'],
  multimeter: ['VΩ ucu (kırmızı)', 'COM ucu (siyah)'],
  currentsource: ['1. ucu (akım girer)', '2. ucu (akım çıkar)'],
  pushbutton: ['1. ucu', '2. ucu'],
  spdt: ['ortak ucu (C)', 'A ucu', 'B ucu'],
  bridge: ['üst ~ (AC) ucu', '+ (DC) ucu', 'alt ~ (AC) ucu', '− (DC) ucu'],
  schottky: ['anot', 'katot'],
  ammeter: ['+ ucu', '− ucu'],
  oscilloscope: ['A kanalı', 'B kanalı', 'ortak ucu (COM)'],
  tank: ['ortak probu (dipte)', 'Seviye 1 probu', 'Seviye 2 probu', 'Seviye 3 probu'],
  reg7805: ['giriş ucu (IN)', 'toprak ucu (GND)', 'çıkış ucu (OUT)'],
  lm317: ['giriş ucu (IN)', 'ayar ucu (ADJ)', 'çıkış ucu (OUT)'],
  opto: ['LED anodu (A)', 'LED katodu (K)', 'kollektör ucu (C)', 'emiter ucu (E)'],
  scr: ['anot (A)', 'katot (K)', 'kapı (G)'],
  ...logicPinNames(),
  seg7: [...SEG7_PINS.slice(0, 7).map((s) => `${s} segmentinin anodu`), 'nokta (DP) anodu', 'ortak katodu (3. ve 8. bacak)'],
};

/** Bağla kipinde uç hedeflerinin üstündeki kısa etiketler (tasarım: P03). */
const PIN_TAGS: Record<DeviceType, readonly string[]> = {
  battery: ['+', '−'],
  acsource: ['+', '−'],
  funcgen: ['OUT', 'TTL', 'COM'],
  dcsupply: ['1+', '1−', '2+', '2−'],
  tank: ['COM', '1', '2', '3'],
  ground: ['⏚'],
  resistor: ['1', '2'],
  capacitor: ['+', '−'],
  inductor: ['1', '2'],
  transformer: ['P•', 'P', 'S•', 'S'],
  diode: ['A', 'K'],
  zener: ['A', 'K'],
  led: ['A', 'K'],
  npn: ['C', 'B', 'E'],
  pnp: ['C', 'B', 'E'],
  njfet: ['D', 'G', 'S'],
  pjfet: ['D', 'G', 'S'],
  nmos: ['D', 'G', 'S'],
  pmos: ['D', 'G', 'S'],
  switch: ['1', '2'],
  relay: ['1', '2', 'C', 'NA', 'NK'],
  motor: ['+', '−'],
  potentiometer: ['1', 'S', '3'],
  ldr: ['1', '2'],
  ntc: ['1', '2'],
  lamp: ['1', '2'],
  opamp: ['−', '+', 'OUT', 'V+', 'V−'],
  arduino: ['5V', '3V3', 'GND', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'GND'],
  timer555: ['GND', 'TRG', 'OUT', 'RST', 'CV', 'THR', 'DIS', 'VCC'],
  speaker: ['1', '2'],
  buzzer: ['+', '−'],
  fuse: ['1', '2'],
  voltmeter: ['+', '−'],
  multimeter: ['VΩ', 'COM'],
  currentsource: ['1', '2'],
  pushbutton: ['1', '2'],
  spdt: ['C', 'A', 'B'],
  bridge: ['~', '+', '~', '−'],
  schottky: ['A', 'K'],
  ammeter: ['+', '−'],
  oscilloscope: ['A', 'B', 'COM'],
  reg7805: ['IN', 'GND', 'OUT'],
  lm317: ['IN', 'ADJ', 'OUT'],
  opto: ['A', 'K', 'C', 'E'],
  scr: ['A', 'K', 'G'],
  ...logicPinTags(),
  seg7: [...SEG7_PINS.slice(0, 8), 'K'],
};

/** Uçların yalın adları ("Başlangıç: R1 · 2. uç"). */
/** Transistör büyüklüklerinin açıklaması (analiz v2, büyüklük seçici). */
const TERMINAL_DETAIL: Readonly<Record<string, string>> = {
  VBE: 'baz–emetör gerilimi',
  VCE: 'kollektör–emetör gerilimi',
  IC: 'kollektör akımı',
  IB: 'baz akımı',
  VGS: 'kapı–source gerilimi',
  VDS: 'drain–source gerilimi',
  ID: 'drain akımı',
};

const PIN_SHORT: Record<DeviceType, readonly string[]> = {
  battery: ['+ uç', '− uç'],
  acsource: ['+ uç', '− uç'],
  funcgen: ['OUT', 'TTL', 'COM'],
  dcsupply: ['1+', '1−', '2+', '2−'],
  tank: ['Ortak', 'Sev. 1', 'Sev. 2', 'Sev. 3'],
  ground: ['uç'],
  resistor: ['1. uç', '2. uç'],
  capacitor: ['+ uç', '− uç'],
  inductor: ['1. uç', '2. uç'],
  transformer: ['birincil •', 'birincil', 'ikincil •', 'ikincil'],
  diode: ['anot', 'katot'],
  zener: ['anot', 'katot'],
  led: ['anot', 'katot'],
  npn: ['kollektör', 'baz', 'emetör'],
  pnp: ['kollektör', 'baz', 'emetör'],
  njfet: ['drain', 'gate', 'source'],
  pjfet: ['drain', 'gate', 'source'],
  nmos: ['drain', 'gate', 'source'],
  pmos: ['drain', 'gate', 'source'],
  switch: ['1. uç', '2. uç'],
  relay: ['sargı 1', 'sargı 2', 'C', 'NA', 'NK'],
  motor: ['+ uç', '− uç'],
  potentiometer: ['1. uç', 'sürgü', '3. uç'],
  ldr: ['1. uç', '2. uç'],
  ntc: ['1. uç', '2. uç'],
  lamp: ['1. uç', '2. uç'],
  opamp: ['− giriş', '+ giriş', 'çıkış', 'V+', 'V−'],
  arduino: ['5V', '3V3', 'GND', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'GND'],
  timer555: ['GND', 'TRIG', 'OUT', 'RESET', 'CONT', 'THRES', 'DISCH', 'VCC'],
  speaker: ['1. uç', '2. uç'],
  buzzer: ['+ uç', '− uç'],
  fuse: ['1. uç', '2. uç'],
  voltmeter: ['+ uç', '− uç'],
  multimeter: ['VΩ', 'COM'],
  currentsource: ['1. uç', '2. uç'],
  pushbutton: ['1. uç', '2. uç'],
  spdt: ['C', 'A', 'B'],
  bridge: ['~ üst', '+', '~ alt', '−'],
  schottky: ['anot', 'katot'],
  ammeter: ['+ uç', '− uç'],
  oscilloscope: ['A girişi', 'B girişi', 'COM'],
  reg7805: ['IN', 'GND', 'OUT'],
  lm317: ['IN', 'ADJ', 'OUT'],
  opto: ['A', 'K', 'C', 'E'],
  scr: ['A', 'K', 'G'],
  ...logicPinTags(),
  seg7: [...SEG7_PINS.slice(0, 8), 'K'],
};

/** Lojik entegrenin bacak adları: "1A girişi (1. bacak)", "1Y çıkışı (3. bacak)", "VCC besleme ucu (14. bacak)". */
function logicPinNames(): Record<LogicChipType, readonly string[]> {
  return Object.fromEntries(
    (Object.keys(LOGIC_CHIPS) as LogicChipType[]).map((type) => {
      const c = LOGIC_CHIPS[type];
      return [
        type,
        c.names.map((_, i) => {
          const pin = i + 1;
          const name = chipPinLabel(type, pin);
          if (pin === c.vcc || pin === c.gnd) return `${name} besleme ucu (${pin}. bacak)`;
          return `${name} ${c.outputs.includes(pin) ? 'çıkışı' : 'girişi'} (${pin}. bacak)`;
        }),
      ];
    }),
  ) as unknown as Record<LogicChipType, readonly string[]>;
}

/** Lojik entegrenin bacaklarının kısa adları (veri sayfasındaki ad, etkin düşükse üstü çizgili). */
function logicPinTags(): Record<LogicChipType, readonly string[]> {
  return Object.fromEntries((Object.keys(LOGIC_CHIPS) as LogicChipType[]).map((type) => [type, LOGIC_CHIPS[type].names.map((_, i) => chipPinLabel(type, i + 1))])) as unknown as Record<
    LogicChipType,
    readonly string[]
  >;
}

function list(labels: readonly string[]): string {
  if (labels.length <= 1) return labels[0] ?? '';
  return `${labels.slice(0, -1).join(', ')} ve ${labels[labels.length - 1]}`;
}

function describeDiagnostic(d: Diagnostic, ctx: DiagnosticContext): { title: string; detail: string } {
  const labels = d.elementIds.map((id) => ctx.label(id));
  const first = d.elementIds[0];
  const firstLabel = labels[0] ?? '';
  const p = d.params ?? {};
  switch (d.code) {
    case 'ground-unconnected':
      return {
        title: 'Toprak bağlı değil',
        detail:
          'Toprak sembolü devreye bağlı değil, bu yüzden hiçbir etkisi yok. Toprak isteğe bağlıdır; kullanmak istiyorsan ucunu bir kabloyla devreye bağla.',
      };
    case 'voltage-loop':
      return {
        title: 'Direnç içermeyen döngü',
        detail:
          d.elementIds.length === 1
            ? `${firstLabel} kaynağının iki ucu doğrudan kabloyla birleştirilmiş ve iç direnci yok. ` +
              'Akımı sınırlayan hiçbir şey olmadığı için devre çözülemez. Pile iç direnç ver ya da araya bir direnç ekle.'
            : `${list(labels)} yalnızca ideal kaynaklar ve kablolardan oluşan, hiç direnç içermeyen bir döngü kuruyor. ` +
              'Böyle bir döngüde gerilimler çelişir ya da akım belirsiz kalır; devre çözülemez. ' +
              'Kaynaklardan birine iç direnç ver ya da döngüye bir direnç ekle.',
      };
    case 'floating-pin': {
      const type = first ? ctx.type(first) : undefined;
      const owner = type ? `${firstLabel} ${DEVICE_GENITIVE[type]}` : firstLabel;
      const pin = type && d.pin !== undefined ? (PIN_NAMES[type][d.pin] ?? 'bir ucu') : 'bir ucu';
      return { title: 'Boşta uç', detail: `${owner} ${pin} hiçbir yere bağlı değil.` };
    }
    case 'floating-island':
      return {
        title: 'Toprağa bağlı olmayan parça',
        detail: `Bu devre parçası (${list(labels)}) toprağa bağlı değil; gerilimler kendi sıfır noktasına göre gösteriliyor. Akımlar bundan etkilenmez.`,
      };
    case 'ammeter-parallel': {
      const source = d.elementIds[1] && ctx.type(d.elementIds[1]) === 'acsource' ? 'AC kaynağının' : 'pilinin';
      return {
        title: 'Ampermetre paralel bağlanmış',
        detail:
          `${labels[0] ?? ''} ampermetresi doğrudan ${labels[1] ?? ''} ${source} iki ucuna bağlanmış. ` +
          'Ampermetre seri bağlanır; iç direnci çok küçük olduğu için paralel bağlanınca kısa devre olur.',
      };
    }
    case 'current-source-open':
      return {
        title: 'Akım kaynağının akacak yolu yok',
        detail: `${labels[0] ?? ''} akım kaynağının iki ucu arasında akımın dönebileceği bir yol yok (açık devre). Akım kaynağı akımını ancak kapalı bir devreye verebilir; bu yüzden şu an akım vermiyor.`,
      };
    case 'multimeter-parallel': {
      const other = d.elementIds[1];
      const type = other ? ctx.type(other) : undefined;
      return {
        title: 'Multimetre A kipinde paralel bağlanmış',
        detail:
          `${labels[0] ?? ''} multimetresi A kipinde ${labels[1] ?? ''}${type ? ` ${DEVICE_GENITIVE[type]}` : ''} iki ucuna bağlanmış. ` +
          'A kipinde multimetre ölçtüğü parçaya seri bağlanır; iç direnci çok küçük (0,1 Ω) olduğu için paralel bağlanınca o parçayı kısa devre eder.',
      };
    }
    case 'ground-return': {
      // Toprak sembolü kendi adıyla, topraklı cihaz "OSC1 osiloskobunun COM ucu" biçiminde.
      const names = d.elementIds.map((id) => {
        const type = ctx.type(id);
        return type && type !== 'ground' ? `${ctx.label(id)} ${DEVICE_GENITIVE[type]} COM ucu` : ctx.label(id);
      });
      const joined = names.length === 2 ? `${names[0]} ile ${names[1]}` : list(names);
      return {
        title: 'Akım toprak hattı üzerinden dönüyor',
        detail:
          `Akım toprak hattı üzerinden dönüyor: ${joined} binanın toprak hattıyla birbirine bağlıdır. ` +
          `Şemada aralarında kablo olmasa da toprak hattından ${formatSI(p.current ?? 0, 'A')} geçiyor.`,
      };
    }
    case 'short-circuit': {
      const r = p.internalResistance ?? 0;
      const ac = first !== undefined && ctx.type(first) === 'acsource';
      return {
        title: 'Kısa devre',
        detail:
          (ac
            ? `${firstLabel} AC kaynağından tepe değeri ${formatSI(p.current ?? 0, 'A')} olan bir akım çekiliyor. `
            : `${firstLabel} pilinden ${formatSI(p.current ?? 0, 'A')} akım çekiliyor. `) +
          (r > 0
            ? `Dış devrenin direnci ${ac ? 'kaynağın' : 'pilin'} iç direncinden (${formatSI(r, 'Ω', { trim: true })}) küçük. `
            : 'Dış devrenin direnci neredeyse sıfır. ') +
          (ac ? 'Gerçek bir kaynak bu durumda aşırı ısınır ya da sigortası atar.' : 'Gerçek bir pil bu durumda hızla ısınır ve boşalır.'),
      };
    }
    case 'led-burned': {
      const max = formatSI(p.maxCurrent ?? 0, 'A', { trim: true });
      return {
        title: 'LED yandı',
        detail:
          ((p.cause ?? 0) === 1
            ? `${firstLabel}: LED’den uzun süre ${formatSI(p.current ?? 0, 'A')} geçti ve ısınarak yandı (eklemi ${formatNumber(p.maxTemperature ?? 0, 0)} °C’yi aştı); sürekli en fazla ${max}’e dayanır. `
            : `${firstLabel}: LED’den ${formatSI(p.current ?? 0, 'A')} geçti ve hemen yandı: bu LED kısa bir darbede bile en fazla ` +
              `${formatSI(p.peakCurrent ?? 0, 'A', { trim: true })}’e, sürekli ${max}’e dayanabilir. `) +
          ledFix(first ? ctx.ledAdvice?.(first) : undefined, p.forwardVoltage ?? 0),
      };
    }
    case 'led-overcurrent': {
      const max = formatSI(p.maxCurrent ?? 0, 'A', { trim: true });
      const limit = p.maxTemperature ?? 0;
      const willBurn = (p.steadyTemperature ?? 0) > limit;
      return {
        title: 'LED aşırı akımda',
        detail:
          `${firstLabel}: LED’den ${formatSI(p.current ?? 0, 'A')} geçiyor; sürekli en fazla ${max}’e dayanır. ` +
          `LED ısınıyor (eklem ≈ ${formatNumber(p.temperature ?? 0, 0)} °C, en çok ${formatNumber(limit, 0)} °C): ` +
          (willBurn
            ? 'bu akımda kalırsa eklem sınırı aşar ve LED yanar. '
            : 'bu akımda yanmaz ama ışığı zayıflar ve ömrü kısalır (veri sayfası). ') +
          ledFix(first ? ctx.ledAdvice?.(first) : undefined, p.forwardVoltage ?? 0),
      };
    }
    case 'regulator-dropout': {
      const v = (x: number | undefined) => formatSI(x ?? 0, 'V', { digits: 3 });
      return {
        title: 'Regülatörün girişi yetmiyor',
        detail:
          `${firstLabel}: giriş ${v(p.input)}, çıkış ${v(p.output)}. Çıkışın ayarlanan değeri tutabilmesi için giriş, çıkışın en az ` +
          `${v(p.needed)} (bu akımda bırakma gerilimi) üstünde olmalı. Girişi yükselt ya da yük akımını azalt.`,
      };
    }
    case 'reverse-voltage': {
      const voltage = formatSI(p.voltage ?? 0, 'V', { trim: true });
      if (first !== undefined && ctx.type(first) === 'led') {
        return {
          title: 'LED’e ters gerilim',
          detail:
            `${firstLabel}: LED ters yönde ${voltage} görüyor; gerçek bir LED en fazla ` +
            `${formatSI(p.limit ?? 5, 'V', { trim: true })}’a dayanır ve bozulabilir. LED’i çevir ya da ters gerilimi azalt.`,
        };
      }
      if (first !== undefined && ctx.type(first) === 'schottky') {
        return {
          title: 'Schottky diyoda ters gerilim',
          detail:
            `${firstLabel}: 1N5819 ters yönde ${voltage} görüyor; veri sayfasına göre en fazla ` +
            `${formatSI(p.limit ?? 40, 'V', { trim: true })}’a (V_{RRM}) dayanır. Schottky diyotların ters gerilimi düşüktür: daha yüksek gerilimde 1N4001 ailesini kullan.`,
        };
      }
      return {
        title: 'Diyoda ters gerilim',
        detail:
          `${firstLabel}: 1N4001 ters yönde ${voltage} görüyor; veri sayfasına göre en fazla ` +
          `${formatSI(p.limit ?? 50, 'V', { trim: true })}’a (V_{RRM}) dayanır ve bozulabilir. Daha yüksek gerilimli bir diyot kullan ` +
          '(aynı ailede 1N4004: 400 V).',
      };
    }
    case 'resistor-overpower':
      if (first !== undefined && ctx.type(first) === 'speaker') {
        return {
          title: 'Hoparlör zorlanıyor',
          detail:
            `${firstLabel} hoparlörüne ortalama ${formatSI(p.power ?? 0, 'W')} veriliyor; anma gücü ${formatSI(p.rating ?? 5, 'W', { trim: true })}. ` +
            'Bobin ısınır, yalıtımı yanabilir; doğru akım zarı bir yana iter ve ses vermeden yalnızca ısıtır. Gerilimi düşür ya da seri bir direnç koy.',
        };
      }
      if (first !== undefined && ctx.type(first) === 'potentiometer') {
        return {
          title: 'Potansiyometre ısınıyor',
          detail:
            `${firstLabel} potansiyometresinin direnç izinin bir bölümünde ${formatSI(p.power ?? 0, 'W')} harcanıyor; o bölümün payına düşen sınır ` +
            `${formatSI(p.rating ?? 0, 'W')} (bütün iz en fazla 0,05 W). Küçük potansiyometreler akım sınırlamak için değil, gerilim ` +
            'bölmek için yapılır: aşırı ısınan karbon iz yanar. Büyük akım geçen yerlerde sabit bir direnç kullan.',
        };
      }
      return {
        title: 'Direnç ısınıyor',
        detail:
          `${firstLabel} direncinde ${formatSI(p.power ?? 0, 'W')} harcanıyor; direncin güç sınırı ` +
          `${String(p.rating ?? 0).replace('.', ',')} W. Gerçek direnç aşırı ısınır, rengi kararır ve bozulabilir. ` +
          'Güç sınırı daha büyük bir direnç seç ya da akımı azalt.',
      };
    case 'fuse-blown':
      return {
        title: 'Sigorta attı',
        detail:
          `${firstLabel} sigortasının teli eridi ve devreyi açtı: içinden ${formatSI(p.current ?? 0, 'A')} geçiyordu (anma akımı ` +
          `${formatSI(p.rating ?? 1, 'A', { trim: true })}). Sigorta kabloları ve parçaları aşırı akımdan korur; kısa devre ya da aşırı yük ` +
          'giderilmeden yenisini takmak onu da attırır. Arızayı giderip “Onar” ile yeni sigorta tak.',
      };
    case 'lamp-burned':
      return {
        title: 'Lamba yandı',
        detail:
          `${firstLabel} lambasının filamanı ${formatNumber(p.temperature ?? 3695, 0)} K’e ısındı ve tungstenin erime sıcaklığını (3695 K) aştı: tel ` +
          `koptu, lamba açık devre oldu. Lambanın anma gerilimi ${formatSI(p.ratedVoltage ?? 12, 'V', { trim: true })}; çok daha yüksek bir gerilim ` +
          'filamanı saniyeden kısa sürede eritir. Gerilimi düşür ya da daha yüksek gerilimli bir lamba seç.',
      };
    case 'motor-overload':
      return {
        title: 'Motor zorlanıyor',
        detail:
          `${firstLabel} motorunun sargısında ortalama ${formatSI(p.power ?? 0, 'W')} ısıya dönüşüyor; sürekli çalışmada en fazla ` +
          `${formatSI(p.limit ?? 0, 'W')} (anma akımı). Motor yükü kaldıramıyor ya da dönmesi engellenmiş: zıt EMK küçük olduğu için akım ` +
          'büyük. Gerçek motorun sargısı ısınır ve yalıtımı yanabilir. Yük torkunu azalt.',
      };
    case 'pin-overcurrent': {
      const pin = p.pin ?? 13;
      const type = first !== undefined ? ctx.type(first) : undefined;
      if (type && type in LOGIC_CHIPS) {
        return {
          title: 'Entegre çıkışı aşırı yükleniyor',
          detail:
            `${firstLabel}: ${PIN_NAMES[type][pin - 1] ?? `${pin}. bacak`} ${formatSI(p.current ?? 0, 'A')} veriyor; veri sayfasına göre bir çıkış en çok ` +
            `${formatSI(p.limit ?? 0.025, 'A', { trim: true })} verebilir. Çıkış gerilimi düşer ve entegre ısınır. LED’e seri ön direnç koy; büyük yükleri bir transistörle sür.`,
        };
      }
      return {
        title: 'Arduino pini aşırı yükleniyor',
        detail:
          `${firstLabel}: ${pin >= 14 ? `A${pin - 14}` : `D${pin}`} pininden ${formatSI(p.current ?? 0, 'A')} çekiliyor; ATmega328P'nin bir pini ` +
          `en fazla ${formatSI(p.limit ?? 0.04, 'A', { trim: true })} verebilir (önerilen 20 mA). Pin ve işlemci bozulabilir. LED'e seri direnç ` +
          'koy (5 V ve 20 mA için ≈ 220 Ω); motor, röle ya da lamba gibi büyük yükleri bir transistörle sür.',
      };
    }
    case 'logic-unpowered': {
      const type = first !== undefined ? ctx.type(first) : undefined;
      const chip = type && type in LOGIC_CHIPS ? LOGIC_CHIPS[type as LogicChipType] : null;
      const pins = chip ? ` (${chip.vcc}. bacak ${chip.names[chip.vcc - 1]}, ${chip.gnd}. bacak ${chip.names[chip.gnd - 1]})` : '';
      return {
        title: 'Entegre beslenmiyor',
        detail:
          `${firstLabel}: besleme bacakları${pins} bağlı değil ya da besleme ${formatSI(p.supply ?? 0, 'V', { digits: 3 })} (en az ` +
          `${formatSI(p.min ?? 0, 'V', { trim: true })} gerekir). Kapılar da beslemeyle çalışır: beslenmeyen entegrenin çıkışları sürülmez. ` +
          'VCC’yi artıya, GND’yi eksiye (toprağa) bağla.',
      };
    }
    case 'logic-supply-range':
      return {
        title: 'Besleme veri sayfasının aralığı dışında',
        detail:
          `${firstLabel} ${formatSI(p.supply ?? 0, 'V', { digits: 3 })} ile besleniyor; veri sayfasının önerdiği aralık ` +
          `${formatSI(p.min ?? 0, 'V', { trim: true })}–${formatSI(p.max ?? 0, 'V', { trim: true })}. Bu aralığın dışında eşikler ve gecikmeler garanti edilmez; ` +
          'mutlak en büyük değer aşılırsa entegre bozulur.',
      };
    case 'logic-input-floating': {
      const type = first !== undefined ? ctx.type(first) : undefined;
      const pin = type ? (PIN_NAMES[type][(p.pin ?? 1) - 1] ?? `${p.pin}. bacak`) : `${p.pin}. bacak`;
      return {
        title: 'CMOS giriş boşta: durumu belirsiz',
        detail:
          `${firstLabel}: ${pin} hiçbir yere bağlı değil ya da onu süren bir şey yok (ör. açık bir anahtar). CMOS girişi neredeyse hiç akım çekmez: ` +
          'boştaki giriş gürültüyle 0 ile 1 arasında gidip gelebilir. Girişi bir dirençle (ör. 10 kΩ) GND’ye (aşağı çekme) ya da VCC’ye (yukarı çekme) bağla. ' +
          'Simülasyon boştaki girişi 0 V sayar. (74LS girişi boşta 1 okunur.)',
      };
    }
    case 'logic-input-undefined': {
      const type = first !== undefined ? ctx.type(first) : undefined;
      const pin = type ? (PIN_NAMES[type][(p.pin ?? 1) - 1] ?? `${p.pin}. bacak`) : `${p.pin}. bacak`;
      return {
        title: 'Giriş gerilimi belirsiz bölgede',
        detail:
          `${firstLabel}: ${pin} ${formatSI(p.voltage ?? 0, 'V', { digits: 3 })}. Veri sayfasına göre bu beslemede 0 için en çok V_{IL} = ` +
          `${formatSI(p.vil ?? 0, 'V', { digits: 3 })}, 1 için en az V_{IH} = ${formatSI(p.vih ?? 0, 'V', { digits: 3 })} gerekir; arası belirsizdir ` +
          '(gerçek entegre ikisinden birini okur, hangisi olduğu garanti edilmez). Girişi sürenin gerilimini ya da bölücüyü değiştir.',
      };
    }
    case 'ic-burned':
      return {
        title: 'Entegre yandı',
        detail:
          `${firstLabel}: besleme ${formatSI(p.supply ?? 0, 'V', { digits: 3 })} oldu; veri sayfasına göre mutlak en büyük besleme ` +
          `${formatSI(p.limit ?? 7, 'V', { trim: true })}. Entegrenin içi bozuldu, çıkışları sürülmüyor. Beslemeyi düşür ve “Onar” ile yenisini tak.`,
      };
    case 'segment-burned': {
      const name = SEG7_PINS[p.segment ?? 0] ?? 'a';
      return {
        title: 'Gösterge segmenti yandı',
        detail:
          `${firstLabel}: ${name} segmentinden ${formatSI(p.current ?? 0, 'A')} geçti; SC56-11EWA’nın bir segmenti en çok ` +
          `${formatSI(p.maxCurrent ?? 0.03, 'A', { trim: true })} sürekli akıma dayanır. Segmente seri ön direnç koy: R = (V − 1,9 V) / I ` +
          '(5 V ve 10 mA için ≈ 330 Ω). Arızayı giderip “Onar” ile yenile.',
      };
    }
    case 'inductor-spike':
      if (first !== undefined && ctx.type(first) === 'motor') {
        return {
          title: 'Motorun akımı aniden kesildi',
          detail:
            `Motorun akımı aniden kesildi: yüksek gerilim sıçraması (Lenz yasası). ${firstLabel} motorunun uçlarında ` +
            `${formatSI(p.voltage ?? 0, 'V')} görüldü. Sargının manyetik enerjisi bir anda kaybolamaz: akımın yolu açılınca sargının ` +
            'küçük kapasitesine boşalır. Gerçekte anahtarda ve fırçalarda kıvılcım oluşur; motoru süren transistör bozulabilir. ' +
            'Motora ters paralel bir diyot (serbest geçiş diyodu: katodu + uca) bağla.',
        };
      }
      if (first !== undefined && ctx.type(first) === 'relay') {
        return {
          title: 'Röle sargısının akımı aniden kesildi',
          detail:
            `Röle sargısının akımı aniden kesildi: yüksek gerilim sıçraması (Lenz yasası). ${firstLabel} rölesinin sargısında ` +
            `${formatSI(p.voltage ?? 0, 'V')} görüldü. Sargının manyetik alanındaki enerji bir anda kaybolamaz: akımın yolu açılınca ` +
            'sargının küçük kapasitesine boşalır. Gerçekte bu gerilim sargıyı süren transistörü bozar ya da anahtarda kıvılcım çıkarır. ' +
            'Sargıya ters paralel bir diyot (serbest geçiş diyodu: katodu + tarafa) bağla; sıçrama bir diyot gerilimiyle sınırlanır.',
        };
      }
      if (first !== undefined && ctx.type(first) === 'transformer') {
        return {
          title: 'Transformatörün akımı aniden kesildi',
          detail:
            `Transformatörün akımı aniden kesildi: yüksek gerilim sıçraması (Lenz yasası). ${firstLabel} transformatörünün sargılarında ` +
            `${formatSI(p.voltage ?? 0, 'V')} görüldü. Çekirdekteki manyetik akı bir anda kaybolamaz: akımın yolu açılınca ` +
            'depolanan enerji sargıların küçük kapasitesine ve ikincildeki yüke boşalır. Gerçekte anahtarın kontaklarında kıvılcım ' +
            'oluşur. Birincile ters paralel bir diyot ya da ikincile bir yük bu sıçramayı sınırlar.',
        };
      }
      return {
        title: 'Bobin akımı aniden kesildi',
        detail:
          `Bobin akımı aniden kesildi: yüksek gerilim sıçraması (Lenz yasası). ${firstLabel} bobininin uçlarında ` +
          `${formatSI(p.voltage ?? 0, 'V')} görüldü. Bobin akımının değişmesine karşı koyar (v = L·di/dt): akımın yolu ` +
          'açılınca depoladığı ½LI² enerjisi sargının küçük kapasitesine boşalır. Gerçekte anahtarın kontaklarında kıvılcım ' +
          '(ark) oluşur. Bobine ters paralel bir diyot (serbest geçiş diyodu) bağlarsan sıçrama bir diyot gerilimiyle sınırlanır.',
      };
    case 'capacitor-reverse':
      return {
        title: 'Elektrolitik kondansatöre ters gerilim',
        detail:
          `${firstLabel}: elektrolitik kondansatör ters yönde ${formatSI(p.voltage ?? 0, 'V', { trim: true })} görüyor; üretici en fazla ` +
          `${formatSI(p.limit ?? 1, 'V', { trim: true })}’a izin verir. Kondansatör ısınır, gaz yapar ve bozulabilir. + ucunu yüksek ` +
          'gerilim tarafına çevir ya da seramik/film (kutupsuz) kondansatör kullan.',
      };
    case 'nr-failed':
      return {
        title: 'Çözüm yakınsamadı',
        detail:
          'Newton-Raphson yöntemi en küçük zaman adımında (1 ns) da yakınsamadı. ' +
          (labels.length > 0 ? `Sorun çıkaran bileşenler: ${list(labels)}. ` : '') +
          'Bu bileşenlerin bağlantılarını ve değerlerini kontrol et.',
      };
    case 'singular-matrix':
      return {
        title: 'Devre denklemleri çözülemedi',
        detail:
          'Denklem sisteminin matrisi tekil çıktı (sıfır pivot). Genellikle şu durumlarda olur: ideal kaynaklar birbirine ' +
          'doğrudan bağlanmıştır, ya da çok küçük ve çok büyük değerler (ör. 1 nΩ ile 1 GΩ) aynı devrede kullanılmıştır. ' +
          (labels.length > 0 ? `İlgili bileşenler: ${list(labels)}.` : ''),
      };
  }
}

const DEVICE_DESCRIPTIONS: Record<DeviceType, string> = {
  battery: 'Uçları arasında sabit bir gerilim tutan doğru akım kaynağı; iç direnci ayarlanabilir.',
  acsource:
    'Yönü zamanla değişen gerilim üreten alternatif akım kaynağı: sinüs, kare ya da üçgen dalga; tepe gerilimi ve frekansı ayarlanır.',
  funcgen:
    'Laboratuvardaki fonksiyon üreteci (GFG-8015G benzeri): sinüs, kare, üçgen; 0,2 Hz – 2 MHz, genlik, DC offset, simetri, −20 dB, 50 Ω çıkış, TTL darbe çıkışı. COM ucu şebeke toprağına bağlıdır.',
  dcsupply:
    'İki çıkışlı laboratuvar DC güç kaynağı: her çıkışın gerilimi (0–30 V) ve akım sınırı ayarlanır; çıkışlar topraktan yalıtılmıştır, seri bağlanabilir.',
  ground: 'Devrenin 0 V referans noktası. İsteğe bağlıdır: yoksa her devre parçası için otomatik bir sıfır noktası seçilir.',
  resistor: 'Üzerinden geçen akımla orantılı bir gerilim düşümü oluşturur: V = I · R.',
  capacitor: 'Yük depolar; bir direnç üzerinden zamanla dolar ya da boşalır.',
  inductor:
    'Akımı manyetik alanında enerji olarak depolar ve akımın değişmesine karşı koyar: v = L · di/dt (Faraday ve Lenz yasaları). Sargısının küçük bir direnci vardır.',
  transformer:
    'Aynı çekirdeğe sarılı iki bobin: birincildeki değişen akım, ikincilde sarım oranıyla orantılı bir gerilim indükler (Faraday). Doğru akımı geçirmez; iki taraf arasında iletken yol yoktur (galvanik yalıtım).',
  diode: 'Akımı yalnızca bir yönde, anottan katoda geçirir; ileri yönde yaklaşık 0,6 V düşürür. Föydeki 1N4001 olarak gelir.',
  zener: 'Ters yönde, kırılma (zener) geriliminde iletime geçen diyot; gerilimi sınırlamak ve kırpmak için kullanılır.',
  led: 'Işık yayan diyot; fazla akım geçerse yanar, bu yüzden seri bir ön direnç gerekir.',
  npn: 'Küçük bir baz akımıyla büyük kollektör akımını kontrol eder (IC = β · IB); yükselteç ve anahtar olarak kullanılır. Föydeki BC107 olarak gelir.',
  pnp: 'NPN’in ters kutuplusu: akım emetörden girer, kollektörden çıkar; baz emetörden düşük gerilimde olunca iletir.',
  njfet: 'Drain akımını kapı-kaynak gerilimi (VGS) kontrol eder; kapı neredeyse akım çekmez. VGS = 0’da en büyük akım (IDSS) akar. Föydeki BF245A olarak gelir.',
  pjfet: 'N kanallı JFET’in ters kutuplusu: kapıya pozitif gerilim verildikçe akım azalır.',
  nmos: 'Kapısı yalıtılmış alan etkili transistör; VGS eşik gerilimini (VT) aşınca iletime geçer. Anahtar ve yükselteç olarak kullanılır. Föydeki IRF510 olarak gelir.',
  pmos: 'P kanallı MOSFET: kapı kaynaktan yeterince düşük olunca (VGS < VT < 0) iletime geçer.',
  switch: 'Devreyi açar ya da kapatır; simülasyon sırasında üzerine tıklayarak değiştirilir.',
  potentiometer:
    'Ayarlı direnç: üç ucu vardır, orta uç (sürgü) direnç üzerinde kayar. 1. uç ile 3. uç arasındaki direnç sabittir; sürgü onu ikiye böler. Uçlarına gerilim verilince sürgüden ayarlanabilir bir gerilim alınır (gerilim bölücü). Simülasyon sırasında kaydırıcıyla çevrilir.',
  ldr:
    'Işığa duyarlı direnç (kadmiyum sülfür): ışık arttıkça direnci azalır. Karanlıkta ≈ 1 MΩ, oda ışığında birkaç kΩ, güneş altında yüz ohm mertebesindedir. Aydınlık simülasyon sırasında kaydırıcıyla değiştirilir.',
  ntc:
    'Sıcaklığa duyarlı direnç (negatif sıcaklık katsayılı): sıcaklık arttıkça direnci üstel olarak azalır; 25 °C’ta 10 kΩ, 100 °C’ta ≈ 680 Ω. Sıcaklık simülasyon sırasında kaydırıcıyla değiştirilir.',
  arduino:
    'ATmega328P işlemcili geliştirme kartı. Seçtiğin örnek program işlemcide komut komut çalışır (16 MHz): dijital pinler 0 ya da 5 V verir (digitalWrite) ya da gerilimi okur (digitalRead); A0–A5 girişleri 0–5 V’u 0–1023 arası bir sayıya çevirir (analogRead); ~ işaretli pinler (D3, D5, D6, D9, D10, D11) PWM kare dalgası verir (analogWrite). Kart USB’den 5 V ile beslenir; 5V ve 3V3 uçları devreyi besleyebilir. GND, devrenin ortak ucudur.',
  timer555:
    'İki karşılaştırıcı ve bir flip-flop: TRIG 1/3·V_CC’nin altına inince çıkış yüksek olur, THRES 2/3·V_CC’yi geçince düşük olur ve DISCH ucu toprağa bağlanır. Bir kondansatör ve dirençlerle kare dalga üreteci (astabil) ya da süre ölçen zamanlayıcı (monostabil) kurulur.',
  opamp:
    'Çok yüksek kazançlı fark yükselteci (741): çıkış, iki girişin farkının ≈ 200 000 katıdır ve besleme gerilimleriyle sınırlıdır. Çıkıştan eviren girişe geri besleme verilince kazancı yalnızca dirençlere bağlı bir yükselteç olur; geri beslemesiz bir karşılaştırıcıdır. V+ ve V− uçları beslenmelidir.',
  speaker:
    'Elektrik akımını sese çevirir: mıknatısın alanındaki bobinden geçen değişen akım bobini ve ona bağlı zarı (koniyi) titreştirir (F = B·I·L). Sesi tarayıcıda gerçekten duyarsın. Doğru akım ses vermez, yalnızca bobini ısıtır.',
  buzzer:
    'İçinde osilatör olan sesli uyarıcı: doğru gerilim verilince kendiliğinden 2,4 kHz’lik bir ses çıkarır. Kutupludur (+ uç solda); ters bağlanınca çalışmaz. Sesi tarayıcıda gerçekten duyarsın.',
  fuse:
    'İnce bir tel: içinden geçen akım onu ısıtır, akım çok büyürse tel erir ve devreyi açar. Kısa devrede kabloların ısınıp yangın çıkarmasını önler. Atan sigorta Onar ile yenisiyle değiştirilir.',
  lamp:
    'Tungsten telden (filaman) akım geçince tel ≈ 2500 K’e ısınır ve ışık verir. Metallerin direnci sıcaklıkla arttığı için soğuk filamanın direnci sıcağının ≈ 13’te biridir: lamba yakıldığı an çok büyük bir akım çeker. Gerilimi fazla gelirse filaman erir.',
  motor:
    'Elektrik enerjisini dönme hareketine çevirir: mıknatısın alanındaki akım taşıyan sargıya kuvvet etkir (F = I·L·B). Dönen sargıda hızla orantılı bir zıt EMK indüklenir (Lenz) ve akımı sınırlar; bu yüzden motor dururken çok, boşta dönerken az akım çeker. Dışarıdan çevrilince jeneratör olur.',
  relay:
    'Elektromıknatısla çalışan anahtar: sargısından yeterli akım geçince demir paleti çeker ve kontağı değiştirir (C, NK’dan ayrılıp NA’ya değer). Küçük bir akımla, sargıdan yalıtılmış başka bir devreyi açıp kapatır.',
  voltmeter: 'İki nokta arasındaki gerilimi ölçer; ölçülen parçaya paralel bağlanır.',
  schottky:
    'Metal-yarı iletken eklemli diyot: ileri gerilimi silisyum diyottan küçüktür (1N5819’da 0,1 A’de en çok 0,34 V) ve çok hızlı anahtarlanır; ters sızıntı akımı büyük, ters gerilimi düşüktür (40 V). Katot çizgisi S biçimlidir.',
  bridge:
    'Dört diyot tek pakette (tam dalga köprü doğrultmaç): iki ~ ucuna AC gerilim verilir, + ve − uçlarından tek yönlü (doğrultulmuş) gerilim alınır. Her yarım periyotta iki diyot iletir; çıkış, girişin tepesinden iki diyot gerilimi kadar düşük olur.',
  spdt:
    'Çift yollu (SPDT) anahtar: ortak uç C, A ya da B ile birleşir; öbür uç açıkta kalır. Bir lambayı iki yerden yakıp söndürmek ya da bir sinyali iki yoldan birine vermek için kullanılır. Simülasyon sırasında şemada ya da 3B tezgâhta tıklanınca konum değişir.',
  pushbutton:
    'Yalnızca basılı tutulurken kontağı değişen düğme: normalde açık olanı basılınca kapanır, normalde kapalı olanı açılır; bırakınca eski hâline döner. Şemada, 3B tezgâhta ya da kartta basılı tutulur.',
  currentsource:
    'Uçlarındaki gerilim ne olursa olsun sabit bir akım veren ideal kaynak. Akım ok yönünde 2. uçtan dış devreye çıkar, 1. uçtan geri girer; uçlarındaki gerilimi dış devre belirler (dirençte V = I · R).',
  multimeter:
    'El multimetresi: kipine göre doğru ya da alternatif gerilim (V ⎓, V ∿), akım (A) ya da direnç (Ω) ölçer. V kiplerinde ölçülen parçaya paralel (iç direnç 10 MΩ), A kipinde seri (iç direnç 0,1 Ω) bağlanır; Ω yalnızca simülasyon durmuşken (güç kapalı) ölçer.',
  ammeter: 'İçinden geçen akımı ölçer; devreye seri bağlanır.',
  tank:
    'Su seviyesi probları olan hazne (baraj). Su bir proba ulaşınca o prob ile dipteki ortak prob arasında suyun direnci oluşur ve akımı sudaki iyonlar taşır; elektrotlarda ≈ 1,5–2 V elektrolize harcanır. Kuru prob açık devredir. Seviye elle ya da Doldur / Boşalt ile zamanla değişir.',
  oscilloscope:
    'Gerilimin zamanla nasıl değiştiğini çizer; iki kanal (A, B) ortak uca göre, DC/AC/GND kuplaj, ADD, INV ve X-Y. Girişi 1 MΩ, COM ucu şebeke toprağına bağlıdır.',
  reg7805:
    'Sabit 5 V çıkış veren doğrusal regülatör (7805): girişi çıkışın en az ≈ 2 V üstünde olduğu sürece çıkış 5 V’ta kalır, aradaki gerilim farkı ısı olarak harcanır. GND ucu toprağa bağlanır.',
  lm317:
    'Ayarlı doğrusal regülatör (LM317): çıkışı ADJ ucunun 1,25 V üstünde tutar. Çıkış ile ADJ arasına R1, ADJ ile toprak arasına R2 bağlanınca Vout = 1,25 V · (1 + R2 / R1). Giriş, çıkışın en az ≈ 1,5–2 V üstünde olmalı.',
  opto:
    'Bir LED ile bir fototransistör aynı kılıfta: LED’den akım geçince yanar, ışığı fototransistörü iletime sokar. İki taraf arasında elektriksel bağ yoktur (yalıtım); çıkış akımı yaklaşık CTR · IF, CTR akım aktarım oranıdır.',
  scr:
    'Kapıdan küçük bir akımla tetiklenen diyot (SCR): tetiklenince anottan katoda iletir ve kapı akımı kesilse de iletimde kalır; anot akımı tutma akımının altına inince keser. Mandal gibi davranır.',
  ic7400:
    'Dört iki girişli NAND (VE DEĞİL) kapısı tek kılıfta (DIP-14): çıkış yalnızca iki giriş de 1 iken 0’dır. NAND “evrensel” kapıdır: DEĞİL, VE, VEYA hepsi NAND’larla kurulabilir. 14. bacak VCC, 7. bacak GND: entegre beslenmeden çalışmaz. Model: 74HC (CMOS, 2–6 V) ya da 74LS (TTL, 5 V).',
  ic7402:
    'Dört iki girişli NOR (VEYA DEĞİL) kapısı (DIP-14): çıkış yalnızca iki giriş de 0 iken 1’dir. Bacak sırası öbür kapılardan farklıdır: her kapıda önce çıkış (1Y), sonra girişler. 14. bacak VCC, 7. bacak GND.',
  ic7404:
    'Altı DEĞİL kapısı (evirici, DIP-14): çıkış girişin tersidir. 14. bacak VCC, 7. bacak GND.',
  ic7408:
    'Dört iki girişli VE kapısı (DIP-14): çıkış yalnızca iki giriş de 1 iken 1’dir. 14. bacak VCC, 7. bacak GND.',
  ic7432:
    'Dört iki girişli VEYA kapısı (DIP-14): girişlerden en az biri 1 iken çıkış 1’dir. 14. bacak VCC, 7. bacak GND.',
  ic7486:
    'Dört iki girişli ÖZEL VEYA (XOR) kapısı (DIP-14): girişler farklıyken çıkış 1’dir. İkili toplamada toplam basamağını verir. 14. bacak VCC, 7. bacak GND.',
  ic7474:
    'İki D flip-flop (DIP-14): saatin (CLK) yükselen kenarında D’deki seviyeyi Q’ya alır ve bir sonraki kenara kadar saklar; Q̅ her zaman Q’nun tersidir. P̅R̅E̅ (ön kurma) Q’yu 1, C̅L̅R̅ (silme) 0 yapar: ikisi de etkin düşük ve saatten bağımsızdır, kullanılmıyorsa 1’e bağlanır.',
  cd4017:
    'CMOS onluk sayıcı (DIP-16, 3–18 V): CLK’ın her yükselen kenarında Q0…Q9 çıkışlarından sıradakini 1 yapar (bir anda yalnızca biri 1). RST 1 iken sayaç 0’da durur; INH (13. bacak, CLOCK INHIBIT; bazı veri sayfalarında etkin düşük CLOCK ENABLE) 1 iken sayma durur. CO (elde) 0–4’te 1, 5–9’da 0: sonraki sayıcıyı sürer.',
  cd4511:
    'CMOS BCD → 7 segment kod çözücü (DIP-16, 3–18 V): A (en düşük basamak) … D girişlerindeki ikili kodu (0–9) ortak katotlu göstergenin a…g segmentlerine çevirir; çıkışlar segmentlere akım verir (her biri ön dirençle). L̅T̅ = 0 bütün segmentleri yakar (lamba testi), B̅L̅ = 0 karartır, LE = 1 son kodu tutar (mandal). 9’dan büyük kodda gösterge söner.',
  seg7:
    'Ortak katotlu 7 segment gösterge: her segment (a…g ve nokta DP) ayrı bir LED, katotları ortak. Segmenti yakmak için anoduna ön dirençle akım ver (10 mA’de ≈ 1,9 V); bir segmentten 30 mA’den fazla geçerse yanar.',
};

/** Özellik penceresindeki alan adları (tür + özellik anahtarı). */
function fieldLabel(type: DeviceType, key: string): string {
  if ((type === 'voltmeter' || type === 'ammeter') && key === 'resistance') return 'İç direnç';
  if (type === 'voltmeter' && key === 'ideal') return 'İdeal voltmetre (iç direnç ∞)';
  if (type === 'ammeter' && key === 'ideal') return 'İdeal ampermetre (iç direnç 0 Ω)';
  if (type === 'funcgen' && key === 'amplitude') return 'Genlik (tepe-tepe, açık devre)';
  if (type === 'funcgen' && key === 'offset') return 'DC offset (açık devre)';
  if (type === 'tank' && key === 'mode') return 'Su akışı';
  if (type === 'relay' && key === 'inductance') return 'Sargı endüktansı (palet açıkken)';
  if (type === 'potentiometer' && key === 'resistance') return 'Toplam direnç (1–3 arası)';
  if (type === 'potentiometer' && key === 'position') return 'Sürgünün konumu (1. uçtan)';
  if (type === 'ldr' && key === 'illuminance') return 'Aydınlık (lüks)';
  if (type === 'ldr' && key === 'lightResistance') return '10 lüksteki direnç';
  if (type === 'ldr' && key === 'gamma') return 'γ (log R₁₀ / R₁₀₀)';
  if (type === 'ntc' && key === 'temperature') return 'Ortam sıcaklığı (°C)';
  if (type === 'ntc' && key === 'resistance25') return '25 °C’taki direnç';
  if (type === 'lamp' && key === 'ratedVoltage') return 'Anma gerilimi';
  if (type === 'fuse' && key === 'rating') return 'Anma akımı';
  if (type === 'lamp' && key === 'ratedPower') return 'Anma gücü';
  if (type === 'motor') {
    const motor: Record<string, string> = {
      loadTorque: 'Yük torku (mN·m)',
      armatureResistance: 'Sargı direnci',
      armatureInductance: 'Sargı endüktansı',
      torqueConstant: 'Tork sabiti k (mN·m/A)',
      inertia: 'Rotor ataleti J (g·cm²)',
      frictionTorque: 'Sürtünme torku (mN·m)',
    };
    if (motor[key]) return motor[key];
  }
  const labels: Record<string, string> = {
    model: 'Model',
    mode: 'Ölçüm kipi',
    duty: 'Simetri (DUTY)',
    attenuate: '−20 dB zayıflatıcı (çıkış 10’da 1)',
    earthed: 'COM şebeke toprağına bağlı (gerçek cihazdaki gibi)',
    input: 'Giriş',
    voltage1: '1. çıkış gerilimi',
    currentLimit1: '1. çıkış akım sınırı',
    voltage2: '2. çıkış gerilimi',
    currentLimit2: '2. çıkış akım sınırı',
    beta: 'Akım kazancı β (hFE)',
    idss: 'Doyma akımı IDSS (VGS = 0)',
    pinchOff: 'Kısılma gerilimi VP',
    threshold: 'Eşik gerilimi VT',
    k: 'İletkenlik katsayısı k',
    zenerVoltage: 'Zener gerilimi (20 mA’de)',
    level: 'Su seviyesi (başlangıç)',
    fillTime: 'Dolma süresi (boştan doluya)',
    waterResistance: 'Su direnci (iki ıslak prob arası)',
    waveform: 'Dalga biçimi',
    amplitude: 'Tepe gerilimi',
    frequency: 'Frekans',
    offset: 'DC kayma',
    voltage: 'Gerilim',
    internalResistance: 'İç direnç',
    current: 'Akım',
    contact: 'Tür',
    rank: 'CTR sınıfı',
    to: 'Konum',
    resistance: 'Direnç',
    capacitance: 'Kapasite',
    inductance: 'Endüktans',
    dcResistance: 'Sargı direnci (DC)',
    coilResistance: 'Sargı direnci',
    pullInVoltage: 'Çekme gerilimi',
    dropOutVoltage: 'Bırakma gerilimi',
    turnsRatio: 'Sarım oranı N₁ / N₂',
    primaryInductance: 'Birincil endüktansı L₁',
    coupling: 'Kuplaj katsayısı k',
    primaryResistance: 'Birincil sargı direnci',
    secondaryResistance: 'İkincil sargı direnci',
    initialVoltage: 'Başlangıç gerilimi',
    powerRating: 'Güç sınırı',
    kind: 'Tür',
    color: 'Renk',
    program: 'Program',
    closed: 'Anahtar kapalı (akım geçirir)',
  };
  return labels[key] ?? key;
}

/** Seçmeli özelliklerin seçenek adları. */
const OPTION_LABELS: Record<string, Record<string, string>> = {
  color: { red: 'Kırmızı', yellow: 'Sarı', green: 'Yeşil', blue: 'Mavi' },
  powerRating: { '0.125': '1/8 W (0,125 W)', '0.25': '1/4 W (0,25 W)', '0.5': '1/2 W (0,5 W)', '1': '1 W', '2': '2 W', '5': '5 W' },
  kind: { electrolytic: 'Elektrolitik (kutuplu, +)', film: 'Seramik / film (kutupsuz)' },
  contact: { no: 'Normalde açık', nc: 'Normalde kapalı' },
  to: { a: 'C → A', b: 'C → B' },
  rank: { A: 'A (%80–160; modelde %120)', B: 'B (%130–260; modelde %195)', C: 'C (%200–400; modelde %300)', D: 'D (%300–600; modelde %450)' },
  waveform: { sine: 'Sinüs', square: 'Kare', triangle: 'Üçgen' },
  mode: { dc: 'DC (ortalama)', ac: 'AC (etkin değer)', a: 'Akım (A)', ohm: 'Direnç (Ω)', stop: 'Dur', fill: 'Doldur', drain: 'Boşalt' },
  input: { real: '1 MΩ ‖ 25 pF (gerçek)', ideal: 'İdeal (akım çekmez)' },
  program: {
    blink: 'Yanıp sönen LED (Blink)',
    dugme: 'Düğmeyle LED',
    sayac: 'Düğme sayacı (Seri ekran)',
    'trafik-isigi': 'Trafik ışığı',
    fade: 'Nefes alan LED (PWM)',
    potansiyometre: 'Potansiyometreyle parlaklık',
    'gece-lambasi': 'Gece lambası (LDR)',
    termometre: 'Termometre (NTC)',
    'pwm-filtre': 'PWM’den doğru gerilim',
    melodi: 'Melodi (tone)',
    role: 'Röleyle lamba',
  },
  model: {
    genel: 'Genel (basit)',
    LM317T: 'LM317T · 1,5 A',
    BC547B: 'BC547B (basit)',
    '2N5457': '2N5457 (basit)',
    '2N7000': '2N7000 (basit)',
  },
};

function optionLabel(key: string, option: string): string {
  return OPTION_LABELS[key]?.[option] ?? option;
}

export interface ExampleTexts {
  readonly title: string;
  /** Devrenin kurulumu: parçalar, değerler, ölçü aletlerinin yeri ve ne yapılacağı. */
  readonly description: string;
  /**
   * Devrenin ne işe yaradığı, dayandığı fizik yasası ve simülasyonda görülen sayılar. Föy deneylerinin
   * kartlarında yok: yerini amaç, teorik bilgi ve föydeki soruların cevapları aldı (i18n/foy.ts).
   */
  readonly purpose?: string;
  /** Günlük hayatta nerelerde kullanıldığı. */
  readonly everyday: string;
}

/**
 * Hazır arıza senaryoları (B2, Örnekler → Arıza bul): başlık, kartın üstündeki deney, belirti ve
 * "Arıza bulundu" açıklaması. Sayılar simülatörde ölçüldü (multimetre 10 MΩ; tests/ariza.test.ts).
 */
export interface FaultScenarioTexts {
  readonly title: string;
  /** Kartta "Arıza bul · …" (föydeki deney). */
  readonly experiment: string;
  readonly symptom: string;
  readonly found: { readonly title: string; readonly text: string; readonly decisive: string };
}

const FAULT_SCENARIO_TEXTS: Record<FaultScenarioId, FaultScenarioTexts> = {
  'ariza-led': {
    title: 'LED yanmıyor',
    experiment: 'Temel devre',
    symptom: 'LED ışık vermiyor, A1 akım göstermiyor.',
    found: {
      title: 'LED1 yanmıştı',
      text: 'Yanmış LED’in içi açık devredir: akım geçmez, R1’in üstüne gerilim düşmez ve pilin bütün gerilimi LED’in uçlarında kalır.',
      decisive: 'LED1’in anodu topraktan 5,00 V yukarıda (sağlam devrede 1,78 V); R1’in iki ucu arası 0 V (sağlamda 3,2 V): devreden akım geçmiyor, gerilim LED’de kalıyor.',
    },
  },
  'ariza-diyot': {
    title: 'Diyot akım geçirmiyor',
    experiment: 'Deney 1',
    symptom: 'A1 neredeyse sıfır gösteriyor; diyodun iletmesi gerekirdi.',
    found: {
      title: 'D1 ters takılmıştı',
      text: 'Katot beslemeye bakıyordu: ters kutuplanan diyot iletmez. Akım yalnızca diyodun sızıntısından geçer (µA’ın altında); besleme geriliminin hepsi diyodun üstüne düşer.',
      decisive: 'Diyodun iki ucu arası 5,00 V (sağlam devrede 0,56 V); R1’in uçlarındaki V1 0,1 mV okuyor (sağlamda 4,44 V): akım yok, gerilim diyotta kalıyor.',
    },
  },
  'ariza-dogrultucu': {
    title: 'Köprü yarım dalga veriyor',
    experiment: 'Deney 2',
    symptom: 'Osiloskopta çıkışın tepeleri iki kat seyrek: köprü doğrultmaç yarım dalga doğrultucu gibi çalışıyor.',
    found: {
      title: 'D2’nin anot bacağı temas etmiyordu',
      text: 'Köprünün D2’li kolu iletmez: girişin bir yarısında R_{L}’den akım geçmez, çıkış yarım dalgaya döner. R_{L}’deki ortalama gerilim 2,62 V yerine 1,43 V (V ⎓).',
      decisive: 'D2’nin anot bacağı −0,63 V ⎓ okurken bağlı olduğu düğüm 0 V: aynı noktada iki farklı gerilim, bağlantının orada koptuğunu gösterir.',
    },
  },
  'ariza-jfet': {
    title: 'JFET’ten akım geçmiyor',
    experiment: 'Deney 5',
    symptom: 'A1 neredeyse sıfır gösteriyor; V_{GS} = 0 V’ta I_{D} yaklaşık 4,1 mA olmalıydı.',
    found: {
      title: 'J1’in source bacağı temas etmiyordu',
      text: 'Drain akımının dönüş yolu kopuk: akım J1’den toprağa ulaşamaz. A1 yalnızca µA’ın altında bir sızıntı gösterir; R_{D}’den akım geçmediği için V1 10,0 V okumaya devam eder, bu yüzden V_{DS} doğru görünür.',
      decisive: 'J1’in source bacağı topraktan 1,73 V yukarıda, bağlı olduğu toprak düğümü 0 V. Kapı 0 V’ta olduğundan V_{GS} ≈ −1,73 V, yani kısılma geriliminde (V_{P} = −1,74 V): kanal kapanır.',
    },
  },
  'ariza-bjt': {
    title: 'Yükselteçte çıkış yok',
    experiment: 'Deney 7',
    symptom: 'Osiloskobun B kanalında sinyal yok.',
    found: {
      title: 'RC’nin kollektör tarafındaki bacağı temas etmiyordu',
      text: 'RC kopukken kollektöre besleme akımı gelemez; Q1 doyuma girer ve kollektör 6,3 mV’ta kalır (sağlam devrede 6,05 V), çıkışta sinyal oluşmaz. Baz 0,60 V’ta (sağlam devrede 0,68 V).',
      decisive: 'RC’nin ucunda 12,00 V, hemen yanındaki kollektör düğümünde 6,3 mV. Aynı kabloda iki farklı gerilim, bağlantının tam arada koptuğunu gösterir.',
    },
  },
};

/** Şemada kaçınılmaz bir kablo kesişmesi olan örneklerde açıklamanın sonuna eklenir. */
const CROSSING = 'Dolu nokta olmayan kablo kesişmeleri bağlı değildir.';

const EXAMPLES: Record<ExampleId, ExampleTexts> = {
  'ard-blink': {
    title: 'Arduino: yanıp sönen LED',
    description:
      'Arduino Uno’nun D13 pini 220 Ω’luk dirençle kırmızı bir LED’i sürüyor; LED’in katodu dijital pinlerin yanındaki GND’ye bağlı. Kartın “Yanıp sönen LED (Blink)” programı çalışıyor: Oynat’a bas, kodu Arduino panelinde gör.',
    purpose:
      'Bir mikrodenetleyicinin en temel işi: digitalWrite(13, HIGH) pini 5 V’a, LOW 0 V’a bağlar; delay(500) işlemciyi yarım saniye bekletir. Pin, ≈ 25 Ω’luk iç direnciyle bir gerilim kaynağı gibidir: LED yanarken akım (5 V − 1,8 V) / (220 Ω + 25 Ω) ≈ 13 mA. Kartın üstündeki L LED’i de D13’ü izler. Program işlemcide gerçek zamanlamayla çalışır: kenarlar 1 s arayla gelir.',
    everyday:
      'Cihazlardaki durum ışıkları, bisiklet arka lambaları, uyarı flaşörleri: hepsinde bir zamanlayıcı ya da küçük bir mikrodenetleyici bir LED’i belirli aralıklarla açıp kapatır.',
  },
  'ard-dugme': {
    title: 'Arduino: düğmeyle LED',
    description:
      'D2 pinine bir düğme (anahtar) bağlı, düğmenin öbür ucu GND’de; D13’te 220 Ω’luk dirençle bir LED var. Program D2’yi INPUT_PULLUP kipinde okuyor. Anahtara tıklayıp kapat: LED yanar.',
    purpose:
      'Dijital giriş ve çekme direnci: INPUT_PULLUP, pini kartın içindeki ≈ 35 kΩ’luk bir dirençle 5 V’a bağlar. Düğme açıkken pin 5 V’tur (HIGH); basılınca pin GND’ye bağlanır (LOW) ve dirençten 5 V / 35 kΩ ≈ 0,14 mA geçer. Çekme direnci olmasaydı açık düğmede pin boşta kalır, okunan değer rastgele değişirdi. Program basılıyken LED’i yakar (≈ 13 mA).',
    everyday:
      'Kumandaların, klavyelerin, asansör ve zil düğmelerinin hepsi bir pini GND’ye çeken anahtarlardır; mikrodenetleyici pinin LOW’a inişini basış olarak okur.',
  },
  'ard-sayac': {
    title: 'Arduino: düğme sayacı (Seri ekran)',
    description:
      'D2’de GND’ye bağlanan bir düğme var. Program her basışı sayar ve sayıyı Seri ekrana yazar. Oynat’a bas, anahtarı kapatıp aç; Arduino panelindeki Seri ekranda “Basış sayısı” artar.',
    purpose:
      'Kenar algılama: program pinin yalnızca HIGH’dan LOW’a geçtiği anı (düşen kenar) sayar; düğme basılı kaldıkça sayı artmaz. Seri ekran, Arduino’nun USB üzerinden bilgisayara yazdığı metindir (Serial.println, 9600 baud): kodun içini görmenin en kolay yolu. Gerçek düğmeler basılırken birkaç ms titreşir (zıplama); burada anahtar idealdir, bu yüzden 5 ms’lik bekleme yeterlidir.',
    everyday:
      'Turnike ve kapı sayaçları, adımsayarlar, üretim bandındaki parça sayaçları bir sensörün kenarlarını sayar.',
  },
  'ard-trafik-isigi': {
    title: 'Arduino: trafik ışığı',
    description:
      'Kırmızı (D12), sarı (D11) ve yeşil (D10) LED’ler, her biri 220 Ω’luk dirençle bağlı; katotlar üstteki ortak hatla GND’ye dönüyor. Program ışıkları sırayla yakar: kırmızı 3 s, kırmızı + sarı 1 s, yeşil 3 s, sarı 1 s.',
    purpose:
      'Bir durum makinesi: program dört durumu sırayla dolaşır ve her durumda üç pini birden ayarlar. LED renkleri farklı ileri gerilimlere sahiptir, bu yüzden aynı dirençle akımlar biraz farklıdır: kırmızı (≈ 1,8 V) 13,0 mA, sarı (≈ 2,0 V) 12,1 mA, yeşil (≈ 2,1 V) 11,7 mA. Her LED ayrı direnç ister: LED’ler tek dirençle paralel bağlanırsa akımı ileri gerilimi en küçük olan kapar.',
    everyday:
      'Gerçek trafik ışıkları, yaya geçitleri ve demiryolu bariyerleri aynı mantıkla çalışır; bekleme süreleri trafiğe göre ayarlanır.',
  },
  'ard-fade': {
    title: 'Arduino: nefes alan LED (PWM)',
    description:
      'D9’daki LED’in parlaklığını program analogWrite ile yavaşça artırıp azaltıyor. LED 220 Ω’luk dirençle bağlı. Oynat’a bas ve LED’i izle; D9’a bir osiloskop bağlarsan pindeki kare dalgayı görürsün.',
    purpose:
      'PWM (darbe genişlik modülasyonu): Arduino gerçek bir analog gerilim üretemez; analogWrite(9, n) pini 490 Hz’lik bir kare dalgayla açıp kapatır ve n/255 oranında açık tutar. LED saniyede 490 kez yanıp söner; göz bunu ayıramaz ve ortalama akımı parlaklık olarak görür. D3, D5, D6, D9, D10 ve D11 PWM verebilir (~ işaretli pinler).',
    everyday:
      'Telefon ve dizüstü ekranlarının arka ışığı, LED ampullerin kısılması, bilgisayar fanlarının ve küçük motorların hız ayarı PWM ile yapılır.',
  },
  'ard-potansiyometre': {
    title: 'Arduino: potansiyometreyle parlaklık',
    description:
      '10 kΩ’luk potansiyometrenin uçları 5V’a ve GND’ye, sürgüsü A0’a bağlı. Program A0’ı okur, değeri Seri ekrana yazar ve D9’daki LED’in PWM değerini ayarlar. Potansiyometrenin sürgüsünü kaydır.',
    purpose:
      'Analog giriş: analogRead, A0’daki 0–5 V’u 10 bitlik bir sayıya (0–1023) çevirir; bir adım 5 V / 1024 ≈ 4,9 mV’tur. Sürgü ortadayken (%50) 2,50 V → 511; %20’de 1,03 V → 210. map() bu sayıyı PWM’in 0–255 aralığına ölçekler (511 → 127). Potansiyometre bir gerilim bölücüdür: A0 çok küçük akım çektiği için sürgünün gerilimi konumla doğru orantılıdır.',
    everyday:
      'Ses düğmeleri, ışık dimmerleri, oyun kollarının eksenleri, 3B yazıcı ve robotlardaki açı algılayıcıları gerilimi bir ADC’yle okunan potansiyometrelerdir.',
  },
  'ard-gece-lambasi': {
    title: 'Arduino: gece lambası (LDR)',
    description:
      'LDR (üstte, 5V’a) ile 10 kΩ’luk direnç (altta, GND’ye) bir gerilim bölücü kuruyor; orta nokta A0’da. A0’da okunan değer 300’ün altına inince program D13’teki LED’i yakar. LDR’nin aydınlığını kaydırıcıyla azalt.',
    purpose:
      'Sensör + karar: oda ışığında (100 lx) LDR ≈ 3,8 kΩ, A0 ≈ 3,6 V → 744: lamba sönük. Aydınlık 10 lx’e inince LDR büyür, okunan değer 413’e düşer; gece (1 lx) LDR ≈ 60 kΩ, A0 ≈ 0,75 V → 154 < 300: LED yanar. Eşiği koddaki THRESHOLD belirler; karar eşik çevresinde gidip gelmesin diye gerçek ürünlerde iki ayrı eşik (histerezis) kullanılır.',
    everyday:
      'Sokak lambaları, otomatik far sistemleri, telefonların ekran parlaklığı ve gece lambaları ışık algılayıcısıyla kendini açıp kapatır.',
  },
  'ard-termometre': {
    title: 'Arduino: termometre (NTC)',
    description:
      '10 kΩ’luk direnç (üstte, 5V’a) ile 10 kΩ’luk NTC termistör (altta, GND’ye) bir gerilim bölücü; orta nokta A0’da. Program NTC’nin direncini hesaplar, sıcaklığa çevirir ve Seri ekrana yazar. NTC’nin sıcaklığını kaydırıcıyla değiştir.',
    purpose:
      'Ölçümü sayıdan fiziğe çevirmek: önce bölücü formülüyle direnç bulunur, R = 10 kΩ · n / (1023 − n); sonra B parametresi denklemiyle sıcaklık, 1/T = 1/T₂₅ + ln(R / R₂₅) / B (B = 3977 K). 25 °C’ta 9,98 kΩ → 25,0 °C, 60 °C’ta 2,49 kΩ → 59,7 °C; 0 °C’ta 0,7 °C okunur. Fark, B denkleminin üreticinin gerçek R(T) eğrisine ancak yaklaşmasındandır: daha doğru ölçüm için Steinhart-Hart denklemi ya da üreticinin tablosu kullanılır.',
    everyday:
      'Dijital ateş ölçerler, buzdolabı ve klimaların sıcaklık algılayıcıları, 3B yazıcıların ve şarj aletlerinin sıcaklık korumaları NTC ile ölçer.',
  },
  'ard-pwm-filtre': {
    title: 'Arduino: PWM’den doğru gerilim',
    description:
      'D9’un PWM çıkışı 10 kΩ’luk direnç ve 10 µF’lık kondansatörden oluşan bir alçak geçiren süzgece bağlı; voltmetre kondansatörün gerilimini ölçüyor. Program doluluk oranını her 3 saniyede bir değiştirir (64, 128, 192, 255, 0) ve beklenen gerilimi Seri ekrana yazar.',
    purpose:
      'Süzgeç PWM’i ortalamasına çevirir: zaman sabiti τ = R·C = 0,1 s, PWM periyodunun (2 ms) 50 katı; kondansatör her periyotta çok az dolup boşalır. Doluluk 64/255’te voltmetre 1,253 V, 128/255’te 2,512 V gösterir: V ≈ 5 V · n / 255. Kalan dalgalanma birkaç on mV’tur; τ büyütülürse azalır ama gerilim yeni değere daha yavaş oturur.',
    everyday:
      'Ucuz ses ve gerilim çıkışları, motor sürücülerinin referansları ve birçok elektronik cihazdaki “dijitalden analoğa” dönüşüm PWM ve bir RC süzgeciyle yapılır.',
  },
  'ard-melodi': {
    title: 'Arduino: melodi (tone)',
    description:
      'D8, 150 Ω’luk dirençle bir hoparlöre bağlı. Program tone() ile notaları sırayla çalar (Twinkle Twinkle Little Star). Sesi duymak için simülasyon hızı ×1 olmalı.',
    purpose:
      'tone(8, f) pinden f frekanslı bir kare dalga verir: La (A4) 440 Hz, Do (C4) 262 Hz. Hoparlörün bobini her kenarda zarı iter ve çeker. 150 Ω’luk direnç pin akımını sınırlar: 5 V / (150 Ω + 25 Ω + 7,2 Ω) ≈ 27 mA, pinin 40 mA sınırının altında. Direnç olmadan 8 Ω’luk hoparlör pinden ≈ 150 mA çekerdi ve pini bozardı; güçlü ses için bir transistör ya da ses yükselteci kullanılır.',
    everyday:
      'Mikrodalga fırınların, çamaşır makinelerinin, oyuncakların ve alarm saatlerinin bip sesleri ve basit melodileri bir mikrodenetleyicinin kare dalgasıdır.',
  },
  'ard-role': {
    title: 'Arduino: röleyle lamba',
    description:
      'D7, 1 kΩ’luk dirençle bir BC547B transistörünün bazına bağlı. Transistör 12 V’luk rölenin sargısını açıp kapatıyor; sargıya ters paralel bir 1N4001 diyodu bağlı. Rölenin kontağı 12 V’luk lambayı yakar. Program röleyi 2 s çekili, 2 s bırakık tutar.',
    purpose:
      'Arduino’nun pini 5 V ve en çok 40 mA verir; rölenin 12 V’luk sargısı 43,5 mA ister. Transistör anahtar olarak çalışır: pin 4,2 mA’lik baz akımı verir, transistör doyuma girer ve sargıyı 12 V’a bağlar. Röle kontağı ise lambayı Arduino’dan tamamen ayrı bir devrede anahtarlar. Sargının akımı kesildiğinde manyetik enerjisi yüksek bir gerilim sıçraması yapar (Lenz yasası); diyot bu akıma yol vererek transistörü korur.',
    everyday:
      'Akıllı prizler, otomatik sulama sistemleri, ev otomasyonu ve garaj kapısı açıcıları, küçük bir denetleyicinin büyük yükleri (lamba, pompa, motor) röleyle anahtarlamasıdır.',
  },
  'led-on-direnc': {
    title: 'LED ve ön direnç',
    description:
      'İdeal 5 V’luk pil, 330 Ω’luk ön direnç, ampermetre ve kırmızı bir LED tek bir döngüde seri bağlı: akım pilin + ucundan çıkar, LED’den geçer ve alt hattan pilin − ucuna döner.',
    purpose:
      'LED’i güvenli bir akımla yakar. LED iletirken üzerindeki gerilim neredeyse sabittir (kırmızıda ≈ 1,8 V); kalan gerilim ön dirence düşer ve akımı Ohm yasası belirler: I = (5 V − 1,8 V) / 330 Ω ≈ 9,7 mA. Direnç olmasaydı akımı sınırlayan bir şey kalmazdı. Ön direnci 100 Ω’a düşür: akım ≈ 31 mA olur ve LED’in sürekli sınırını (30 mA) aşar; uyarı çıkar, LED ısınır (eklem ≈ 59 °C) ama yanmaz. 22 Ω’da ≈ 127 mA geçer: eklem ≈ 8 s’de 115 °C’yi aşar ve LED ısınarak yanar. 15 Ω’da akım tepe sınırını (155 mA) aşar ve LED hemen yanar.',
    everyday:
      'Cihazlardaki açık/kapalı ve şarj ışıkları, klavye ve ekran arka ışıkları, araç ve trafik LED’leri: her LED’in önünde akımı sınırlayan bir direnç ya da bir LED sürücüsü vardır.',
  },
  'gerilim-bolucu': {
    title: 'Gerilim bölücü',
    description:
      'İki eşit direnç (1 kΩ + 1 kΩ) ideal 9 V’luk pile seri bağlı. Voltmetre, dirençlerin birleştiği orta nokta ile alt hat arasındaki gerilimi ölçüyor.',
    purpose:
      'Bir gerilimi istenen oranda küçültür. Seri dirençlerden aynı akım geçer (Kirchhoff’un akım yasası), bu yüzden pilin gerilimi dirençlerle orantılı paylaşılır: V_{çıkış} = V · R_{2} / (R_{1} + R_{2}) = 9 V · 1 kΩ / 2 kΩ = 4,5 V. Dirençlerden birinin değerini değiştirip oranın nasıl değiştiğine bak.',
    everyday:
      'Ses ayar düğmesi (potansiyometre) ayarlanabilir bir gerilim bölücüdür. Pil göstergeleri ve şarj devreleri ölçtükleri gerilimi bölücüyle küçültür; ışık ve sıcaklık sensörleri (LDR, termistör) de bir bölücünün içinde çalışır.',
  },
  'voltmetre-yukleme': {
    title: 'Voltmetrenin yükleme etkisi',
    description:
      '12 V’luk ideal kaynağa seri bağlı 200 kΩ’luk direnç, iç direnci büyük bir sensörü temsil ediyor. Çıkışı iç direnci 1 MΩ olan bir voltmetre ölçüyor.',
    purpose:
      'Ölçü aletinin ölçtüğü devreyi nasıl değiştirdiğini gösterir. Voltmetre de bir dirençtir: 200 kΩ ile bir gerilim bölücü kurar ve 12 V yerine 10 V okunur: V = 12 V · R_{V} / (200 kΩ + R_{V}). Voltmetrenin iç direnci, ölçülen devreninkinden çok büyük olmalıdır: 20 MΩ yapınca okuma ≈ 11,88 V’a çıkar.',
    everyday:
      'Dijital multimetrelerin iç direnci 10 MΩ civarındadır; pH metreler ve bazı sensörler için çok daha yüksek dirençli girişler gerekir. Elektronikte sinyali yüklemeden aktaran tampon (buffer) katları bu yüzden kullanılır.',
  },
  'ampermetre-etkisi': {
    title: 'Ampermetrenin etkisi',
    description: '12 V’luk ideal kaynak, 100 Ω’luk (2 W’lık) direnç ve iç direnci 1 Ω olan bir ampermetre seri bağlı.',
    purpose:
      'Ampermetrenin de akıma karşı koyduğunu gösterir. Ampermetre devreye seri girer ve iç direnci toplam dirence eklenir: I = 12 V / (100 Ω + 1 Ω) ≈ 118,8 mA (ideal ölçümde 120 mA olurdu). Ampermetrenin iç direnci, devredeki dirençlerden çok küçük olmalıdır. İdeal ampermetreye geçip farkı gör.',
    everyday:
      'Pens ampermetreler akımı kabloyu kesmeden, telin çevresindeki manyetik alandan ölçer ve devreye hiç direnç eklemez. Güç kaynaklarındaki akım ölçme dirençleri (şönt) bu yüzden miliohm düzeyindedir.',
  },
  'rc-dolma': {
    title: 'RC dolma',
    description:
      '10 V’luk pil, anahtar, 1 kΩ’luk direnç ve 100 µF’lık kondansatör seri bağlı; voltmetre kondansatörün gerilimini ölçüyor. Hızı ×0,1’e çek, Oynat’a bas ve anahtara tıkla.',
    purpose:
      'Kondansatörde yükün zamanla birikmesini gösterir. Kondansatör doldukça gerilimi artar, direnç üzerindeki gerilim ve dolayısıyla akım azalır: v = 10 V · (1 − e^(−t/τ)), τ = R · C = 0,1 s. t = τ’da ≈ 6,3 V (%63), 5τ = 0,5 s’de ≈ 9,9 V. Anahtarı açınca kondansatör yükünü korur; yalnızca voltmetrenin 10 MΩ’luk iç direnci üzerinden çok yavaş boşalır.',
    everyday:
      'Fotoğraf makinesi flaşının kondansatörü, zamanlayıcı devreler (ör. 555 entegresi), cihazların açılışta kendini sıfırlama (reset) devreleri ve düğme sıçramasını bastıran devreler RC zaman sabitine dayanır.',
  },
  'rl-devresi': {
    title: 'RL devresi',
    description:
      '10 V’luk pil, anahtar, 100 Ω’luk (1 W’lık) direnç, ampermetre ve 10 mH’lik bobin (sargı direnci 12 Ω) seri bağlı; voltmetre bobinin uç gerilimini ölçüyor. Hızı ×0,001’e çek, Oynat’a bas, anahtarı kapat, sonra aç.',
    purpose:
      'Bobinin akımdaki değişime karşı koymasını gösterir (Faraday ve Lenz yasaları: v = L · di/dt). Anahtar kapanınca akım hemen yükselmez: ilk anda bütün gerilim bobindedir; akım τ = L / (R + R_{L}) ≈ 89 µs’lik bir üstelle 10 V / 112 Ω ≈ 89 mA’e çıkar ve bobinde yalnızca sargı direncinin payı (≈ 1,07 V) kalır. Manyetik alanda ½LI² ≈ 40 µJ enerji birikir. Anahtar açılınca akımın yolu kesilir, bobin akımı sürdürmeye çalışır ve uçlarında kilovoltlarca bir gerilim sıçraması olur; Mesajlar’da uyarı çıkar.',
    everyday:
      'Arabaların ateşleme bobini bu sıçramayla bujide kıvılcım çakar. Telefon şarj aletleri gibi anahtarlamalı güç kaynakları ve DC-DC dönüştürücüler, bobinin akımı sürdürme eğilimini kullanır. Aynı etki röle ve şalter kontaklarında kıvılcıma ve aşınmaya yol açar.',
  },
  'bobin-serbest-gecis': {
    title: 'Bobin ve serbest geçiş diyotu',
    description:
      'RL devresindeki bobine ters paralel bir 1N4001 bağlı (katodu bobinin üst ucunda): serbest geçiş (flyback) diyodu. Anahtar kapalıyken diyot ters kutuplanmıştır, akım geçirmez. Hızı ×0,001’e çek, anahtarı kapat, sonra aç.',
    purpose:
      'Bobinin akımı kesildiğinde oluşan yüksek gerilimi zararsız hâle getirir. Anahtar açılınca bobin akımı diyot üzerinden dolaşmaya devam eder: bobinin üst ucu yalnızca bir diyot gerilimi kadar (≈ −0,6 V) eksiye iner, kilovoltluk sıçrama olmaz ve uyarı çıkmaz. Akım sargı direnci ve diyot üzerinden yaklaşık bir milisaniyede söner; ½LI² ≈ 40 µJ’lük enerji ısıya dönüşür.',
    everyday:
      'Rölelerin, solenoid valflerin, elektrikli kapı kilitlerinin ve DC motorların sürücülerinde bobine ters paralel bir diyot bağlanır; diyot olmasa sürücü transistör ilk kapanışta bozulabilir. Bilgisayar fanlarının ve araç rölelerinin devre kartlarında bu diyodu görebilirsin.',
  },
  'diyot-yonu': {
    title: 'Diyot yönü',
    description: 'İdeal 5 V’luk pil, 1 kΩ’luk direnç, ileri yönde bağlı bir silisyum diyot ve seri bir ampermetre.',
    purpose:
      'Diyodun akımı yalnızca bir yönde geçirdiğini gösterir. İleri yönde diyot ≈ 0,65 V düşürür ve akım I = (5 V − 0,65 V) / 1 kΩ ≈ 4,35 mA olur. Diyodu seçip F’ye bas (ya da sağ tıklayıp “Ters çevir”i seç) ve yeniden Oynat’a bas: ters yönde yalnızca çok küçük bir sızıntı akımı geçer, ampermetre neredeyse sıfır gösterir.',
    everyday:
      'Pil ters takılınca cihazı korumak için girişe seri bir diyot konur. Şarj cihazlarındaki doğrultmaçlar, güneş panellerindeki bypass diyotları ve araçların alternatöründeki diyotlar akımın yönünü bu şekilde denetler.',
  },
  'rc-kare-dalga': {
    title: 'Kare dalga ile RC',
    description:
      'AC kaynak 0 V ile 10 V arasında gidip gelen 1 Hz’lik kare dalga veriyor (5 V tepe + 5 V DC kayma). 1 kΩ’luk direnç üzerinden 100 µF’lık kondansatör dolup boşalıyor. Osiloskobun A kanalı kaynağı (giriş), B kanalı kondansatörün gerilimini (çıkış) gösteriyor; COM alt hatta.',
    purpose:
      'Kondansatörün dolmasını ve boşalmasını art arda gösterir. Zaman sabiti τ = R · C = 0,1 s; yarım periyot (0,5 s) 5τ olduğu için kondansatör her yarıda ≈ %99,3 dolar (≈ 9,93 V) ve sonraki yarıda neredeyse tamamen boşalır. Kaynağın frekansını 5 Hz’e çıkar: yarım periyot τ’ya eşit olur, kondansatör tam dolup boşalamaz ve eğri 0 V ile 10 V’a hiç ulaşmaz. Devre hızlı değişimleri yumuşatan bir alçak geçiren süzgeçtir.',
    everyday:
      'Ses devrelerindeki tiz ve bas süzgeçleri, LED’lerin yumuşak açılıp kapanması, dijital sinyallerdeki parazitin bastırılması ve PWM sinyalinden ayarlanabilir bir DC gerilim elde etmek RC süzgeçle yapılır.',
  },
  'toprak-tuzagi': {
    title: 'Toprak tuzağı: köprüde prob toprağı',
    description:
      'Fonksiyon üreteci (1 kHz, 10 V tepe-tepe) dört diyotlu bir köprüyü besliyor; yük 100 kΩ. Osiloskobun A ucu yükün + ucunda, prob toprağı (COM) yükün − ucunda. Laboratuvardaki gibi hem üretecin hem osiloskobun COM ucu şebeke toprağına bağlı; tuvaldeki kesikli “toprak hattı” bu bağlantıyı gösterir.',
    purpose:
      'Topraklı iki cihazla yapılan yaygın bir ölçüm hatasını gösterir. İki cihazın COM ucu şebeke toprağı üzerinden birbirine bağlıdır. Prob toprağı yükün − ucuna takılınca D4 kısa devre olur; negatif yarıda üretecin çıkışı D3 üzerinden toprağa kısa devre olur ve yükten akım geçmez: ekranda tam dalga yerine yarım dalga görünür, Mesajlar’da uyarı çıkar. Doğru ölçüm “Köprü tipi tam dalga doğrultmaç” örneğindeki gibidir: COM üretecin COM’unda, A yükün + ucunda, B − ucunda; B ters (INV) ve A + B (ADD) seçilince ekranda A − B, yani yükün gerilimi görünür. Osiloskobun özelliklerinden toprak bağlantısını kaldırmak (yalıtılmış osiloskop) da sorunu çözer.',
    everyday:
      'Şebekeye bağlı cihazların kasası ve sinyal toprağı güvenlik için binanın toprak hattına bağlıdır. Doğrultmaç ve motor sürücü gibi güç devrelerinde ölçüm yapan teknisyenler bu yüzden diferansiyel prob ya da yalıtılmış osiloskop kullanır; yanlış yere takılan prob toprağı devreyi kısa devre edip cihazlara zarar verebilir.',
  },
  transformator: {
    title: 'Transformatör: şebekeden 12 V',
    description:
      'Şebeke gerilimi (230 V etkin, 50 Hz) küçük bir transformatörün (RS 504-464 tipi) birincil sargısını besliyor; ikincilde 96 Ω’luk yük var. Ampermetreler ve voltmetreler AC kipte etkin değeri gösteriyor. Toprak yalnızca birincil tarafında: ikincil devre şebekeden yalıtılmış (Mesajlar’da kendi sıfır noktası olduğu yazar).',
    purpose:
      'Alternatif gerilimi küçültür. Birincildeki değişen akım demir çekirdekte değişen bir manyetik akı oluşturur; aynı akı ikincilin her sarımında ε = −dΦ/dt kadar gerilim indükler (Faraday). Bu yüzden gerilimler sarım sayılarıyla orantılıdır: V₂ / V₁ ≈ N₂ / N₁ = 1/16. Yüksüzken ikincilde ≈ 14,2 V, 96 Ω’luk yükte ≈ 11,8 V ve 123 mA; aradaki fark sargıların direncinde düşer. Birincilden ≈ 16 mA çekilir: çekirdeği mıknatıslayan ≈ 15 mA ile yükün birincile yansıyan ≈ 7,7 mA’i (I₁ ≈ I₂ · N₂ / N₁), aralarındaki faz farkı yüzünden toplanmaz. Giriş gücü ≈ 2,0 W, yüke giden ≈ 1,45 W: verim ≈ %73, kayıp sargılarda ısıya dönüşür.',
    everyday:
      'Elektrik şebekesi transformatörlerle kurulur: santralin gerilimi iletim için 380 kV’a yükseltilir (aynı güç için akım küçülür, tellerdeki I²R kaybı azalır), mahalledeki trafoda 230 V’a indirilir. Eski tip adaptörler, kapı zilleri, halojen lamba trafoları ve kaynak makineleri de transformatördür. Banyolardaki tıraş makinesi prizi yalıtım transformatörüyle beslenir: ikincil taraf topraktan yalıtıldığı için tek bir uca dokunmak akım yolu oluşturmaz.',
  },
  adaptor: {
    title: 'Adaptör: transformatör, köprü ve filtre',
    description:
      'Şebeke (230 V, 50 Hz) → transformatör (230 V → 12 V) → dört 1N4001’lik köprü doğrultmaç → 470 µF’lık filtre kondansatörü → 470 Ω’luk yük. Voltmetre DC kipte çıkışı ölçüyor. Çıkış devresi topraktan yalıtılmış.',
    purpose:
      'Şebekenin alternatif gerilimini küçük ve düzgün bir doğru gerilime çevirir; eski tip bir adaptörün içi budur. Transformatör gerilimi düşürür ve devreyi şebekeden yalıtır, köprü iki yarım dalgayı da aynı yöne çevirir, kondansatör tepelerde dolup aralarda yükü besler. Yüksüz çıkış ≈ 19,1 V (ikincilin tepe gerilimi eksi iki diyot gerilimi); 470 Ω’da ≈ 15,8 V DC ve ≈ 0,47 V’luk 100 Hz dalgalanma. Kondansatör yalnızca tepelerde kısa sürede dolduğu için diyotlardan ≈ 144 mA’lik akım darbeleri geçer.',
    everyday:
      'Eski telefon ve modem adaptörleri, oyuncak trenlerin ve ses sistemlerinin güç kaynakları bu yapıdadır. Bugünkü şarj aletleri önce doğrultup sonra onlarca kHz’lik küçük bir transformatör kullanır: frekans yükselince aynı güç için çok daha küçük bir çekirdek yeter.',
  },
  'transformator-dc': {
    title: 'Transformatörde doğru akım (Faraday)',
    description:
      '12 V’luk pil bir anahtarla transformatörün birincilini besliyor; ikincilde 10 kΩ ve osiloskop var (A kanalı, 20 ms/bölme). Toprak ikincil tarafında, osiloskobun ortak ucuyla aynı noktada. Oynat’a bas, anahtarı kapat, sonra aç.',
    purpose:
      'Faraday yasasını gösterir: gerilimi akım değil, akının değişmesi indükler. Anahtar kapanınca birincil akımı τ = L₁ / R₁ ≈ 42 ms’lik bir üstelle 12 V / 1167 Ω ≈ 10,3 mA’e çıkar; akım değiştiği sürece ikincilde ≈ 0,74 V’tan başlayıp sönen bir darbe görülür. Akım sabitlenince ikincil 0 V’a döner: doğru akım transformatörden geçmez. Darbenin alanı akı bağının değişimine eşittir (∫ε dt = M · ΔI₁). Anahtarı açınca akım bir anda kesilir: çekirdekteki enerji ikincilde ≈ −270 V’luk, birincilde kilovoltluk bir sıçrama yapar ve Lenz uyarısı çıkar.',
    everyday:
      'Arabanın ateşleme bobini bir transformatördür: 12 V’luk akım kesilince ikincilde bujide kıvılcım çaktıran on binlerce volt oluşur. Elektrikli çit cihazları ve flaş tetikleyicileri de aynı ilkeyle çalışır.',
  },
  role: {
    title: 'Röle: yalıtılmış bir devreyi anahtarlamak',
    description:
      'Solda sargı devresi: 12 V’luk pil, S1 anahtarı, ampermetre ve röle sargısı (Omron G2R-1 tipi, 12 V); sargıya ters paralel bir 1N4001. Sağda kontak devresi: ayrı bir 9 V’luk pil C ucuna bağlı; NA kontağında yeşil, NK kontağında kırmızı LED. İki devre arasında hiç kablo yok (Mesajlar’da kontak devresinin kendi sıfır noktası olduğu yazar). Oynat’a bas, S1’i kapat, sonra aç. Ayarlar’da “Manyetik alanı göster”i açarsan sargının alanı ve kutupları da çizilir.',
    purpose:
      'Elektromıknatısla anahtarlamayı gösterir. S1 kapanınca sargının akımı τ = L/R ≈ 4,2 ms’lik bir üstelle artar (bobin akımın değişmesine karşı koyar); ≈ 30,5 mA’de (çekme gerilimi 8,4 V / 275 Ω) çekirdek paleti çeker: ≈ 5 ms sonra kırmızı LED söner, yeşil yanar. Palet çekilince hava aralığı kapanır, sargının endüktansı 1,15 H’den 2,29 H’e çıkar ve akım bir anda ≈ 15 mA’e düşer (akı bağı korunur), sonra 43,6 mA’e yükselir. S1 açılınca sargının akımı diyot üzerinden söner; ≈ 14 ms sonra bırakma akımının (1,8 V / 275 Ω ≈ 6,5 mA) altına iner ve palet bırakılır. Çekili paleti tutmak, çekmekten çok daha az akım ister (histerezis).',
    everyday:
      'Arabada marş motoru, korna ve farlar rölelerle çalışır: kontak anahtarındaki küçük akım, yüz amperlik devreleri kalın kablolarla kumanda eder. Çamaşır makinesi, kombi ve klimanın elektronik kartı da şebekedeki motoru ve ısıtıcıyı rölelerle açıp kapatır; kartı şebekeden yalıtan da röledir. Arduino gibi kartlarla kullanılan röle modülleri bu yapıdadır.',
  },
  'role-transistor': {
    title: 'Röle sürücüsü: transistör ve serbest geçiş diyodu',
    description:
      'Fonksiyon üretecinin TTL çıkışı (1 Hz, 0/5 V) 4,7 kΩ üzerinden BC107’yi anahtarlıyor; röle sargısı + 12 V ile kollektör arasında. Sargıya ters paralel bir 1N4001 S2 üzerinden bağlı. Röle çekince NA kontağı yeşil LED’i yakar. Osiloskop (A kanalı, 0,1 s/bölme) kollektör gerilimini gösteriyor. Oynat’a bas; birkaç periyot sonra S2’yi aç.',
    purpose:
      'Bir mikrodenetleyicinin çıkışı (birkaç mA) röle sargısını (43,6 mA) doğrudan süremez; transistör akımı yükseltir: ≈ 0,9 mA’lik baz akımı onu doyuma sokar. TTL yüksekken kollektör ≈ 0,1 V’a iner ve röle ≈ 5 ms sonra çeker. TTL düşünce transistör keser; sargının akımı bir anda kesilemez (Lenz): diyot bu akıma yol açar, kollektör 12 V’un bir diyot gerilimi üstünde kalır ve palet ≈ 14 ms sonra bırakılır. S2’yi açıp diyodu çıkarırsan transistör kestiği anda sargının enerjisi küçük sargı kapasitesine boşalır: kollektörde ≈ 5 kV’luk bir sıçrama olur ve Lenz uyarısı çıkar. Gerçek bir BC107 en fazla 45 V’a dayanır; diyotsuz devrede transistör ilk kesişte bozulur.',
    everyday:
      'Röle süren her devrede sargıya ters paralel bir diyot vardır: Arduino röle modüllerinde, araç elektroniğinde, kombi kartlarında. Diyot paletin bırakmasını geciktirir; hızlı bırakması gereken yerlerde diyoda seri bir zener diyot eklenir (sıçrama zener gerilimiyle sınırlanır, akım daha hızlı söner).',
  },
  'role-muhurleme': {
    title: 'Kendini tutma (mühürleme) devresi',
    description:
      '12 V’luk pil, S2 (DUR, kapalı) üzerinden rölenin C ucunu besliyor. S1 (BAŞLAT, açık) ile rölenin NA kontağı paralel; ikisi de sargıya gider. Sargıya paralel bir yeşil LED (1 kΩ ile) rölenin çektiğini gösteriyor; sargıya ters paralel bir 1N4001. Oynat’a bas; S1’i kapat ve yeniden aç, sonra S2’yi aç ve yeniden kapat.',
    purpose:
      'Rölenin kendi kontağıyla kendini beslemesini, yani bir biti hatırlamasını gösterir. S1 kapanınca röle çeker ve NA kontağı kapanır; bu kontak S1’e paralel olduğu için S1 açılsa da sargı beslenmeye devam eder: röle çekili kalır (mühürlenir). S2’yi açmak sargının beslemesini keser: akım diyot üzerinden söner, palet ≈ 14 ms sonra bırakılır ve NA açılır. S2’yi yeniden kapatmak röleyi çalıştırmaz; yeniden S1’e basmak gerekir.',
    everyday:
      'Fabrikalardaki motorlar, tezgâhlar ve yürüyen merdivenler bu devreyle çalışır (rölenin büyüğüne kontaktör denir): yeşil BAŞLAT düğmesi bırakılınca motor dönmeye devam eder, kırmızı DUR düğmesi onu durdurur. Elektrik kesilip geri gelince makine kendiliğinden çalışmaz; bu bir güvenlik önlemidir.',
  },
  'dc-motor': {
    title: 'DC motor: kalkış akımı, zıt EMK ve yük',
    description:
      '12 V’luk pil, S1 anahtarı ve ampermetre üzerinden bir DC motoru (maxon A-max 26 tipi) besliyor; voltmetre motorun uçlarında. Oynat’a bas, S1’i kapat. Sonra motoru seçip yük torkunu 10 mN·m, ardından 100 mN·m yap. Kalkışı yavaş çekimde görmek için hızı ×0,01’e indir.',
    purpose:
      'Motorun akımını zıt EMK’nın belirlediğini gösterir. Dururken motor yalnızca 2,07 Ω’luk bir dirençtir: S1 kapanınca akım ≈ 5,6 A’e fırlar (kalkış akımı). Mil hızlandıkça dönen sargıda hızla orantılı bir zıt EMK (e = k·ω, Lenz) indüklenir ve akımı azaltır: I = (V − e) / R. Hız τ = R·J/k² ≈ 15 ms’lik bir üstelle artar; boşta ≈ 8160 dev/dk’da zıt EMK 11,88 V’a ulaşır ve akım yalnızca sürtünmeyi yenen 57 mA’dir. 10 mN·m’lik yükte hız ≈ 7130 dev/dk’ya düşer, akım 0,78 A’e çıkar: motor 9,3 W alır, yüke 7,5 W verir (verim ≈ %80). Yük durma torkunu (≈ 80 mN·m) aşarsa motor durur, zıt EMK kalmaz, akım 5,8 A olur ve yarım saniye içinde sargının ısındığı uyarısı çıkar.',
    everyday:
      'Elektrikli süpürge, matkap ve mutfak robotu zorlanınca sesleri kalınlaşır (hız düşer) ve daha çok akım çekerler; sıkışan bir motorun yanması bu yüzdendir. Büyük motorlar kalkışta anma akımlarının birkaç katını çeker: buzdolabının motoru çalışınca ışıkların bir an kısılması bundandır.',
  },
  'motor-jenerator': {
    title: 'Motor jeneratör olur: boşta dönme ve frenleme',
    description:
      '12 V’luk pil S1 üzerinden motoru besliyor (S1 kapalı). Motora ters paralel bir 1N4001, S2 ile bağlanan 33 Ω’luk fren direnci, motorla seri bir ampermetre ve motorun uçlarında bir voltmetre var. Oynat’a bas; motor hızlanınca S1’i aç. Sonra S1’i kapat, motor hızlanınca S1’i aç ve S2’yi kapat.',
    purpose:
      'Elektrik motoru ile jeneratörün aynı makine olduğunu gösterir. S1 açılınca motor ataletiyle dönmeye devam eder ve dönen sargıda zıt EMK indüklenmeye devam eder: voltmetre artık motorun ürettiği gerilimi gösterir (jeneratör). Sürtünme yavaşlattıkça gerilim azalır (0,25 s sonra ≈ 9,9 V, 1 s sonra ≈ 3,8 V) ve motor ≈ 1,5 s’de durur. S2 kapalıyken motor ürettiği akımı 33 Ω’luk dirence verir: ampermetre ters yönde ≈ 0,34 A gösterir. Bu akım mile dönmeye karşı bir tork uygular (Lenz) ve motor ≈ 0,5 s’de durur; rotorun kinetik enerjisi dirençte ısıya dönüşür (dinamik frenleme).',
    everyday:
      'Elektrikli ve hibrit araçlar, tramvaylar ve asansörler fren yaparken motorlarını jeneratör olarak kullanır; üretilen enerji bataryaya ya da şebekeye geri verilir (rejeneratif frenleme). Bisiklet dinamosu, rüzgâr türbini ve hidroelektrik santralinin jeneratörü de dönen bir sargıda gerilim indükler.',
  },
  'motor-h-koprusu': {
    title: 'Motorun yönü: H köprüsü',
    description:
      '12 V’luk pil, dört anahtar (S1–S4) ve ortalarında bir DC motor ile ampermetre; anahtarların hepsi açık. Oynat’a bas; S1 ile S4’ü kapat. Sonra ikisini açıp S2 ile S3’ü kapat.',
    purpose:
      'DC motorun dönme yönünün akımın yönüyle değiştiğini gösterir. S1 ve S4 kapalıyken akım motordan soldan sağa geçer ve motor ileri döner (≈ 8160 dev/dk). S2 ve S3 kapalıyken akım ters yönde geçer: mıknatısın alanındaki sargıya etkiyen kuvvet (F = I·L × B) de ters döner ve motor geri döner (−8160 dev/dk). Motor ileri dönerken yönü değiştirmek, pilin gerilimine zıt EMK’yı da ekler: akım bir an ≈ 11 A’e çıkar (kalkış akımının iki katı). Aynı kolun iki anahtarını (S1 ile S3 ya da S2 ile S4) birlikte kapatmak pili kısa devre eder: Mesajlar’da uyarı çıkar.',
    everyday:
      'Oyuncak arabalar, elektrikli cam ve koltuk motorları, robotlar ve 3B yazıcılar motorlarının yönünü H köprüsüyle değiştirir; anahtarların işini dört transistör yapar (L298N, DRV8833 gibi sürücü entegreleri). Bu entegreler aynı koldaki iki transistörün birlikte iletmesini özellikle engeller.',
  },
  potansiyometre: {
    title: 'Potansiyometre: ayarlı gerilim bölücü',
    description:
      '9 V’luk pil, 10 kΩ’luk bir potansiyometrenin (Bourns PTV09A tipi) iki ucuna bağlı: 1. ucu toprakta, 3. ucu + 9 V’ta. Sürgüden 4,7 kΩ’luk direnç ve yeşil LED besleniyor; voltmetre sürgünün gerilimini ölçüyor. Oynat’a bas, potansiyometreyi seç ve kaydırıcıyı çevir.',
    purpose:
      'Potansiyometre bir gerilim bölücüdür: sürgü direnci ikiye böler ve sürgünün gerilimi konumla artar (%0’da 0,09 V, %100’de 8,8 V; uçlardaki %1’lik artık direnç yüzünden tam 0 ve 9 V olmaz). Sürgüden akım çekilmeseydi gerilim konumla doğru orantılı olurdu (%50’de 4,5 V); LED kolu akım çektiği için sürgünün gerilimi düşer: %50’de 3,57 V (yükleme). LED sürgünün gerilimi ≈ 1,9 V’u geçince yanar ve parlaklığı konumla artar (%100’de 1,45 mA).',
    everyday:
      'Eski radyoların ses düğmesi, ışık dimmerlerinin ayar düğmesi, oyun kumandalarının analog çubukları ve arabaların gaz pedalı konum algılayıcısı potansiyometredir. Ses ayarında kulağın logaritmik duyarlılığı için logaritmik (A tipi) potansiyometre kullanılır.',
  },
  'ldr-gece-lambasi': {
    title: 'LDR ile gece lambası',
    description:
      '9 V’luk pil; 100 kΩ’luk direnç ile LDR (GL5528) bir gerilim bölücü kuruyor, ortası BC107’nin bazına bağlı. Kollektörde 1 kΩ ve sarı LED var. Oynat’a bas, LDR’yi seç ve aydınlığı azalt (100 lüksten 1 lükse).',
    purpose:
      'Işıkla değişen bir direncin bir transistörü anahtarlamasını gösterir. Aydınlıkta LDR’nin direnci küçüktür (100 lükste ≈ 3,8 kΩ): bazın gerilimi ≈ 0,33 V’ta kalır, transistör keser, LED söner. Karardıkça LDR’nin direnci artar (10 lükste 15 kΩ, karanlıkta 1 MΩ), baz gerilimi ≈ 0,65 V’a ulaşınca transistör iletir: ≈ 40 lüksün altında LED yanmaya başlar, 20 lükste ≈ 3,3 mA, 10 lükste ve daha karanlıkta ≈ 6,9 mA’le tam parlar.',
    everyday:
      'Sokak lambaları, bahçedeki güneş enerjili lambalar ve prize takılan gece lambaları akşam kendiliğinden yanar; telefonların ekran parlaklığı ortam ışığına göre ayarlanır. Eski fotoğraf makinelerinin ışık ölçerleri de CdS hücreleriyle çalışırdı.',
  },
  'ntc-termometre': {
    title: 'NTC ile termometre',
    description:
      '5 V’luk pil; NTC termistör (Vishay NTCLE100E3, 25 °C’ta 10 kΩ) üstte, 10 kΩ’luk direnç altta. Voltmetre alttaki direncin gerilimini ölçüyor. Oynat’a bas, NTC’yi seç ve sıcaklığı değiştir.',
    purpose:
      'Sıcaklığın bir gerilime çevrilmesini gösterir. Isındıkça NTC’nin direnci üstel olarak azalır, bölücünün çıkışı artar: −20 °C’ta 0,47 V, 0 °C’ta 1,17 V, 25 °C’ta 2,50 V, 50 °C’ta 3,67 V, 75 °C’ta 4,35 V, 100 °C’ta 4,68 V. Eşit sıcaklık adımları eşit gerilim adımı vermez: en duyarlı bölge, NTC’nin direncinin sabit dirence eşit olduğu 25 °C civarıdır. Bir mikrodenetleyici bu gerilimi ölçüp sıcaklığa çevirir.',
    everyday:
      'Kombi, buzdolabı, çamaşır makinesi ve klimaların sıcaklık algılayıcıları, dijital ateş ölçerler, telefon ve dizüstü bilgisayar bataryalarının sıcaklık koruması NTC kullanır. Arabaların motor soğutma suyu göstergesi de bir NTC’dir.',
  },
  'lamba-ani-akim': {
    title: 'Akkor lamba: ilk an akımı',
    description:
      '12 V’luk pil, S1 anahtarı, 12 V 0,1 A’lik bir akkor lamba ve akımı ölçmek için 1 Ω’luk bir direnç. Osiloskop (A kanalı, 2 ms/bölme, 0,2 V/bölme) bu direncin gerilimini, yani lambanın akımını gösteriyor (1 V = 1 A). Hızı ×0,01’e indir, Oynat’a bas ve S1’i kapat: darbe ekranda yavaşça çizilir.',
    purpose:
      'Metallerin direncinin sıcaklıkla arttığını gösterir. Soğuk tungsten filamanın direnci ≈ 8,9 Ω’dur: anahtar kapandığı an ≈ 1,21 A geçer (anma akımının 12 katı). Filaman ısındıkça direnci artar; akım ≈ 6 ms’de 0,2 A’in altına iner ve filaman ≈ 2490 K’de, akım 0,1 A’de dengelenir (sıcakken ≈ 120 Ω). Lamba en çok yakıldığı anda zorlanır: ampuller çoğunlukla açıldıkları anda patlar.',
    everyday:
      'Akkor ampuller ve halojen lambalar, ısıtıcı teller ve tost makinesinin rezistansı da sıcaklıkla direnci artan metallerdir. Büyük lamba gruplarını süren devreler ilk an akımına göre boyutlandırılır; tiyatro dimmerleri lambaları yavaşça açar.',
  },
  hoparlor: {
    title: 'Hoparlör: elektrikten ses',
    description:
      'Fonksiyon üreteci (440 Hz, 20 V tepe-tepe, sinüs) bir ampermetre (AC kipte) üzerinden 8 Ω’luk bir hoparlörü (Visaton FRS 5) sürüyor; osiloskop hoparlörün gerilimini gösteriyor. Hız ×1’deyken Oynat’a bas: sesi duyarsın (Ayarlar’da ses açık olmalı). Sonra üretecin frekansını 100 Hz, 290 Hz ve 1 kHz yap.',
    purpose:
      'Bobinden geçen değişen akım, mıknatısın alanında zarı ileri geri iter (F = B·I·L); zar havayı titreştirir ve ses olur. Sesin perdesi frekanstan gelir: 440 Hz diyapazonun la sesidir. Akım ≈ 0,12 A (etkin), 1 m’de ses ≈ 79 dB. Küçük hoparlörün zarı ve askısı 290 Hz’de rezonansa girer: bu frekansta empedans ≈ 20 Ω’a çıkar, akım 0,10 A’e düşer ama zar en çok salındığı için ses ≈ 83 dB’e yükselir. 100 Hz’te zar neredeyse hiç ivmelenmez ve ses ≈ 57 dB’e iner: küçük hoparlörler bu yüzden bas sesleri veremez.',
    everyday:
      'Telefonların, kulaklıkların, televizyonların ve arabaların hoparlörleri aynı ilkeyle çalışır; bas hoparlörleri (woofer) düşük bir rezonans frekansı için büyük ve ağır zarlıdır. Dinamik mikrofon aynı yapıyı tersine kullanır: ses zarı titreştirir, mıknatısın alanında hareket eden bobinde gerilim indüklenir.',
  },
  'buzzer-sicaklik': {
    title: 'Sıcaklık alarmı: NTC ve buzzer',
    description:
      '5 V’luk pil; NTC termistör (25 °C’ta 10 kΩ) üstte, 560 Ω altta, ortası BC107’nin bazında. Aktif buzzer (CMI-1295IC) + 5 V ile kollektör arasında. Hız ×1’deyken Oynat’a bas, NTC’yi seç ve sıcaklığı 25 °C’tan 60 °C’a çıkar.',
    purpose:
      'Bir sensörün bir uyarıcıyı sürmesini gösterir. Isındıkça NTC’nin direnci azalır ve bazın gerilimi artar: 25 °C’ta 0,27 V (transistör keser, buzzer sessiz); ≈ 50 °C’ta 0,65 V’a yaklaşınca transistör iletmeye başlar. Buzzerin içindeki osilatör ≈ 3 V’ta çalışır: ≈ 54 °C’ın üstünde öter, 56 °C’ta neredeyse tam gerilimde (4,8 V, 28 mA, ≈ 85 dB). Buzzerin sesini tarayıcıda duyarsın.',
    everyday:
      'Fırınların, ütülerin ve 3B yazıcıların aşırı ısınma uyarıları, ısı algılayıcılı yangın dedektörleri ve arabalardaki motor sıcaklığı uyarısı bu yapıdadır. Gerçek devrelerde eşik bir karşılaştırıcıyla (işlemsel yükselteç) daha keskin yapılır.',
  },
  sigorta: {
    title: 'Sigorta: kısa devrede devreyi açar',
    description:
      '12 V’luk akü (iç direnci 0,05 Ω), 1 A’lik hızlı sigorta (Littelfuse 217), ampermetre ve 12 V 6 W’lık lamba. S2 lambanın iki ucunu kısa devre eder. Oynat’a bas; lamba yanınca S2’yi kapat. Sonra S2’yi açıp sigortayı “Onar” ile değiştir.',
    purpose:
      'Sigortanın teli akımın karesiyle ısınır. Lambanın 0,5 A’i teli erime sıcaklığının ancak %8’ine ısıtır; lamba yakıldığı an çektiği ≈ 5,7 A’lik ilk an akımı da birkaç milisaniye sürdüğü için sigortayı attırmaz. S2 kapanınca akımı yalnızca akünün iç direnci ve sigortanın kendisi sınırlar: ≈ 76 A. Tel 0,17 ms’de erir ve devreyi açar (erime I²t = 1,04 A²s); sigorta olmasaydı bu akım kabloları ısıtıp yangın çıkarabilirdi. Sigorta anma akımının 1,5 katına kadar atmaz, 2,75 katında ≈ 0,18 s’de, 10 katında ≈ 11 ms’de atar.',
    everyday:
      'Arabaların sigorta kutusundaki bıçak sigortalar, cihazların cam sigortaları ve evlerdeki otomatik sigortalar aynı işi görür. Otomatik sigorta erimez: aşırı yükte ısınan bir bimetal, kısa devrede bir elektromıknatıs (röle gibi) kontağı açar; kol kaldırılınca yeniden kurulur.',
  },
  'opamp-evirmeyen': {
    title: 'Evirmeyen yükselteç (741, ×11)',
    description:
      'İki 15 V’luk pil 741’i ±15 V’la besliyor (ortaları toprak). Fonksiyon üreteci (1 kHz, 1 V tepe-tepe) evirmeyen (+) girişe bağlı; R2 = 100 kΩ çıkıştan eviren (−) girişe, R1 = 10 kΩ eviren girişten toprağa. V1 girişi, V2 çıkışı AC kipte ölçüyor. Oynat’a bas; sonra üretecin genliğini 3 V tepe-tepeye, ardından frekansını 20 kHz’e çıkar.',
    purpose:
      'Geri beslemenin kazancı nasıl belirlediğini gösterir. 741’in kendi kazancı ≈ 200 000’dir; çıkışın bir kısmı (R1 / (R1 + R2) = 1/11’i) eviren girişe geri verilince op-amp iki girişini neredeyse eşit tutar ve kazanç yalnızca dirençlere bağlı olur: A = 1 + R2 / R1 = 11. V1 0,354 V, V2 3,889 V (etkin) gösterir; çıkış girişle aynı fazdadır. 3 V tepe-tepede çıkışın ±16,5 V olması gerekir ama besleme yetmez: dalga ±14,2 V’ta kırpılır (doyum). 20 kHz’te çıkış, 741’in en fazla 0,5 V/µs’lik eğim hızına takılır ve üçgenleşir: V2 3,35 V’a düşer.',
    everyday:
      'Mikrofon ve gitar yükselteçlerinin ön katları, sensör sinyallerini (termokupl, basınç algılayıcısı) ölçülebilir seviyeye çıkaran devreler ve tıbbi cihazlar (EKG) işlemsel yükselteçle kurulur. Bugün 741 yerine daha hızlı ve tek beslemeyle çalışan op-amplar kullanılır; ilkeler aynıdır.',
  },
  'opamp-eviren': {
    title: 'Eviren yükselteç ve sanal toprak',
    description:
      '741 ±15 V’la besleniyor. 1,5 V’luk pil R1 = 10 kΩ üzerinden eviren (−) girişe bağlı; R2 = 56 kΩ çıkıştan eviren girişe; evirmeyen (+) giriş toprakta. V2 çıkışı ölçüyor. Oynat’a bas, sonra U1’in üzerine gelip giriş farkına bak; R2’yi 100 kΩ yap.',
    purpose:
      'Eviren yükselteçte kazanç A = −R2 / R1 = −5,6: çıkış −1,5 V × 5,6 = −8,40 V. Op-amp iki girişini eşit tutar; evirmeyen giriş toprakta olduğu için eviren giriş de ≈ 0 V’tadır (sanal toprak; fark yalnızca ≈ 40 µV). R1’den geçen 150 µA op-ampa girmez (giriş direnci 2 MΩ), hepsi R2’den çıkışa akar: V_çıkış = −150 µA × 56 kΩ. R2 = 100 kΩ yapınca çıkışın −15 V olması gerekir ama besleme yetmez: çıkış −14,2 V’ta doyar.',
    everyday:
      'Ses karıştırma masaları (birden çok girişi toplayan eviren yükselteç), sayısaldan analoğa çeviriciler ve ölçü aletlerinin akım-gerilim dönüştürücüleri (fotodiyot yükselteci) sanal toprak ilkesini kullanır.',
  },
  'opamp-karsilastirici': {
    title: 'Karşılaştırıcı: LDR ile ışık eşiği',
    description:
      '741 ±15 V’la besleniyor, geri beslemesi yok. Eviren (−) girişte iki 10 kΩ’luk bölücü 7,5 V’luk eşik veriyor; evirmeyen (+) giriş LDR (GL5528) ile 10 kΩ’luk bölücünün ortasında. Çıkışta 1 kΩ ve ters paralel yeşil ve kırmızı LED. Oynat’a bas, LDR’yi seç ve aydınlığı 100 lüksten 1 lükse indir.',
    purpose:
      'Geri beslemesiz bir op-ampın iki gerilimi karşılaştırmasını gösterir. Kazanç çok yüksek olduğu için girişlerdeki küçük bir fark çıkışı bir uçtan öbürüne sürer: + giriş 7,5 V’un üstündeyken çıkış ≈ +12,2 V (yeşil LED, 10 mA), altındayken ≈ −12,1 V (kırmızı LED). Aydınlıkta LDR’nin direnci küçüktür ve + giriş yüksektir (100 lükste 10,9 V); LDR 10 kΩ’u geçince, yani ≈ 19,7 lüksün altında, çıkış ters döner. Çıkış ±14 V yerine ≈ ±12,2 V’tur: LED’in 10 mA’i op-ampın çıkış direncinde gerilim düşürür.',
    everyday:
      'Alacakaranlık şalterleri, termostatlar, pil gerilimi uyarıları ve analogdan sayısala çeviricilerin içi karşılaştırıcıyla çalışır. Gürültülü sinyallerde çıkışın titrememesi için karşılaştırıcıya küçük bir pozitif geri besleme (histerezis, Schmitt tetikleyici) eklenir.',
  },
  '555-astabil': {
    title: '555 ile yanıp sönen LED (astabil)',
    description:
      '9 V’luk pil; 555’in RESET’i ve VCC’si + 9 V’ta, CONT’u 10 nF’la toprakta. R_A = 1 kΩ ve R_B = 68 kΩ ile 10 µF’lık kondansatör zamanlama kolunu kuruyor; THRES ve TRIG kondansatörde, DISCH iki direncin arasında. Çıkışta 470 Ω ve kırmızı LED; voltmetre kondansatörün gerilimini gösteriyor. Oynat’a bas.',
    purpose:
      '555’in kendi kendine kare dalga üretmesini (astabil çalışma) gösterir. Çıkış yüksekken kondansatör R_A + R_B üzerinden dolar; gerilimi 2/3·V_CC’ye (6 V) ulaşınca çıkış düşer ve deşarj anahtarı kondansatörü R_B üzerinden boşaltır; 1/3·V_CC’ye (3 V) inince çıkış yeniden yükselir. Voltmetre 3 V ile 6 V arasında gidip gelir. Yüksek süre ln2·(R_A + R_B)·C ≈ 0,48 s, düşük süre ≈ 0,49 s (deşarj anahtarının üzerindeki ≈ 0,17 V yüzünden ln2·R_B·C’den biraz uzun): LED saniyede ≈ 1 kez yanıp söner. İlk yüksek süre daha uzundur (0,76 s): kondansatör 0 V’tan başlar.',
    everyday:
      'Yanıp sönen uyarı ışıkları, araçların sinyal lambası devreleri, oyuncakların ışıkları ve basit saat sinyalleri 555 ile yapılır. 1971’den beri üretilen 555, dünyada en çok üretilen entegrelerden biridir.',
  },
  '555-monostabil': {
    title: '555 ile zamanlayıcı (monostabil)',
    description:
      '9 V’luk pil; TRIG 10 kΩ ile + 9 V’a çekili, S1 onu toprağa bağlar. THRES ve DISCH, 100 kΩ ile 47 µF’ın arasında. Çıkışta 470 Ω ve LED. Oynat’a bas; S1’i kapatıp hemen aç ve LED’in ne kadar yandığını izle.',
    purpose:
      'Bir tetikle belirli bir süre açık kalan zamanlayıcıyı (monostabil) gösterir. S1 TRIG’i 1/3·V_CC’nin altına çekince çıkış yükselir ve deşarj anahtarı açılır: kondansatör 100 kΩ üzerinden dolmaya başlar. Gerilimi 2/3·V_CC’ye ulaşınca çıkış düşer ve kondansatör hemen boşaltılır. Süre t = R·C·ln3 ≈ 1,1·R·C = 5,16 s; dirençle ya da kondansatörle ayarlanır. S1 kapalı kalırsa TRIG etkin kalır ve çıkış düşmez.',
    everyday:
      'Merdiven otomatiği (basınca birkaç dakika yanan ışık), mikrodalga ve çamaşır makinelerinin eski zamanlayıcıları, kapı zilleri ve buton tıklamalarındaki sıçramayı süzen devreler monostabil çalışır.',
  },
  '555-ses': {
    title: '555 ile ses (hoparlör)',
    description:
      '9 V’luk pil; 555 astabil: R_A = 1 kΩ, R_B = 10 kΩ, C = 68 nF. Çıkış, 100 µF’lık kondansatör ve 47 Ω üzerinden 8 Ω’luk hoparlöre bağlı. Hız ×1’deyken Oynat’a bas: sesi duyarsın. Sonra R_B’yi 22 kΩ yap.',
    purpose:
      'Zamanlama kondansatörü küçülünce 555 ses frekansında salınır: ≈ 990 Hz (1,44 / ((R_A + 2R_B)·C) formülü 1008 Hz verir; deşarj anahtarının gerilimi düşük süreyi biraz uzatır). 100 µF’lık kondansatör çıkışın doğru gerilimini keser, hoparlöre yalnızca değişen akım gider; 47 Ω akımı sınırlar. Kare dalga temel frekansın yanında tek katlı harmonikler de içerdiği için ses sinüsünkinden daha “sert”tir. R_B’yi büyütünce frekans ve perde düşer.',
    everyday:
      'Alarm sirenleri, kapı zilleri, elektronik oyuncakların sesleri ve eski bilgisayarların bip sesleri bu tür kare dalga üreteçleriyle çıkar. İki 555 birlikte iki tonlu siren (ambulans sesi) yapar.',
  },
  'diyot-dc': {
    title: '1N4001: doğru akımda akım-gerilim ölçümü',
    description:
      'Föydeki Şekil-2: laboratuvar güç kaynağının 1. çıkışı (V_{i}, 0–5 V; açılışta 5 V) bir 1N4001 diyodunu ileri yönde besliyor; akım diyottan sonra ampermetreden ve 1 kΩ’luk dirençten geçip kaynağın − ucuna döner. Voltmetre direncin uçlarında (V_{o}): 5 V’ta I ≈ 4,44 mA, V_{o} ≈ 4,44 V; diyodun gerilimi V_{i} − V_{o} ≈ 0,56 V.',
    everyday:
      '1N4001 gibi doğrultma diyotları adaptörlerde, şarj cihazlarında ve güç kaynaklarında kullanılır. Diyodun ileri gerilimi sıcaklık arttıkça düştüğü için basit sıcaklık sensörleri de bu özelliği kullanır.',
  },
  'diyot-karakteristigi': {
    title: '1N4001: X-Y’de akım-gerilim eğrisi',
    description:
      'Föydeki Şekil-3: fonksiyon üreteci (1 kHz, 5 V genlik yani 10 V tepe-tepe sinüs) 1N4001 ile 1 kΩ’luk direnci seri besliyor. Osiloskop X-Y kipinde: A (yatay, 1 V/bölme) girişi (V_{i}), B (dikey, 1 V/bölme = 1 mA) 1 kΩ’un üst ucunu yani akımı gösteriyor; COM alt hatta, üretecin COM’unda. En büyük akım ≈ 4,2 mA.',
    everyday:
      'Yarı iletken üreticileri veri sayfalarındaki karakteristik eğrileri bu yöntemle (eğri izleyici) çıkarır. Hızlı anahtarlama yapan güç kaynaklarında 1N4001 yerine ters toparlanması kısa “hızlı” ya da Schottky diyotların seçilmesinin nedeni de bu deneyde görülür.',
  },
  'zener-karakteristigi': {
    title: 'Zener diyot (5,6 V): X-Y’de karakteristik',
    description:
      'Aynı düzenek (Şekil-3); diyodun yerinde 5,6 V’luk bir zener (1N4734A gibi). Föydeki 5 V genlik bu zeneri kırmaya yetmez: ters yönde en çok ≈ 4,9 V düşer, akım ≈ 0,1 mA kalır. Bu yüzden üreteç 20 V tepe-tepe (10 V genlik): ters yönde ≈ −5,4 V’ta ≈ 4,4 mA geçer. A 2 V/bölme, B 2 V/bölme = 2 mA. Föy zenerin değerini vermiyor: laboratuvardaki zenerin değeri farklıysa özelliklerinden değiştir.',
    everyday:
      'Zener diyotlar basit gerilim regülatörlerinde (ör. bir sensöre sabit 5,1 V vermek), aşırı gerilim korumasında ve referans gerilimi üreten devrelerde kullanılır. Telefon ve bilgisayar girişlerindeki koruma diyotları (TVS) aynı kırılma ilkesiyle çalışır.',
  },
  'led-karakteristigi': {
    title: 'LED: X-Y’de karakteristik',
    description: 'Aynı düzenek (Şekil-3); diyodun yerinde kırmızı bir LED, üreteç 10 V tepe-tepe (5 V genlik). A 1 V/bölme, B 1 V/bölme = 1 mA; en büyük akım ≈ 3,2 mA, o anda V_{F} ≈ 1,69 V.',
    everyday:
      'LED ampuller, ekranların arka ışığı, uzaktan kumandaların kızılötesi vericisi ve trafik ışıkları. LED sürücüleri LED’i gerilimle değil akımla besler, çünkü eşiğin biraz üstünde akım çok hızlı artar.',
  },
  'yarim-dalga': {
    title: 'Yarım dalga doğrultmaç',
    description:
      'Föydeki Şekil-4a: fonksiyon üreteci (1 kHz, 3 V genlik yani 6 V tepe-tepe sinüs) bir 1N4001 üzerinden 1 kΩ’luk yükü (R_{L}) besliyor; çıkışın tepesi ≈ 2,36 V. S4 yükü ayırır (R_{L} = ∞). S1, S2 ve S3 yüke paralel 1 µF, 22 µF ve 470 µF’lık elektrolitik kondansatörleri bağlar: 1 µF’ta çıkış ≈ 1,0–2,2 V, 22 µF’ta ≈ 1,75–1,81 V, 470 µF’ta dalgalanma ≈ 3 mV. Osiloskobun A kanalı girişi, B kanalı çıkışı gösteriyor; COM alt hatta.',
    everyday:
      'Basit adaptörler ve küçük şarj devreleri yarım dalga doğrultmaç kullanır. Filtre kondansatörü bütün güç kaynaklarında vardır; kurumuş bir filtre kondansatörü, hoparlörde duyulan şebeke vızıltısının en yaygın nedenidir.',
  },
  'kopru-dogrultmac': {
    title: 'Köprü tipi tam dalga doğrultmaç',
    description:
      'Föydeki Şekil-5a: dört 1N4001’lik köprü (D1–D4), fonksiyon üretecinden (1 kHz, 5 V genlik yani 10 V tepe-tepe) 100 kΩ’luk yükü besliyor; yükte iki yarıda da ≈ 4,36 V tepe, ortalama ≈ 2,6 V. Yükün iki ucu da topraktan farklı gerilimde olduğu için osiloskop yükü iki kanalla ölçüyor: A yükün + ucunda, B − ucunda, COM üretecin COM’unda. B ters çevrilmiş ve ADD açık: ekranda A − B.',
    everyday:
      'Telefon şarj aletlerinin, dizüstü bilgisayar adaptörlerinin ve neredeyse bütün şebeke beslemeli cihazların girişinde köprü doğrultmaç vardır; çoğu zaman dört diyot tek bir küçük paketin içindedir.',
  },
  'negatif-kenetleyici': {
    title: 'Negatif kenetleyici',
    description:
      'Fonksiyon üreteci (1 kHz, 10 V tepe-tepe sinüs), 2,2 µF’lık kondansatör üzerinden 10 kΩ’luk yüke bağlı; 1N4001 yüke paralel, anodu çıkışta. Osiloskobun A kanalı girişi, B kanalı çıkışı gösteriyor (ikisi de DC kuplaj, 5 V/bölme).',
    everyday:
      'Televizyon ve video devrelerinde görüntü sinyalinin siyah seviyesini sabitlemek (DC restorer), bir sinyali dönüştürücünün giriş aralığına kaydırmak için kullanılır; gerilim katlayıcıların ilk katı da bir kenetleyicidir.',
  },
  'pozitif-kenetleyici': {
    title: 'Pozitif kenetleyici',
    description:
      'Föydeki Şekil-9b: negatif kenetleyicinin aynısı; yalnızca 1N4001 ters bağlı (katodu çıkışta) ve elektrolitik kondansatörün + ucu çıkış tarafında. Üreteç 1 kHz, 10 V tepe-tepe sinüs; C = 2,2 µF, yük 10 kΩ. Kutup notu: föyde kondansatörün + işareti giriş tarafında çizilmiş; bu devrede kondansatör çıkış tarafı + olacak şekilde dolar (negatif tepede diyot iletir, giriş ≈ −5 V’tayken çıkış ≈ −0,6 V’ta tutulur), bu yüzden elektrolitiğin + ucu çıkış tarafında. Simülasyondaki yön doğru.',
    everyday:
      'Yalnızca pozitif gerilim ölçebilen bir analog-dijital dönüştürücüye artı-eksi salınan bir sinyali vermek ve analog ses ile görüntü arabirimlerinde sinyal seviyesini ayarlamak için kullanılır.',
  },
  'gerilim-katlayici': {
    title: 'Gerilim katlayıcı (ikileyici)',
    description:
      'Föydeki Şekil-10: fonksiyon üreteci (1 kHz, 5 V genlik yani 10 V tepe-tepe sinüs), iki 1N4001 ve iki 10 µF’lık elektrolitik kondansatörden oluşan tam dalga gerilim katlayıcıyı besliyor. Üretecin üst ucu iki diyodun birleştiği noktada, alt ucu kondansatörlerin ortasında. Her kondansatör ≈ 4,6 V’a (V_{p}) dolar; çıkışta V_{ç} = 2V_{p} ≈ 9,2 V. Osiloskobun COM’u ortada, A üst çıkışta (+V_{p}), B alt çıkışta (−V_{p}); ADD ve B’yi ters çevirince ekranda A − B = V_{ç}.',
    everyday:
      'Mikrodalga fırınların yüksek gerilim beslemesi, lazer yazıcıların ve fotokopi makinelerinin yüksek gerilim katları, sinek öldürücü raketler ve Geiger sayaçları gerilim katlayıcıyla (çok katlı Cockcroft-Walton) yüksek gerilim üretir.',
  },
  'seri-kirpici': {
    title: 'Seri kırpıcı',
    description:
      'Föydeki Şekil-13a: fonksiyon üreteci (1 kHz, 20 V tepe-tepe sinüs) bir 1N4001’e bağlı; diyodun katodu üreteçte, anodu çıkışta, 10 kΩ çıkıştan alt hatta. Osiloskobun A kanalı girişi, B kanalı çıkışı gösteriyor. Çıkış ≈ −9,47 V ile 0 V arasında: yalnızca negatif yarılar geçer.',
    everyday:
      'Yarım dalga doğrultmacın ta kendisidir: şarj aletlerinde, sinyalin yalnızca bir yönünü almak gereken dedektörlerde (ör. radyonun genlik dedektörü) ve kutup koruma devrelerinde kullanılır.',
  },
  'paralel-kirpici': {
    title: 'Öngerilimli paralel kırpıcı (4 V)',
    description:
      'Fonksiyon üreteci (1 kHz, 20 V tepe-tepe sinüs) 10 kΩ üzerinden çıkışa bağlı. 1N4001’in anodu çıkışta, katodu DC güç kaynağının 4 V’luk 1. çıkışında; kaynağın − ucu ortak hatta. Osiloskobun A kanalı girişi, B kanalı çıkışı gösteriyor.',
    everyday:
      'Elektronik girişleri aşırı gerilime karşı korumak (ör. bir mikrodenetleyici pinini besleme gerilimiyle sınırlamak), gitar distorsiyon pedallarında sinyali kasıtlı olarak kırpmak ve radyolarda gürültü darbelerini sınırlamak için kullanılır.',
  },
  'cift-kirpici': {
    title: 'Çift yönlü kırpıcı (3 V ve 2 V)',
    description:
      'Fonksiyon üreteci (1 kHz, 20 V tepe-tepe sinüs), 10 kΩ’luk seri direnç ve iki 1N4001. D1’in katodu 3 V’luk B1 pilinin + ucunda; D2’nin anodu ters bağlı 2 V’luk B2 pilinin − ucunda, yani −2 V’ta. Laboratuvarda bu iki kaynak, güç kaynağının topraktan yalıtılmış iki çıkışıdır (2. çıkış ters bağlanır). Osiloskobun A kanalı girişi, B kanalı çıkışı gösteriyor.',
    everyday:
      'Ölçü aletlerinin ve ses kartlarının girişleri bu tür çift diyotla korunur; radyo ve televizyon yayınlarında sinyalin belirli bir genliği aşmaması için sınırlayıcı (limiter) olarak kullanılır.',
  },
  'alt-kirpici': {
    title: 'Tek yönlü kırpıcı (3 V ve 2 V)',
    description:
      'Föydeki Şekil-13d: Şekil-13c’nin aynısı, yalnızca D1 ters: anodu 3 V’luk B1 pilinin + ucunda, katodu çıkışta. D2’nin anodu ters bağlı 2 V’luk B2 pilinin − ucunda (−2 V), katodu çıkışta. Üreteç 1 kHz, 20 V tepe-tepe; 10 kΩ seri. Çıkış ≈ +2,51 V ile +9,90 V arasında.',
    everyday:
      'Bir sinyalin belirli bir gerilimin altına inmesini engelleyen alt sınırlayıcılar, ölçü girişlerini ters gerilime karşı korur ve video sinyallerinde siyah seviyesini sabitlemekte kullanılır.',
  },
  'jfet-karakteristik': {
    title: 'BF245A: çıkış ve transfer karakteristiği',
    description: `Föydeki Şekil-15: DC güç kaynağının 1. çıkışı (V_{DD} = 10 V) R_{D} = 100 Ω ve ampermetre üzerinden BF245A’nın drain’ini besliyor; source ortak hatta. 2. çıkış ters bağlı: − ucu R_{G} = 10 kΩ üzerinden kapıda, + ucu ortak hatta; böylece V_{GS} = −V_{GG} (kaynağın göstergesinden okunur). V1, ampermetreyle R_{D}’nin birleştiği nokta ile ortak hat arasında V_{DS}’yi ölçüyor. Başlangıçta V_{GG} = 0: I_{D} ≈ 4,12 mA, V_{DS} ≈ 9,59 V. Ortak hat V_{GG} kablosunu keserek geçer: ${CROSSING}`,
    everyday:
      'JFET’ler giriş direnci çok yüksek olduğu için gitar ve mikrofon ön yükselteçlerinde, multimetrelerin ve osiloskopların giriş katlarında ve analog anahtarlarda kullanılır.',
  },
  'fet-yukseltec': {
    title: 'BF245A ile ortak kaynaklı yükselteç (kazanç 10)',
    description:
      'Föydeki Şekil-17: fonksiyon üreteci (1 kHz, 0,5 V tepe-tepe sinüs) R_{g} = 10 kΩ üzerinden BF245A’nın kapısına bağlı; source ortak hatta, drain R_{D} = 2,7 kΩ üzerinden V_{DD} = 15 V’a (güç kaynağının 1. çıkışı). Kondansatör ve kapıdan ortak hatta direnç yok: V_{GS} girişin kendisi, çalışma noktası V_{GS} = 0 (I_{D} ≈ 3,82 mA, V_{DS} ≈ 4,70 V). Kazanç ≈ 10: çıkış ≈ 5,0 V tepe-tepe, girişle ters fazlı. Osiloskobun A kanalı girişi (0,2 V/bölme), B kanalı drain’i (AC kuplaj, 1 V/bölme) gösteriyor.',
    everyday:
      'Elektro gitarların ve kondansatör mikrofonların içindeki ilk yükseltme katı çoğu zaman tek bir JFET’tir; radyo alıcılarının anten girişindeki düşük gürültülü yükselteçlerde de JFET kullanılır.',
  },
  'fet-yukseltec-kuplajli': {
    title: 'BF245A yükselteç: kuplajlı, kapı 1 MΩ ile ortak hatta',
    description: `Föyde yok (ek): föydeki tasarım ödevinin kuplaj kondansatörlü bir çözümü: kapı R_{G} = 1 MΩ ile ortak hatta bağlı (V_{GS} = 0, I_{D} ≈ I_{DSS}), V_{DD} = 15 V, R_{D} = 2,7 kΩ. Giriş 1 µF ile kuplajlı: 1 kHz, 0,5 V tepe-tepe sinüs. Osiloskobun A kanalı girişi (kapı; AC kuplaj, 0,2 V/bölme), B kanalı çıkışı (drain; AC, 2 V/bölme) gösteriyor. A’nın kablosu V_{DD} hattını keserek geçer: ${CROSSING}`,
    purpose:
      'Küçük bir gerilim değişimini yaklaşık on kat büyütür. Kapıdaki küçük değişim drain akımını değiştirir; bu akım R_{D} üzerinde büyük bir gerilim değişimi oluşturur. Kazanç ≈ −10: A_{v} = −g_{m} · (R_{D} ∥ r_{o}), g_{m} = 2 · I_{D} / |V_{P}| ≈ 4,4 mS (I_{D} ≈ 3,8 mA). Eksi işareti, çıkışın girişle ters fazlı (180°) olduğunu söyler. Girişi 2 V tepe-tepeye çıkar: çıkış bozulur (≈ 1,2 V ile 14,5 V arası), çünkü transistör doğrusal bölgenin dışına çıkar.',
    everyday:
      'Elektro gitarların ve kondansatör mikrofonların içindeki ilk yükseltme katı çoğu zaman tek bir JFET’tir; radyo alıcılarının anten girişindeki düşük gürültülü yükselteçlerde de JFET kullanılır.',
  },
  'bjt-yukseltec': {
    title: 'BC107 ile ortak emetörlü yükselteç',
    description:
      'Föydeki Şekil-18: fonksiyon üreteci (1 kHz, 0,2 V tepe-tepe sinüs, DC ofset 0,98 V) R_{B} = 10 kΩ üzerinden BC107’nin bazına bağlı; emetör ortak hatta, kollektör R_{C} = 1 kΩ üzerinden V_{CC} = 12 V’a (güç kaynağının 1. çıkışı). Kondansatör yok: çalışma noktasını üretecin ofseti kurar (I_{B} ≈ 29,5 µA, I_{C} ≈ 5,98 mA, V_{CE} ≈ 6,0 V). Tasarım: K = β · R_{C} / R_{B} = 200 · 1 kΩ / 10 kΩ = 20; ölçülen kazanç ≈ 16, çünkü bazın r_{π} ≈ 0,8 kΩ’u R_{B}’ye seri eklenir ve küçük işaret β’sı ≈ 180’dir. Osiloskobun A kanalı girişi (AC, 0,05 V/bölme), B kanalı kollektörü (AC, 1 V/bölme) gösteriyor.',
    everyday:
      'Ortak emetörlü yükselteç radyoların, işitme cihazlarının, mikrofon ön yükselteçlerinin ve sensör devrelerinin temel yapı taşıdır; işlemsel yükselteç entegrelerinin içinde de aynı kat vardır.',
  },
  'bjt-yukseltec-kuplajli': {
    title: 'BC107 yükselteç: kuplajlı, R_B = 2,2 MΩ',
    description: `Föyde yok (ek): föydeki tasarımın kuplaj kondansatörlü bir çözümü: V_{CC} = 12 V, R_{B} = 2,2 MΩ (sabit baz akımı), R_{C} = 5,6 kΩ, β = 200. Üreteç 1 kHz sinüs, −20 dB zayıflatıcıyla 20 mV tepe-tepe; girişte 10 µF’lık kuplaj kondansatörü var. Osiloskobun A kanalı girişi (baz; AC, 5 mV/bölme), B kanalı çıkışı (kollektör; AC, 1 V/bölme) gösteriyor. A’nın kablosu V_{CC} hattını keserek geçer (bu devrede bir kesişme kaçınılmazdır): ${CROSSING}`,
    purpose:
      'Küçük bir sinyali iki yüz kattan fazla büyütür. I_{B} = (12 V − 0,63 V) / 2,2 MΩ ≈ 5,2 µA ve I_{C} ≈ β · I_{B} ≈ 1,05 mA; V_{CE} ≈ 6,1 V olduğundan çıkış iki yöne de salınabilir. Kazanç ≈ −204: A_{v} ≈ −g_{m} · R_{C}, g_{m} = I_{C} / V_{T} ≈ 40 mS; çıkış ters fazlıdır. 1 MHz’te kazanç ≈ 127’ye düşer (kollektör-baz kapasitesi ve osiloskobun 25 pF’lık girişi). Girişi 100 mV tepe-tepeye çıkar: çıkış doyumla (≈ 0,1 V) ve kesimle (≈ 11,6 V) kırpılır. β’yı değiştirince çalışma noktası kayar: sabit baz akımlı öngerilim β’ya bağlıdır.',
    everyday:
      'Ortak emetörlü yükselteç radyoların, işitme cihazlarının, mikrofon ön yükselteçlerinin ve sensör devrelerinin temel yapı taşıdır; işlemsel yükselteç entegrelerinin içinde de aynı kat vardır.',
  },
  'mosfet-yukseltec': {
    title: 'IRF510 ile ortak kaynaklı yükselteç',
    description:
      'Föydeki Şekil-21: fonksiyon üreteci (1 kHz, 0,1 V tepe-tepe sinüs, DC ofset 3,907 V) 10 kΩ üzerinden IRF510’un kapısına bağlı; source ortak hatta (R_{S} yok), drain R_{D} = 1 kΩ üzerinden V_{DD} = 15 V’a. Çalışma noktasını üretecin ofseti kurar: I_{D} ≈ 7,5 mA, V_{DS} ≈ 7,5 V. Ofset çok hassastır: 1 mV değişim V_{DS}’yi ≈ 0,19 V kaydırır. Küçük işaret kazancı ≈ 170; föydeki 0,1 V tepe-tepe girişte çıkış ≈ 2,3 V ile 14,0 V arasında, belirgin bozuk. Osiloskobun A kanalı girişi (AC, 0,05 V/bölme), B kanalı drain’i (AC, 2 V/bölme) gösteriyor.',
    everyday:
      'IRF510 gibi güç MOSFET’leri çoğunlukla anahtar olarak motor sürücülerde, LED dimmerlerde ve güç kaynaklarında çalışır; amatör telsizciler onları kısa dalga verici yükselteçlerinde de kullanır. Bilgisayar işlemcilerindeki milyarlarca transistör de MOSFET’tir.',
  },
  'mosfet-yukseltec-rs': {
    title: 'IRF510 yükselteç: R_S = 1 kΩ, R_D = 10 kΩ',
    description: `Föyde yok (ek): V_{DD} = 15 V, R_{D} = 10 kΩ, R_{S} = 1 kΩ. Kapıyı fonksiyon üreteci doğrudan sürüyor: 4,55 V DC offset üzerine 1 kHz, 0,1 V tepe-tepe sinüs. IRF510’un eşiği ≈ 3,8 V olduğundan offset, transistörü küçük bir akımla iletime sokar. Osiloskobun A kanalı girişi (kapı; AC, 50 mV/bölme), B kanalı çıkışı (drain; AC, 0,5 V/bölme) gösteriyor. A’nın kablosu V_{DD} hattını keserek geçer: ${CROSSING}`,
    purpose:
      'MOSFET’le gerilim yükseltir. I_{D} ≈ 0,70 mA, V_{DS} ≈ 7,3 V. Kazanç ≈ −9,7: A_{v} ≈ −R_{D} / (R_{S} + 1 / g_{m}), g_{m} = 2 · √(k · I_{D}) ≈ 59 mS. R_{S} negatif geri besleme yapar: kazancı transistörün dağınık özelliklerinden çok dirençlerin oranı belirler ve çalışma noktası kararlı olur. Çıkış girişle 180° ters fazlıdır. 1 V tepe-tepe girişte çıkış ≈ 3,2 V ile 12,9 V arasında salınır; kare yasası yüzünden iki yarı eşit değildir.',
    everyday:
      'IRF510 gibi güç MOSFET’leri çoğunlukla anahtar olarak motor sürücülerde, LED dimmerlerde ve güç kaynaklarında çalışır; amatör telsizciler onları kısa dalga verici yükselteçlerinde de kullanır. Bilgisayar işlemcilerindeki milyarlarca transistör de MOSFET’tir.',
  },
  'bjt-anahtar': {
    title: 'Transistör anahtar: LED kollektörde',
    description:
      'Föydeki Şekil-24: fonksiyon üretecinin TTL (darbe) çıkışı 1 Hz’lik 0/5 V kare dalga veriyor; R_{1} = 10 kΩ BC107’nin bazını sürüyor, emetör ortak hatta. V_{CC} = 12 V, R_{2} = 1 kΩ üzerinden kollektöre bağlı; kırmızı LED’in anodu kollektörde, katodu ortak hatta (transistöre paralel). Giriş 5 V’ta transistör doyumda (I_{C} ≈ 12 mA, V_{CE} ≈ 0,05 V) ve LED söner; giriş 0 V’ta transistör kesimde, LED ≈ 10 mA ile yanar.',
    everyday:
      'Bir mikrodenetleyicinin (Arduino gibi) pininden röle, motor, buzzer ya da LED şeridi sürmek bu devreyle yapılır. Araçlardaki sinyal lambaları ve bilgisayarların dijital devreleri de transistörü anahtar olarak kullanır.',
  },
  'bjt-anahtar-emetor': {
    title: 'Transistör anahtar: LED emetörde',
    description:
      'Föydeki Şekil-25: aynı parçalar; bu kez kollektör doğrudan V_{CC} = 12 V’ta, emetörden sonra R_{2} = 1 kΩ, ardından LED, sonra ortak hat. Baz yine TTL çıkışından R_{1} = 10 kΩ ile sürülüyor. Giriş 5 V’ta LED’den ≈ 2,55 mA geçer (transistör aktif bölgede, V_{CE} ≈ 7,8 V); giriş 0 V’ta LED söner.',
    everyday:
      'Emetör izleyici, bir sinyali yüklemeden başka bir devreye aktaran bir tampondur: ses yükselteçlerinin çıkış katları ve doğrusal gerilim regülatörlerinin geçiş transistörü bu bağlantıda çalışır.',
  },
  'baraj-cubuk': {
    title: 'Baraj uyarısı: çubuk gösterge',
    description: `Baraj haznesinin dibinde ortak prob (+9 V) ve üç seviye probu var. Her seviyenin devresi kendi bandında: prob → 10 kΩ’luk baz direnci → BC107; bazda 10 µF ve 100 kΩ, kollektörde LED ve 470 Ω. Bantların ortak hattı sağdaki ortak baradan pilin − ucuna döner; bara iki RC bağlantısını keserek geçer: ${CROSSING} Hazne Doldur kipinde: Oynat’a basınca su %20’den 16 saniyede dolar. Suyun içinde neler olduğunu görmek için hazneye yaklaş.`,
    purpose:
      'Suyun yüksekliğini ışıklı bir çubukla gösterir. Prob kuruyken devre açıktır; su bir proba ulaşınca ortak prob ile o prob arasındaki su devreyi tamamlar. Su, içinde çözünmüş iyonlar (Ca²⁺, Mg²⁺, Na⁺, Cl⁻, HCO₃⁻…) olduğu için iletir: telde akımı elektronlar, suda iyonlar taşır; katyonlar (+) akım yönünde, anyonlar (−) ters yönde sürüklenir (hazneye yaklaşınca görülür). Yük, metal ile su arasında ancak elektrolizle geçer: + uçta (ortak prob) O₂ çıkar ya da metal çözünür, − uçta H₂ çıkar; bunun için elektrotlarda ≈ 1,7 V harcanır (polarizasyon). Baz akımı I_{B} ≈ (9 V − 0,65 V − 1,7 V) / (5 kΩ + 10 kΩ) ≈ 0,43 mA. β · I_{B}, LED devresinin izin verdiği akımdan (≈ 14 mA) çok büyük olduğu için transistör doyuma girer ve LED’i yakar: önce yeşil (≈ 3,4 s), sonra sarı (≈ 8,4 s), sonra kırmızı (≈ 13,4 s). Bazdaki kondansatör ve 100 kΩ, dalgalı su yüzeyinde LED’in titremesini önler. Su direncini 1 MΩ yap (çok saf su, iyon az): LED’den yalnızca ≈ 0,25 mA geçer.',
    everyday:
      'Su depolarında ve hidroforlarda seviye göstergeleri, kahve ve bulaşık makinelerindeki su seviyesi sensörleri, bodrumlarda su baskını alarmları. Barajlarda gerçek seviye ölçümü çoğunlukla basınç ya da ultrasonik sensörlerle yapılır, ama uyarı mantığı aynıdır. Doğru akım elektrotları zamanla aşındırır (Faraday’ın elektroliz yasası: 0,5 mA’lik sürekli akım bir yılda ≈ 5 g bakır çözer); bu yüzden gerçek sensörlerde paslanmaz çelik ya da grafit problar kullanılır ve problar alternatif akımla ya da yalnızca kısa aralıklarla beslenir.',
  },
  'baraj-tek-isik': {
    title: 'Baraj uyarısı: tek ışık',
    description: `Çubuk göstergenin aynısı, iki “susturma” transistörü eklenmiş. Q4’ün bazı Seviye 2 probundan, Q5’in bazı Seviye 3 probundan 10 kΩ ile sürülür; kollektörleri yeşilin (Q1) ve sarının (Q2) baz hattına, emetörleri ortak hatta bağlıdır. Q4 ve Q5’in prob kabloları birer prob kablosunu keserek geçer: ${CROSSING} Hazne yine %20’den 16 saniyede dolar.`,
    purpose:
      'Aynı anda yalnızca en yüksek seviyenin ışığını yakar (öncelik mantığı). Problar çubuk göstergedeki gibi çalışır: su devreyi tamamlar, suda akımı iyonlar taşır ve elektrotlarda ≈ 1,7 V elektrolize harcanır. Seviye 2 ıslanınca (≈ 8,4 s) Q4 doyuma girer ve Q1’in bazını ≈ 0,01 V’a çeker: Q1 kesime gider, yeşil söner, aynı anda sarı yanar. Seviye 3’te (≈ 13,4 s) Q5 sarıyı söndürür; yalnız kırmızı kalır. Hazne doluyken Q3, Q4 ve Q5 doyumda, Q1 ve Q2 kesimde: yeşil = Seviye 1 VE (Seviye 2 DEĞİL). Su akışını Boşalt yap: ışık kırmızıdan sarıya, sonra yeşile döner.',
    everyday:
      'Tek ışıklı durum göstergeleri (yeşil-sarı-kırmızı), yakıt ve batarya göstergelerinin en yüksek seviyeyi gösteren mantığı, asansörlerin kat göstergeleri ve öncelikli alarm panelleri aynı mantık kapılarıyla kurulur.',
  },
  'akim-kaynagi-ohm': {
    title: 'Akım kaynağıyla Ohm yasası',
    description:
      '10 mA’lik ideal akım kaynağı, çift yollu anahtar S1 üzerinden 470 Ω’luk R1’i (A konumu) ya da 1 kΩ’luk R2’yi (B konumu) besliyor. Ampermetre alt hattaki akımı, multimetre (V ⎓ kipinde) kaynağın uçları arasındaki gerilimi ölçüyor. Oynat’a bas, sonra S1’e tıklayıp konumunu değiştir.',
    purpose:
      'Akım kaynağı, bağlandığı direnç ne olursa olsun aynı akımı verir; uçlarındaki gerilimi dirence göre kendisi ayarlar: V = I · R. A konumunda multimetre 4,70 V okur (10 mA · 470 Ω). S1’i B’ye al: direnç iki katından biraz fazla büyür, gerilim 10,0 V’a çıkar; ampermetre yine 10,0 mA gösterir. Pil bunun tersidir: gerilimini sabit tutar, akımı direnç belirler. Kaynağın akımını 5 mA yap: aynı 470 Ω’da gerilim yarıya, 2,35 V’a iner.',
    everyday:
      'LED sürücüleri LED’den ayarlanan sabit bir akım geçirir: LED ısınıp ileri gerilimi değişse de parlaklığı aynı kalır. Pil şarj cihazları şarjın ilk evresinde sabit akım verir. Laboratuvar güç kaynaklarının CC (sabit akım) kipi ve PT100 gibi sıcaklık sensörlerine ölçüm akımı veren devreler de akım kaynağıdır.',
  },
  '7805-besleme': {
    title: '7805 ile 5 V besleme',
    description:
      'İdeal 9 V’luk pil, 7805 gerilim regülatörünün IN ucuna bağlı; GND ucu alt hatta. Girişte 0,33 µF’lık, çıkışta 0,1 µF’lık kondansatör var (ST veri sayfasındaki uygulama devresi). Çıkışa 100 Ω’luk (0,5 W) yük ve voltmetre bağlı. Pilin gerilimini ve yükü değiştirip çıkışı izle.',
    purpose:
      'Değişen ya da yüksek bir gerilimden sabit 5 V elde eder. 7805 girişteki fazla gerilimi kendi üstünde tutar: voltmetre 5,00 V okur, yükten 50,0 mA geçer; regülatörde ≈ 0,24 W ısı açığa çıkar (giriş − çıkış farkı 4 V ile 50 mA’in çarpımı ve 9 V’ta 4,2 mA’lik bekleme akımı). Yükü 1 kΩ yap: akım 5,0 mA’e iner, çıkış yine 5,00 V’ta kalır. Bunun için giriş, çıkıştan en az bırakma gerilimi kadar yüksek olmalıdır (veri sayfasının eğrisinden 50 mA’de ≈ 1,5 V). Pili 6 V yap: fark yetmez, çıkış 4,49 V’a düşer, sembolün çerçevesi turuncu olur ve kartta uyarı çıkar.',
    everyday:
      'Mikrodenetleyici kartlarının, sensörlerin ve TTL mantık devrelerinin klasik 5 V beslemesidir. Fazla gerilimi ısıya çevirdiği için büyük akımda soğutucuya takılır; telefon şarj aletleri gibi verimin önemli olduğu yerlerde yerini anahtarlamalı regülatörler almıştır.',
  },
  'lm317-ayarli': {
    title: 'LM317 ile ayarlı çıkış',
    description:
      'İdeal 12 V’luk pil LM317’nin IN ucuna bağlı. OUT ile ADJ arasında R1 = 240 Ω, ADJ ile alt hat arasında R2 = 720 Ω var; çıkışta 100 Ω’luk (0,5 W) yük ve voltmetre. R2’nin değerini değiştirip çıkışı izle.',
    purpose:
      'İki dirençle istenen çıkış gerilimini ayarlar. LM317, OUT ile ADJ arasında 1,25 V’luk başvuru gerilimini tutar: R1’den 1,25 V / 240 Ω ≈ 5,2 mA geçer ve aynı akım R2’den de geçer. Böylece V_{çıkış} = 1,25 V · (1 + R_{2} / R_{1}) = 1,25 V · (1 + 720 Ω / 240 Ω) = 5,00 V. Voltmetre 5,04 V okur: ADJ ucundan R2’ye ≈ 50 µA daha akar ve 720 Ω’da 0,04 V ekler. Yükten 50,4 mA geçer; LM317’de ≈ 0,39 W ısı açığa çıkar. R2’yi 480 Ω yap: çıkış 3,77 V’a iner (formülle 3,75 V).',
    everyday:
      'Laboratuvar güç kaynaklarında, ayarlı adaptörlerde ve hazır regülatörü bulunmayan gerilimler için kullanılır. R2 yerine bir potansiyometre konunca çıkış 1,25 V’tan girişin biraz altına kadar ayarlanabilir.',
  },
  've-kapisi': {
    title: 'VE kapısının doğruluk tablosu (74HC08)',
    description:
      'Solda 5 V’luk pil. S1 ve S2 anahtarları kapanınca U1’in (74HC08) 1A ve 1B girişlerini 5 V’a bağlar; açıkken R1 ve R2 (10 kΩ, aşağı çekme dirençleri) girişleri 0 V’ta tutar. 1Y çıkışı R3 (330 Ω) üzerinden LED1’i sürer. Kullanılmayan girişler toprakta, 14. bacak (VCC) 5 V’ta, 7. bacak (GND) toprakta. Oynat’a bas, anahtarları aç ve kapa; U1’in kartında doğruluk tablosunun o anki satırı vurgulu.',
    purpose:
      'VE kapısının çıkışı yalnızca iki giriş de 1 iken 1’dir: dört satırdan yalnızca 1 · 1’de LED yanar. O zaman 1Y 4,60 V verir (çıkışın içinde ≈ 46 Ω’luk düşüm; veri sayfası 4,5 V’ta 4 mA’de tipik 4,3 V verir) ve LED’den 8,59 mA geçer. Aşağı çekme direnci olmasaydı açık anahtardaki giriş boşta kalırdı: CMOS girişi akım çekmez, durumu belirsizdir (simülasyon uyarır). Modeli 74LS08 yap: TTL girişi kendisi akım verir (0,4 V’ta 0,4 mA). S2 açıkken 10 kΩ bu girişi ancak 1,67 V’a çekebilir; 0 için en çok 0,8 V gerektiğinden giriş belirsizdir ve 1 okunur: LED yanık kalır (1Y 3,35 V, LED 4,93 mA). R2’yi 1 kΩ yap: giriş 0,40 V’a iner ve 0 okunur. Hiçbir yere bağlanmamış 74LS girişi ≈ 2,6 V’ta kalır ve 1 okunur.',
    everyday:
      'VE mantığı “iki koşul birden” gereken her yerde: pres, iki elle aynı anda basılan iki düğmeyle çalışır (eller makinenin dışında kalır); çamaşır makinesi kapı kapalı ve program seçiliyken başlar; arabanın marşı vites boştayken ve frene basılıyken döner. Sayısal devrelerdeki toplayıcılar ve karşılaştırıcılar da VE kapılarından kurulur.',
  },
  'nand-kapilar': {
    title: 'NAND ile DEĞİL ve VE (74HC00)',
    description:
      'Tek bir 74HC00 (dört NAND kapısı). S1 (A) ve S2 (B) anahtarları 10 kΩ aşağı çekme dirençleriyle. 1. kapı A ile B’nin NAND’ını alır; 2. kapının iki girişi birleşik: DEĞİL gibi çalışıp 1. kapının çıkışını tersler, 2Y A VE B’dir (LED1, yeşil). 4. kapının iki girişi de A’ya bağlı: 4Y DEĞİL A’dır (LED2, kırmızı). 3. kapı kullanılmıyor, girişleri toprakta.',
    purpose:
      'NAND “evrensel” kapıdır: girişleri birleştirilmiş NAND bir DEĞİL kapısıdır (1 ile 1’in NAND’ı 0, 0 ile 0’ınki 1), NAND’ın ardına bir DEĞİL koyunca VE çıkar. A = B = 1 iken 1Y 0, 2Y 1 olur: LED1’den 7,74 mA geçer (yeşil LED’in ileri gerilimi kırmızınınkinden büyük olduğu için LED2’nin 8,59 mA’inden az). A = 0 iken LED2 yanar. VEYA da NAND’la kurulur: girişleri önce DEĞİL’leyip NAND’a vermek yeter (De Morgan kuralı).',
    everyday:
      'Entegre üreticileri uzun yıllar karmaşık devreleri tek tip kapıdan, NAND’dan kurdu: tek tip kapı tek tip üretim demektir. Telefonların ve bellek kartlarının hafızası (NAND flash) da adını bu kapıdan alır.',
  },
  'yarim-toplayici': {
    title: 'Yarım toplayıcı (74HC86 + 74HC08)',
    description:
      'A (S1) ve B (S2) iki ikili basamak; girişler 10 kΩ aşağı çekme dirençli. U1 (74HC86, ÖZEL VEYA) toplamı, U2 (74HC08, VE) eldeyi verir: LED1 (yeşil) toplam S, LED2 (kırmızı) elde C. A ve B, U1’in üstünden U2’nin girişlerine gider. Anahtarlarla dört durumu dene.',
    purpose:
      'İki bitin toplamı: 0 + 0 = 0, 0 + 1 = 1 + 0 = 1 (S = 1), 1 + 1 = 10₂ (S = 0, elde C = 1). Toplam basamağı ÖZEL VEYA’dır (girişler farklıyken 1), elde VE’dir. Toplam 1 iken LED1’den 7,74 mA, elde 1 iken LED2’den 8,59 mA geçer. Önceki basamağın eldesini de toplayan tam toplayıcı iki yarım toplayıcı ve bir VEYA kapısıyla kurulur; sekiz tam toplayıcı yan yana 8 bitlik iki sayıyı toplar.',
    everyday:
      'Her işlemcinin aritmetik birimi toplayıcılardan kuruludur: hesap makinesindeki, telefondaki ve bilgisayardaki her toplama, çıkarma ve çarpma sonunda ÖZEL VEYA ve VE kapılarına iner.',
  },
  'sr-mandal': {
    title: 'NAND ile SR mandal (74HC00)',
    description:
      'İki NAND kapısı birbirinin girişine bağlı: 1Y (Q̅) 2A’ya, 2Y (Q) 1B’ye. BT1 (kur, S̅) 2B’yi, BT2 (sil, R̅) 1A’yı toprağa çeker; bırakılınca R2 ve R1 (10 kΩ, yukarı çekme dirençleri) bu girişleri 5 V’ta tutar. LED1 Q’yu gösterir. Oynat’a bas; BT2’ye bas bırak, sonra BT1’e bas bırak.',
    purpose:
      'Mandal bir bitlik bellektir: BT2’ye basınca Q = 0 olur, bırakınca da 0 kalır; BT1’e basınca Q = 1 olur (LED1 8,59 mA) ve öyle kalır. İki düğme de bırakılmışken (S̅ = R̅ = 1) iki kapı birbirini tutar. İkisine birden basılırsa Q ve Q̅ ikisi de 1 olur (izin verilmeyen durum); bırakınca mandal iki durumdan birine düşer, hangisine düşeceği gerçek entegrede belli değildir (simülasyonda Q = 1). Açılıştaki durum da belli değildir; simülasyon Q = 1 ile başlar.',
    everyday:
      'Makinelerin start-stop (çalıştır-durdur) düğmeleri, “basınca açılıp bırakınca açık kalan” devreler ve bütün flip-flop ve bellek hücreleri mandal ilkesine dayanır. Mekanik anahtarların kontak sıçramasını (titreşimini) temizlemek için de SR mandal kullanılır.',
  },
  'frekans-bolucu': {
    title: 'D flip-flopla frekans bölücü (555 + 74HC74)',
    description:
      'Solda 555 astabil (RA 1 kΩ, RB 6,8 kΩ, C1 100 nF, 5 V) ≈ 1 kHz kare dalga üretir ve U2’nin (74HC74) 1CLK girişini sürer. 1Q̅ 1D’ye bağlı: her yükselen kenarda flip-flop kendi tersini alır. 1P̅R̅E̅ ve 1C̅L̅R̅ 5 V’ta (etkisiz); kullanılmayan 2. flip-flopun girişleri de 5 V’ta. Osiloskobun A kanalı 1Q’yu, B kanalı saati gösterir (1 ms/bölme).',
    purpose:
      'Saatin her yükselen kenarında Q değişir: Q’nun bir periyodu saatin iki periyodu kadardır, frekans yarıya iner. Simülasyonda saat 968 Hz (periyot 1,03 ms; formül 1,44 / ((RA + 2RB) · C) ≈ 986 Hz), Q 484 Hz. Q’yu ikinci flip-flopun saatine verirsen frekans dörde, dört flip-flopla on altıya bölünür (ikili sayıcı). Q’nun kenarı saatin kenarından 74HC74’ün yayılma gecikmesi kadar (5 V’ta ≈ 18 ns) sonra gelir.',
    everyday:
      'Saatlerdeki kuvars kristali 32 768 Hz’te titreşir; on beş flip-flop bunu 2¹⁵’e bölerek tam 1 Hz’lik saniye vuruşunu üretir. Bilgisayarlarda da işlemcinin ve belleğin saatleri tek bir kristalin frekansının bölünüp çarpılmasıyla elde edilir.',
  },
  'yuruyen-isik': {
    title: 'Yürüyen ışık (555 + CD4017)',
    description:
      'Solda 555 astabil (RA 1 kΩ, RB 68 kΩ, C1 2,2 µF, 5 V) ≈ 5 Hz saat üretir; U2 (CD4017) saatin her yükselen kenarında bir sayar ve Q0…Q9 çıkışlarından yalnızca sayımınkini 1 yapar. On LED sayım sırasıyla (LED0 … LED9) altta; katotları ortak hatta, R1 (220 Ω) üzerinden toprağa (bir anda yalnızca biri yandığı için tek direnç yeter). RESET ve CLOCK INHIBIT toprakta.',
    purpose:
      'Işık LED0’dan LED9’a yürür ve başa döner: simülasyonda her adım 213 ms (4,69 Hz; formül 1,44 / ((RA + 2RB) · C) ≈ 4,8 Hz). Yanan LED’den 3,29 mA geçer: CD4017’nin çıkışı zayıftır (5 V’ta 3,2 mA verirken çıkış 2,5 V’a düşer), akımı R1 ile çıkışın kendisi birlikte sınırlar. CO (elde) 0–4’te 1, 5–9’da 0: on adımda bir yükselir, ikinci bir CD4017’yi sürerek 100’e kadar sayılır. RESET’i 5 V’a bağla: ışık LED0’da durur.',
    everyday:
      'Reklam panolarındaki koşan ışıklar, trafikteki yön okları ve eski müzik setlerindeki ses düzeyi göstergeleri sıra sıra yanar. Sayıcının bir çıkışı RESET’e bağlanırsa daha az adımda başa döner: Q6 RESET’e bağlıysa sayaç 0–5 arasında döner (elektronik zar).',
  },
  'bcd-7-segment': {
    title: 'BCD’den 7 segmente (CD4511 + gösterge)',
    description:
      'Dört çift yollu anahtar (S1 = A = 1, S2 = B = 2, S3 = C = 4, S4 = D = 8) U1’in (CD4511) BCD girişlerini sürer: B konumunda giriş 5 V’a (1), A konumunda toprağa (0) bağlanır; böylece giriş hiçbir zaman boşta kalmaz. U1’in a…g çıkışları birer 220 Ω’luk dirençle ortak katotlu göstergeye (DS1, SC56-11EWA) gider; ortak katot toprakta. L̅T̅ ve B̅L̅ 5 V’ta (etkisiz), LE toprakta (mandal açık). Başta S1 ve S3 B konumunda: 1 + 4 = 5.',
    purpose:
      'Kod çözücü dört bitlik ikili sayıyı yedi segmentin açık-kapalı desenine çevirir. Yanan her segmentten 10,0 mA geçer: CD4511’in çıkışı 10 mA verirken 4,10 V’tadır (veri sayfası), segmentte 1,90 V düşer, kalan 2,20 V 220 Ω’da 10 mA eder. 9’dan büyük kodlarda (1010–1111) gösterge söner. B̅L̅’yi toprağa bağla: gösterge kararır; L̅T̅’yi toprağa bağla: bütün segmentler yanar (8, lamba testi). LE’yi 5 V’a bağla: mandal son kodu tutar, anahtarlar etkisiz kalır. Ön direnci olmayan segment 30 mA’i aşar ve yanar.',
    everyday:
      'Saatler, termometreler, akaryakıt pompaları, asansör kat göstergeleri ve fırın zamanlayıcıları rakamları yedi segmentle gösterir. Mikrodenetleyiciler bu kod çözmeyi yazılımla yapar; birçok basamaklı göstergelerde CD4511 gibi kod çözücüler hâlâ kullanılır.',
  },
  'optokuplor-led': {
    title: 'Optokuplörle yalıtılmış LED',
    description:
      'Sol devrede 5 V’luk pil, BT1 düğmesi ve 390 Ω üzerinden PC817’nin içindeki LED’i (1 A, 2 K uçları) besliyor. Sağ devrede ayrı bir 9 V’luk pil, 1 kΩ ve kırmızı LED1 üzerinden PC817’nin çıkış transistörüne (4 C, 3 E) bağlı. İki devre arasında hiç kablo yok (Mesajlar’da sağ devrenin kendi sıfır noktası olduğu yazar). Oynat’a bas, BT1’e basılı tut.',
    purpose:
      'Bir devreden ötekine elektriksel bağlantı olmadan sinyal taşır: bağlantı ışıkladır. Düğmeye basılıyken içteki LED’den 9,7 mA geçer (üstünde 1,22 V düşer). Işık çıkış transistörünü iletime sokar; transistör doyuma girer (C ile E arasında 0,13 V kalır) ve LED1’den 7,1 mA geçer: bu akımı artık sağ devredeki 1 kΩ sınırlar. Düğmeyi bırakınca ikisi de söner. R1’i 3,3 kΩ yap: LED akımı 1,18 mA’e iner, transistör doyumdan çıkar ve çıkış akımını akım aktarma oranı belirler: I_{C} = CTR · I_{F} ≈ %300 · 1,18 mA ≈ 3,55 mA; LED1 sönük yanar.',
    everyday:
      'Şebekeye bağlı cihazlarda alçak gerilimli kontrol devresini şebeke tarafından ayırır: telefon şarj aletleri ve bilgisayar güç kaynakları çıkış geriliminin bilgisini optokuplörle şebeke tarafına geri gönderir. Endüstriyel kontrol cihazlarının (PLC) girişleri, röle ve motor sürücü kartları da optokuplörle korunur.',
  },
  'schottky-1n4001': {
    title: 'Schottky ile 1N4001’in ileri gerilimi',
    description:
      'İdeal 5 V’luk pil iki kolu besliyor: solda 470 Ω ve 1N5819 Schottky diyot, sağda 470 Ω ve 1N4001 (silisyum pn diyot). Her diyodun gerilimini ayrı bir voltmetre ölçüyor.',
    purpose:
      'İki diyot türünün ileri gerilimini karşılaştırır. İki koldan da ≈ 10 mA geçer; 1N4001’de 0,60 V, 1N5819’da yalnızca 0,18 V düşer. Schottky diyotta eklem metal ile yarı iletken arasındadır: engel daha alçaktır, aynı akım daha küçük gerilimle geçer. Diyotta harcanan güç de bu yüzden küçüktür: 5,6 mW’a karşı 1,8 mW. Bedeli ters yöndeki sızıntıdır: iki diyodu da ters çevir (F); 5 V’ta 1N5819’dan ters yönde 45 µA geçer, 1N4001’den yalnızca 0,1 µA (yaklaşık 450 kat az). Schottky’nin ters akımı ters gerilimle artar: veri sayfasının 25 °C eğrisine göre 20 V’ta ≈ 0,13 mA, 40 V’a yakın ≈ 0,29 mA.',
    everyday:
      'Schottky diyotlar düşük ileri gerilimin verim demek olduğu yerlerde kullanılır: anahtarlamalı güç kaynaklarının çıkışında, güneş panellerinde (akünün geceleri panele geri boşalmasını önleyen diyot) ve pilin ters takılmasına karşı koruma devrelerinde. Hızlı açılıp kapandıkları için yüksek frekanslı doğrultmaçlarda da tercih edilirler.',
  },
  'kopru-diyot': {
    title: 'Köprü diyot (KBP307) ile tam dalga doğrultmaç',
    description:
      'Topraktan yalıtılmış bir AC kaynak (50 Hz, 10 V tepe; bir transformatörün ikincil sargısı gibi) KBP307 köprü diyodunun ~ uçlarına bağlı; dört diyot tek paketin içinde. + ve − uçları 1 kΩ’luk yükü besliyor; S1 kapatılınca yüke 22 µF’lık filtre kondansatörü bağlanır. Voltmetre yükün DC (ortalama) gerilimini, osiloskobun A kanalı yükün gerilimini gösteriyor; toprak köprünün − ucunda.',
    purpose:
      'İki yarım dalgayı da aynı yöne çevirir: her yarıda köprünün karşılıklı iki diyodu iletir, yükün akımı hep + uçtan girer. Filtresiz tepe 8,74 V: kaynağın tepesinden ≈ 1,26 V, iletimdeki iki diyotta düşer. Voltmetre 5,24 V okur. S1’i kapat: kondansatör tepelerde dolup aralarda yükü besler; çıkış 6,32 V ile 8,72 V arasında 100 Hz’le dalgalanır, voltmetre 7,59 V okur. Aynı 22 µF ve 1 kΩ’la yarım dalga doğrultmaçta dalgalanma ≈ 4,3 V’tur: tam dalgada kondansatör iki kat sık dolduğu için dalgalanma yaklaşık yarıya iner. Kondansatörü 470 µF yap: dalgalanma 0,14 V’a iner.',
    everyday:
      'Adaptörlerde, akü şarj cihazlarında ve şebeke beslemeli neredeyse her cihazın girişinde dört diyot tek bir köprü paketindedir: KBP gibi düz paketler devre kartına takılır, büyük akımlı metal gövdeli köprüler soğutucuya vidalanır.',
  },
  'tristor-mandal': {
    title: 'Tristörle mandallı LED',
    description:
      '9 V’luk pil; normalde kapalı BT2 (Durdur) düğmesi, 470 Ω ve kırmızı LED üzerinden MCR100-6 tristörünün anotunu besliyor, katot alt hatta. Normalde açık BT1 (Başlat) düğmesi 10 kΩ’luk RG üzerinden kapıya akım verir. Oynat’a bas; BT1’e bir kez basıp bırak, sonra BT2’ye bas.',
    purpose:
      'Bir kez tetiklenince kendi kendini tutan (mandallanan) bir anahtardır. BT1’e basınca kapıdan 0,83 mA geçer (tetikleme akımı I_{GT} ≈ 40 µA’den çok büyük): tristör iletime geçer, LED’den 13,6 mA geçer ve anot ile katot arasında 0,82 V kalır. BT1’i bırakınca kapı akımı kesilir ama LED yanmaya devam eder: anot akımı tutma akımının (I_{H} ≈ 0,5 mA) üstünde kaldıkça tristör iletir. Söndürmenin yolu anot akımını kesmektir: BT2’ye basınca akım sıfıra iner ve tristör keser; BT2’yi bırakınca LED, BT1’e yeniden basılana kadar sönük kalır. Transistör anahtar (Deney 9) ise ancak tabanına akım verildiği sürece iletir.',
    everyday:
      'Hırsız alarmları (bir kez tetiklenince sensör eski hâline dönse de çalmaya devam eder) ve güç kaynaklarının aşırı gerilim koruması (crowbar) tristörle kurulur; ışık ayarlı dimmerler aynı aileden triyak kullanır. Büyük tristörler motor sürücülerinde ve yüksek gerilimli doğru akım iletim hatlarında binlerce amperi anahtarlar.',
  },
};

export const tr = {
  site: {
    name: SITE_NAME,
  },
  app: {
    noScript: `${SITE_NAME} tarayıcıda JavaScript ile çalışır. Lütfen JavaScript’i etkinleştir.`,
    loading: 'Yükleniyor…',
  },
  devices: {
    names: DEVICE_NAMES,
    pins: PIN_NAMES,
    pinTags: PIN_TAGS,
    pinShort: PIN_SHORT,
    descriptions: DEVICE_DESCRIPTIONS,
    ledColors: OPTION_LABELS.color!,
    waveforms: OPTION_LABELS.waveform!,
  },
  library: {
    title: 'Parçalar',
    search: 'Parça ara…',
    searchLabel: 'Parça ara',
    noResults: 'Bu aramayla eşleşen parça yok.',
    categories: {
      sources: 'Kaynaklar',
      passive: 'Pasif',
      semiconductors: 'Yarı iletkenler',
      transistors: 'Transistörler',
      ics: 'Entegreler',
      logic: 'Lojik entegreler',
      instruments: 'Laboratuvar cihazları',
      switches: 'Anahtarlar ve koruma',
      outputs: 'Çıkış elemanları',
      sensors: 'Sensörler',
      meters: 'Ölçü aletleri',
    },
    hint: 'Sürükleyip tuvale bırak ya da seçip tuvale tıkla.',
    close: 'Kütüphaneyi kapat',
    collapse: 'Kütüphaneyi daralt',
    open: 'Parça kütüphanesini aç',
    recent: 'Son',
    recentLabel: 'Son kullanılan parçalar',
    listLabel: 'Parça listesi (oklarla gez, Enter: tuvalin ortasına ekle)',
    add: (name: string) => `${name} ekle`,
  },
  toolbar: {
    library: 'Parça kütüphanesi',
    select: 'Seç',
    selectTitle: 'Seç ve taşı',
    wire: 'Kablo',
    wireTitle: 'Kablo çek (W)',
    rotate: 'Döndür',
    rotateTitle: 'Döndür (R)',
    flip: 'Ters çevir',
    flipTitle: 'Ters çevir (F)',
    remove: 'Sil',
    removeTitle: 'Seçileni sil (Delete)',
    undo: 'Geri al',
    undoTitle: 'Geri al (Ctrl+Z)',
    redo: 'Yinele',
    redoTitle: 'Yinele (Ctrl+Y)',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    fit: 'Devreyi ekrana sığdır',
    zoomLevel: 'Yakınlaştırma',
    fitTitle: 'Devreyi ekrana sığdır (Shift+1)',
    fullscreen: 'Tam ekran',
    fullscreenTitle: 'Tam ekran: yalnızca devre şeması (çıkmak için Esc)',
    fullscreenExit: 'Tam ekrandan çık',
    libraryPanel: 'Parça kütüphanesi',
    railPanel: 'Araç şeridi (Parça ekle, Bağla)',
    inspectorPanel: 'İnceleme paneli',
    notebookPanel: 'Defter',
    settings: 'Ayarlar',
    tools: 'Araç',
    view: 'Görünüm',
    zoom: 'Yakınlık',
    saved: 'Tarayıcıda kaydedildi',
    saveFailed: 'Kaydedilemedi',
    saveFailedTitle:
      'Bu tarayıcı devreyi saklamıyor (gizli pencere ya da kapalı site verisi). Devreyi korumak için devre menüsünden Bilgisayara indir.',
  },
  settings: {
    title: 'Ayarlar',
    resistorStyle: 'Direnç sembolü',
    zigzag: 'Zigzag',
    iec: 'Kutu (IEC)',
    wireScale: 'Kablo gerilimi renkleri',
    classic: 'Klasik',
    colorblind: 'Renk körlüğüne uygun',
    stored: 'Bu tarayıcıda saklanır',
    nodeVoltages: 'Düğüm gerilimlerini yaz',
    nodeVoltagesNote: 'Her düğümün yanında küçük değer etiketi',
    sound: 'Sesi çal (hoparlör, buzzer)',
    soundNote: 'Yalnızca ×1 hızda çalar',
    magneticField: 'Manyetik alanı göster',
    magneticFieldNote:
      'Kabloların iki yanında ⊙ (alan sayfadan dışarı) ve ⊗ (sayfaya doğru): sağ el kuralı, başparmak geleneksel akımın yönünde. Bobinlerde alan çizgileri ve N, S kutupları. Akım büyüdükçe işaretler sıklaşır ve koyulaşır.',
    currentSection: 'Akım ve görünüm',
    currentDots: 'Akım noktalarını göster',
    welcome: 'İlk açılış turunu göster',
    shortcuts: 'Kısayollar (?)',
  },
  theme: {
    label: 'Tema',
    options: { system: 'Sistem', light: 'Açık', dark: 'Koyu' } as Record<string, string>,
    notes: { light: 'Açık zemin', dark: 'Koyu zemin' } as Record<string, string>,
    systemNote: (theme: string) => `Cihazın ayarına uyar (şu an ${theme === 'dark' ? 'koyu' : 'açık'})`,
    button: (choice: string, theme: string) =>
      `Tema: ${choice === 'system' ? `Sistem, şu an ${theme === 'dark' ? 'koyu' : 'açık'}` : choice === 'dark' ? 'Koyu' : 'Açık'}`,
  },
  canvas: {
    label: 'Devre şeması',
    empty: 'Başlamak için sağdaki defterde “Parça ekle”ye bas ve bir parça adı yaz.',
    emptyAction: 'Örneklerden başla',
    emptyMobile: 'Parça eklemek için alttaki **Parça** düğmesine dokun.',
    wiringActive: 'Kablo çiziliyor: bir pine ya da kabloya dokun',
    cancelWire: 'İptal',
    dropHint: 'Uca bırak: bağla',
    escCancel: 'vazgeç',
    /** Kablo bir uçta bitmeden bırakıldı (ya da bir uca tıklanıp sürüklenmedi): tıklayarak yol çizme. */
    clickRoute: 'Tıklayarak yol çiz',
    clickRouteHint: 'Her tıklama bir köşe koyar; bir uca ya da kabloya tıklayınca kablo biter',
    clickRouteFinish: 'çift tık: burada bitir',
    /** Kablo bırakılan iki uç dışında da bağlandı (köşesi bir uca ya da kabloya denk geldi). */
    unexpectedLink: (names: readonly string[]) =>
      `Kablo, bıraktığın iki uçtan başka ${names.length > 1 ? 'şunlara' : 'şuna'} da bağlandı: ${names.join(', ')}.`,
  },
  sim: {
    play: 'Oynat',
    pause: 'Duraklat',
    stop: 'Durdur',
    stopTitle: 'Durdur: LED’ler onarılır, kondansatörler başlangıç gerilimine döner',
    time: 'Zaman',
    speed: 'Hız',
    speedTitle: 'Gerçek 1 saniyede simülasyonda ne kadar zaman geçer',
    speedDialog: 'Simülasyon hızı',
    realtime: 'gerçek zaman',
    speedNote: (time: string) => `1 s’de ${time}`,
    speedPresets: {
      realtime: 'Gerçek zaman',
      slow: 'Yavaş',
      verySlow: 'Çok yavaş',
      slowMotion: 'Ağır çekim',
      scope: 'Osiloskoba göre',
    },
    scopeSweep: 'tarama ≈ 0,2 s',
    scopeSweepMissing: 'devrede osiloskop yok',
    fineSpeed: 'İnce ayar',
    speedSentence: (time: string) => `Gerçek 1 saniyede simülasyonda **${time}** geçer.`,
    region: 'Simülasyon',
    electronFlow: 'Elektron akışını göster',
    electronNote: 'Elektronlar, geleneksel akım yönünün tersine hareket eder.',
    conventionalNote: 'Noktalar geleneksel akım yönünü gösterir: dış devrede + uçtan − uca.',
    stoppedByEdit: 'Devrenin yapısı değiştiği için simülasyon durduruldu.',
    /**
     * "Sonuçlar doğru kalır": çözüm simülasyon zamanında doğru kalır (kesilen kare yalnızca kalan süreyi atlar;
     * tests/kare-butcesi.test.ts) ve ölçü aletlerinin ≈ okumaları simülasyon zamanındaki pencerelerde
     * (liveReadout.ts, DISPLAY_WINDOW × hız) toplanır: geride kalınca okuma geç gelir ama aynı süreyi kapsar.
     */
    lagging:
      'Simülasyon gerçek zamana yetişemiyor: devre bu cihaz için ağır ya da frekans yüksek. Süre daha yavaş akar ama sonuçlar doğru kalır. Hızı düşürebilir ya da osiloskopta Oto’ya basabilirsin.',
    cannotRun: 'Simülasyon başlamadı:',
    status: { running: 'Çalışıyor', paused: 'Duraklatıldı', stopped: 'Durduruldu' },
    legend: 'Kablo gerilimi',
    legendRms: 'Kablo gerilimi · etkin',
    legendTitle: 'Gösterim',
    legendChip: (v: string) => `Gerilim ±${v}`,
    legendConventional: 'Akım · geleneksel yön',
    legendElectron: 'Akım · elektron yönü',
    legendIons: 'Suda iyonlar · + akım yönünde, − ters',
    legendField: 'Manyetik alan · ⊙ dışarı, ⊗ içeri',
  },
  readout: {
    voltage: 'Gerilim',
    current: 'Akım',
    power: 'Güç',
    powerUsed: 'Harcanan güç',
    terminalVoltage: 'Uç gerilimi',
    outputCurrent: 'Verdiği akım',
    powerDelivered: 'Verdiği güç',
    internalLoss: 'İç dirençte kaybolan güç',
    energy: 'Depolanan enerji (½CV²)',
    inductance: 'Endüktans',
    coilEnergy: 'Depolanan enerji (½LI²)',
    inductorRising: 'Akım artıyor: bobin bu değişime karşı koyar (Lenz), uçlarında v = L·di/dt kadar gerilim var.',
    inductorFalling: 'Akım azalıyor: bobin depoladığı enerjiyi devreye geri veriyor (v = L·di/dt).',
    inductorSteady: 'Akım değişmiyor: bobin, sargı direnci kadar bir dirençtir.',
    turnsRatio: 'Sarım oranı N₁ : N₂',
    primary: 'Birincil (P)',
    secondary: 'İkincil (S)',
    powerInOut: 'Giriş / çıkış gücü',
    timerOutput: 'Çıkış',
    timerHigh: 'Yüksek',
    timerLow: 'Düşük',
    timerThreshold: 'THRES / eşik (2/3·V_CC)',
    timerTrigger: 'TRIG / eşik (1/3·V_CC)',
    timerDischarge: 'Deşarj anahtarı',
    timerNote:
      'TRIG 1/3·V_CC’nin altına inince çıkış yüksek olur ve deşarj anahtarı açılır; THRES 2/3·V_CC’yi geçince çıkış düşer ve anahtar kapanarak DISCH’i toprağa bağlar. Kondansatörün dolma ve boşalma süresi (τ = R·C) zamanlamayı belirler.',
    arduinoUsbCurrent: 'USB’den çekilen akım',
    arduinoBoard: '5V ucu',
    arduinoSerial: 'Seri ekran',
    arduinoIdle: 'Program yok',
    arduinoModes: ['giriş', 'giriş (çekme)', 'DÜŞÜK', 'YÜKSEK'] as const,
    arduinoNote:
      'Program işlemcide gerçek zamanlamayla çalışır: çıkış pini 0 ya da 5 V’u ≈ 25 Ω’luk iç dirençle verir, giriş pini gerilimi eşikle (2,6 V / 2,15 V) okur, analogRead A0–A5’in gerilimini 5 V’a göre 0–1023’e çevirir.',
    opampDifferential: 'Giriş farkı (v₊ − v₋)',
    opampOutput: 'Çıkış gerilimi',
    opampCurrent: 'Çıkış akımı',
    opampModes: {
      linear: 'Doğrusal',
      high: 'Pozitif doyumda',
      low: 'Negatif doyumda',
      slewing: 'Eğim sınırında (0,5 V/µs)',
      limited: 'Akım sınırında (25 mA)',
    } as Record<'linear' | 'high' | 'low' | 'slewing' | 'limited', string>,
    opampNotes: {
      linear:
        'Çıkış = A · (v₊ − v₋), A ≈ 200 000. Geri besleme varsa çıkış, giriş farkını neredeyse sıfırda tutacak değere gelir (sanal kısa devre): kazancı dirençler belirler.',
      high: 'Giriş farkı, çıkışı V+’nın ≈ 1 V altına kadar sürüyor: çıkış daha yükseğe çıkamaz (doyum). Karşılaştırıcıda bu “yüksek” durumudur.',
      low: 'Giriş farkı, çıkışı V−’nin ≈ 1 V üstüne kadar sürüyor: çıkış daha alçalamaz (doyum). Karşılaştırıcıda bu “düşük” durumudur.',
      slewing: 'Çıkış en fazla 0,5 V/µs hızla değişebilir: hızlı ve büyük sinyaller üçgenleşir (eğim sınırı).',
      limited: 'Çıkıştan çekilen akım iç koruma sınırında (≈ 25 mA): çıkış kısa devre ya da yük çok küçük.',
    } as Record<'linear' | 'high' | 'low' | 'slewing' | 'limited', string>,
    averagePower: 'Ortalama güç',
    spl1m: 'Ses basıncı (1 m)',
    spl10cm: 'Ses basıncı (10 cm)',
    speakerNote:
      'Bobinden geçen değişen akım mıknatısın alanında bir kuvvetle (F = B·I·L) zarı ileri geri iter; zar havayı titreştirir. Ses basıncı zarın ivmesiyle orantılıdır. Doğru akım zarı yalnızca bir yana iter, ses vermez.',
    buzzerOn: 'Ötüyor (2,4 kHz)',
    buzzerOff: 'Sessiz',
    buzzerNote: 'İçindeki osilatör bobini 2,4 kHz’te açıp kapar; çekilen demir diyafram titreşir. ≈ 3 V’un altında osilatör çalışmaz.',
    fuseHeat: 'Telin ısınması (erime: %100)',
    fuseBlown: 'Attı (tel eridi)',
    fuseNote:
      'Tel akımın karesiyle ısınır (Joule): büyük akım teli çabuk eritir (I²t), anma akımına yakın akımlarda tel ısısını çevreye verip dengede kalır.',
    fuseBlownNote: 'Tel eridi, devre açık. Arızayı (kısa devreyi) giderip sağ tıklayarak “Onar”ı seç: yeni sigorta takılır.',
    potPosition: 'Sürgünün konumu',
    potHalves: 'Direnç 1–S / S–3',
    potWiper: 'Sürgünün gerilimi (3. uca göre)',
    potNote: 'Sürgü direnci ikiye böler: gerilim bölücü. Sürgüden akım çekilmiyorsa V_{S3} = V_{13} · R_{S3} / R_{13}; sürgüye yük bağlanınca gerilim bu değerin altına düşer.',
    ldrIlluminance: 'Aydınlık',
    ldrNote:
      'Işık, kadmiyum sülfürdeki elektronları serbest bırakır (fotoiletkenlik): ışık arttıkça taşıyıcı sayısı artar, direnç azalır. R = R₁₀ · (E / 10 lx)^{−γ}.',
    resistanceNow: 'Direnç',
    temperature: 'Sıcaklık',
    selfHeating: 'Öz ısınma',
    ntcNote:
      'Sıcaklık arttıkça yarı iletken seramikte daha çok yük taşıyıcı serbest kalır ve direnç üstel olarak azalır: R ≈ R₂₅ · e^{B·(1/T − 1/T₂₅)}, B = 3977 K.',
    filament: 'Filaman sıcaklığı',
    lampLight: 'Işık (anma değerine göre)',
    lampNote: (cold: string) =>
      `Tungstenin direnci sıcaklıkla artar: soğukken ${cold}. Yakıldığı an akım büyüktür, filaman ısındıkça direnç artar ve akım anma değerine iner. Isınan filaman ışınımla soğur; ışık sıcaklıkla çok hızlı artar.`,
    lampBurnedNote: 'Filaman eridi ve koptu: lamba açık devredir. Durdur’a bas ya da sağ tıklayıp “Onar”ı seç.',
    motorSpeed: 'Hız',
    motorRpm: (rpm: string) => `${rpm} dev/dk`,
    motorEmf: 'Zıt EMK (e = k·ω)',
    motorTorque: 'Motor torku (k·I)',
    motorLoadPower: 'Yüke verilen güç',
    motorStalled: 'Motor dönmüyor: zıt EMK yok, akımı yalnızca sargı direnci sınırlıyor (I = V / R). Uzun sürerse sargı ısınır.',
    motorGenerating:
      'Motor jeneratör gibi çalışıyor: dönen mil zıt EMK üretiyor ve akım devreye geri akıyor. Bu akım mile ters yönde tork uygular (Lenz): motor frenlenir.',
    motorRunning:
      'Dönen sargıda hızla orantılı bir zıt EMK (e = k·ω) oluşur ve akımı azaltır: I = (V − e) / R. Yük arttıkça hız düşer, akım artar.',
    relayEnergized: 'Çekili: C–NA kapalı, NK açık',
    relayReleased: 'Bırakılmış: C–NK kapalı, NA açık',
    relayCoil: 'Sargı',
    relayThresholds: 'Çekme / bırakma akımı',
    relayContact: 'Kontak akımı',
    relayNote:
      'Sargıdan geçen akım demir çekirdeği mıknatıslar ve paleti çeker (elektromıknatıs); palet kontağı değiştirir. Çekili paletin hava aralığı kapalı olduğu için onu tutmak çekmekten çok daha az akım ister. Sargı ile kontak arasında iletken yol yoktur.',
    transformerNote:
      'Birincildeki değişen akım çekirdekte değişen bir manyetik akı oluşturur; bu akı ikincilde ε = −N₂·dΦ/dt kadar gerilim indükler (Faraday). Gerilim oranı ≈ N₁ / N₂, akım oranı bunun tersi. Doğru akımda akı değişmez, ikincilde gerilim olmaz. İki sargı arasında iletken yol yoktur (galvanik yalıtım).',
    forwardVoltage: 'Gerilim (anot − katot)',
    brightness: 'Parlaklık',
    state: 'Durum',
    open: 'Açık',
    closed: 'Kapalı',
    burned: 'Yanmış',
    voltageAcross: 'Uçları arasındaki gerilim',
    currentSourceOpen: 'Akacak yol yok (açık devre): akım kaynağı akım vermiyor.',
    currentSourceNote: (current: string, voltage: string) =>
      `Kaynak ${current} veriyor; uçlarındaki ${voltage} gerilimi dış devre belirliyor (dirençte V = I · R). Akım ok yönünde 2. uçtan çıkar.`,
    reading: 'Gösterge',
    drawnCurrent: 'Devreden çektiği akım',
    voltageDrop: 'Üzerindeki gerilim düşümü',
    charging: 'Kondansatör doluyor.',
    discharging: 'Kondansatör boşalıyor.',
    steady: 'Akım yok: kondansatörün gerilimi değişmiyor.',
    forwardBiased: 'İleri yönde kutuplanmış: akım anottan katoda geçer.',
    reverseBiased: 'Ters yönde kutuplanmış: yalnızca çok küçük bir sızıntı akımı geçer.',
    burnedNote: 'Yanmış LED açık devredir. Durdur’a bas ya da sağ tıklayıp “Onar”ı seç.',
    ledLimits: (vf: string, max: string) => `20 mA’de ileri gerilim ≈ ${vf}; en fazla ${max}.`,
    switchClosedNote: (r: string) => `Kapalı anahtar ${r} değerinde bir dirençtir.`,
    pressed: 'basılı',
    dcOutput: 'DC çıkış (+ − −)',
    scrOn: 'iletimde',
    scrOff: 'kesimde',
    gateCurrent: 'Kapı akımı (I_{G})',
    anodeCurrent: 'Anot akımı',
    scrNote: (on: boolean) =>
      on
        ? 'İletimde: kapı akımı kesilse de anot akımı tutma akımının (≈ 0,5 mA) üstünde kaldıkça iletir. Kesmek için anot akımını kes (ör. düğmeyle ya da beslemeyi kapatarak).'
        : 'Kesimde: anottan katoda akım geçmez. Kapıdan ≈ 40 µA (I_{GT}) akım verilince ve anot katottan pozitifken iletime geçer.',
    ledCurrent: 'LED akımı (I_{F})',
    outputCurrent2: 'Çıkış akımı (I_{C})',
    optoNote: (ctr: string, ic: string, saturated: boolean) =>
      saturated
        ? `Çıkış doymada: dış devre CTR · I_{F}’den (${ctr}) az akım çekiyor, V_{CE} ≈ 0,1 V. LED ile çıkış arasında elektriksel bağ yok; bağı ışık kurar.`
        : `I_{C} = CTR · I_{F} = ${ctr} (${ic}). LED ile çıkış arasında elektriksel bağ yok; bağı ışık kurar.`,
    logicSupply: 'Besleme (VCC − GND)',
    logicSupplyCurrent: 'Besleme akımı',
    logicQ: '1Q · 2Q',
    logicCount: 'Sayaç',
    logicDigit: 'Rakam',
    logicUnpowered: 'Entegre beslenmiyor: çıkışlar sürülmüyor.',
    segDigit: 'Gösterilen',
    segTotal: 'Toplam akım',
    segMax: 'En büyük segment akımı',
    segBlank: 'sönük',
    segUnknown: 'rakam değil',
    regInput: 'Giriş',
    regOutput: 'Çıkış',
    inputMinusOutput: 'Giriş − çıkış',
    regulatorDropout: (needed: string) =>
      `Giriş yetmiyor: çıkışın ayarlanan değeri tutabilmesi için giriş, çıkışın en az ${needed} (bu akımda bırakma gerilimi) üstünde olmalı. Çıkış girişin ${needed} altında kalıyor.`,
    lm317Note: (needed: string) =>
      `LM317 çıkışı ADJ ucunun 1,25 V üstünde tutar: V_{çıkış} = 1,25 V · (1 + R_{2} / R_{1}) + I_{ADJ} · R_{2} (R_{1}: OUT ile ADJ arası, R_{2}: ADJ ile toprak arası, I_{ADJ} ≈ 50 µA: ADJ ucundan R_{2}’ye akan akım). Giriş, çıkışın en az ${needed} (bu akımda bırakma gerilimi) üstünde olmalı.`,
    /** `load`: çıkış akımı başvuru gerilimini yük regülasyonu kadar düşürür; sonucu değiştiriyorsa yazılır. */
    lm317Formula: (r1: string, r2: string, adj: string, vout: string, load: { readonly current: string; readonly drop: string; readonly vout: string } | null) =>
      `V_{çıkış} = 1,25 V · (1 + R_{2} / R_{1}) + I_{ADJ} · R_{2} = 1,25 V · (1 + ${r2} / ${r1}) + ${adj} · ${r2} = ${vout}. R_{1}: OUT ile ADJ arası, R_{2}: ADJ ile toprak arası, I_{ADJ}: ADJ ucundan R_{2}’ye akan akım.` +
      (load ? ` Çıkış akımı (${load.current}) başvuru gerilimini yük regülasyonu kadar düşürür; çıkış ${load.drop} iner: ${load.vout}.` : ''),
    reg7805Note: (needed: string) =>
      `7805 çıkışı GND'ye göre 5 V'ta tutar; giriş çıkışın en az ${needed} (bu akımda bırakma gerilimi, ST veri sayfası) üstünde olmalı. Giriş − çıkış farkı ile akımın çarpımı ısı olarak harcanır.`,
    bridgeNote: 'Her yarım periyotta iki diyot seri iletir: çıkış, AC girişin anlık değerinden iki diyot gerilimi (KBP307’de 10 mA’de ≈ 0,64 V, 1 A’de ≈ 0,93 V her biri) kadar düşüktür.',
    spdtNote: (to: string, open: string, r: string) => `C ucu ${to} ucuna bağlı (kapalı kontak ${r}); ${open} ucu açıkta, ondan akım geçmez.`,
    released: 'bırakılmış',
    switchOpenNote: 'Açık anahtar akım geçirmez; uçları arasındaki gerilim devrenin geri kalanına bağlıdır.',
    idealVoltmeter: 'İdeal voltmetre devreden hiç akım çekmez.',
    realVoltmeter: (r: string, i: string) => `İç direnci ${r}: ölçtüğü devreden ${i} çekiyor.`,
    idealAmmeter: 'İdeal ampermetrenin direnci sıfırdır; üzerinde gerilim düşmez.',
    realAmmeter: (r: string, drop: string) => `İç direnci ${r}: devrede ${drop} gerilim düşümüne yol açıyor.`,
    instant: 'Anlık değer',
    dcMode: 'DC kipi: son periyottaki ortalama değer.',
    acMode: 'AC kipi: etkin değer, √(ortalama v²).',
    instantVoltage: 'Anlık gerilim',
    peakVoltage: 'Tepe gerilimi',
    rmsVoltage: 'Etkin değer',
    frequency: 'Frekans',
    period: 'Periyot',
    acFormula: {
      sine: 'v(t) = V_{m} · sin(2π · f · t); etkin değer V_{m} / √2.',
      square: 'Kare dalga: yarım periyot +V_{m}, yarım periyot −V_{m}; etkin değer V_{m}.',
      triangle: 'Üçgen dalga: gerilim doğrusal artıp azalır; etkin değer V_{m} / √3.',
    } as Record<string, string>,
    withOffset: (offset: string) => `DC kayma ${offset}: bütün dalga bu kadar yukarı kayar.`,
    outputVoltage: 'Çıkış gerilimi (OUT − COM)',
    openCircuit: 'Açık devre genliği',
    output: (n: number) => `${n}. çıkış`,
    cc: 'akım sınırında (CC)',
    cv: 'sabit gerilim (CV)',
    funcgenNote:
      'Çıkış direnci 50 Ω: yük akımı arttıkça çıkış gerilimi düşer (50 Ω’luk yükte genlik yarıya iner).',
    funcgenEarthed: ' COM ucu şebeke toprağına bağlı: devrenin toprağıyla aynı noktadır.',
    none: 'yok',
    tankNote:
      'Su, içinde çözünmüş iyonlar (Ca²⁺, Na⁺, Cl⁻, HCO₃⁻…) olduğu için iletir: suda akımı iyonlar taşır, katyonlar akım yönünde, anyonlar ters yönde sürüklenir. Kuru prob açık devredir. Yük, metal ile su arasında ancak elektrolizle geçer (anotta O₂ çıkar ya da metal çözünür, katotta H₂ çıkar); bunun için elektrotlarda ≈ 1,5–2 V harcanır (polarizasyon). Akım, ortak probdan suya geçen akımdır.',
    polarization: 'Elektrotlarda (elektroliz)',
    dcsupplyNote:
      'Yük, akım sınırını aşmaya çalışınca kaynak sabit akıma (CC) geçer ve çıkış gerilimi düşer; kısa devrede akım sınırda kalır.',
    scopeInput: (real: boolean, earthed: boolean) =>
      `${real ? 'Giriş 1 MΩ ‖ 25 pF: devreden çok küçük bir akım çeker.' : 'İdeal giriş: devreden akım çekmez.'}${
        earthed ? ' COM şebeke toprağına bağlı: devrenin toprağıyla aynı noktadır.' : ''
      }`,
    collectorCurrent: 'Kollektör akımı I_{C}',
    baseCurrent: 'Baz akımı I_{B}',
    vce: 'V_{CE}',
    vbe: 'V_{BE}',
    gain: 'I_{C} / I_{B}',
    drainCurrent: 'Drain akımı I_{D}',
    vds: 'V_{DS}',
    vgs: 'V_{GS}',
    region: 'Bölge',
    regions: {
      cutoff: 'Kesim',
      active: 'Aktif',
      saturation: 'Doyum',
      ohmic: 'Omik (doğrusal)',
      reverse: 'Ters aktif',
    } as Record<string, string>,
    bjtNotes: {
      cutoff: 'Kesim: B-E eklemi iletimde değil; transistör açık bir anahtar gibi, I_{C} ≈ 0.',
      active: 'Aktif bölge: I_{C} ≈ β · I_{B}; transistör yükselteç gibi çalışır.',
      saturation: 'Doyum: transistör kapalı bir anahtar gibi; I_{C} artık β · I_{B}’den küçüktür ve dış devre belirler.',
      reverse:
        'Ters aktif: B-E değil B-C eklemi iletimde; kollektör ile emetör yer değiştirmiş gibi çalışır ve kazanç çok düşüktür (β_{R} ≈ 8). Transistör ters bağlanmış olabilir.',
    } as Record<string, string>,
    fetNotes: {
      cutoff: 'Kesim: kanal kapalı, I_{D} ≈ 0.',
      ohmic: 'Omik bölge: kanal V_{GS} ile değişen bir direnç gibi davranır (anahtar kapalı).',
      saturation: 'Doyum (sabit akım) bölgesi: I_{D} neredeyse yalnızca V_{GS}’ye bağlıdır; yükselteç burada çalışır.',
    } as Record<string, string>,
    zenerBreakdown: 'Kırılma bölgesinde: uçlarındaki gerilim ≈ V_{Z} ve akımla çok az değişir.',
    zenerOff: 'Kırılma geriliminin altında: ters yönde yalnızca çok küçük bir sızıntı akımı geçer.',
    channel: (c: string) => `Kanal ${c}`,
    scopeNote: 'Ekran, tuvalin köşesindeki osiloskop panelinde çizilir.',
  },
  scope: {
    title: 'Osiloskop',
    collapse: 'Osiloskop panelini küçült',
    expand: 'Osiloskop panelini aç',
    screen: 'Osiloskop ekranı',
    timePerDiv: 'Zaman/bölme',
    voltsPerDiv: 'Volt/bölme',
    up: 'Yukarı kaydır',
    down: 'Aşağı kaydır',
    trigger: 'Tetik',
    auto: 'Oto',
    autoTitle: 'Bölme ayarlarını sinyale göre seç',
    /** Kartta Oto düğmesinin yanındaki açıklama (föy "Oto’ya bas" der). */
    autoHint: 'Volt/bölme ve zaman/bölmeyi sinyale göre seçer',
    channel: (c: string) => `Kanal ${c}`,
    notConnected: 'bağlı değil',
    stopped: 'Ekranı görmek için Oynat’a bas.',
    rolling: 'Tetiklenmiyor; ekran kayıyor.',
    peakToPeak: 'Tepe-tepe',
    rms: 'Etkin',
    frequency: 'f',
    perDiv: '/b',
    mode: 'Kip',
    modes: { yt: 'A ve B (Y-t)', add: 'A + B (ADD)', xy: 'X-Y (A yatay, B dikey)' } as Record<string, string>,
    invertB: 'B ters (INV)',
    inverted: 'ters',
    coupling: 'Kuplaj',
    couplings: { dc: 'DC', ac: 'AC', gnd: 'GND' } as Record<string, string>,
    sum: (inverted: boolean) => (inverted ? 'A − B' : 'A + B'),
  },
  examples: {
    section: 'Örnekler',
    button: 'Örnekler',
    dialogTitle: 'Örnekler',
    /** Örnekler penceresi: yan liste, gruplar, kartlar ve arama. */
    browser: {
      searchPlaceholder: 'Devre, parça ya da deney ara',
      searchLabel: 'Örnek ara',
      searchHint: '“/” tuşu aramaya gider',
      count: (n: number) => `${n} devre`,
      results: (q: string, n: number) => `“${q}” için ${n} sonuç`,
      empty: 'Bu aramayla eşleşen devre yok.',
      emptyHint: 'Başka bir sözcük dene: devrenin adı, bir parça (ör. zener, 555) ya da deneyin adı.',
      clear: 'Aramayı temizle',
      nav: 'Örnek grupları',
      general: 'Genel',
      folderName: 'Akdeniz Üniversitesi',
      folderLine: 'Fizik · Elektronik Lab föyü',
      folderSummary: (n: number) => `Fizik · Elektronik Lab föyü · ${n} devre`,
      open: 'Açık',
      fault: 'Arıza',
      experiment: (n: number) => `DENEY ${n}`,
      project: 'PROJE',
      faults: 'ARIZA BULMA',
      barajTitle: 'Baraj su seviyesi uyarısı',
      barajLink: 'Baraj sayfası',
      faultTitle: 'Arıza bulma',
      /** Telefonda en üstteki satır: açık örnek ve grubu. */
      openRow: (title: string, group: string) => `${title} · ${group}`,
      openGroup: (title: string) => `Açık örneğin grubuna git: ${title}`,
      groupLabel: (name: string, n: number) => `${name}, ${n} devre`,
      back: 'Gruplara dön',
      /** Yan listede ve telefonda grupların kısa adları. */
      short: {
        'diyot-karakteristigi': 'Diyot karakteristikleri',
        dogrultucu: 'Doğrultucular',
        kenetleyici: 'Kenetleyici ve katlayıcı',
        kirpici: 'Kırpıcılar',
        'fet-karakteristigi': 'FET karakteristikleri',
        'fet-yukseltec': 'FET yükselteci',
        'bjt-yukseltec': 'BJT’li yükselteç',
        'mosfet-yukseltec': 'MOSFET’li yükselteç',
        anahtar: 'Transistör anahtar',
        baraj: 'Baraj projesi',
        ariza: 'Arıza bulma',
      } as Partial<Record<ExampleGroupId | 'ariza', string>>,
    },
    dialogClose: 'Örnekler penceresini kapat',
    groups: {
      temel: 'Temel devreler',
      aletler: 'Laboratuvar cihazları',
      yariiletken: 'Diyot ve transistör devreleri',
      elektromanyetizma: 'Elektromanyetizma',
      sensorler: 'Ayarlı parçalar ve sensörler',
      ses: 'Ses ve koruma',
      entegreler: 'Entegreler',
      lojik: 'Lojik devreler',
      arduino: 'Arduino',
      'diyot-karakteristigi': 'Deney 1 · Diyot karakteristiklerinin incelenmesi',
      dogrultucu: 'Deney 2 · Doğrultucular',
      kenetleyici: 'Deney 3 · Kenetleyici ve gerilim katlayıcılar',
      kirpici: 'Deney 4 · Kırpıcı devreler',
      'fet-karakteristigi': 'Deney 5 · FET karakteristiklerinin incelenmesi',
      'fet-yukseltec': 'Deney 6 · FET yükselteci',
      'bjt-yukseltec': 'Deney 7 · BJT’li temel yükselteç',
      'mosfet-yukseltec': 'Deney 8 · MOSFET’li yükselteç devresi',
      anahtar: 'Deney 9 · Transistörlerin anahtar olarak kullanılması',
      baraj: 'Proje · Baraj su seviyesi uyarısı',
    } as Record<ExampleGroupId, string>,
    folders: {
      akdeniz: {
        logoAlt: 'Akdeniz Üniversitesi logosu',
      },
    } as Record<ExampleFolderId, { logoAlt: string }>,
    showAnswer: 'Cevabı göster',
    hideAnswer: 'Cevabı gizle',
    /** Föy deneylerinin kartı (amaç, teorik bilgi, adımlar ve sorular). */
    lab: {
      badge: (n: number, figure: string) => `Deney ${n} · ${figure}`,
      aim: 'Amaç',
      theory: 'Teorik bilgi',
      steps: 'Adımlar ve sorular',
      inSim: 'Simülasyonda:',
      pinout: (part: string, figure: string) => `${part}: bacak bağlantısı (föydeki ${figure})`,
      leg: (n: number) => `${n}. bacak`,
      openExample: (title: string) => `Örneği aç: ${title}`,
    },
    texts: EXAMPLES,
    /** Defterdeki katlı örnek kartının kısa başlığı: ne yapılacağı ya da neye bakılacağı (v3). */
    cues: {
      'led-on-direnc': 'Ön direnci küçült, LED’in akımını izle',
      'gerilim-bolucu': 'Dirençleri değiştir, çıkış gerilimini izle',
      'voltmetre-yukleme': 'Voltmetre neden 12 V yerine 10 V okuyor?',
      'ampermetre-etkisi': 'Ampermetrenin iç direnci akımı nasıl değiştiriyor?',
      'rc-dolma': 'Oynat, kondansatörün dolmasını izle',
      'rc-kare-dalga': 'Osiloskopta dolma ve boşalmayı izle',
      'rl-devresi': 'Anahtarı kapat, akımın yavaş yükselişini izle',
      'bobin-serbest-gecis': 'Anahtarı aç, diyodun bobini nasıl koruduğuna bak',
      'diyot-yonu': 'Diyodu ters çevir (F), akımı karşılaştır',
      'toprak-tuzagi': 'Ne gösteriyor, nasıl düzeltilir?',
      transformator: 'Sarım oranını değiştir, ikincil gerilimi izle',
      adaptor: 'Şebekeden düzgün doğru gerilime adım adım bak',
      'transformator-dc': 'Anahtarı kapat, ikincildeki kısa darbeyi izle',
      role: 'S1’i kapat, rölenin çekip lambayı yakmasını izle',
      'role-transistor': 'Transistörün röleyi nasıl sürdüğüne bak',
      'role-muhurleme': 'S1’e bas bırak, rölenin kendini tutmasını izle',
      'dc-motor': 'S1’i kapat, kalkış akımının düşüşünü izle',
      'motor-jenerator': 'S1’i aç, motorun gerilim üretmesini izle',
      'motor-h-koprusu': 'Anahtar çiftlerini değiştir, motorun yönünü izle',
      potansiyometre: 'Sürgüyü kaydır, çıkış gerilimini izle',
      'ldr-gece-lambasi': 'Işığı azalt, lambanın yanmasını izle',
      'ntc-termometre': 'NTC’yi ısıt, çıkış gerilimini izle',
      'lamba-ani-akim': 'Anahtarı kapat, ilk anki akım sıçramasını izle',
      hoparlor: 'Frekansı değiştir, sesin perdesini dinle',
      'buzzer-sicaklik': 'NTC’yi ısıt, buzzer’ın ötmesini dinle',
      sigorta: 'Sigortanın hangi akımda attığına bak',
      'opamp-evirmeyen': 'Girişi değiştir, çıkışın 11 katına çıkmasını izle',
      'opamp-eviren': 'Kazancı ve sanal toprağı izle',
      'opamp-karsilastirici': 'Işığı değiştir, çıkışın bir uçtan öbürüne geçişini izle',
      '555-astabil': 'RB’yi değiştir, yanıp sönme hızını izle',
      '555-monostabil': 'S1’e bas, LED’in ne kadar yandığını izle',
      '555-ses': 'Kondansatörü değiştir, sesin perdesini dinle',
      'ard-blink': 'Kodu oku, LED’in yanıp sönmesini izle',
      'ard-dugme': 'Düğmeye bas, LED’i yak',
      'ard-sayac': 'Düğmeye bas, Seri ekrandaki sayıyı izle',
      'ard-trafik-isigi': 'Işıkların sırasını ve LED akımlarını izle',
      'ard-fade': 'LED’in yavaşça parlayıp sönmesini izle',
      'ard-potansiyometre': 'Sürgüyü kaydır, parlaklığı ve okunan sayıyı izle',
      'ard-gece-lambasi': 'Işığı azalt, lambanın yanmasını izle',
      'ard-termometre': 'NTC’nin sıcaklığını değiştir, Seri ekranı izle',
      'ard-pwm-filtre': 'PWM’in düzgün bir gerilime dönüşmesini izle',
      'ard-melodi': 'Melodiyi dinle, notaların frekansına bak',
      'ard-role': 'Arduino’nun röleyle lambayı yakmasını izle',
      'diyot-dc': 'Kaynağı değiştir, akım-gerilim tablosunu doldur',
      'diyot-karakteristigi': 'X-Y ekranında diyodun eğrisini izle',
      'zener-karakteristigi': 'X-Y ekranında zenerin kırılmasını izle',
      'led-karakteristigi': 'LED’in eşiğini diyodunkiyle karşılaştır',
      'yarim-dalga': 'Osiloskopta giriş ve çıkış dalgasını karşılaştır',
      'kopru-dogrultmac': 'Osiloskopta tam dalga çıkışı izle',
      'negatif-kenetleyici': 'Osiloskopta dalganın aşağı kaymasını izle',
      'pozitif-kenetleyici': 'Osiloskopta dalganın yukarı kaymasını izle',
      'gerilim-katlayici': 'Çıkışın girişin tepesinin iki katına çıkmasını izle',
      'seri-kirpici': 'Osiloskopta yalnızca negatif yarıların geçtiğini izle',
      'paralel-kirpici': 'Osiloskopta 4 V’un üstünün kesilmesini izle',
      'cift-kirpici': 'Osiloskopta iki yönden kırpılmayı izle',
      'alt-kirpici': 'Osiloskopta sinyalin altının ≈ 2,5 V’ta kesilmesini izle',
      'jfet-karakteristik': 'Kapı gerilimini değiştir, drain akımını izle',
      'fet-yukseltec': 'Giriş ve çıkış genliklerini karşılaştır',
      'fet-yukseltec-kuplajli': 'Kuplajlı girişle genlikleri karşılaştır',
      'bjt-yukseltec': 'Giriş ve çıkışı osiloskopta karşılaştır',
      'bjt-yukseltec-kuplajli': '20 mV’luk girişin kollektörde büyümesini izle',
      'mosfet-yukseltec': 'Kazancı osiloskopta ölç',
      'mosfet-yukseltec-rs': 'Kazancı ölç: R_{S} onu nasıl sınırlıyor?',
      'bjt-anahtar': 'LED’in transistör kesimdeyken (giriş 0 V) yandığını izle',
      'bjt-anahtar-emetor': 'LED neden sönük yanıyor?',
      'baraj-cubuk': 'Hazneyi doldur, ışıkların sırayla yanmasını izle',
      'baraj-tek-isik': 'Hazneyi doldur, yalnızca en üst ışığın yanmasını izle',
      'akim-kaynagi-ohm': 'S1’i B’ye al: akım aynı, gerilim neden değişiyor?',
      '7805-besleme': 'Pili 6 V yap, çıkışın 5 V’u bırakmasını izle',
      'lm317-ayarli': 'R2’yi değiştir, çıkışı formülle karşılaştır',
      'optokuplor-led': 'BT1’e basılı tut: kablosuz bağlı LED’in yanmasını izle',
      've-kapisi': 'Anahtarları aç ve kapa: LED yalnızca ikisi de kapalıyken yanar',
      'nand-kapilar': 'A ve B’yi değiştir: LED1 = A VE B, LED2 = DEĞİL A',
      'yarim-toplayici': 'A ve B’yi değiştir: LED1 toplam, LED2 elde',
      'sr-mandal': 'BT1’e basıp bırak: LED1 yanık kalır; BT2 söndürür',
      'frekans-bolucu': 'Osiloskopta saati (B) ve yarı frekanslı Q’yu (A) karşılaştır',
      'yuruyen-isik': 'Işığın LED0’dan LED9’a yürüyüp başa dönmesini izle',
      'bcd-7-segment': 'Anahtarlarla 0–9 arası bir sayı kur, göstergede izle',
      'schottky-1n4001': 'İki diyodun ileri gerilimini karşılaştır',
      'kopru-diyot': 'S1’i kapat, dalgalanmanın küçülmesini izle',
      'tristor-mandal': 'BT1’e bas ve bırak: LED neden yanık kalıyor?',
    } satisfies Record<ExampleId, string>,
    badge: 'Örnek',
    purpose: 'Ne işe yarar?',
    everyday: 'Günlük hayatta',
    loaded: 'Örnek yüklendi.',
    tabBadge: (group: string) => `Örnek · ${group}`,
    previous: '← Önceki',
    next: 'Sonraki →',
    previousLabel: 'Önceki örnek',
    nextLabel: 'Sonraki örnek',
    closeExample: 'Örneği kapat',
    noneTitle: 'Açık örnek yok',
    noneText: 'Örnekler penceresinden bir devre açınca açıklaması, ne işe yaradığı ve günlük hayatta nerede kullanıldığı burada çıkar.',
    browse: 'Örneklere göz at',
  },
  rack: {
    title: 'Cihaz rafı',
    countSide: (n: number) => `${n} cihaz · yan yana`,
    layout: 'Raf düzeni',
    side: 'Yan yana',
    single: 'Tek tek',
    collapse: 'Rafı küçült',
    expand: 'Rafı aç',
    resize: 'Raf yüksekliği (sürükle ya da ↑/↓)',
    increase: (label: string) => `${label} artır`,
    decrease: (label: string) => `${label} azalt`,
    typeHint: 'Değeri yazmak için tıkla; tekerlek ve ↑/↓ tuşları da değiştirir.',
    lampOn: '(yanıyor)',
    lampOff: '(sönük)',
    jack: (name: string) => `${name} ucunu tuvalde göster`,
    jackEarthed: 'şebeke toprağına bağlı',
    divShort: 'b',
    triggered: 'Tetikleniyor',
    inputReal: 'Giriş 1 MΩ ‖ 25 pF',
    inputIdeal: 'İdeal giriş (akım çekmez)',
    input: 'Giriş',
    inputRealShort: '1 MΩ ‖ 25 pF',
    inputIdealShort: 'İdeal',
    earthed: 'COM şebeke toprağına bağlı',
    modeAndTime: 'Kip ve zaman',
    modes: { yt: 'A ve B', add: 'A + B', xy: 'X-Y' } as Record<string, string>,
    invert: 'B ters',
    triggerA: 'Tetik A',
    xyAxisA: 'A · yatay (X)',
    xyAxisB: 'B · dikey (Y)',
    xyTimeUnused: 'X-Y’de kullanılmaz',
    badgeAdd: (inverted: boolean) => (inverted ? 'A + B · B ters → A − B' : 'A + B'),
    badgeXy: 'X-Y · A yatay, B dikey',
    position: 'Konum',
    moveUp: (c: string) => `${c} kanalını yukarı al`,
    moveDown: (c: string) => `${c} kanalını aşağı al`,
    moveLeft: (c: string) => `${c} kanalını sola al`,
    moveRight: (c: string) => `${c} kanalını sağa al`,
    funcgen: 'Fonksiyon üreteci',
    frequency: 'Frekans',
    amplitude: 'Genlik',
    amplitudePanel: 'AMPL',
    offset: 'Kayma',
    duty: 'Simetri',
    attenuator: 'Zayıflatıcı (−20 dB)',
    dcsupply: 'DC güç kaynağı',
    tank: 'Su haznesi',
    level: 'Su seviyesi',
    levelSet: 'Seviyeyi elle ayarla',
    flow: 'Su akışı',
    fillTime: 'Dolma süresi',
    waterResistance: 'Su direnci',
    probes: 'Islak problar',
    probe: (n: number) => (n === 0 ? 'Ortak' : `Seviye ${n}`),
    tankNote:
      'Doldur’a basınca su simülasyon zamanıyla yükselir (boştan doluya dolma süresinde); Boşalt ile iner. Durdur’dan sonra başlangıç seviyesine döner.',
    output: (n: number) => `${n}. çıkış`,
    voltage: 'Gerilim',
    currentLimit: 'Akım sınırı',
    ccNote: (set: string, actual: string) => `Akım sınırında: çıkış ${set} yerine ${actual} veriyor.`,
    notConnected: 'Bağlı değil · çıkışlar topraktan yalıtılmış',
    measureHint: '**Ölç düzeni:** raf büyüdü. Kur düzenine dönmek için bir parça sürükle ya da Durdur’a bas.',
    settingsInRack: 'Bu cihazın bütün ayarları cihaz rafındaki ön panelinde.',
    showInRack: 'Rafta göster',
    autoDone: (parts: string) => `Oto: ${parts}`,
    autoSpeed: (speed: string) => `hız ${speed}`,
  },
  pcb: {
    title: 'Baskı devre (PCB)',
    /** Kart hakkında (eskiden tek paragraf): "Gümrük ve üretici seçenekleri" satırı açılınca. */
    about: [
      'Aynı devreden iki katmanlı bir baskı devre kartı: parçalar breadboard’daki sırasıyla, gövdeleri çakışmayacak kadar aralıklı (breadboard’un 2,54 mm’lik delik ızgarası gerçek parçaların bacak aralığıyla aynıdır).',
      'Karttan dışarı giden bağlantılar kenarda vidalı klemens ya da pin başlık; entegrelere 100 nF dekuplaj kondansatörü.',
      'Bakır yollar otomatik çizilir (üst ve alt yüz) ve tasarım kuralları denetlenir.',
    ],
    routing: 'Yollar çiziliyor…',
    ready: 'Üretime hazır',
    routed: (connections: number, vias: number) => `${connections} bağlantının hepsi çizildi${vias > 0 ? `, ${vias} via` : ''}; tasarım kuralları temiz (aralık 0,25 mm, kenar 0,5 mm).`,
    routedShort: (connections: number, size: string) => `${connections}/${connections} bağlantı · kurallar temiz · ${size}`,
    unroutedTitle: (count: number) => `${count} bağlantı çizilemedi`,
    unrouted: (count: number, connections: number) =>
      `${connections} bağlantının ${connections - count} tanesi çizildi; üretim dosyası verilmez. Eksikleri KiCad’de tamamla (ince çizgiler gösterir); sonra üretim dosyası açılır.`,
    drcTitle: 'Tasarım kuralı hatası',
    drcFailed: (first: string) => `${first.replace(/^./, (c) => c.toLocaleUpperCase('tr'))}; üretim dosyası verilmez. KiCad projesini indirip KiCad’de düzelt.`,
    fabrication: 'Üretim dosyalarını indir',
    fabricationNote: 'Gerber + delik dosyası · üreticiye bunu yükle',
    fabricationLocked: 'Üretim dosyaları',
    fabricationLockedNote: 'Bütün yollar çizilince açılır',
    download: 'KiCad projesi',
    downloadPrimary: 'KiCad projesini indir',
    downloadPrimaryNote: (routed: number) => `${routed} yol hazır gelir · eksikler ince çizgi`,
    orderTitle: 'SİPARİŞTE SEÇ',
    /** Siparişte seçilecekler (eskiden order paragrafında). */
    orderSpecs: [
      ['Katman', '2'],
      ['Kalınlık', '1,6 mm FR-4'],
      ['Bakır', '1 oz'],
      ['Yüzey', 'Kurşunsuz HASL'],
      ['En ince yol', '0,3 mm'],
      ['En küçük delik', '0,4 mm'],
    ] as ReadonlyArray<readonly [string, string]>,
    orderShort: 'Siparişte seç',
    orderSummaryShort: '2 katman · 1,6 mm · HASL',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyLabel: 'Sipariş ayarlarını kopyala',
    /** Eskiden order paragrafının geri kalanı: "Gümrük ve üretici seçenekleri" satırı açılınca. */
    orderNotes: [
      'Üretim zip’i doğrudan üreticiye yüklenir (Gerber RS-274X + Excellon delik dosyası).',
      'Üretici kartın çizimini gösterir: onaylamadan önce bak, soldaki 3B görünümle karşılaştır.',
      'Gümrük (Şubat 2026’dan beri): AB dışından posta/hızlı kargo gönderilerinde 30 € muafiyeti yok, vergi ≈ %60.',
      'Türkiye’deki üreticilerden teklif almak da bir seçenek.',
      'Malzeme listesi KiCad zip’inde.',
    ],
    more: 'Gümrük ve üretici seçenekleri',
    moreShort: 'Gümrük ve üretici',
    addedTitle: 'KARTA EKLENENLER',
    addedShort: 'Karta eklenenler',
    missingTitle: 'EKSİK BAĞLANTILAR',
    show: 'Göster',
    showLabel: (n: number, from: string, to: string) => `${n}. eksik bağlantıyı göster: ${from} → ${to}`,
    kicadTitle: 'KICAD’DE',
    /** OKU.txt'deki adımların kısa hâli. */
    kicadSteps: ['.kicad_pro dosyasını KiCad 7+ ile aç', 'İnce çizgileri (ratsnest) X tuşuyla yola çevir', 'Inspect › Design Rules Checker', 'File › Fabrication Outputs'],
    layers: '2 katman',
    withParts: 'Parçalarla',
    bare: 'Yalın kart',
    sceneLabel: (size: string, parts: boolean, bottom: boolean) =>
      `Baskı devre kartı 3B: ${size}, ${parts ? 'parçalar takılı' : 'yalın kart (yollar, pedler, serigrafi)'}, ${bottom ? 'alt yüz' : 'üst yüz'}. Sürükleyerek kaydır, orta ya da sağ tuşla döndür, tekerlekle yakınlaştır.`,
    addedNames: {
      decoupling: '100 nF dekuplaj',
      terminal: (owner: string) => `${owner} klemensi`,
      header: (owner: string) => `${owner} pin başlığı`,
    },
    mains:
      'Bu devrede şebekeye (230 V) bağlanan bir transformatör var: şebeke gerilimli kartlar ayrı güvenlik kuralları (yalıtım aralığı, sertifika) ister ve aktarılmaz. Transformatörü çıkarıp devreyi hazır bir AC ya da DC adaptörün düşük gerilim çıkışından besle.',
    addedDecoupling: (ref: string, ic: string) => `${ref}: ${ic} için 100 nF dekuplaj kondansatörü (simülatörde yok; gerçek kartta besleme ucuna yakın olmalı)`,
    addedConnector: (ref: string, label: string, type: string) => `${ref}: ${label} (${type}) için bağlantı`,
    ammeterBridge: '; ampermetre seri bağlıdır: ölçüm yapmazken iki pini bir jumper başlığıyla köprüle, yoksa devre açık kalır',
    readme: (title: string, size: string, added: readonly string[], unrouted: number) =>
      [
        `${title} · Devre Simülatörü'nden aktarılan PCB tasarımı`,
        '',
        `Kart boyutu: ${size} (2 katman, 1,6 mm FR-4). Kılıflar dosyanın içinde; her birinin açıklamasında eşdeğer standart KiCad kılıfının adı var.`,
        unrouted === 0
          ? 'Bakır yollar çizili (sitenin otomatik yol çizicisi); tasarım kuralları sitede denetlendi.'
          : `Bakır yolların çoğu çizili; ${unrouted} bağlantı çizilemedi: KiCad’de ince çizgiyle (ratsnest) görünür, elle tamamla.`,
        '',
        'Eklenen parçalar:',
        ...added.map((a) => `  - ${a}`),
        '',
        'Adımlar:',
        '  1. KiCad 7 ya da üstünü kur (https://www.kicad.org). Klasördeki .kicad_pro dosyasını aç, PCB düzenleyiciye geç.',
        '  2. Parçalar breadboard’daki sırasıyla durur (gövdeleri çakışanlar en yakın boş yere kaydırıldı).',
        '     Parçayı taşımak istersen (M tuşu) önce yollarını sil; bağlantılar (ağlar) parçayla birlikte gider.',
        '  3. Eksik ya da yeniden çizilecek yollar: Route > Interactive Router (X tuşu) ya da Freerouting eklentisi (Tools > Plugin and Content Manager).',
        '     Ağ sınıfları hazır: GND ve VCC 0,8 mm, öbür yollar 0,3 mm; aralık 0,25 mm.',
        '  4. İstersen alt yüze bir GND dolgusu ekle (Place > Add Filled Zone, B.Cu, GND).',
        '  5. Inspect > Design Rules Checker: hata kalmasın (bağlanmamış ağ dahil).',
        '  6. File > Fabrication Outputs > Gerbers: F.Cu, B.Cu, F.Mask, B.Mask, F.Silkscreen, Edge.Cuts; ardından Generate Drill Files (Excellon).',
        '     Çıkan dosyaları zip’leyip üreticiye yükle (2 katman, 1,6 mm, kurşunsuz HASL). Kartı değiştirmediysen sitedeki "Üretim dosyalarını indir" aynı dosyaları verir.',
        '  7. Gümrük (Şubat 2026’dan beri): AB dışından posta/hızlı kargo gönderilerinde 30 € muafiyeti yok, vergi ≈ %60 (ürün + kargo). Türkiye’deki üreticilerden teklif almak da bir seçenek.',
        '',
        'Şema dosyası yoktur: değişiklik gerekirse devreyi simülatörde değiştirip yeniden aktar.',
        'Şebeke (230 V) bu karta bağlanmaz. İlk açılışta akım sınırlı bir kaynak kullan.',
        '',
      ].join('\r\n'),
  },
  /** Karta aktar penceresi (tasarım v3: K1–K4, L1–L2): delikli plaket ve baskı devre sekmeleri, 3B kart. */
  karta: {
    open: 'Karta aktar',
    fileNote: 'Delikli plakete lehim rehberi ya da baskı devre (PCB) dosyaları',
    title: 'Karta aktar',
    close: 'Kapat',
    tabs: 'Aktarma türü',
    perf: 'Delikli plaket',
    pcb: 'Baskı devre (PCB)',
    tools: 'Görünüm',
    top: 'Üst yüz',
    bottom: 'Alt yüz',
    side: 'Kartın yüzü',
    zoomOut: 'Uzaklaştır',
    zoomIn: 'Yakınlaştır',
    fit: 'Sığdır',
    fullscreen: 'Tam ekran',
    fullscreenExit: 'Tam ekrandan çık',
    noWebgl: 'Bu tarayıcıda 3B çizim (WebGL) açılamadı. Adımlar ve indirmeler sağdaki panelde.',
    plaket: {
      mode: 'Gösterim',
      stepByStep: 'Adım adım',
      all: 'Tamamı',
      order: 'TAKMA SIRASI',
      progressLabel: (i: number, n: number) => `${n} adımın ${i}. adımı`,
      stepCount: (n: number) => `${n} adım`,
      start: 'Adım adım başla',
      now: 'ŞİMDİ TAK',
      next: (ref: string) => `Sonraki: ${ref}`,
      finish: 'Bitti · Denetle',
      prev: 'Önceki adım',
      upcoming: 'SIRADAKİLER',
      upcomingLine: 'Sıradaki:',
      materials: 'Malzemeler',
      checks: 'Denetim',
      print: 'Yazdır',
      back: 'Takma sırasına dön',
      pinOne: '1. bacak',
      solderTip: 'Takınca alttan lehimle, fazlasını kes.',
      info: (boards: number, half: boolean, cols: number) => `${boards > 1 ? `${boards} × ` : ''}${half ? 'Yarım boy' : 'Tam boy'} · ${cols} sütun · breadboard düzeni`,
      sceneLabel: (step: number, total: number, title: string, all: boolean, bottom: boolean) =>
        `Delikli plaket 3B${all ? ': bütün parçalar takılı' : `: ${total} adımın ${step}. adımına kadar takılanlar; şimdi ${title}, delikleri mavi halkalı`}; ${bottom ? 'alt yüz (lehim noktaları)' : 'üst yüz'}.`,
      groups: {
        jumper: 'Teller',
        lead: 'Dış teller',
        byType: {
          resistor: 'Dirençler',
          capacitor: 'Kondansatörler',
          led: 'LED',
          diode: 'Diyotlar',
          zener: 'Diyotlar',
          timer555: 'Entegre',
          opamp: 'Entegre',
          npn: 'Transistörler',
          pnp: 'Transistörler',
          njfet: 'Transistörler',
          pjfet: 'Transistörler',
          nmos: 'Transistörler',
          pmos: 'Transistörler',
        } as Partial<Record<DeviceType, string>>,
      },
      groupsLabel: 'Takma sırasının grupları',
      groupDone: 'bitti',
      groupNow: 'şimdi',
    },
  },
  solderGuide: {
    title: 'Lehim rehberi: delikli plakete aktarma',
    intro: [
      'Breadboard’daki yerleşimin aynısı, breadboard düzeninde bir delikli plakete (ör. Adafruit Perma-Proto) lehimlenir: sütun numaraları, a–j satırları ve raylar aynıdır.',
      'Parçaları sırayla tak: önce alçak olanlar (jumper’lar, dirençler), en son uzun olanlar ve dışarı giden teller.',
      'Her parçayı takınca bacaklarını alttan lehimle ve fazlasını kes.',
    ],
    board: 'Kart',
    materials: 'Malzeme listesi',
    steps: 'Takma sırası',
    checksTitle: 'Bitince denetle',
    checks: [
      'Lehim köprüsü yok: komşu şeritler birbirine değmiyor (büyüteçle bak).',
      'Besleme (+) ile toprak (−) arasında kısa devre yok: multimetre direnç kipinde birkaç kΩ’dan büyük gösterir.',
      'LED’lerin, diyotların, elektrolitik kondansatörlerin ve transistörlerin yönü rehberdeki gibi; entegre sokete çentiği sola gelecek biçimde takılı.',
      'İlk açılışta akım sınırlı bir kaynak (ör. 50 mA) ya da seri bir direnç kullan; gerilimleri simülatördeki değerlerle karşılaştır.',
    ],
    diagramLabel: 'Delikli plaketin üstten görünüşü: parçalar, jumper’lar ve dışarı giden tellerin delikleri',
    print: 'Yazdır',
    close: 'Kapat',
  },
  bench: {
    viewGroup: 'Görünüm',
    schematic: 'Şema',
    bench: '3B',
    label: '3B tezgâh: devrenin parçaları ve kabloları masanın üstünde',
    loading: '3B tezgâh yükleniyor…',
    fit: 'Sığdır',
    labels: 'Etiketler',
    current: 'Akım',
    camera: 'Kamera',
    cameras: { free: 'Serbest', top: 'Üstten', front: 'Önden', bench: 'Cihazlar', part: 'Seçiliye yaklaş' } as Record<string, string>,
    cameraButton: (name: string) => `Kamera: ${name}`,
    backToSchematic: 'Şemaya dön',
    enlarge: 'Büyüt',
    miniLabel: 'Küçük şema: aynı devre, seçili parça vurgulu',
    hintPhone: 'Bir parmak: döndür · iki parmak: yakınlaştır ve kaydır',
    focus: '3B’de yaklaş',
    /** Toprak ağının bağlantı direğindeki adı. */
    groundNet: 'GND',
    /** Bağlantı direklerinin kısa adları (taban plakasının arka kenarı; cihaz kabloları buraya takılır). */
    posts: {
      /** Fonksiyon üretecinin uçları (ön paneldeki yazılar). */
      generatorShort: ['OUT', 'TTL', 'COM'] as readonly string[],
      channel: (n: number) => `CH${n}`,
      /** Osiloskobun toprak ucu: tek kanal bağlıysa o kanalın toprağı. */
      channelGround: (n: number) => `CH${n} toprak`,
      scopeGround: 'CH toprak',
      meterPlus: (label: string) => `${label} +`,
      meterMinus: (label: string) => `${label} −`,
      /** Açık adlar: direğe tıklayınca (dokununca) ya da fare üstünde durunca kısa adın yerine görünür. */
      long: {
        supplyPlus: (label: string, volts: string) => `${label} güç kaynağı · + çıkış (${volts} V)`,
        supplyMinus: (label: string) => `${label} güç kaynağı · − çıkış`,
        supplyPlusOf: (label: string, out: number, volts: string) => `${label} güç kaynağı · ${out}. çıkış + (${volts} V)`,
        supplyMinusOf: (label: string, out: number) => `${label} güç kaynağı · ${out}. çıkış −`,
        generator: (label: string, pin: string) => `${label} fonksiyon üreteci · ${pin}`,
        generatorPins: ['çıkış (OUT)', 'TTL çıkışı', 'ortak uç (COM)'],
        scopeChannel: (label: string, n: number) => `${label} osiloskop · ${n}. kanal (CH${n})`,
        scopeGround: (label: string) => `${label} osiloskop · toprak ucu`,
        batteryPlus: (label: string, volts: string) => `${label} pil · + uç (${volts} V)`,
        meterPins: ['+ uç', '− uç'],
        /** "K1 röle · normalde açık uç", "T1 trafo · sekonder 1", "A1 ampermetre · + uç". */
        side: (label: string, word: string, pin: string) => `${label} ${word} · ${pin}`,
        nth: (n: number) => `${n}. uç`,
        sideWord: {
          battery: 'pil',
          acsource: 'AC kaynak',
          currentsource: 'akım kaynağı',
          motor: 'motor',
          lamp: 'lamba',
          speaker: 'hoparlör',
          relay: 'röle',
          transformer: 'trafo',
          tank: 'su haznesi',
        } as Partial<Record<string, string>>,
        sidePins: {
          battery: ['+ uç', '− uç'],
          acsource: ['1. uç (~)', '2. uç (0)'],
          currentsource: ['1. uç', '2. uç'],
          motor: ['+ uç', '− uç'],
          lamp: ['1. uç', '2. uç'],
          speaker: ['1. uç', '2. uç'],
          relay: ['sargı ucu 1', 'sargı ucu 2', 'ortak uç', 'normalde açık uç', 'normalde kapalı uç'],
          transformer: ['primer 1', 'primer 2', 'sekonder 1', 'sekonder 2'],
          tank: ['ortak prob', '1. seviye probu', '2. seviye probu', '3. seviye probu'],
        } as Partial<Record<string, readonly string[]>>,
      },
      /** Tahta dışı parçanın ucu: etiket + ucun kısa adı ("M1 +", "K1 NA", "T1 S1"). */
      pin: (label: string, short: string) => `${label} ${short}`,
      sideShort: {
        acsource: ['~', '0'],
        currentsource: ['1', '2'],
        motor: ['+', '−'],
        lamp: ['1', '2'],
        speaker: ['1', '2'],
        relay: ['S1', 'S2', 'C', 'NA', 'NK'],
        transformer: ['P1', 'P2', 'S1', 'S2'],
        tank: ['O', '1', '2', '3'],
      } as Partial<Record<string, readonly string[]>>,
    },
  },
  /** Tahtada kur (T1–T6): şemadaki devre tepeden görünen breadboard'a kurulur. */
  tahta: {
    mode: 'Tahtada kur',
    enter: 'Tahtada kur',
    tooBig: 'Bu devre tek breadboard’a sığmıyor; Tahtada kur yalnızca tek tahtaya sığan devrelerde açılır.',
    viewGroup: 'Tahta görünümü',
    top: 'Tepeden',
    bench: '3B',
    showConnected: 'Bağlı delikleri göster',
    exit: 'Çık',
    exitLabel: 'Tahtada kur’dan çık (kurulum devreyle birlikte kaydedildi)',
    hint3d: '3B’de yalnızca bakılır · parça takmak için Tepeden',
    boardLabel: (cols: number) => `Breadboard, tepeden (${cols >= 63 ? 'tam boy, 63 sütun' : 'yarım boy, 30 sütun'})`,
    panelLabel: 'Tahtada kur paneli',
    panelTag: (group: string) => (group ? `Tahtada kur · ${group}` : 'Tahtada kur'),
    title: 'Şemadaki devreyi tahtaya kur',
    intro: 'Parçayı kutudan tahtaya sürükle; kablo için K. Bitince Denetle’ye bas ya da önce Oynat’la dene.',
    schematic: 'Şema',
    locked: 'değiştirilemez',
    enlarge: 'Büyüt',
    schematicLabel: 'Şema (değiştirilemez): tahtaya kurulacak devre',
    closeSchematic: 'Büyük şemayı kapat',
    parts: 'Parçalar',
    placedCount: (n: number, total: number) => `${n} / ${total} takılı`,
    inBox: 'kutuda',
    leads: 'Ölçü aleti kabloları',
    leadsNone: 'Bu devrede masadan tahtaya kablo yok.',
    check: 'Denetle',
    wiresNote: (n: number) => `Ara kablolar: ${n} takılı. Sayı yalnızca ne kadar takıldığını gösterir, doğruluğunu değil.`,
    toolWire: 'Kablo',
    toolRotate: 'Döndür',
    toolDelete: 'Sil',
    toolbar: 'Tahta araçları',
    // Takma (T1, T2)
    firstLeg: (pin: string) => `1. bacak (${pin}): bir delik seç`,
    secondLeg: (pin: string) => `2. bacak (${pin}): bir delik seç`,
    firstDone: (hole: string) => `1. bacak ${hole}`,
    fixedPrompt: (legs: string) => `Deliğe tıkla · soldan sağa ${legs} · R ile döndür`,
    holeField: 'Delik',
    holeFieldLabel: 'Delik adı yaz (ör. 11h) ve Enter’a bas',
    escCancel: 'Esc vazgeç',
    cancel: 'Vazgeç',
    occupied: 'Bu delik dolu: bir delikte tek bacak ya da tek kablo ucu olur.',
    noReach: (name: string, min: number, max: number) => `Bacak buraya uzanmaz · ${name} ${min}–${max} delik`,
    offBoard: 'Parça buraya sığmaz.',
    unknownHole: (text: string) => `“${text}” adında bir delik yok.`,
    placed: (label: string, holes: string) => `${label}, ${holes} deliklerine takıldı.`,
    removed: (label: string) => `${label} kutuya döndü.`,
    rotated: (label: string, holes: string) => `${label} döndürüldü: ${holes}.`,
    moved: (label: string, holes: string) => `${label} taşındı: ${holes}.`,
    and: (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ve ${items[items.length - 1]}`),
    hoverStrip: (first: string, last: string, free: number) => `${first}–${last} birbirine bağlı · ${free} delik boş`,
    hoverRail: (n: number, free: number) => `${n} delik bağlı · ${free} delik boş`,
    hoverFull: 'dolu',
    placePart: (label: string) => `${label}: tahtaya tak`,
    placing: (hole: string) => `takılıyor · ${hole} → ?`,
    placingFixed: 'takılıyor',
    ledHint: '+ uzun bacak (anot) · düz kenar katot',
    legHint: (label: string, leg: number, hole: string) => `${label} · ${leg}. bacak · ${hole}`,
    legDrag: 'sürükle: yalnızca bu bacak taşınır',
    selected: (label: string) => `${label} seçili: R döndür, Del sil, sürükleyerek taşı.`,
    // Kablolar (T2, 4 ve 5)
    wireTool: 'Kablo',
    wireFirst: '1. uç: bir delik seç',
    wireFirstDone: (hole: string) => `1. uç ${hole}`,
    wireSecond: '2. uç: bir delik seç',
    wireAdded: (color: string, a: string, b: string) => `${color} kablo takıldı: ${a} – ${b}.`,
    wireRemoved: (a: string, b: string) => `Kablo çıkarıldı: ${a} – ${b}.`,
    wireSelected: (a: string, b: string) => `Kablo ${a} – ${b}`,
    wireRecolored: (color: string) => `Kablo rengi: ${color}.`,
    sameHole: 'Kablonun iki ucu aynı delikte olamaz.',
    leadPrompt: (name: string) => `${name} kablosu · bir deliğe tak`,
    // Görev (T6): Görev oluştur → Tahtada kur ve öğrencinin görevi
    gorev: {
      start: 'Başlangıçta tahtada',
      starts: { empty: 'Boş tahta', rails: 'Güç kaynağı bağlı', parts: 'Seçili parçalar takılı' },
      partsNote: 'Seçilen parçalar (ve güç kaynağının kabloları) tahtada hazır gelir; öğrenci kalanları takar.',
      partsSchematic: 'Şema: hazır takılı gelecek parçalar vurgulu',
      checks: 'Denetle hakkı',
      checksOptions: { unlimited: 'Sınırsız', three: '3 kez', submit: 'Teslimde' },
      maxHint: 'İpuçları en çok',
      hintOptions: ['Sayı', 'Yer', 'Açıklama', 'Örnek'] as readonly string[],
      showConnected: 'Bağlı delikleri göster',
      showConnectedNote: (rail: number) => `5 ve ${rail} deliklik çerçeve`,
      allowPlay: 'Oynat’la denemeye izin ver',
      allowPlayNote: 'kurulum çalıştırılabilir',
      board: 'Tahta',
      half: 'Yarım boy · 30 sütun',
      full: 'Tam boy · 63 sütun',
      tooBig: 'Tek tahtaya sığmıyor',
      chosen: '(devreye göre seçildi)',
      submissionNote: 'Teslim dosyasında: tahtadaki son kurulum, her Denetle sonucu, açılan ipuçları ve süre. Şema öğrenciye değiştirilemez gösterilir.',
      tooBigNote: 'Bu devre tek tahtaya sığmıyor; Tahtada kur görevi verilemez.',
      // Öğrenci
      submit: 'Teslim et',
      submitted: 'Teslim dosyası indirildi.',
      checksLeft: (n: number) => (n > 0 ? `Denetle hakkı: ${n}` : 'Denetle hakkın bitti'),
      submitOnly: 'Bu görevde Denetle yok; bitince Teslim et.',
      noPlay: 'Bu görevde Oynat kapalı: kurulumu Denetle ile ya da teslimde değerlendir.',
      file: 'tahtada-kur-teslim',
      onExample: 'Tahtada kur',
      locked: (label: string) => `${label} görevde hazır geldi: taşınamaz, döndürülemez, silinemez.`,
      lockedCable: 'Bu kablo görevde hazır geldi: çıkarılamaz, yeri ve rengi değişmez.',
      lockedShort: 'hazır geldi',
      lockedLabel: 'kilitli (görevde hazır geldi)',
      onExampleLabel: (title: string) => `${title}: tahtada kur`,
    },
    // Telefon (T5): alttaki sayfa
    phone: {
      box: 'Parça kutusu',
      plugPart: 'Tak',
      plug: 'Tak',
      leadTitle: (name: string) => `${name} kablosu`,
      leg: (n: number) => `${n}. bacak`,
      end: (n: number) => `${n}. uç`,
      fixedStep: 'yerleştir',
      help: 'Deliğe dokun; parmağını kaydırarak ayarla, bırakınca takılır. Büyüteç parmağının altını gösterir.',
      fixedHelp: 'İlk bacağın deliğine dokun; parmağını kaydırarak ayarla, bırakınca bütün bacaklar takılır.',
      typeHole: 'Delik adı yaz',
      plugged: (n: number) => `+${n} takılı`,
      connected: 'Bağlı delikler',
      where: 'Nerede?',
      intro: (k: string) => `Tahtadaki bağlantılar şemayla ${k} yerde farklı. Önce Oynat’la dene, sonra şemayla tahtayı parça parça karşılaştır.`,
      sheet: 'Tahtada kur',
    },
    // Telefon (T5): büyüteç etiketi
    loupeStrip: (hole: string, first: string, last: string) => `${hole} · ${first}–${last} bağlı`,
    loupeRail: (hole: string, n: number) => `${hole} · ${n} delik bağlı`,
    occupiedShort: 'dolu',
    leadPlugged: (name: string, hole: string) => `${name} kablosu ${hole} deliğine takıldı.`,
    leadUnplugged: (name: string) => `${name} kablosu çıkarıldı; aletin önünde sarkıyor.`,
    leadSelected: (name: string, hole: string) => `${name} kablosu · ${hole}`,
    leadChip: (name: string) => `${name} kablosunu tak`,
    unplug: 'Çıkar',
    tipWireColor: (color: string) => `kablo ${color}`,
    colorLabel: 'Kablo rengi',
    colorAuto: 'Kendiliğinden',
    colorAutoShort: 'oto',
    colors: {
      red: 'kırmızı',
      black: 'siyah',
      orange: 'turuncu',
      yellow: 'sarı',
      green: 'yeşil',
      blue: 'mavi',
      purple: 'mor',
      white: 'beyaz',
      teal: 'turkuaz',
      pink: 'pembe',
    } as Record<string, string>,
    // Denetle (T3): sorunlar, ipucu kademeleri, açıklamalar
    denetle: {
      check: 'Denetle',
      again: 'Yeniden denetle',
      tag: (n: number) => `Denetle · ${n}. deneme`,
      title: (k: number) => `${k} sorun var`,
      intro: (k: string) => `Tahtadaki bağlantılar şemayla ${k} yerde farklı. İpuçları sırayla açılır: sayı, yer, açıklama, örnek yerleşim.`,
      okTitle: 'Kurulum şemayla aynı',
      okIntro: 'Tahtadaki bağlantılar şemayla aynı. Oynat’la deneyebilirsin.',
      stats: (checks: number, hints: number) => `Denetle ${checks} · ipucu ${hints}.`,
      announce: (k: number) => (k === 0 ? 'Denetlendi: kurulum şemayla aynı.' : `Denetlendi: ${k} sorun var.`),
      countWords: ['bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'] as readonly string[],
      problemN: (n: number) => `${n}. sorun`,
      around: (label: string) => `${label} çevresinde`,
      wireAround: (a: string, b: string) => `${a} – ${b} kablosu çevresinde`,
      wireTitle: (a: string, b: string) => `${a} – ${b} kablosu · fazladan bağlantı`,
      kinds: {
        sameStrip: 'iki bacağı aynı şeritte',
        sameRail: 'iki bacağı aynı rayda',
        reversed: 'ters takılmış',
        order: 'bacak sırası yanlış',
        swappedLeads: 'kabloları yer değiştirmiş',
        notConnected: 'bağlı değil',
        extra: 'fazladan bağlantı',
      },
      levels: ['sayı', 'yer', 'açıklama', 'örnek yerleşim'] as readonly string[],
      levelsLabel: (opened: string) => `Açılan ipuçları: ${opened}`,
      next: ['', 'Yerini göster', 'Açıklamayı göster', 'Örnek yerleşim'] as readonly string[],
      exampleOn: 'Örnek yerleşim tahtada',
      ghostChip: (label: string, holes: string) => `${label} örnek yerleşim · ${holes}`,
      marksOn: 'tahtada ve şemada kırmızıyla işaretli',
      marksWire: 'tahtada kırmızıyla işaretli',
      marksNone: 'ipuçları sağ panelde',
      marksHide: 'İşaretleri gizle',
      marksShow: 'İşaretleri göster',
      chip: (k: number) => `Denetle · ${k} sorun`,
      box: (placed: number, total: number, leads: number, leadsTotal: number) => `Parça kutusu · ${placed} / ${total} takılı · kablolar ${leads} / ${leadsTotal}`,
      // Açıklamalar (3. kademe)
      legsAt: (owner: string, a: string, b: string) => `${owner} bacakları ${a} ve ${b}.`,
      pairAt: (owner: string, pinA: string, pinB: string, a: string, b: string) => `${owner} ${pinA} ile ${pinB} ${a} ve ${b}.`,
      stripShared: 'Aynı şeritteki beş delik birbirine bağlıdır:',
      railShared: 'Aynı raydaki bütün delikler birbirine bağlıdır:',
      sameNode: (owner: string, label: string) => `${owner} iki ucu aynı düğüme düşer, ${label} devre dışı kalır.`,
      pairSameNode: 'bu iki uç aynı düğüme düşer.',
      between: (label: string, a: string, b: string) => `Şemada ${label}, ${a} ile ${b} arasında.`,
      schematicJoined: (list: string) => `Şemada ${list} aynı düğümde.`,
      schematicWith: (pin: string, other: string) => `Şemada ${pin} ${other} ile bağlı.`,
      reversedAt: (label: string, placed: string) => `${label} ters takılmış: ${placed}.`,
      orderWrong: (owner: string, placed: string) => `${owner} bacakları yanlış sırada: ${placed}.`,
      leadsSwapped: (owner: string, placed: string) => `${owner} kabloları yer değiştirmiş: ${placed}.`,
      dipReversed: (label: string) => `${label} ters takılmış: bacakları şemadaki düğümlere ters sırayla oturuyor. Entegrenin çentiği 1. bacağın yanındadır; tahtada çentik sola bakmalı.`,
      polarityTips: {
        led: 'LED’in uzun bacağı anottur.',
        diode: 'Diyotun gövdesindeki çizgi katot tarafıdır.',
        zener: 'Diyotun gövdesindeki çizgi katot tarafıdır.',
        schottky: 'Diyotun gövdesindeki çizgi katot tarafıdır.',
        capacitor: 'Elektrolitik kondansatörün gövdesindeki şerit − ucunu gösterir.',
        buzzer: 'Buzzer’ın + ucu üstünde işaretlidir.',
      } as Record<string, string>,
      inBox: (label: string) => `${label} kutuda; henüz tahtaya takılmadı.`,
      unplugged: (owner: string, pin: string) => `${owner} ${pin} kablosu takılmadı; aletin önünde sarkıyor.`,
      joinedWrong: (owner: string, pin: string, hole: string, other: string) => `${owner} ${pin} (${hole}) ${other} ile aynı düğümde; şemada bunlar bağlı değil.`,
      notJoined: (owner: string, pin: string, hole: string, other: string) => `${owner} ${pin} (${hole}) ${other} ile bağlı değil: tahtada aralarında bağlantı yok.`,
      floating: (owner: string, pin: string, hole: string) => `${owner} ${pin} (${hole}) hiçbir şeye bağlı değil.`,
      wireText: (a: string, b: string, sideA: string, sideB: string) => `${a} – ${b} kablosu iki ayrı düğümü birleştiriyor: bir yanında ${sideA}, öbür yanında ${sideB} var. Şemada bunlar bağlı değil.`,
      // Sonuç (T4)
      solvedPill: 'Şemayla aynı',
      solvedAt: (n: number) => `${n}. denetlemede`,
      playTitle: 'Şimdi Oynat’a bas',
      playGeneric: 'Oynat tahtadaki bağlantılarla çalışır; ölçümleri şemanın sonuçlarıyla karşılaştır.',
      summary: 'Bu kurulum',
      rows: { checks: 'Denetle', hints: 'İpucu', problems: 'Sorunlar', time: 'Süre' },
      times: (n: number) => `${n} kez`,
      hintsValue: (n: number, deepest: string | null) => (deepest ? `${n} (en çok: ${deepest})` : String(n)),
      none: 'yok',
      report: 'Raporu indir (.json)',
      guide: 'Lehim rehberine geç',
      reset: 'Tahtayı boşalt, yeniden kur',
      resetDone: 'Tahta boşaltıldı; parçalar kutuda.',
      note: 'Tahtadaki kurulum devreyle birlikte kaydedilir. Oynat, tahtadaki bağlantılarla çalışır: yanlış kurulmuş devre de yanlış çalışır.',
      file: 'tahtada-kur-raporu',
      solved: 'şemayla aynı',
      unsolved: (k: number) => `${k} sorun`,
      short: {
        sameStrip: 'aynı şeritte',
        sameRail: 'aynı rayda',
        reversed: 'ters',
        order: 'bacak sırası',
        swappedLeads: 'kabloları ters',
        notConnected: 'bağlı değil',
        extra: 'fazladan bağlantı',
      },
      wireShort: (a: string, b: string) => `${a} – ${b} kablosu fazla`,
      seconds: (s: number) => `${s} s`,
      minutes: (m: number, s: number) => `${m} dk ${s} s`,
      hours: (h: number, m: number) => `${h} sa ${m} dk`,
      /** İki bacaklı parçaların tamlayan hâli ("direncin iki ucu"). */
      genitive: {
        resistor: 'direncin',
        diode: 'diyotun',
        schottky: 'diyotun',
        zener: 'zener diyotun',
        fuse: 'sigortanın',
        capacitor: 'kondansatörün',
        inductor: 'bobinin',
        led: 'LED’in',
        ldr: 'LDR’nin',
        ntc: 'NTC’nin',
        buzzer: 'buzzer’ın',
        switch: 'anahtarın',
        pushbutton: 'düğmenin',
      } as Record<string, string>,
    },
  },
  arduino: {
    serial: 'Seri ekran',
    serialEmpty: 'Program henüz bir şey yazmadı (Serial.print).',
    serialStopped: 'Oynat’a basınca programın Serial.print çıktısı burada görünür.',
    code: 'Kod',
    flash: (bytes: string) => `${bytes} bayt`,
    noProgram: 'Program seçilmedi.',
    codeNote: 'salt okunur, önceden derlendi',
    clear: 'Temizle',
    baud: (n: string) => `${n} baud`,
    otherPins: 'Diğer pinler',
    morePins: (n: number) => `${n} pin ›`,
    hidePins: 'Gizle',
    pinSupply: 'Besleme',
    pinInput: 'Giriş',
    pinPullup: 'Giriş (çekme)',
    pinOutput: 'Çıkış',
    pinUnused: 'Kullanılmıyor',
    precompiled:
      'Bu örnek program önceden derlendi (avr-gcc, Arduino AVR çekirdeği) ve işlemcide komut komut çalışıyor. Programı yukarıdaki Program listesinden değiştirebilirsin; kodu değiştirmek şimdilik mümkün değil.',
  },
  inspector: {
    label: 'İnceleme paneli',
    collapsedLabel: 'İnceleme paneli (daraltılmış)',
    open: 'İnceleme panelini aç',
    tabs: { inspect: 'İncele', example: 'Örnek', devices: 'Cihazlar', messages: 'Mesajlar' },
    emptyTitle: 'Henüz parça yok',
    emptyText: 'Bir parçayı seçince canlı ölçümleri, formül notunu ve özelliklerini burada görürsün.',
    steps: [
      { title: 'Kur', text: 'Parçaları yerleştir, uçlarından kablo çek.' },
      { title: 'Tahmin et, Oynat', text: 'Sonucu önce kafanda hesapla, sonra Oynat’a bas.' },
      { title: 'İncele', text: 'Bir parçaya tıkla; gerilim, akım ve gücü gör, değerini çalışırken değiştir.' },
    ],
    noSelectionTitle: 'Parça seçilmedi',
    noSelectionText: 'Tuvalde ya da aşağıdaki listede bir parça seç; canlı ölçümleri, formül notunu ve özelliklerini burada görürsün.',
    circuit: 'Devre',
    meters: 'Göstergeler',
    live: 'Canlı ölçüm',
    liveBadge: 'canlı',
    pausedBadge: 'duraklatıldı',
    uncomputable: 'hesaplanamıyor',
    varyingNote:
      'Bazı değerler hızla değişiyor: ≈ işaretliler son 0,4 saniyenin etkin değeri (gerilim, akım) ya da ortalaması (güç ve öbürleri); ⇄ iki durum arasında gidip geliyor demek.',
    playHint: 'Oynat’a basınca değerler burada canlı görünür.',
    why: 'Neden bu değer?',
    properties: 'Özellikler',
    whatItDoes: 'Bu parça ne yapar?',
    applyNote: 'Değişiklikler Enter’la ya da alandan çıkınca uygulanır. Geri almak için [[Ctrl+Z]].',
    liveApplyNote:
      'Değer, ad ve anahtar değişiklikleri simülasyonu durdurmaz; kondansatör gerilimleri korunur. Parça eklemek, silmek, taşımak ya da döndürmek durdurur.',
    liveApplied: 'Canlı uygulanır · simülasyon durmaz',
    invalidKept: (old: string) => `Geçersiz değer uygulanmaz; tuvalde ${old} kalır.`,
    presets: 'Sık kullanılan değerler',
    selectedItems: (n: number) => `${n} öğe seçili`,
    selectedHint: 'Birden çok öğe seçiliyken özellikler gösterilmez; döndürebilir ya da silebilirsin.',
    wire: 'Kablo',
    wireVoltage: 'Gerilim (toprağa göre)',
    wireHint: 'Kablonun bağlı olduğu noktanın toprağa göre gerilimi. Kablonun her yerinde aynıdır.',
    wireAverage: 'ortalama',
    wireLowest: 'En düşük',
    wireHighest: 'En yüksek',
    wireVarying: 'Gerilim salınıyor: son 0,4 saniyenin ortalaması, en düşük ve en yüksek değeri.',
    repair: 'Onar',
  },
  fault: {
    banner: 'Arıza bulma · otomatik göstergeler kapalı',
    bannerShort: 'Arıza bulma',
    traceGate: 'Arıza bulmada serbest iz eklenmez: ölçü aletiyle ölç.',
    analysisGate: 'Arıza kipinde Bode ve Eğri izleyici kapalı; ölçüm aletleriyle bul.',
    analysisNote: 'Arıza kipinde Bode ve Eğri izleyici kapalı; ölçüm aletleriyle bul.',
    /** Elle kablo değişikliği reddedilince (kablolar yalnızca ampermetre takıp kaldırmakla değişir). */
    wiresLocked: 'Arıza bulmada kablolar kilitli: değiştirilemez.',
    ammeter: {
      insert: 'Buraya ampermetre tak',
      remove: 'Ampermetreyi kaldır',
      wireMenu: 'Kablo menüsü',
      meterMenu: (label: string) => `${label} menüsü`,
      inserted: (label: string) => `${label} kabloya seri takıldı`,
      removed: 'Ampermetre kaldırıldı; kablo eski hâline döndü',
      /** Panelden ampermetre seçilince: parça konmaz, kabloya takılır. */
      howTo: (touch: boolean) => (touch ? 'Bir kabloya dokun: ampermetre oraya takılır.' : 'Bir kabloya tıkla: ampermetre oraya takılır.'),
      /** Yapıştırma ya da sürükle-bırakla gelen parça reddedilince. */
      onlyPlug: (touch: boolean) => `Arıza bulmada ampermetre yalnızca kabloya takılır: ${touch ? 'kabloya dokun' : 'kabloya tıkla'}.`,
      errors: {
        short: 'Bu kablo parçası ampermetre için kısa; daha uzun bir parçaya dokun.',
        junction: 'Burada başka bir bağlantı var; kablonun başka bir yerine dokun.',
        diagonal: 'Eğik kablo parçasına ampermetre takılamaz.',
        crowded: 'Burada ampermetreye yer yok (kablonun üstünde ve 3 birim yanında başka kablo, parça ya da yazı var); aynı koldaki daha açık bir kabloya dokun.',
      },
    },
    leg: 'bacağı',
    terminal: 'ucu',
    side: { top: 'üst', bottom: 'alt', left: 'sol', right: 'sağ' },
    ground: 'toprak',
    kinds: {
      open: 'Kopuk bağlantı ya da kötü temas',
      short: 'Kısa devre',
      value: 'Yanlış değerli parça',
      reversed: 'Ters takılmış parça',
      burnt: 'Yanmış parça',
    },
    place: {
      side: (label: string, node: string) => `${label} · ${node} tarafındaki bacak`,
      pin: (label: string, pin: string) => `${label} · ${pin}`,
      part: (label: string, type: string) => `${label} · ${type}`,
      wire: (node: string) => `Kablo · ${node}`,
    },
    report: {
      open: 'Arızayı bildir',
      title: 'Arızayı bildir',
      where: 'Nerede?',
      whereHint: 'Arızanın yerini şemada seç: parça, bacak ya da kablo',
      whereHintTouch: 'Arızanın yerini şemada seç: parçaya, bacağa ya da kabloya dokun',
      fromSchematic: 'şemadan',
      notChosen: 'Şemada parçaya, bacağa ya da kabloya tıkla.',
      notChosenTouch: 'Şemada parçaya, bacağa ya da kabloya dokun.',
      kind: 'Ne tür arıza?',
      evidence: 'Hangi ölçümler seni buraya götürdü?',
      noLog: 'Günlükte ölçüm yok.',
      submit: 'Bildir',
      cancel: 'Vazgeç',
      note: 'Yanlış bildirim günlüğe yazılır; ölçmeye devam edersin.',
      wrong: 'Bu değil, ölçmeye devam et.',
      more: (n: number) => `Doğru! Devrede ${n} arıza daha var; ölçmeye devam et.`,
      selected: (label: string) => `Seçili · ${label}`,
    },
    hints: {
      button: 'İpucu',
      none: 'İpucu kalmadı',
      label: 'İpuçları',
      list: [
        'Beslemeden başla: önce kaynağın ucunu ölç. Devreye gerçekten gerilim geliyor mu?',
        'Devreyi yarıya böl: girişle çıkışın ortasındaki bir noktayı ölç; doğruysa arıza çıkış tarafında, yanlışsa giriş tarafındadır.',
        'Aynı kablonun iki ucunu ya da bir bacağı ve hemen yanındaki düğümü ölç: ikisi farklıysa bağlantı orada kopuk.',
      ],
    },
    found: {
      kicker: 'Arıza bulundu',
      marker: { open: 'kopuk bacak', openWire: 'kopuk kablo ucu', short: 'kısa devre', value: 'yanlış değer', reversed: 'ters takılmış', burnt: 'yanmış' },
      here: (what: string) => `Arıza burada: ${what}`,
      title: {
        open: (place: string) => `Kopuk bağlantı: ${place}`,
        short: (a: string, b: string) => `Kısa devre: ${a} ile ${b} arası`,
        value: (label: string, drawn: string, actual: string) => `${label} şemadaki ${drawn} yerine ${actual}`,
        reversed: (label: string) => `${label} ters takılmış`,
        burnt: (label: string) => `${label} yanmış`,
      },
      text: {
        open: 'Bacak ya da kablo ucu bağlı olduğu noktaya değmiyordu. Kopuk bağlantıda bacakta ve hemen yanındaki düğümde iki farklı gerilim okunur; aynı yerde iki farklı gerilim, bağlantının tam orada koptuğunu gösterir.',
        short: 'İki nokta arasında kısa devre vardı: ikisinde de aynı gerilim okunur, güç kapalıyken aralarındaki direnç sıfıra yakındır.',
        value: 'Parçanın değeri şemadakinden farklıydı: gerilimler hesaptan sapar. Güç kapalıyken parçanın iki bacağı arası Ω ile ölçülünce görülür.',
        reversed: 'Parça ters takılmıştı: iletmesi gereken yönde iletmez, uçlarındaki gerilimler beklenenin tersine çıkar.',
        burnt: 'Parça yanmıştı: iki ucu arası açık devre, üzerinden akım geçmez; uçları arasında besleme gerilimine yakın bir fark okunur.',
      },
      evidence: (list: string) => `Seni buraya götüren ölçümler: ${list}.`,
      decisive: (text: string) => `Belirleyici ölçüm: ${text}`,
      stats: { log: 'Ölçüm', reports: 'Bildirim', hints: 'İpucu', evidence: 'Gerekçe' },
      evidenceCount: (n: number) => `${n} ölçüm`,
      repair: 'Onar ve çalıştır',
      repaired: 'Onarıldı · devre çalışıyor',
      report: 'Rapor (.json)',
      again: 'Yeni arıza dene',
      file: 'ariza-raporu',
      newFault: 'Yeni arıza gizlendi: ölçmeye başla.',
      noCandidate: 'Bu devrede başka arıza denenemiyor.',
    },
    dialog: {
      modeLabel: 'Görevin türü',
      modes: { target: 'Hedefli görev', fault: 'Arıza bulma', board: 'Tahtada kur' },
      symptom: 'Belirti',
      symptomNote: '(öğrenci görür)',
      symptomHint: 'Ör. Osiloskobun B kanalında sinyal yok.',
      hidden: 'Gizli arıza',
      hiddenNote: '(öğrenci görmez)',
      none: 'En az bir arıza ekle.',
      groups: { leg: 'Bacaklar', part: 'Parçalar', wire: 'Kablo uçları' },
      kinds: { open: 'Kopuk bağlantı', short: 'Kısa devre', value: 'Yanlış değer', reversed: 'Ters takılmış', burnt: 'Yanmış' },
      placeLabel: (n: number) => `${n}. arızanın yeri`,
      kindLabel: (n: number) => `${n}. arızanın türü`,
      toLabel: (n: number) => `${n}. kısa devrenin öbür ucu`,
      valueLabel: (n: number) => `${n}. arızada takılı değer`,
      remove: (n: number) => `${n}. arızayı kaldır`,
      with: 'ile',
      actual: 'Takılı değer',
      pick: 'Yeri şemadan seç',
      add: 'Arıza ekle',
      random: 'Rastgele seç',
      help: 'Yer, şemada tıklanarak da seçilir. Türler: kopuk bağlantı, kısa devre, yanlış değer, ters takılmış, yanmış parça.',
      wireEnd: (where: string) => `Kablo ucu → ${where}`,
      tools: 'Öğrencinin ölçü aletleri',
      toolNames: { voltage: 'Multimetre V', resistance: 'Multimetre Ω', scope: 'Osiloskop (devrede)', ammeter: 'Ampermetre eklenebilir' },
      hideIndicators: 'Otomatik göstergeleri gizle',
      hideIndicatorsNote: 'Kablo renkleri, düğüm ve kart değerleri',
      askExpected: 'Önce beklenen değeri sor',
      askExpectedNote: 'Günlükte her ölçümün yanında',
      visible: 'Arıza bağlantının içinde durur; arayan bir öğrenci bulabilir. Alıştırma içindir, not vermez. Teslim dosyasında ölçüm günlüğü ve bildirimler olur.',
      pickHint: 'Arızanın yerini şemada seç: bacak, parça ya da kablo (Esc: vazgeç)',
      pickHintTouch: 'Arızanın yerini şemada seç: bacağa, parçaya ya da kabloya dokun',
    },
    scenarios: FAULT_SCENARIO_TEXTS,
    groupNote: 'Devre şemadaki gibi kurulmuş ama bir yerde gizli arıza var: multimetreyle ölçerek bul.',
    loaded: (title: string) => `Arıza bul: ${title}`,
    phone: {
      title: (n: number) => `Arıza bul · ${n} ölçüm`,
      symptom: 'Belirti',
      tap: 'dokun, taşı',
    },
    card: {
      label: (name: string) => `Arıza bul: ${name}`,
      kicker: 'Arıza bul',
      count: (n: number) => `${n} ölçüm`,
      intro: 'Devre şemadaki gibi kurulmuş ama bir yerde arıza var. Ölçerek bul.',
      log: 'Ölçüm günlüğü',
      expectedHead: 'beklenen: senin tahminin',
      expectedLabel: (name: string) => `${name}: beklediğin değer`,
      expectedPlaceholder: 'beklenen',
      empty: 'Henüz ölçüm yok. Multimetrenin uçlarını şemaya koy: kararlı okuma kendiliğinden buraya yazılır.',
      note: 'Bu kipte kablo renkleri, düğüm gerilimleri ve kartlardaki ölçümler gizli. Yalnızca ölçü aletleriyle ölç.',
    },
    meter: {
      title: 'Multimetre',
      internal: 'iç direnç 10 MΩ',
      modeLabel: 'Multimetrenin kipi',
      modes: { dc: 'V ⎓', ac: 'V ∿', ohm: 'Ω' },
      modeNames: { dc: 'Doğru gerilim (V ⎓)', ac: 'Alternatif gerilim, etkin değer (V ∿)', ohm: 'Direnç (Ω)' },
      units: { dc: '⎓', ac: '∿', a: '⎓' },
      red: 'Kırmızı',
      black: 'Siyah',
      redTip: 'Kırmızı uç',
      blackTip: 'Siyah uç',
      unplaced: 'şemaya koy',
      choose: 'şemada seç…',
      place: (color: string, where: string | null) => (where ? `${color} uç: ${where} (taşımak için seç)` : `${color} ucu şemaya koy`),
      move: (color: string, where: string) => `${color} uç: ${where}. Taşı`,
      placing: (color: string, touch: boolean) => `${color} ucu koy: şemada bir bacağa ya da kabloya ${touch ? 'dokun' : 'tıkla'}`,
      readingLabel: (text: string) => `Multimetrenin okuması: ${text}`,
      empty: '– – –',
      over: 'OL',
      ohmNote: 'Ω için simülasyonu durdur: direnç güç kapalıyken ölçülür.',
      ohmRunning: 'Ω ölçmek için simülasyonu durdur (güç kapalıyken ölçülür).',
      needPlay: 'Gerilim ölçmek için Oynat’a bas.',
      needProbes: 'İki ucu da şemaya koy.',
      needRed: 'Kırmızı ucu şemaya koy.',
      needBlack: 'Siyah ucu şemaya koy.',
      ohmFailed: 'Bu iki nokta arası ölçülemedi.',
    },
  },
  /** Multimetre parçasının kartı (Parça Dalga 1, Y3). */
  multimeter: {
    modes: { dc: 'V ⎓', ac: 'V ∿', a: 'A', ohm: 'Ω' },
    modeNames: {
      dc: 'Doğru gerilim (V ⎓)',
      ac: 'Alternatif gerilim, etkin değer (V ∿)',
      a: 'Akım (A, doğru akım ortalaması)',
      ohm: 'Direnç (Ω)',
    },
    red: 'Kırmızı uç (VΩ)',
    black: 'Siyah uç (COM)',
    note: 'Ω kipi yalnızca simülasyon durmuşken ölçer (güç kapalı). A kipinde multimetre devreye seri bağlanır; paralel bağlanırsa uyarı çıkar.',
    internalV: (value: string) => ({ label: 'İç direnç (V)', value }),
    internalA: (value: string) => ({ label: 'İç direnç (A)', value }),
    testVoltage: (value: string) => ({ label: 'Ω test gerilimi', value }),
  },
  notebook: {
    label: 'Defter: devredeki parçalar',
    title: 'Devredeki parçalar',
    partsTitle: 'Parçalar',
    count: (n: number) => `${n} parça`,
    problemCount: (n: number, kind: 'error' | 'warning') => `${n} ${kind === 'error' ? 'hata' : 'uyarı'}`,
    addButton: 'Parça ekle',
    exampleOpenLab: 'Föy kartını aç',
    exampleOpen: 'Açıklamayı aç',
    exampleNext: 'Sonraki örnek',
    exampleCollapse: 'Kartı küçült',
    openCard: (label: string, type: string) => `${label} · ${type}: kartı aç`,
    collapse: 'Kartı küçült',
    hold: 'Basılı tut',
    holding: 'Basılı tutuluyor',
    floating: (n: number) => `${n} uç boşta`,
    liveHidden: 'canlı değerler gizli',
    liveHiddenNote: 'Arıza bulmada canlı değerler gizli: ölçü aletiyle ölç.',
    burned: 'Yandı',
    lit: 'Yanıyor',
    more: 'Diğer ayarlar',
    decrease: (field: string) => `${field}: azalt`,
    increase: (field: string) => `${field}: artır`,
    colorCode: 'Renk kodu',
    colorCodeLabel: (bands: string) => `Renk kodu: ${bands}`,
    group: (name: string, labels: string) => `${name} · ${labels}`,
    groupToggle: (name: string, n: number) => `${name}: ${n} parça`,
    empty: 'Henüz parça yok. Parçaları şemaya ekleyince her biri burada bir kart olur.',
    noProblems: 'sorun yok',
    addPlaceholder: 'Parça ekle',
    addLabel: 'Parça ekle: adını yaz, Enter’a bas',
    addFree: 'Şemada boş yere eklenir',
    addChained: (pinOf: string) => `${toDative(pinOf)} bağlanır`,
    browseAll: (n: number) => `Bütün parçalar (${n})`,
    allParts: 'Bütün parçalar',
    scopeAdvanced: 'Gelişmiş: konum, ters çevirme, tetikleme, şebeke toprağı',
    scopeAdvancedShort: 'Gelişmiş ayarlar',
    closeAll: 'Bütün parçalar penceresini kapat',
    showPart: (labelAccusative: string) => `${labelAccusative} göster`,
    moreProblems: (n: number) => `${n} sorun daha`,
    fewerProblems: 'Daha az göster',
    plural: {
      battery: 'Piller',
      acsource: 'AC kaynaklar',
      funcgen: 'Fonksiyon üreteçleri',
      dcsupply: 'DC güç kaynakları',
      ground: 'Topraklar',
      resistor: 'Dirençler',
      capacitor: 'Kondansatörler',
      inductor: 'Bobinler',
      transformer: 'Transformatörler',
      diode: 'Diyotlar',
      zener: 'Zener diyotlar',
      led: 'LED’ler',
      npn: 'NPN transistörler',
      pnp: 'PNP transistörler',
      njfet: 'N kanallı JFET’ler',
      pjfet: 'P kanallı JFET’ler',
      nmos: 'N kanallı MOSFET’ler',
      pmos: 'P kanallı MOSFET’ler',
      switch: 'Anahtarlar',
      relay: 'Röleler',
      motor: 'DC motorlar',
      potentiometer: 'Potansiyometreler',
      ldr: 'LDR’ler',
      ntc: 'NTC termistörler',
      lamp: 'Akkor lambalar',
      opamp: 'İşlemsel yükselteçler',
      arduino: 'Arduino’lar',
      timer555: '555 zamanlayıcılar',
      speaker: 'Hoparlörler',
      buzzer: 'Buzzer’lar',
      fuse: 'Sigortalar',
      voltmeter: 'Voltmetreler',
      multimeter: 'Multimetreler',
      currentsource: 'Akım kaynakları',
      pushbutton: 'Basmalı düğmeler',
      spdt: 'Çift yollu anahtarlar',
      bridge: 'Köprü diyotlar',
      schottky: 'Schottky diyotlar',
      ammeter: 'Ampermetreler',
      oscilloscope: 'Osiloskoplar',
      tank: 'Su hazneleri',
      reg7805: 'Gerilim regülatörleri',
      lm317: 'Ayarlı regülatörler',
      opto: 'Optokuplörler',
      scr: 'Tristörler',
      ic7400: 'NAND entegreleri',
      ic7402: 'NOR entegreleri',
      ic7404: 'DEĞİL entegreleri',
      ic7408: 'VE entegreleri',
      ic7432: 'VEYA entegreleri',
      ic7486: 'ÖZEL VEYA entegreleri',
      ic7474: 'D flip-flop entegreleri',
      cd4017: 'Onluk sayıcılar',
      cd4511: 'Kod çözücüler',
      seg7: '7 segment göstergeler',
    } satisfies Record<DeviceType, string>,
  },
  // Arayüz v4: masaüstü üst çubuğu ve menüleri (devre menüsü, Daha fazla).
  topbar: {
    bench: '3B tezgâh',
    resume: 'Devam et',
    circuit: {
      label: 'Devre',
      button: (title: string) => `${title}: devre menüsü`,
      newCircuit: 'Yeni devre',
      open: 'Bilgisayardan aç…',
      openNote: 'Bilgisayarındaki bir devre dosyasını açar.',
      download: 'Bilgisayara indir',
      downloadNote: 'Devreyi bilgisayarına bir dosya olarak indirir; “Bilgisayardan aç” ile yeniden açılır.',
      share: 'Paylaş…',
      task: 'Görev oluştur…',
      karta: 'Karta aktar (PCB, lehim)…',
      autosave: 'Her değişiklik bu tarayıcıya kaydedilir',
    },
    more: {
      button: 'Daha fazla',
      theme: 'Tema',
      settings: 'Ayarlar…',
      shortcuts: 'Klavye kısayolları',
      help: 'Yardım',
      tour: 'Kısa turu başlat',
      presentation: 'Tanıtım turu',
      fullscreen: 'Tam ekran',
      fullscreenExit: 'Tam ekrandan çık',
    },
  },
  file: {
    menu: 'Dosya',
    newCircuit: 'Yeni devre',
    exportJson: 'JSON olarak dışa aktar',
    importJson: 'JSON dosyası içe aktar…',
    share: 'Paylaş…',
    newCircuitNote: 'Önceki devrene Geri al (Ctrl+Z) ile dönebilirsin.',
    exportNote: 'Devreyi .json dosyası olarak indir.',
    importNote: 'Bilgisayarındaki bir devre dosyasını aç.',
    shareNote: 'Bağlantı ya da sayfaya gömme kodu (Moodle).',
    autosaveNote:
      'Devren her değişiklikten sonra bu tarayıcıya kendiliğinden kaydedilir. Kaydet düğmesi gerekmez; başka bilgisayara taşımak için dışa aktar ya da bağlantı paylaş.',
    fileName: 'devre',
    newDone: 'Yeni devre açıldı.',
    imported: 'Devre içe aktarıldı.',
    importError: 'Bu dosya geçerli bir devre dosyası değil (sürüm 1 JSON bekleniyor).',
    sharedLoaded: 'Paylaşılan devre açıldı.',
    sharedError: 'Paylaşım bağlantısındaki devre okunamadı. Bağlantı eksik kopyalanmış olabilir; gönderenden yeniden iste.',
  },
  shareDialog: {
    title: 'Paylaş',
    tabs: { link: 'Bağlantı', embed: 'Sayfaya göm' },
    tabsLabel: 'Paylaşma biçimi',
    linkLabel: 'Paylaşım bağlantısı',
    description:
      'Devre bu bağlantının içine sıkıştırılarak yazıldı; bir sunucuya gönderilmedi. Bağlantıyı açan kişi aynı devreyi görür.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyFailed: 'Kopyalanamadı; bağlantıyı seçip elle kopyala.',
    close: 'Kapat',
    length: (n: number) => `${n} karakter`,
  },
  /** Şemayı indir / yazdır penceresi: PNG, SVG, yazdırma; her zaman açık temanın renkleri, beyaz zemin. */
  schematicExport: {
    menu: 'Şemayı indir / yazdır…',
    menuNote: 'Şemayı PNG ya da SVG resmi olarak indir ya da yazdır.',
    title: 'Şemayı indir ya da yazdır',
    close: 'Kapat',
    preview: 'Önizleme',
    previewLabel: (size: string) => `Şemanın önizlemesi, ${size}`,
    size: (w: number, h: number) => `${w} × ${h} px`,
    options: 'Seçenekler',
    header: 'Başlık satırı',
    headerNote: 'Devrenin adı, föydeki deney ve şekil, tarih ve sitenin adresi',
    live: 'O anki değerlerle',
    liveNote: 'Kablolar gerilimin rengiyle, ölçü aletleri ve cihazlar okumalarıyla',
    liveOff: 'Devre çalışırken ya da duraklatılmışken seçilebilir.',
    note: 'Ekranın teması ne olursa olsun açık renkler ve beyaz zemin. PNG iki kat çözünürlükte; yazdırırken A4, yönü şeklin en-boy oranına göre.',
    png: 'PNG indir',
    pngShare: 'PNG paylaş',
    svg: 'SVG indir',
    /** Telefonda düğmenin yazısı (adı "SVG indir"). */
    svgShort: 'SVG',
    print: 'Yazdır',
    preparing: 'Hazırlanıyor…',
    empty: 'Şemada parça yok: önce devreyi kur.',
    failed: 'Resim hazırlanamadı.',
    fileName: 'sema',
    foy: (experiment: number, figure: string) => `Deney ${experiment} · ${figure}`,
  },
  embed: {
    view: 'Görünüm',
    views: { sade: 'Sade: yalnız tezgâh', tam: 'Tam uygulama' },
    readOnly: 'Salt okunur',
    readOnlyNote: 'Parça ve kablo değişmez',
    controls: 'Oynat ve Başa al',
    notebook: 'Defter paneli',
    fullLink: 'Tam ekranda aç bağlantısı',
    fullApp: 'Tam uygulamada Oynat, Başa al ve Defter her zaman var.',
    code: 'Gömme kodu',
    height: 'Yükseklik',
    heightLabel: 'Gömülü görünümün yüksekliği (piksel)',
    copy: 'Kodu kopyala',
    copied: 'Gömme kodu panoya kopyalandı',
    copiedShort: 'Kopyalandı',
    copyFailed: 'Kopyalanamadı; kodu seçip elle kopyala.',
    custom: 'Devre adresin içinde yazılı (hazır örnek değil ya da değiştirilmiş); kod bu yüzden uzun.',
    moodle: 'Moodle’a ekleme',
    recipe: 'Ayrıntılı tarif',
    recipeLabel: 'Ayrıntılı tarif (yeni sekmede)',
    // ** arası kalın yazılır.
    steps: [
      'Derste düzenlemeyi aç, **Etkinlik ya da kaynak ekle → Sayfa**.',
      'İçerik düzenleyicisinde **HTML / kaynak kodu** görünümüne geç.',
      'Kodu yapıştır, **Kaydet ve göster**.',
      'Simülatör görünmezse site yöneticisinden iframe iznini iste.',
      'Not vermek için aynı derse bir **Sınav** ya da **Ödev** ekle; simülatör Moodle’a not göndermez.',
    ],
    privacy: 'Simülatör öğrenci verisi toplamaz; devreler yalnızca tarayıcıda kalır. Barındırma hizmeti (GitHub Pages) güvenlik için IP kaydı tutar.',
    frameTitle: (name: string) => `Devre simülatörü: ${name}`,
    menu: 'Sayfaya göm',
    menuNote: 'Moodle ya da ders sayfasına iframe kodu',
    // Gömülü görünüm (N8)
    barLabel: 'Gömülü simülatör',
    readOnlyBadge: 'Salt okunur',
    reset: 'Başa al',
    open: 'Simülatörde aç (yeni sekmede)',
    blocked: 'Salt okunur: parça ve kablo değiştirilemez.',
    mode: 'Salt okunur · parça ve kablo değişmez',
    missing: 'Gömülü devre bulunamadı; adres eksik kopyalanmış olabilir.',
    // Kur ve kontrol et (sınav provası): öğrenci boş tezgâhta föy devresini kurar, simülatör karşılaştırır.
    kur: {
      barTitle: 'Devreyi kur, sonra kontrol et',
      barTitleShort: 'Kur ve kontrol et',
      check: 'Kontrol et',
      checkLabel: 'Kurduğun devreyi föydekiyle karşılaştır',
      ok: 'Doğru! Devre föydekiyle aynı.',
      problems: (n: number) => (n === 1 ? '1 sorun var' : `${n} sorun var`),
      panelLabel: 'Kontrol sonucu',
      close: 'Kapat',
      locked: 'Prova sırasında örnek devreler kapalı: devreyi kendin kur.',
      noReference: 'Bu devre için kontrol tanımlı değil.',
      // Hata iletileri (devreKarsilastir): parça etiketi kurulan devredeki ad; yoksa tür adı.
      missingPart: (count: number, what: string) => (count > 1 ? `${count} adet ${what} eksik` : `${what} eksik`),
      extraPart: (what: string, label: string) => `Fazladan ${what} var (${label})`,
      wrongValue: (label: string, should: string, has: string) => `${label} ${should} olmalı, sende ${has}`,
      reversed: (label: string) => `${label} ters bağlı`,
      // owner: iyelik ekli ad ("Q1'in"); devreKarsilastir.ts → genitive.
      swappedGate: (owner: string) => `${owner} gate ucu yanlış düğümde`,
      swappedCE: (owner: string) => `${owner} kolektör ve emetörü yer değiştirmiş`,
      swappedDS: (owner: string) => `${owner} drain ve source'u yer değiştirmiş`,
      secondOutput: (label: string) => `${label} (2. çıkış)`,
      pinOf: (label: string, pin: string) => `${label} (${pin})`,
      ground: 'toprak',
      wrongScopeGround: 'Osiloskop toprak klipsi yanlış düğümde',
      wrongProbe: (channel: number, pin: string) => `CH${channel} ucu yanlış düğümde: ${pin} olmalı`,
      wrongNode: (a: string, b: string) => `${a} yanlış düğümde: ${b} ile birleşmeli`,
      wrongNodeGround: (a: string) => `${a} yanlış düğümde: toprağa bağlanmalı`,
      shouldNotJoin: (a: string, b: string) => `${a}, ${b} ile birleşmemeli`,
      shouldNotGround: (a: string) => `${a} toprağa bağlı olmamalı`,
      moreDiffs: (n: number) => `… ve ${n} fark daha var`,
    },
  },
  messages: {
    title: 'Mesajlar',
    errors: (n: number) => `${n} hata`,
    warnings: (n: number) => `${n} uyarı`,
    none: 'Sorun yok',
    hint: 'Bir mesajı seçince ilgili parça tuvalde vurgulanır.',
    counts: (errors: number, warnings: number, infos = 0) => `${errors} hata · ${warnings} uyarı${infos > 0 ? ` · ${infos} bilgi` : ''}`,
    /** "2 hata", "1 hata, 1 uyarı", "3 uyarı". */
    summary: (errors: number, warnings: number) =>
      [errors > 0 ? `${errors} hata` : '', warnings > 0 ? `${warnings} uyarı` : ''].filter(Boolean).join(', '),
    stripBlocked: (summary: string) =>
      `**${summary}.** Hata düzelmeden simülasyon başlamaz; uyarılar başlamasına engel değildir.`,
    stripRuntime: (summary: string) =>
      `**${summary}.** Sağdaki listeden bir mesaja tıkla: ilgili parça vurgulanır ve görünüm oraya kayar.`,
    earthTrapTitle: 'Toprak tuzağı',
    earthTrap: (scope: string, generator: string, shorted: string) =>
      `${scope} ve ${generator} COM uçları şebeke toprağıyla birleşiyor; ${shorted} kısa devre oldu. Prob toprağını ${generator} COM ile aynı noktaya bağla.`,
    earthTrapGeneric: (instruments: string, shorted: string) =>
      `${instruments} şebeke toprağıyla birleşiyor; ${shorted} kısa devre oldu. Toprağa bağlı uçları aynı noktaya bağla ya da cihazın şebeke toprağı bağlantısını kaldır.`,
    /** İki ucu aynı noktaya düşen parça (editor/messages.ts → findShortedParts). */
    shortedTitle: (label: string) => `${label} kısa devre edildi`,
    shortedDetail: (label: string, type: DeviceType | undefined, via: 'wire' | 'ground') => {
      const owner = type ? `${label} ${DEVICE_GENITIVE[type]}` : label;
      const where = via === 'ground' ? ' (ikisi de toprakta; toprak noktaları birbirine bağlıdır)' : '';
      const effect =
        type === 'led'
          ? ' LED ışık vermez.'
          : type === 'ammeter' || type === 'multimeter'
            ? ' Ölçü aleti 0 gösterir: akımı ölçmek için akımın yoluna seri bağla.'
            : type === 'switch' || type === 'pushbutton'
              ? ' Anahtarın konumu bir şey değiştirmez.'
              : type === 'fuse'
                ? ' Sigorta devreyi koruyamaz.'
                : '';
      const fix = via === 'ground' ? ' Uçlarından birini topraktan ayır.' : ` İki ucu birleştiren kabloyu kaldır ya da ${ek(label, 'i')} başka yere bağla.`;
      return `${owner} iki ucu aynı noktaya bağlı${where}: akım ${ek(label, 'i')} atlayıp ${via === 'ground' ? 'toprak üzerinden' : 'kablodan'} geçer, ${label} devrede iş görmez.${effect}${fix}`;
    },
    /** Fonksiyon üretecinin OUT ucu COM'a kısa devre. */
    generatorShortedTitle: (label: string) => `${label} çıkışı kısa devre`,
    generatorShorted: (label: string, via: 'wire' | 'ground') =>
      `${label} fonksiyon üretecinin OUT ucu COM ucuyla aynı noktaya bağlı${via === 'ground' ? ' (ikisi de toprakta; topraklı üretecin COM ucu şebeke toprağıdır)' : ''}: çıkış kısa devre. ` +
      'Üretecin gerilimi 50 Ω’luk iç direncine düşer, devreye sinyal ulaşmaz. OUT’u devrenin girişine, COM’u ortak hatta bağla.',
    /** Fonksiyon üretecinin TTL darbe çıkışı COM'a kısa devre. */
    generatorTtlShortedTitle: (label: string) => `${label} TTL çıkışı kısa devre`,
    generatorTtlShorted: (label: string, via: 'wire' | 'ground') =>
      `${label} fonksiyon üretecinin TTL ucu COM ucuyla aynı noktaya bağlı${via === 'ground' ? ' (ikisi de toprakta; topraklı üretecin COM ucu şebeke toprağıdır)' : ''}: TTL çıkışı kısa devre. ` +
      'Darbenin 5 V’u 50 Ω’luk iç dirence düşer, TTL ucundan darbe alınamaz. TTL’yi darbenin gideceği girişe, COM’u ortak hatta bağla.',
    repair: 'Onar',
    setResistor: (label: string, value: string) => `${ek(label, 'i')} ${value} yap`,
    severity: { error: 'Hata', warning: 'Uyarı', info: 'Bilgi' },
    circuitTarget: 'devre',
    noneDetail: 'Devrede şu an hata ya da uyarı yok.',
  },
  contextMenu: {
    properties: 'Özellikler…',
    rotate: 'Döndür',
    flip: 'Ters çevir',
    remove: 'Sil',
    removeWire: 'Kablonun tamamını sil',
    repair: 'Onar',
    menu: (label: string) => `${label} menüsü`,
  },
  /** Son devreler (editor/recentCircuits.ts): yerine başka devre açılan devrenin bu tarayıcıdaki kaydı. */
  recent: {
    title: 'Son devreler',
    menu: 'Son devreler…',
    note: 'Örnek açtığında, Yeni devre dediğinde ya da başka bir devre açtığında kurulu devre buraya kaydedilir (bu tarayıcıda, son 5 devre). Birini açınca kurulu devre de listeye girer.',
    empty: 'Henüz kayıt yok. Örnek açtığında ya da Yeni devre dediğinde kurulu devre buraya kaydedilir.',
    open: 'Aç',
    openLabel: (title: string, time: string) => `${title}, ${time}: aç`,
    parts: (n: number) => `${n} parça`,
    close: 'Kapat',
    restored: 'Son devrelerden açıldı.',
    broken: 'Bu kayıt okunamadı.',
  },
  balloon: {
    repair: 'Onar',
    close: 'Kapat',
    why: 'Neden?',
    burnTitle: (label: string) => `${label} yandı`,
    burnDetail: (current: string, max: string) => `Üzerinden ≈ ${current} geçti; en fazla ${max}’e dayanır.`,
  },
  baraj: {
    title: 'Baraj su seviyesi uyarısı',
    back: 'Simülatöre dön',
    variant: 'Devre',
    variants: { 'baraj-cubuk': 'Çubuk gösterge', 'baraj-tek-isik': 'Tek ışık' } as Record<string, string>,
    sceneTitle: 'Baraj ve ışık kulesi',
    alert: {
      danger: 'Tehlike: su taşmak üzere',
      warning: 'Dikkat: su yüksek',
      normal: 'Normal',
      none: 'Uyarı yok',
    },
    lampNames: { red: 'kırmızı', yellow: 'sarı', green: 'yeşil' },
    lampOn: 'yanıyor',
    lampOff: 'sönük',
    sceneLabel: (level: number, lamps: string) => `Baraj kesiti: su seviyesi yüzde ${level}; lambalar: ${lamps}.`,
    // --- Ders düzeni (docs/tasarim/baraj) ---------------------------------------------------
    shortTitle: 'Baraj uyarısı',
    openShort: 'Simülatörde aç',
    more: 'Diğer',
    moreLabel: (fullscreen: boolean) => `Diğer: Simülatörde aç, Ayarlar${fullscreen ? ', Tam ekran' : ''}`,
    skipToControls: 'Kumandaya atla',
    dry: 'Kuru',
    common: 'Ortak +9 V',
    handle: 'Su seviyesi',
    handleText: (n: number) => `%${n}`,
    // --- v3 (docs/tasarim-v3: B1–B6) ---------------------------------------------------------
    backShort: 'Simülatör',
    levelStop: (n: number, pct: number) => `Seviye ${n}: %${String(pct).replace('.', ',')}`,
    levelCard: (level: number, status: string) => `Su seviyesi yüzde ${level}, ${status}`,
    show: 'Göster',
    showIons: 'İyonlar',
    showScale: 'Yüzde ölçeği',
    showIonsMenu: (on: boolean) => (on ? 'İyonları gizle' : 'İyonları göster'),
    showScaleMenu: (on: boolean) => (on ? 'Yüzde ölçeğini gizle' : 'Yüzde ölçeğini göster'),
    circuitButton: 'Devre',
    closeCircuit: 'Devreyi kapat',
    seeCircuit: 'Devreyi gör ›',
    moreDesk: 'Diğer: Ayarlar, Başa al, Tam ekran, Simülatörde aç',
    /** İçini göster (B6). */
    ici: {
      button: 'İçini göster',
      conduit: 'Kablo kanalı · beton içinde',
      house: 'Kumanda evi',
      pcb: 'Devre kartı · 3 kat',
      battery: '9 V pil',
      terminal: 'Klemens',
      probeCables: 'Prob kabloları',
      lampCable: 'Lamba kablosu → kule',
      insetLabel: 'Kumanda evinin içi: üç katlı devre kartı, altında klemens ve 9 V pil; probların dört kablosu alttan girer, lamba kablosu kuleye çıkar.',
      sceneLabel: 'İçi gösteriliyor: beton ve kumanda evi yarı saydam; prob kabloları beton içindeki kanaldan kumanda evine çıkıyor.',
    },
    /** Devre paneli (B2, B4, B5). */
    panel: {
      tabs: 'Devre katları',
      floor: (n: number) => `Kat ${n}`,
      all: 'Tüm devre',
      expand: 'Devreyi tam ekran aç',
      shrink: 'Devreyi küçült',
      priority: 'Öncelik:',
      rules: { 1: 'Yeşil = 1 VE 2 değil', 2: 'Sarı = 2 VE 3 değil', 3: 'Kırmızı = 3' } as Record<number, string>,
      baseCurrent: 'Baz akımı',
      ledCurrent: 'LED akımı',
      openAll: 'Tüm devreyi simülatörde aç',
      region: { cutoff: 'kesimde', active: 'aktif', saturation: 'doyumda' },
      probe: (n: number) => `Prob ${n}`,
      wet: 'ıslak',
      dry: 'kuru',
      water: 'Su',
      waterShort: 'su',
      noWater: 'Su yok · açık',
      open: 'açık',
      common: 'Ortak prob',
      chainCommon: 'ortak prob',
      led: (color: string) => `LED ${color}`,
      silencer: 'susturucu',
      rail: (volts: string) => `+${volts} bara`,
      ground: 'toprak',
      closed: (n: number) => `Kat ${n} devresi tamamlandı:`,
      dryNote: (probes: readonly number[]) => `Prob ${probes.join(', ')} kuru: devre açık`,
      silencedNote: (probe: number, silencer: string, q: string, color: string, next: string) =>
        `Prob ${probe} ıslanınca ${silencer} doyuma girer ve ${q}’${q.endsWith('2') ? 'nin' : 'in'} bazını toprağa çeker; ${color} söner, ${next} yanar.`,
      floorLabel: (n: number, parts: readonly string[]) => `Kat ${n} devresi: ${parts.join('; ')}.`,
      allLabel: (parts: readonly string[]) => `Tüm devre: hazne, pil ve üç kat. ${parts.join(' ')}`.trim(),
      lampButton: (n: number, color: string) => `Kat ${n} devresini göster (${color} lamba)`,
    },
    ions: {
      cation: 'katyon: akım yönünde',
      anion: 'anyon: ters yönde',
      gas: 'gaz: elektroliz',
      sceneLabel: 'Suda akımı iyonlar taşıyor: katyonlar akım yönünde, anyonlar ters yönde; problarda elektroliz gazı çıkıyor.',
    },
    soru: {
      button: 'Soru',
      title: 'Soru',
      close: 'Soruyu kapat',
      predict: 'Tahmin et',
      answer: 'Cevap',
      show: 'Cevabı göster',
      hide: 'Cevabı gizle',
    },
    questions: {
      'baraj-cubuk': {
        question:
          'Su yükseldikçe LED’ler hangi sırayla yanar? Su Seviye 1’e ulaşınca transistör doyuma girer mi? Baz akımını kabaca hesapla (V_{BE} ≈ 0,65 V).',
        answer:
          'Önce yeşil (su %37,5’e gelince), sonra yeşilin yanında sarı (%62,5’te), sonra üçü birden (%87,5’te). Prob kuruyken devre açıktır; su gelince devreyi su tamamlar: suda akımı iyonlar taşır (katyonlar akım yönünde, anyonlar ters yönde; sahnede görülür). Yük metal ile su arasında ancak elektrolizle geçer (+ uçta O₂, − uçta H₂) ve elektrotlarda ≈ 1,7 V harcanır. I_{B} ≈ (9 V − 0,65 V − 1,7 V) / (5 kΩ + 10 kΩ) ≈ 0,43 mA; β · I_{B} ≈ 86 mA olurdu, ama LED devresi en fazla ≈ (9 V − 2,2 V) / 470 Ω ≈ 14 mA’e izin verir: transistör doyumdadır (V_{CE} ≈ 0,05 V), LED’den ≈ 14,5 mA geçer. Boşalt’a bas: LED’ler ters sırayla, kondansatör yüzünden yumuşakça söner. Ayarlar’dan Saf su’yu (1 MΩ) seç: suda iyon azdır, elektroliz gerilimi de düşünce baz akımı çok küçülür; LED’den yalnızca ≈ 0,25 mA geçer ve LED zor görünür. Gerçek devrelerde baz ve çekme dirençleri suyun direncine göre seçilir.',
      },
      'baraj-tek-isik': {
        question:
          'Su Seviye 2’ye ulaşınca yeşil LED’e ne olur, neden? Hazne doluyken hangi transistörler doyumda, hangileri kesimde?',
        answer:
          'Seviye 2 ıslanınca (su %62,5’e gelince) Q4 doyuma girer ve Q1’in bazını ≈ 0,01 V’a çeker: Q1 kesime gider, yeşil söner, aynı anda sarı yanar. Seviye 3’te (%87,5) Q5 sarıyı söndürür; yalnız kırmızı kalır. Hazne doluyken Q3, Q4 ve Q5 doyumda, Q1 ve Q2 kesimde. Bu bir öncelik mantığıdır: yeşil = Seviye 1 VE (Seviye 2 DEĞİL).',
      },
    } as Record<string, { readonly question: string; readonly answer: string }>,
    devre: {
      title: 'Devre',
    },
    kumanda: {
      flow: 'Su akışı',
      drain: 'Boşalt',
      stop: 'Durdur',
      fill: 'Doldur',
      reset: 'Başa al',
      keys: { drain: '↓', stop: 'Boşluk', fill: '↑', reset: 'R' },
    },
    ayarlar: {
      title: 'Ayarlar',
      close: 'Ayarları kapat',
      water: 'Su',
      tap: 'Musluk suyu',
      pure: 'Saf su',
      waterResistance: 'Su direnci',
      waterResistanceNote: 'iki ıslak prob arası',
      waterNote:
        'Su, içinde çözünmüş iyonlar (Ca²⁺, Na⁺, Cl⁻…) olduğu için iletir; saf suda iyon çok azdır, direnç MΩ düzeyine çıkar.',
      fillTime: 'Dolma süresi',
      fillTimeNote: 'boştan doluya',
      waterDown: 'Su direncini azalt',
      waterUp: 'Su direncini artır',
      fillDown: 'Dolma süresini azalt',
      fillUp: 'Dolma süresini artır',
      defaults: 'Varsayılanlara dön',
      shortcuts: 'Tek tuş kısayolları',
      shortcutsNote: '↑ ↓ Boşluk, 0–3, Sayfa Aşağı / Yukarı, R, T, S, F',
    },
    announce: {
      reached: (n: number) => `Su Seviye ${n}’${n === 2 ? 'ye' : 'e'} ulaştı.`,
      dropped: (n: number) => `Su Seviye ${n}’${n === 2 ? 'ye' : 'e'} indi.`,
      dry: 'Su Seviye 1’in altına indi.',
      lamps: (names: readonly string[]) =>
        names.length === 0 ? 'Hiçbir lamba yanmıyor.' : `${names.join(' ve ').replace(/^./, (c) => c.toLocaleUpperCase('tr'))} yanıyor.`,
    },
    examplesLinkNote: 'Büyük baraj çizimi, ışık kulesi ve kontroller ayrı sayfada',
    exampleTabLink: 'Baraj sayfasında izle',
  },
  /** Toprak yokken (ya da toprağa bağlı olmayan parçada) çözücünün seçtiği sıfır noktası. */
  zeroPoint: {
    label: '0 V',
    title: 'Sıfır noktası (0 V)',
    detail: 'Devrede toprak yok. Gerilimler bu noktaya göre gösteriliyor; akımlar bundan etkilenmez.',
    detailIsland: 'Bu devre parçası toprağa bağlı değil. Gerilimleri bu noktaya göre gösteriliyor; akımlar bundan etkilenmez.',
    aria: 'Sıfır noktası (0 V): açıklamayı göster',
  },
  earthLine: 'toprak hattı',
  hints: {
    // Tuvalin altındaki ipucu şeridi: **kalın**, [[tuş]].
    simulating:
      '**Simülasyon sırasında:** anahtarı açıp kapatmak için üzerine tıkla · değeri sağdaki panelden değiştir · parça eklemek ya da taşımak simülasyonu durdurur',
    empty: 'Parça sürükle ya da tıklayıp tuvale tıkla · [[W]] kablo · [[R]] döndür',
    select:
      'Kablo çekmek için bir parçanın ucuna tıkla · seçince özellikler sağda açılır · [[R]] döndür · [[F]] ters çevir · [[Delete]] sil · [[Boşluk]] + sürükle: kaydır',
    example: 'Örnek açık: ne işe yaradığı Örnek sekmesinde; çalıştırmak için **Oynat**’a bas.',
    exampleUndo: 'Önceki devrene dönmek için [[Ctrl+Z]]',
    allShortcuts: 'Tüm kısayollar: [[?]]',
    place: (name: string) =>
      `**${name}:** yerleştirmek için tuvale bırak ya da tıkla · [[R]] döndür · [[F]] ters çevir · [[Shift]] + tıkla: birden çok · [[Esc]] iptal`,
    wireIdle: '**Kablo:** başlamak için bir uca, kabloya ya da boş bir noktaya tıkla · [[Esc]] seçme aracına dön',
    wiring: '**Kablo çiziliyor:** köşe için tıkla · bitirmek için bir uca ya da kabloya tıkla · çift tık: boşta bitir · [[Esc]] iptal',
    selected: (count: number) => `**${count} öğe seçili** · [[R]] döndür · [[F]] ters çevir · [[Delete]] sil · [[Ctrl+Z]] geri al`,
  },
  status: {
    zoom: 'Yakınlık',
  },
  properties: {
    title: (label: string, type: string) => `${label} · ${type}`,
    name: 'Ad',
    note: 'Not',
    noteOptional: 'isteğe bağlı',
    notePlaceholder: 'ör. Toplam',
    noteHint: (max: number) => `Şemada adın altında görünür; en çok ${max} karakter.`,
    ok: 'Tamam',
    cancel: 'İptal',
    fieldLabel,
    optionLabel,
    unitHint: 'SI önekleri: p, n, µ (ya da u), m, k, M, G. Büyük M mega, küçük m mili demektir.',
    notes: {
      battery: 'İç direnç, pilin verebileceği akımı sınırlar: kısa devrede I = V / R_{iç}.',
      capacitor: 'Başlangıç gerilimi, simülasyon başladığında (ve Durdur’dan sonra) kondansatörün + ucu ile − ucu arasındaki gerilimdir.',
      inductor:
        'Varsayılan değerler gerçek bir bobinden (Bourns RLB1314-103KL: 10 mH, sargı direnci 12 Ω, en fazla 100 mA). Sargı direncini 0 yaparsan ideal bobin olur.',
      transformer:
        'Varsayılan değerler gerçek bir transformatörden (RS PRO 504-464: 230 V → 12 V, sargı başına 1,5 VA; birincil 1167 Ω, ikincil 14,8 Ω, yüksüz giriş akımı ≈ 30 mA). Sarım oranı N₁ / N₂ = 16: 230 V’ta yüksüz ≈ 14,4 V, tam yükte (125 mA) ≈ 12 V. Oranı 1’den küçük yaparsan gerilim yükseltilir.',
      diode: 'Genel amaçlı silisyum diyot: 1 mA’de ≈ 0,60 V, 20 mA’de ≈ 0,70 V ileri gerilim. Ters yönde yalnızca çok küçük bir sızıntı akımı geçer.',
      potentiometer:
        'Varsayılan değerler gerçek bir potansiyometreden (Bourns PTV09A, 10 kΩ doğrusal): toleransı ±%20, uçlarda en fazla %1 artık direnç, en fazla 0,05 W. Sürgüden akım çekilmiyorsa sürgünün gerilimi konumla doğru orantılıdır; sürgüye bir yük bağlanınca gerilim düşer (yükleme).',
      ldr:
        'Varsayılan değerler gerçek bir LDR’den (GL5528): 10 lükste 10–20 kΩ (burada 15 kΩ), karanlıkta en az 1 MΩ, γ = 0,6: R = R₁₀ · (E / 10 lx)^{−γ}. Aydınlık örnekleri: gece ≈ 1 lx, oda ≈ 100–300 lx, bulutlu gün ≈ 10 000 lx, güneş ≈ 100 000 lx. Gerçek LDR ışık değişimine 20–30 ms’de uyar; burada anında.',
      ntc:
        'Varsayılan değerler gerçek bir termistörden (Vishay NTCLE100E3103: 10 kΩ, B₂₅/₈₅ = 3977 K); direnç üreticinin R(T) eğrisinden (0 °C’ta 32,6 kΩ, 50 °C’ta 3,61 kΩ, 100 °C’ta 677 Ω). İçinden geçen akım onu ısıtır (öz ısınma: 7 mW/K, ısıl zaman sabiti 15 s); ortam sıcaklığı değişince hemen ona uyar.',
      arduino:
        'Gerçek bir Uno’nun değerleri (ATmega328P veri sayfası, 5 V, 25 °C): çıkış pini ≈ 25 Ω (20 mA’de 4,5 V), bir pinden en fazla 40 mA (önerilen 20 mA), INPUT_PULLUP direnci ≈ 35 kΩ, giriş eşikleri 2,6 V (yükselen) ve 2,15 V (düşen), ADC 10 bit, referans 5 V. 5V ucu USB’den (500 mA sigorta), 3V3 ucu en fazla 150 mA verir. D0 ve D1 USB seri bağlantısı içindir (Seri ekran). Programlar önceden derlenmiştir: kodunu Arduino panelinde görürsün.',
      timer555:
        'Gerçek bir 555’in değerleri (TI NE555): eşikler 2/3 ve 1/3 V_CC (içeride üç 5 kΩ’luk bölücü), RESET 0,7 V, çıkış yüksekte V_CC − 1,7 V (100 mA), düşükte 0,1 V (10 mA), deşarj anahtarı 8 mA’de 0,15 V, besleme akımı 15 V’ta 10 mA. RESET’i kullanmıyorsan VCC’ye bağla; CONT’u 10 nF’la toprağa bağlamak gürültüyü azaltır.',
      opamp:
        'Gerçek bir 741’in değerleri (TI LM741, ±15 V, tipik): kazanç 200 V/mV, giriş direnci 2 MΩ, kazanç-bant genişliği ≈ 1,2 MHz, eğim hızı 0,5 V/µs, çıkış 10 kΩ’da ±14 V, 2 kΩ’da ±13 V, kısa devre akımı 25 mA, besleme akımı 1,7 mA. V+ ve V− uçlarını besle (ör. iki 15 V’luk pil, ortası toprak). Giriş kayma gerilimi (1 mV) ve kutuplama akımı (80 nA) modellenmez.',
      speaker:
        'Gerçek bir hoparlörün değerleri (Visaton FRS 5, 8 Ω, 5 cm): bobin 7,2 Ω ve 0,2 mH, rezonans frekansı 290 Hz (Q_{ms} = 3,19, Q_{es} = 1,81), anma gücü 5 W, 1 W’ta 1 m’de 84 dB. Empedans rezonansta ≈ 20 Ω’a çıkar. Ses yalnızca simülasyon ×1 hızdayken çalar.',
      buzzer:
        'Gerçek bir buzzerin değerleri (Same Sky CMI-1295IC-0585T): 5 V’ta 30 mA, 2,4 kHz, 10 cm’de 85 dB; 4–7 V arasında çalışır, ≈ 3 V’un altında ötmez. Ses yalnızca simülasyon ×1 hızdayken çalar.',
      fuse:
        'Varsayılan değerler gerçek bir sigortadan (Littelfuse 217, 5×20 mm hızlı, 1 A): soğuk direnç 0,096 Ω, erime I²t 1,042 A²s. Anma akımının 1,5 katında atmaz, 2,75 katında ≈ 0,18 s’de, 4 katında ≈ 73 ms’de, 10 katında ≈ 11 ms’de atar.',
      lamp:
        'Varsayılan: 12 V, 0,1 A (1,2 W) minyatür lamba. Sıcakken 120 Ω, soğukken ≈ 8,9 Ω (tungstenin direnci ≈ T^{1,2} ile artar); yakıldığı an ≈ 1,35 A çeker, filaman ≈ 10 ms’de ısınır. Işık gerilimle çok hızlı artar (≈ V^{3,4}). Filaman 3695 K’de erir: anma geriliminin ≈ 2,5 katında lamba yanar.',
      motor:
        'Varsayılan değerler gerçek bir motordan (maxon A-max 26, 12 V, 11 W): sargı 2,07 Ω ve 0,227 mH, tork sabiti 13,9 mN·m/A (zıt EMK 13,9 mV/(rad/s)), rotor ataleti 13,6 g·cm², boşta 57 mA (sürtünme 0,79 mN·m). 12 V’ta boşta ≈ 8160 dev/dk, kalkış akımı ≈ 5,8 A, durma torku ≈ 80 mN·m. Yük torku mile bağlanan yükü temsil eder (her mN·m hızı ≈ 102 dev/dk düşürür); sürekli çalışmada en fazla ≈ 14 mN·m (1,08 A).',
      relay:
        'Varsayılan değerler gerçek bir röleden (Omron G2R-1, 12 V DC): sargı 275 Ω (43,6 mA), endüktans 1,15 H (palet çekilince 2,29 H); veri sayfasına göre en geç 8,4 V’ta çeker, en erken 1,8 V’ta bırakır; kontak 30 mΩ. Sargı akımı çekme akımına (V_{ç} / R) ulaşınca palet çekilir, bırakma akımının altına inince bırakılır. Sargının akımını bir transistörle ya da anahtarla kesiyorsan sargıya ters paralel bir diyot (serbest geçiş diyodu) bağla.',
      voltmeter:
        'Gerçek voltmetrelerin iç direnci sonludur. Ölçtüğün kaynağın iç direnci büyükse voltmetre gerçek değerden düşük okur (yükleme etkisi).',
      ammeter:
        'Gerçek ampermetrelerin de küçük bir iç direnci vardır; seri bağlandığı devrenin akımını biraz azaltır.',
      currentsource:
        'İdeal akım kaynağı: ayarlanan akımı verir, uçlarındaki gerilim dış devreye göre kendiliğinden oluşur. Akacak yol yoksa (açık devre) akım vermez ve uyarı çıkar: gerçek bir akım kaynağının gerilimi de sınırlıdır.',
      multimeter:
        'Arıza bulmadaki multimetreyle aynı alet: V kiplerinde iç direnç 10 MΩ, A kipinde 0,1 Ω; AC kaynaklı devrede V ⎓ ve A bir periyodun ortalamasını, V ∿ etkin değeri gösterir. Ω, simülasyon durmuşken (güç kapalı) uçlar arasına 0,3 V uygulayarak ölçer.',
      oscilloscope:
        'Kanallar ortak uca (COM) göre gerilimi ölçer. Gerçek girişte her kanal COM’a 1 MΩ ‖ 25 pF ile bağlıdır (laboratuvardaki osiloskoplar gibi). COM şebeke toprağına bağlıysa devrenin toprağıyla aynı noktadır: köprü doğrultmaçta prob toprağını yük tarafına takmak bir diyodu kısa devre eder. Bölme, kuplaj, ADD ve INV ayarları tuvalin köşesindeki panelde.',
      funcgen:
        'GFG-8015G benzeri: 0,2 Hz – 2 MHz, açık devrede en fazla 20 V tepe-tepe, ±10 V offset, %10–90 simetri, −20 dB zayıflatıcı, 50 Ω çıkış direnci. TTL çıkışı aynı frekansta 0/5 V darbe verir. Yüksek frekansta simülasyon hızını düşür (osiloskopta Oto).',
      dcsupply:
        'Her çıkış, akım sınırı aşılana kadar ayarlanan gerilimi verir (CV); aşılınca akım sınırda kalır (CC) ve sembolde CC yanar. Çıkışlar topraktan yalıtılmıştır: seri bağlayıp 3 V + 2 V gibi gerilimler elde edebilirsin.',
      zener:
        '1N4733A benzeri. Kırılma bölgesinde uçlarındaki gerilim akımla çok az değişir: 20 mA’de tam V_{Z}, 1 mA’de ≈ %3 daha düşük. İleri yönde sıradan bir diyot gibi ≈ 0,65 V düşer.',
      npn:
        'BC547B benzeri: I_{S} ≈ 2,4·10⁻¹⁴ A (1 mA’de V_{BE} ≈ 0,63 V), Early gerilimi ≈ 63 V. Aktif bölgede I_{C} ≈ β · I_{B}; doyumda V_{CE} ≈ 0,1–0,2 V. BC547B için β 200–450 arasıdır.',
      pnp:
        'BC557B benzeri, NPN ile aynı parametreler; bütün gerilim ve akımların yönü terstir (V_{EB} ≈ 0,63 V).',
      njfet:
        '2N5457 benzeri (veri sayfası: I_{DSS} 1–5 mA, V_{P} −0,5…−6 V). Doyumda I_{D} = I_{DSS} · (1 − V_{GS} / V_{P})²; kanal boyu modülasyonu λ = 0,01 V⁻¹.',
      pjfet:
        'N kanallı JFET ile aynı denklemler; V_{P} pozitiftir, gerilim ve akımların yönü terstir.',
      nmos:
        '2N7000 benzeri (V_{GS(th)} tipik 2,1 V). Doyumda I_{D} = k · (V_{GS} − V_{T})², omik bölgede I_{D} = k · (2(V_{GS} − V_{T})V_{DS} − V_{DS}²); λ = 0,01 V⁻¹.',
      pmos:
        'N kanallı MOSFET ile aynı denklemler; V_{T} negatiftir, gerilim ve akımların yönü terstir.',
    } as Partial<Record<DeviceType, string>>,
    /** Parça modelinin notu (genel modellerde türün notu kullanılır). */
    modelNotes: {
      ...LOGIC_MODEL_NOTES,
      'MCR100-6':
        'MCR100-6 (onsemi): 400 V, 0,8 A, TO-92 tristör. Kapı akımı I_{GT} ≈ 40 µA’i (V_{GT} ≈ 0,62 V) aşınca iletime geçer; kapı akımı kesilince anot akımı kilitleme akımı I_{L} ≈ 0,6 mA’in üstündeyse iletimde kalır, sonra anot akımı tutma akımı I_{H} ≈ 0,5 mA’in altına inince keser (tablodaki tipik değerler). İletim gerilimi veri sayfasının eğrisinden: 0,1 A’de ≈ 0,9 V.',
      PC817:
        'PC817 (Sharp): LED’in ileri gerilimi 20 mA’de ≈ 1,28 V (veri sayfasının eğrisi; tablo tipik 1,2 V). Çıkış akımı I_{C} = CTR · I_{F}; CTR sınıfa göre (veri sayfası yalnızca aralık verir, modelde aralığın ortası). Dış devre daha az akım çekerse çıkış doyar: V_{CE} ≈ 0,1 V (tablodaki tipik değer, I_{F} = 20 mA, I_{C} = 1 mA). Giriş ile çıkış arasında 5 kV yalıtım.',
      LM317T:
        'LM317T: ayarlı regülatör, TO-220 (ST, TI, onsemi veri sayfaları). V_{REF} = 1,25 V (OUT − ADJ), ADJ akımı ≈ 50 µA, akım sınırı ≈ 2,2 A. Giriş, çıkışın bırakma gerilimi kadar üstünde olmalı (ST eğrisi: 20 mA’de ≈ 1,5 V, 1 A’de ≈ 2,05 V). Bacaklar ADJ, OUT, IN (7805’ten farklı).',
      '1N5819':
        '1N5819: 1 A, 40 V Schottky diyot (DO-41). İleri gerilim veri sayfası tablosundaki en çok değerlere göre: 0,1 A’de 0,34 V, 1 A’de 0,60 V, 3 A’de 0,90 V (onsemi, Diodes). Ters akım ters gerilimle artar (onsemi veri sayfasının 25 °C tipik eğrisi): 4 V’ta ≈ 42 µA, 20 V’ta ≈ 0,13 mA, 39 V’ta ≈ 0,29 mA (tablo: 40 V’ta en çok 1 mA). Eklem kapasitesi Diodes SPICE modelinden (4 V’ta ≈ 119 pF; tablo tipik 110 pF); Schottky’de ters toparlanma yoktur. 1N4001 ile aynı gövde; ayırmak için gövdedeki yazıya bak.',
      KBP307:
        'KBP307: 3 A, 1000 V köprü diyot (dört diyot tek pakette; bacaklar + ~ ~ −). Her diyodun ileri gerilimi DOWO veri sayfasının tipik eğrisinden: 10 mA’de ≈ 0,64 V, 0,1 A’de ≈ 0,75 V, 1 A’de ≈ 0,93 V (tablo: 3 A’de en çok 1,1 V). Diyot başına 25 pF’lık eklem kapasitesi hesaplanır (DOWO tablosunda yok; aynı adlı HXY KBP307’nin tipik değeri); ters toparlanma hesaplanmaz.',
      '1N4001':
        '1N4001: 1 A, 50 V doğrultucu diyot. İleri gerilim 10 mA’de ≈ 0,60 V, 100 mA’de ≈ 0,72 V (Vishay veri sayfası). Eklem kapasitesi (0 V’ta ≈ 30 pF) ve ters toparlanma (τ_{T} ≈ 5,8 µs) de hesaplanır: frekans arttıkça diyot ters yönde de bir süre akım geçirir; 1 MHz’te neredeyse doğrultmaz.',
      genel: 'Genel amaçlı silisyum diyot: 1 mA’de ≈ 0,60 V, 20 mA’de ≈ 0,70 V ileri gerilim. Ters yönde yalnızca çok küçük bir sızıntı akımı geçer; kapasitesi yoktur, her frekansta anında iletir ya da keser.',
      BC107:
        'BC107: 2 mA’de h_{FE} 110–450 (modelde β; ölçtüğün değeri yazabilirsin), V_{BE} ≈ 0,65 V, f_{T} ≈ 300 MHz. Eklem kapasiteleri (C_{je} ≈ 14 pF, C_{jc} ≈ 3,7 pF) hesaplanır: yükseltecin kazancı yüksek frekansta düşer. BC547 ile aynı yonga ailesidir.',
      BC547B:
        'BC547B benzeri basit model: I_{S} ≈ 2,4·10⁻¹⁴ A (1 mA’de V_{BE} ≈ 0,63 V), Early gerilimi ≈ 63 V, kapasitesiz. Aktif bölgede I_{C} ≈ β · I_{B}; doyumda V_{CE} ≈ 0,1–0,2 V.',
      BF245A:
        'BF245A (NXP modeli): I_{DSS} ≈ 3,5 mA, V_{P} ≈ −1,74 V (veri sayfası: I_{DSS} 2–6,5 mA; kendi ölçtüğün değerleri yazabilirsin). Doyumda I_{D} = I_{DSS} · (1 − V_{GS} / V_{P})² · (1 + λV_{DS}), λ = 0,018 V⁻¹. Kapı kapasiteleri ≈ 2,2 pF.',
      '2N5457':
        '2N5457 benzeri basit model (veri sayfası: I_{DSS} 1–5 mA, V_{P} −0,5…−6 V), kapasitesiz. Doyumda I_{D} = I_{DSS} · (1 − V_{GS} / V_{P})²; λ = 0,01 V⁻¹.',
      IRF510:
        'IRF510: 100 V, 5,6 A güç MOSFET’i. V_{GS(th)} 2–4 V (modelde V_{T} = 3,83 V), k = 1,24 A/V²: birkaç mA’de V_{GS} eşiğin yalnızca birkaç on mV üstündedir. Kapasiteleri büyüktür (25 V’ta C_{iss} ≈ 180 pF, C_{oss} ≈ 81 pF, C_{rss} ≈ 15 pF); drain direnci büyükse kazanç birkaç yüz kHz’te düşmeye başlar.',
      '2N7000':
        '2N7000 benzeri basit model (V_{GS(th)} tipik 2,1 V), kapasitesiz. Doyumda I_{D} = k · (V_{GS} − V_{T})², omik bölgede I_{D} = k · (2(V_{GS} − V_{T})V_{DS} − V_{DS}²); λ = 0,01 V⁻¹.',
    } as Record<string, string>,
    meterModeNote:
      'AC kaynaklı devrede DC kipi bir periyottaki ortalamayı, AC kipi etkin değeri (√(ortalama v²)) gösterir; gösterge her periyotta bir güncellenir.',
    luxShort: (lux: string) => `${lux} lx`,
    fuseShort: (rating: string) => `${rating} hızlı`,
    motorNoLoad: 'boşta',
    motorLoadShort: (load: string) => `yük ${load} mN·m`,
    acSpec: (rms: string, period: string) =>
      `Etkin değer ≈ ${rms} · periyot T = 1 / f = ${period}. Türkiye’de şebeke gerilimi 230 V etkin değerli (tepe ≈ 325 V), 50 Hz’liktir.`,
    ledSpec: (vf: string, max: string) => `20 mA’de ileri gerilim ≈ ${vf}; en fazla ${max} akıma dayanır.`,
    errors: {
      empty: 'Bir değer yaz.',
      invalid: 'Bu bir sayı değil. Örnekler: 4,7k · 100µ · 2,2M · 0,5',
      wrongUnit: (unit: string) => `Bu alanın birimi ${unit}.`,
      positive: 'Değer sıfırdan büyük olmalı.',
      max: (limit: string) => `Değer en fazla ${limit} olabilir.`,
      nonNegative: 'Değer negatif olamaz.',
      labelEmpty: 'Bir ad yaz.',
      labelTaken: 'Bu ad başka bir parçada kullanılıyor.',
    },
  },
  phone: {
    defaultName: 'Devrem',
    emptyName: 'Yeni devre',
    fileButton: (title: string) => `Dosya ve örnekler: ${title}`,
    more: 'Daha fazla: analiz, tema, ayarlar, yardım',
    nodeVoltages: 'Düğüm gerilimleri',
    modes: { kur: 'Kur', bagla: 'Bağla', olc: 'Ölç', pause: 'Duraklatıldı', bench: '3B' },
    modeLabel: (mode: string) => `Kip: ${mode}`,
    issues: (n: number) => `Mesajlar: ${n} sorun`,
    bar: 'Eylemler',
    parts: 'Parça',
    connect: 'Bağla',
    undo: 'Geri al',
    panel: 'Panel',
    value: 'Değer',
    valueButton: (value: string) => `Değer: ${value}. Değiştirmek için dokun`,
    items: (n: number) => `${n} öğe`,
    wire: 'Kablo',
    wireSegment: 'Kablo parçası',
    rotate: 'Döndür',
    flip: 'Çevir',
    remove: 'Sil',
    measurements: 'Ölçümler',
    devices: 'Cihazlar',
    speed: 'Hız',
    speedButton: (speed: string) => `Hız ${speed}`,
    stop: 'Durdur',
    play: 'Oynat',
    pause: 'Duraklat',
    resume: 'Devam et',
    circuitButton: (title: string, line: string) => `${title}, ${line}: devre sayfası`,
    bottomBar: 'Simülasyon ve düzenleme',
    addShort: 'Parça',
    wireShort: 'Kablo',
    stopToEditButton: 'Düzenlemek için durdur',
    timeButton: (time: string) => `${time}: hız`,
    done: 'Bitti',
    // Defter düzeni (v3: DP1–DP4)
    statusLine: { stopped: 'Kur', running: 'Çalışıyor', paused: 'Duraklatıldı' } as Record<string, string>,
    savedShort: 'kaydedildi',
    notSavedShort: 'kaydedilmiyor',
    statusButton: (title: string, status: string) => `${title}, ${status}: durdur ve hız`,
    statusTitle: 'Simülasyon',
    stopNote: 'Kur kipine döner; LED’ler onarılır, kondansatörler başlangıç gerilimine döner.',
    stoppedNote: 'Simülasyon çalışmıyor. Oynat’a basınca başlar.',
    connectButton: 'Kablo bağla',
    schematicFull: 'Şemayı tam ekran aç',
    schematicSmall: 'Şemayı küçült',
    /** 3B görünümde aynı düğme. */
    benchFull: '3B’yi tam ekran aç',
    benchSmall: '3B’yi küçült',
    schematic: 'Şema',
    stripSummary: (parts: number, problems: string) => `${parts} parça · ${problems}`,
    problemsShort: (errors: number, warnings: number) =>
      [errors > 0 ? `${errors} hata` : '', warnings > 0 ? `${warnings} uyarı` : ''].filter(Boolean).join(' · ') || 'sorun yok',
    open: 'Aç',
    stripLabel: (summary: string) => `Şemayı aç: ${summary}`,
    backToList: 'Listeye dön',
    wiringTitle: 'Kablo bağla',
    wiringIdle: '**Kablonun başlayacağı uca dokun.** Uçlar büyütüldü; bir kablonun ortasına dokunursan T bağlantısı olur.',
    wiringStart: (who: string) => `**${who} seçildi.** Şimdi bağlanacak uca dokun; yol kendiliğinden çizilir.`,
    wiringWire: '**Kablo üzerindeki nokta seçildi.** Şimdi bağlanacak uca dokun; yol kendiliğinden çizilir.',
    clearStart: 'Seçimi bırak',
    readMore: 'Oku',
    readLess: 'Kapat',
    cardOf: (label: string) => `${label} kartı`,
    examples: 'Örnekler',
    file: 'Dosya',
    // Bağla kipi (P03)
    connectFirst: 'İlk uca dokun',
    connectSecond: 'İkinci uca dokun',
    connectEnlarged: 'Uçlar büyütüldü',
    connectFrom: (label: string, pin: string) => `Başlangıç: ${label} · ${pin}`,
    connectFromWire: 'Başlangıç: kablo üzerinde',
    connectCardIdle:
      'Uçlar büyütüldü. Kablonun başlayacağı uca dokun, sonra bağlanacağı uca. Bir kablonun ortasına dokunursan T bağlantısı olur.',
    connectCardStart: (who: string) =>
      `Uçlar büyütüldü. **${who}** seçili; şimdi bağlanacağı uca dokun. Bir kablonun ortasına dokunursan T bağlantısı olur.`,
    connectCardWire: 'Kablo üzerindeki nokta seçili; şimdi bağlanacağı uca dokun.',
    pinOf: (label: string, pin: string) => `${ek(label, 'in')} ${pin}`,
    legendStart: 'başlangıç',
    legendFree: 'boş uç',
    legendConnected: 'bağlı uç',
    pinTarget: (label: string, pin: string, connected: boolean) => `${label} · ${pin}${connected ? ' (bağlı)' : ''}`,
    connectCanvas: 'Devre şeması, Bağla kipi',
    // Alt sayfa
    sheetHandle: 'Sayfanın boyunu değiştir',
    sheetSizes: { peek: 'küçük', half: 'yarım', full: 'tam' } as Record<string, string>,
    close: 'Kapat',
    // Parça ekle (P02)
    addTitle: 'Parça ekle',
    favorites: 'Sık kullanılan',
    chain: (pinOf: string) => `**Zincirle ekle:** ${toDative(pinOf)} bağlanır`,
    chainOff: 'Zincirle eklemeyi kapat',
    addFooter: 'Dokun: ekle · Basılı tutup sürükle: istediğin yere bırak',
    added: (name: string) => `${name} eklendi`,
    // Parça sayfası (P04)
    showAll: 'Tümü ▴',
    showAllLabel: 'Tüm özellikler',
    showLess: 'Daha az ▾',
    showLessLabel: 'Yalnızca değer',
    stepDown: 'Bir alt değer',
    stepUp: 'Bir üst değer',
    stepDownOf: (name: string) => `${name}: bir adım azalt`,
    stepUpOf: (name: string) => `${name}: bir adım artır`,
    editValue: (name: string, value: string) => `${name} ${value}, düzenle`,
    e12Hint: '− / + E12 dizisinde bir adım değiştirir.',
    stepHint: '− / + bir adım değiştirir.',
    instrumentHint: 'Bu cihazın bütün ayarları Cihazlar sayfasında.',
    openDevices: 'Cihaz panelini aç',
    // Ölç kipi (P05)
    live: 'canlı',
    paused: 'duraklatıldı',
    liveApplied: 'Canlı uygulanır',
    tapPart: 'Bir parçaya dokun: ölçümleri burada görünür.',
    lock: 'Devre kilitli · dokun: incele',
    lockClose: 'Bilgiyi kapat',
    olcCanvas: 'Devre şeması, Ölç kipi, yapı kilitli',
    stopToEdit: 'Düzenlemek için durdurulsun mu?',
    stopToEditText: 'Ölç kipinde devrenin yapısı kilitli. Durdurunca Kur kipine dönersin.',
    stopAndEdit: 'Durdur ve düzenle',
    cancel: 'Vazgeç',
    lod: (percent: number) => `%${percent} · değerler gizli`,
    lodHidden: 'değerler gizli',
    legendButton: 'Gösterim: kablo gerilimi ölçeği',
    // Panel sekmeleri
    tabs: { example: 'Örnek', circuit: 'Devre', measure: 'Ölçümler', messages: 'Mesajlar' },
    tabsLabel: 'Sayfa',
    // Simülasyon başlamadı (P11)
    blockedTitle: 'Simülasyon başlamadı',
    notBlocking: 'Başlamaya engel değil.',
    // Cihazlar (P08, P09)
    devicesTitle: 'Cihazlar',
    devicesClose: 'Cihazları kapat',
    backToCircuit: 'Devreye dönmek için dokun',
    backToCircuitLabel: 'Devreye dön',
    circuit: 'Devre',
    deviceShort: { oscilloscope: 'Osiloskop', funcgen: 'Üreteç', dcsupply: 'Güç kaynağı', tank: 'Hazne' } as Record<string, string>,
    deviceTabs: 'Cihaz',
    waveform: 'Dalga biçimi',
    freqRange: '0,2 Hz – 2 MHz',
    freqDiv10: 'Frekansı 10’a böl',
    freqTimes10: 'Frekansı 10 ile çarp',
    amplitudeNote: 'tepe-tepe, açık devre',
    attenuator: '−20 dB zayıflatıcı',
    attenuatorNote: '(çıkış 10’da 1)',
    earthedNote: 'Gerçek cihazdaki gibi; kapatırsan çıkış yalıtılır',
    output: (v: string) => `Çıkış (OUT − COM) **${v}** · çıkış direnci 50 Ω: yük akımı arttıkça çıkış gerilimi düşer.`,
    outputStopped: 'Çıkış direnci 50 Ω: yük akımı arttıkça çıkış gerilimi düşer.',
    jacks: 'Uçlar (dokun: tuvalde göster)',
    // Dosya (P13) ve ⋯ (P14)
    fileTitle: 'Dosya',
    autosaved: 'Bu tarayıcıda kendiliğinden kaydedildi',
    notSaved: 'Bu tarayıcı devreyi saklamıyor; dışa aktar ya da bağlantı paylaş.',
    newNote: 'Öncekine Geri al ile dönebilirsin',
    shareLink: 'Paylaşım bağlantısı',
    shareSystem: 'Paylaş…',
    moreTitle: 'Daha fazla',
    fit: 'Ekrana sığdır',
    share: 'Paylaş',
    // Seçici (P15)
    pickerTitle: (n: number) => `Burada ${n} öğe var`,
    pickerLabel: (n: number) => `Burada ${n} öğe var, birini seç`,
    pickPart: (name: string) => `${name} · parçayı seç`,
    pickPin: 'Buradan kablo başlat',
    pickWire: (ends: string) => (ends ? `${ends} · kabloyu seç` : 'kabloyu seç'),
    pickerClose: 'Seçiciyi kapat',
  },
  /** Lojik entegrenin ve 7 segment göstergenin defter kartı (editor/LogicCard.tsx). */
  logic: {
    unpowered: 'Entegre beslenmiyor: çıkışlar sürülmüyor. VCC’yi artıya, GND’yi eksiye bağla.',
    truthTable: 'Doğruluk tablosu',
    gatePicker: 'Doğruluk tablosu gösterilen kapı',
    gate: (n: number) => `${n}. kapı`,
    noRow: 'Kapının girişleri okunamıyor.',
    pinsTitle: 'Bacaklar',
    columns: { pin: 'Bacak', name: 'Ad', state: 'Durum', voltage: 'Gerilim', segment: 'Segment', current: 'Akım' },
    roles: { input: 'giriş', output: 'çıkış', supply: 'besleme' },
    states: { high: '1', low: '0', undefined: 'belirsiz', floating: 'boşta', supply: 'besleme', off: 'sürülmüyor' },
    /** 74LS'nin boştaki girişi. */
    floatingHigh: 'boşta · 1 okunur',
    count: (n: number) => `Sayaç: ${n} (Q${n} = 1)`,
    digit: (d: number | null, levels: readonly (number | null)[]) =>
      levels[2] === 0
        ? 'Lamba testi (L̅T̅ = 0): bütün segmentler yanıyor (8).'
        : d !== null
          ? `Gösterilen rakam: ${d}`
          : levels[3] === 0
            ? 'Karartılmış (B̅L̅ = 0): bütün segmentler sönük.'
            : 'Sönük: mandaldaki kod 9’dan büyük.',
    segmentsTitle: 'Segmentler',
    segmentLit: 'yanıyor',
    segmentOff: 'sönük',
    segmentBurned: 'yandı',
  },
  help: {
    title: 'Yardım',
    open: 'Yardım',
    openTitle: 'Yardım ve kısayollar (?)',
    subtitleBefore: 'Bu pencereyi her yerde',
    subtitleAfter: 'ile açabilirsin.',
    tour: 'Kısa turu başlat',
    tourAgain: 'Kısa turu yeniden başlat',
    close: 'Yardımı kapat',
    or: 'ya da',
    tabs: { keys: 'Klavye kısayolları', pointer: 'Fare ve dokunma', symbols: 'Simgeler ve renkler', lab: 'Laboratuvar ipuçları' },
    keyGroups: [
      {
        title: 'Araçlar',
        rows: [
          ['Seçme aracı', 'Esc'],
          ['Kablo aracı', 'W'],
          ['Tuvali kaydır', 'Boşluk+sürükle'],
          ['Tuvale atla (sayfa başındaki bağlantı)', 'Tab'],
        ],
      },
      {
        title: 'Düzen',
        rows: [
          ['Geri al', 'Ctrl+Z'],
          ['Yinele', 'Ctrl+Y ya da Ctrl+Shift+Z'],
          ['İptal (yerleştirme, kablo)', 'Esc'],
        ],
      },
      {
        title: 'Seçili öğe',
        rows: [
          ['Döndür (90°)', 'R'],
          ['Ters çevir (yönlü parçalar)', 'F'],
          ['Sil', 'Delete ya da Backspace'],
          ['Değer alanına git', 'Enter'],
          ['Tümünü seç', 'Ctrl+A'],
          ['En yakın parçaya geç', 'oklar'],
          ['Seçili parçayı kaydır', 'Shift+oklar'],
          ['Panelden tuvale dön', 'Esc'],
        ],
      },
      {
        title: 'Görünüm ve simülasyon',
        rows: [
          ['Yakınlaştır / uzaklaştır', 'tekerlek ya da + ya da −'],
          ['Devreyi ekrana sığdır', 'Shift+1'],
          ['Tam ekrandan çık', 'Esc'],
          ['Oynat / Duraklat', 'P'],
          ['Sağ panele geç: parçalar · örnek · sorunlar', 'Alt+1…3'],
          ['Yardım', '?'],
        ],
      },
      {
        title: 'Defter',
        rows: [
          ['Kartlar arasında gez', '↑ ya da ↓'],
          ['İlk ya da son kart', 'Home ya da End'],
          ['Kartı aç (odak açılan karta geçer)', 'Enter'],
          ['Açık kartı kapat (odak kartın düğmesine döner)', 'Esc'],
          ['Kartın içindeki ayarlar', 'Tab'],
        ],
      },
    ] as ReadonlyArray<{ title: string; rows: ReadonlyArray<readonly [string, string]> }>,
    keysNote: 'Kısayollar odak tuvaldeyken çalışır; bir alana yazarken harf tuşları yazıya gider. Türkçe Q klavyede de aynı tuşlar.',
    mouse: 'Fare',
    touch: 'Dokunma (telefon, tablet)',
    mouseRows: [
      ['Parça ekle', 'Defterin “Parçalar” başlığındaki “Parça ekle”ye bas, parçanın adını yaz, Enter’a bas; açık kartın boştaki ucuna bağlı eklenir. Defterin altındaki “Bütün parçalar” kategorili listeyi açar.'],
      ['Tıkla', 'Seçer; kartı sağdaki defterde açılır.'],
      ['Shift + tıkla', 'Seçime ekler ya da çıkarır.'],
      ['Uca tıkla', 'Kablo başlar; köşeler için tıkla, bir uca ya da kabloya tıklayınca biter.'],
      ['Çift tık', 'İlk değer alanına odaklanır.'],
      ['Sağ tık', 'Menü: Özellikler, Döndür, Ters çevir, Sil.'],
      ['Boşlukta sürükle', 'Seçim kutusu.'],
      ['Tekerlek', 'İmlecin olduğu yere yakınlaştırır.'],
      ['Boşluk + sürükle', 'Tuvali kaydırır (orta tuş da).'],
      ['3B: sol tuşla sürükle', 'Sahneyi kaydırır; orta ya da sağ tuşla sürükleyince döndürür, tekerlek yakınlaştırır.'],
      ['3B: parçaya tıkla', 'Seçer; Oynat’tayken anahtarı açıp kapatır, potansiyometrenin düğmesi sürüklenir.'],
    ] as ReadonlyArray<readonly [string, string]>,
    touchRows: [
      ['Parçaya dokun', 'Seçer; defterde kartı açılır.'],
      ['Parçayı basılı tutup sürükle', 'Taşır (150 ms bekleme). Hızlı kaydırma tuvali kaydırır.'],
      ['Uca dokun', 'Kablo bağlamayı o uçtan başlatır; ikinci uca dokununca kablo çizilir.'],
      ['Basılı tut', 'Menü ve büyüteç: Değer, Döndür, Ters çevir, Sil.'],
      ['Kalabalık yere dokun', '“Burada N öğe var” seçicisi çıkar.'],
      ['Çalışırken parçaya dokun', 'Kartında ölçümler; anahtara dokunmak açıp kapatır.'],
      ['İki parmak', 'Yakınlaştırır ve kaydırır.'],
      ['3B: bir parmak', 'Döndürür; iki parmak yakınlaştırır ve kaydırır.'],
      ['3B: parçaya dokun', 'Seçer; Oynat’tayken anahtarı açıp kapatır.'],
    ] as ReadonlyArray<readonly [string, string]>,
    symbols: {
      wire: 'Kablo gerilimi',
      wireText: 'Kablonun rengi toprağa göre gerilimini gösterir; ölçeğin uçları devredeki en yüksek gerilimdir.',
      unknown: 'Kesikli gri kablo',
      unknownText: 'Gerilimi belirsiz: bu kısım toprağa bağlı değil.',
      dots: 'Akım noktaları',
      dotsText: 'Akımın yönünü gösterir; noktalar hızlandıkça akım büyür.',
      error: 'Hata',
      errorText: 'Parça zarar gördü ya da simülasyon başlamadı (dolu daire).',
      warning: 'Uyarı',
      warningText: 'Boşta uç, toprak tuzağı gibi; çalışmayı engellemez (üçgen).',
      pin: 'Boşta uç',
      pinText: 'Hiçbir yere bağlı olmayan uç.',
      junction: 'Bağlantı noktası',
      junctionText: 'Üç ya da daha fazla kablonun birleştiği nokta.',
      selection: 'Seçim',
      selectionText: 'Seçili parça kesikli mavi çerçeveyle gösterilir.',
      earth: 'Toprak hattı',
      earthText:
        'Toprak sembolleri ve topraklı cihazların COM uçları binanın toprak hattıyla birbirine bağlıdır. Aralarında kablo yoksa bu bağlantı kesikli çizgiyle gösterilir.',
    },
    labTips: [
      ['Önce Oto', 'Osiloskopta Oto, zaman/bölme, volt/bölme ve simülasyon hızını birlikte ayarlar.'],
      ['Prob toprağı', 'Osiloskobun COM ucu şebeke toprağına bağlıdır. Köprü doğrultmaçta COM’u yükün − ucuna takmak bir diyodu kısa devre eder; COM’u fonksiyon üretecinin COM’u ile aynı noktaya bağla.'],
      ['Voltmetre paralel, ampermetre seri', 'Ampermetre paralel bağlanınca iç direnci çok küçük olduğu için kısa devre olur.'],
      ['LED’e ön direnç', 'Ön direnç olmadan LED yanar: R = (V_{kaynak} − V_{f}) / I.'],
      ['Yüksek frekans', 'KHz–MHz sinyalleri izlemek için hızı düşür (×10⁻³ … ×10⁻⁶) ya da osiloskopta Oto’ya bas.'],
      ['Üretecin çıkış direnci', 'Fonksiyon üretecinin 50 Ω çıkış direnci vardır: yük akımı arttıkça çıkış gerilimi düşer.'],
      ['Yükleme etkisi', 'Gerçek voltmetrenin iç direnci sonludur; büyük dirençli devrelerde gerçekten düşük okur.'],
      ['Değeri çalışırken değiştir', 'Değer ve ad değişiklikleri simülasyonu durdurmaz; parça eklemek, taşımak ya da silmek durdurur.'],
    ] as ReadonlyArray<readonly [string, string]>,
    phoneGroups: [
      {
        mode: 'kur',
        title: 'Devre kurarken',
        rows: [
          ['Parçaya dokun', 'Seçer; defterde kartı açılır.'],
          ['Parçayı sürükle', 'Taşır; bağlı kablolar esner.'],
          ['Uca dokun', 'Kablo bağlamayı o uçtan başlatır (ya da şemadaki Kablo bağla).'],
          ['Basılı tut', 'Menü ve büyüteç: Değer, Döndür, Sil.'],
        ],
      },
      {
        mode: 'bagla',
        title: 'Kablo çekerken',
        rows: [['İki uca dokun', 'Kablo kendiliğinden çizilir. Kablonun ortası: T bağlantısı.']],
      },
      {
        mode: 'olc',
        title: 'Simülasyon çalışırken',
        rows: [
          ['Parçaya dokun', 'Kartında ölçümler; değeri −/+ ile değiştirebilirsin.'],
          ['Anahtara dokun', 'Açar ya da kapatır.'],
          ['Her yerde', 'Tek parmak kaydırır, iki parmak yakınlaştırır.'],
        ],
      },
      {
        mode: 'bench',
        title: '3B tezgâhta',
        rows: [
          ['Bir parmak', 'Döndürür.'],
          ['İki parmak', 'Yakınlaştırır ve kaydırır.'],
          ['Parçaya dokun', 'Seçer; kartı açılır. Oynat’tayken anahtarı açıp kapatır.'],
        ],
      },
    ] as ReadonlyArray<{ mode: string; title: string; rows: ReadonlyArray<readonly [string, string]> }>,
  },
  welcome: {
    title: `${SITE_NAME}’ne hoş geldin`,
    subtitle: 'Şemayı çiz, Oynat’a bas, devrenin neden öyle davrandığını gör. Devren bu tarayıcıda kendiliğinden kaydedilir.',
    examples: 'Örnekle başla',
    examplesText: 'Hazır bir devre aç; ne işe yaradığını oku, Oynat’la çalıştır.',
    blank: 'Boş tuvalde kur',
    blankText: 'Defterden parça ekle, uçlarından kablo çek.',
    blankTextTouch: 'Parça ekle, iki dokunuşla bağla.',
    tour: 'Kısa tur',
    tourText: '4 adımda arayüzü tanı. Yaklaşık 1 dakika.',
    firstTry: 'İlk deneme için',
    reopen: 'Bu pencereyi Ayarlar → İlk açılış turunu göster ile yeniden açabilirsin.',
    skip: 'Atla',
  },
  tour: {
    label: 'Kısa tur',
    step: (n: number, total: number) => `Adım ${n} / ${total}`,
    next: 'İleri',
    end: 'Turu bitir',
    finish: 'Bitti',
    close: 'Turu kapat',
    done: 'Tur bitti. Yardım her zaman ? ile ya da Daha fazla menüsündeki Yardım ile açılır.',
    steps: [
      {
        title: 'Parça ekle',
        desktop: 'Sağdaki defterde **Parça ekle**ye bas, parçanın adını yaz ve Enter’a bas (ya da defterin altındaki **Bütün parçalar**).',
        phone: 'Alttaki **Parça** düğmesine dokun ve bir parça seç.',
        tablet: 'Sağdaki defterde **Parça ekle**ye dokun, parçanın adını yaz (ya da defterin altındaki **Bütün parçalar**’a dokun).',
      },
      {
        title: 'Kablo çek',
        desktop: 'Bir parçanın **ucuna** tıkla, sonra bağlanacağı uca tıkla. Köşe için aradaki boşluğa tıkla.',
        phone: 'Alttaki **Kablo**’ya ya da bir uca dokun; sonra iki uca sırayla dokun.',
        tablet: '**Kablo bağla**’ya ya da bir parçanın ucuna dokun; sonra iki uca sırayla dokun.',
      },
      {
        title: 'Oynat',
        desktop: 'Devreyi çalıştırmak için **Oynat**’a bas. Devrede toprak yoksa tek tıkla eklenir.',
        phone: 'Devreyi çalıştırmak için **Oynat**’a dokun. Devrede toprak yoksa tek dokunuşla eklenir.',
        tablet: 'Devreyi çalıştırmak için **Oynat**’a dokun. Devrede toprak yoksa tek dokunuşla eklenir.',
      },
      {
        title: 'İncele',
        desktop: 'Bir parçaya tıkla: gerilim, akım ve gücü sağdaki panelde gör; değerini çalışırken değiştir.',
        phone: 'Bir parçaya dokun: kartı açılır; ölçümleri gör, değeri **−/+** ile canlı değiştir.',
        tablet: 'Bir parçaya dokun: kartı sağdaki defterde açılır; değeri **−/+** ile canlı değiştir.',
      },
    ] as ReadonlyArray<{ title: string; desktop: string; phone: string; tablet: string }>,
    /** 4. adım (İncele) devrede parça yokken: önce parça eklenir. */
    inspectEmpty: {
      desktop: 'Devrede henüz parça yok. Önce sağdaki defterden bir parça ekle; sonra parçaya tıkla: gerilim, akım ve gücü sağdaki panelde gör.',
      phone: 'Devrede henüz parça yok. Önce alttaki **Parça**’dan bir parça ekle; sonra parçaya dokun: kartı açılır, değeri **−/+** ile canlı değiştir.',
      tablet: 'Devrede henüz parça yok. Önce sağdaki defterde **Parça ekle**ye dokun; sonra parçaya dokun: kartı defterde açılır.',
    },
  },
  /** Sunum turu (PresentationTour.tsx): sınıfta canlı anlatım, 15 adım. Kısa ve en çok iki cümle. */
  presentation: {
    label: 'Tanıtım turu',
    back: 'Geri',
    next: 'İleri',
    finish: 'Bitir',
    close: 'Tanıtım turunu kapat',
    counter: (n: number, total: number) => `Adım ${n} / ${total}`,
    steps: {
      welcome: { title: 'Devre Simülatörü', text: 'Tarayıcıda çalışan Türkçe elektronik laboratuvarı. Kurulum gerekmez; telefonda da çalışır.' },
      examples: { title: 'Örnekler', text: 'Föydeki deneyler ve 81 örnek devre burada.' },
      folder: { title: 'Akdeniz Üniversitesi', text: 'Elektronik Laboratuvarı föyündeki 9 deney hazır.' },
      schematic: { title: 'Deney 1: devre şeması', text: 'Devre şeması, parçalar ve ölçü aletleri. Parçaları sürükleyip yeniden bağlayabilirsin.' },
      play: { title: 'Oynat', text: 'Simülasyon başlar. Akım noktaları akmaya başlar, ölçümler güncellenir.' },
      supply: { title: 'Güç kaynağı', text: 'Gerilimi buradan değiştir. Devre çalışırken hemen tepki verir.' },
      meters: { title: 'Ampermetre ve voltmetre', text: 'Ölçümler canlı. Değerler gerçek aletler gibi iç dirençle hesaplanır.' },
      lab: { title: 'Föy kartı', text: '“Föy kartını aç” deneyin adımlarını ve sorularını gösterir. “Sonraki örnek” föydeki sıradaki devreye geçer.' },
      scope: { title: 'Deney 2: osiloskop', text: 'Yarım dalga doğrultmaçta giriş ve çıkış dalgası. İki kanal, tetik ve X-Y kipi var.' },
      view: { title: 'Şema | 3B tezgâh', text: 'Aynı devre breadboard üzerinde. Görünüm buradan değişir.' },
      bench: { title: '3B tezgâh', text: 'Kabloya tıklayınca bağlantı vurgulanır. Direk adları alet uçlarını gösterir.' },
      board: { title: 'Tahtada kur', text: 'Devreyi breadboard’da adım adım kur. Her adım denetlenir.' },
      problems: { title: 'Uyarılar', text: 'Kısa devre ve aşırı akım uyarıları burada görünür.' },
      analysis: { title: 'Analiz', text: 'Grafik ve tablolar: ölçümleri zamana ya da bir değere göre çiz.' },
      end: { title: 'Teşekkürler', text: 'yigitkasap.github.io/devre-simulatoru · Sorular?' },
    },
  },
  toast: {
    undo: 'Geri al',
    deleted: (what: string) => `${what} silindi.`,
    adjustSpeed: 'Hızı ayarla',
  },
  a11y: {
    skip: 'Tuvale atla',
    canvasKeys:
      'Ok tuşları: en yakın parçaya geç. Shift ve ok: seçili parçayı kaydır. Enter: değer alanı. R döndür, F ters çevir, Delete sil, Esc seçimi kaldır.',
    selected: (what: string) => `${what} seçili`,
    partList: 'Devredeki parçalar',
    pinList: 'Uçlar (Bağla kipi)',
    pin: (label: string, pin: string, connected: boolean) => `${label}, ${pin}${connected ? ', bağlı' : ''}`,
  },
  task: {
    menu: 'Görev oluştur',
    menuNote: 'Öğrenciye bağlantı ya da dosyayla görev ver',
    goal: (v: string) => `Hedef ${v}`,
    quantity: {
      groups: { q: 'DC çalışma noktası', bode: 'Bode', node: 'Düğüm gerilimi', part: 'Parça ölçümleri (canlı)' },
      q: (name: string, part: string) => `${name} · ${part} (DC)`,
      bode: { gain: 'Kazanç |çıkış / giriş| · Bode, orta bant', gainDb: 'Kazanç (dB) · Bode, orta bant', fH: 'Üst kesim f_{H} · Bode, −3 dB' },
      part: { voltage: (p: string) => `${p} gerilimi`, current: (p: string) => `${p} akımı`, power: (p: string) => `${p} gücü` },
    },
    dialog: {
      title: 'Görev oluştur',
      start: (circuit: string) => `Başlangıç: şu anki devre · ${circuit}`,
      close: 'Kapat',
      name: 'Görev adı',
      instruction: 'Yönerge',
      instructionHint: 'Ör. RB ve RC’yi seç. Kazanç 200 ± %10 olsun.',
      editable: 'Öğrenci neyi değiştirebilir?',
      allowNew: 'Yeni parça eklenebilir',
      predict: 'Öğrenci önce tahmin etsin',
      predictNote: 'Öğrenci her hedef için tahminini yazıp kaydetmeden Oynat’a basamaz ve ölçüm alamaz; sonra tahmin ve ölçülen yan yana gelir. Teslim dosyasında tahminler de olur.',
      targets: 'Hedefler',
      value: 'Değer',
      tolerance: 'Tolerans',
      addTarget: 'Hedef ekle',
      quantityLabel: 'Hedefin büyüklüğü',
      opLabel: (n: string) => `${n}: karşılaştırma (±, ≥, ≤)`,
      valueLabel: (n: string) => `${n}: hedef değer`,
      toleranceLabel: (n: string) => `${n}: tolerans (yüzde)`,
      removeTarget: (n: string) => `${n} hedefini sil`,
      nodeHint: 'Düğüm gerilimleri toprağa göredir. İki düğüm arası gerilim için önce Analiz → Grafik’te o iki düğüm arasına iz ekle.',
      visible: 'Hedefler bağlantının ve dosyanın içinde durur, öğrenci görebilir. Alıştırma ve ön hazırlık için uygundur; notlu sınav için değil, bu onay not vermez.',
      tooLong: (kb: string) => `Bağlantı çok uzun (${kb} KB): bazı e-posta ve öğrenme sistemleri kesebilir. Görev dosyasını (.json) kullan; öğrenci simülatörde devre menüsünden Bilgisayardan aç ile açar.`,
      link: 'Görev bağlantısı',
      copy: 'Bağlantıyı kopyala',
      copiedShort: 'Kopyalandı',
      copied: 'Görev bağlantısı panoya kopyalandı',
      copyFailed: 'Kopyalanamadı; bağlantıyı seçip elle kopyala.',
      preview: 'Öğrenci gibi önizle',
      file: 'Görev dosyası (.json)',
      size: (kb: string) => `Bağlantı ${kb} KB`,
    },
    card: {
      label: (name: string) => `Görev: ${name}`,
      kicker: 'Görev',
      progress: (met: number, n: number) => `${n} hedefin ${met} tanesi tuttu`,
      met: 'Hedef tuttu',
      notMet: 'Hedef henüz tutmadı',
      measureBode: 'Bode ile ölç',
      play: 'Oynat',
      submit: 'Teslim dosyası (.json)',
      note: 'Bu onay alıştırma içindir, not vermez; hedefler bağlantıda görünür. Teslim dosyasını hocanın istediği yere yükle.',
      exit: 'Görevden çık',
      predictTitle: 'Önce tahmin et',
      predictIntro: 'Simülasyonu çalıştırmadan önce her hedef için tahminini yaz ve kaydet. Kaydettikten sonra değiştiremezsin.',
      predictLabel: (name: string) => `${name}: tahminin`,
      predictCount: (n: number, total: number) => `${total} hedefin ${n} tanesine tahmin yazıldı`,
      lock: 'Tahminleri kaydet',
      locked: 'Tahminler kaydedildi. Şimdi Oynat’a bas ve ölç.',
      measuring: 'Ölçülüyor…',
      compared: (agreed: number, n: number) => `Karşılaştırma: ${n} tahminin ${agreed} tanesi ölçülenle uyuştu.`,
      prediction: (v: string) => `Tahmin ${v}`,
      predictionError: (p: string) => `fark %${p}`,
      invalid: 'Sayı değil',
      reasonLabel: (name: string) => `${name}: neden? (isteğe bağlı)`,
      reasonPlaceholder: 'Neden? (isteğe bağlı, kısa)',
      confidenceLabel: (name: string) => `${name}: ne kadar eminsin?`,
      confidence: { guess: 'Tahmin ettim', unsure: 'Emin değilim', sure: 'Eminim' },
      needConfidence: 'her hedef için ne kadar emin olduğunu seç',
      reason: (text: string) => `Neden: ${text}`,
      confidentMiss: 'Emindin ama sonuç farklı: nedenini düşün.',
    },
    gate: 'Önce görev kartında tahminlerini yaz ve kaydet.',
    mode: (parts: string) => (parts ? `Görev kipi · yalnızca ${parts} değişir` : 'Görev kipi · devre kilitli'),
    locked: 'Bu parça görevde kilitli: değiştirilemez.',
    lockedNew: 'Bu görevde yeni parça ve kablo eklenemez.',
    opened: (name: string) => `Görev açıldı: ${name}`,
    openError: 'Görev bağlantısı okunamadı.',
    exited: 'Görevden çıkıldı',
    lockBadge: 'kilitli',
    editableBadge: 'değiştirilebilir',
    submission: 'teslim',
    and: ' ve ',
  },
  analysis: {
    button: 'Analiz',
    title: 'Analiz',
    editSettings: 'Düzenle',
    editSettingsLabel: (summary: string) => `Ayarları düzenle: ${summary}`,
    tabs: { graph: 'Grafik', table: 'Tablo', curve: 'Eğri izleyici', bode: 'Bode' },
    tabsShort: { graph: 'Grafik', table: 'Tablo', curve: 'Eğri', bode: 'Bode' },
    tabsLabel: 'Analiz sekmeleri',
    resize: 'Analiz çekmecesinin yüksekliği',
    expand: 'Analizi büyüt',
    shrink: 'Analizi küçült',
    close: 'Analizi kapat',
    play: 'Oynat (kaydı başlat)',
    pause: 'Duraklat',
    // Analiz v2: grafik çipleri, başlangıç ekranı, ölçüm tablosu paneli, büyüklük seçici.
    newGraph: 'Yeni grafik',
    chipsLabel: 'Grafikler',
    chipClose: (name: string) => `${name} grafiğini kapat`,
    foyPrefix: 'FÖY',
    tableButton: 'Ölçüm tablosu',
    tableClose: 'Ölçüm tablosunu kapat',
    graphName: {
      time: 'Zaman grafiği',
      sweep: (y: string, x: string) => `${y} – ${x}`,
      bode: 'Bode',
      curve: (part: string) => `${part} karakteristiği`,
      curveEmpty: 'Eğri izleyici',
    },
    start: {
      title: 'Ne çizmek istiyorsun?',
      foy: (experiment: number, figure: string) => `Föydeki grafikler · Deney ${experiment} · ${figure}`,
      suggest: 'Bu devre için',
      custom: 'Kendin kur',
      cards: {
        time: { title: 'Zamana göre', text: 'Dalga, dolma-boşalma; X-Y de olur' },
        sweep: { title: 'Bir değeri tarayarak', text: 'Bir kaynağı ya da direnci adım adım değiştir', badge: 'yeni' },
        bode: { title: 'Frekansa göre (Bode)', text: 'Kazancın ve fazın frekansla değişimi' },
        curve: { title: 'Parçanın karakteristiği', text: 'Eğri izleyici: I–V, çıkış ailesi' },
      },
      suggestions: {
        wave: 'Giriş ve çıkış dalgası',
        waveDetail: (scope: string) => `${scope} · A ve ${scope} · B zamana göre`,
        gain: 'Kazancın frekansla değişimi',
        gainDetail: (generator: string) => `Bode: ${generator} girişten çıkışa`,
        /** Ad ekiyle gelir: "D1’in I–V eğrisi". */
        iv: (part: string) => `${part} I–V eğrisi`,
        family: (part: string) => `${part} çıkış ailesi`,
        curveDetail: 'Eğri izleyici: parça devreden ayrı taranır',
        meters: (labels: readonly string[]) => `${labels.join(' ve ')} zamanla`,
        metersDetail: 'Ölçü aletlerinin okuması zamana göre',
      },
      timeTitle: 'Zamana göre: çizilecek büyüklükleri seç',
      draw: (n: number) => (n === 0 ? 'Grafiği çiz' : `Grafiği çiz (${n})`),
      back: 'Geri',
      curveTitle: 'Hangi parçanın karakteristiği?',
      curveNone: 'Devrede diyot, zener, LED ya da transistör yok.',
      foyMissing: 'Föy grafiği kurulamadı: devrede föydeki parçalardan biri yok ya da adı değişmiş.',
    },
    sweep: {
      /** Taranabilen özelliklerin adı ("PS1 · 1. çıkış"). */
      props: { voltage1: '1. çıkış', voltage2: '2. çıkış', voltage: 'gerilim', offset: 'ofset', position: 'konum', resistance: 'direnç', current: 'akım' } as Record<string, string>,
      param: 'Değiştirilen',
      ranges: 'Aralıklar',
      from: 'Başlangıç',
      to: 'Bitiş',
      step: 'Adım',
      addRange: 'Aralık ekle',
      removeRange: (n: number) => `${n}. aralığı kaldır`,
      points: (n: number) => `${n} nokta`,
      tooMany: (max: number) => `En çok ${max} nokta taranır; aralığı daralt ya da adımı büyüt.`,
      family: 'Her eğri için (isteğe bağlı)',
      familyNone: 'Yok (tek eğri)',
      familyValue: 'Değer ekle',
      familyRemove: (v: string) => `${v} değerini kaldır`,
      xAxis: 'Yatay eksen',
      xParam: (name: string) => `Taranan değer (${name})`,
      yAxis: 'Düşey eksen',
      yAdd: 'Büyüklük ekle',
      yRemove: (name: string) => `${name} büyüklüğünü kaldır`,
      yEmpty: 'Düşey eksen için bir büyüklük seç.',
      run: 'Tara',
      rerun: 'Yeniden tara',
      cancel: 'İptal',
      progress: (done: number, total: number) => `Taranıyor · ${done} / ${total}`,
      done: (points: number) => `Tarama bitti · ${points} nokta`,
      failed: 'Bu noktadan sonra çözüm bulunamadı; eğri burada bitiyor.',
      none: 'Devrede taranabilecek değer yok (güç kaynağı, pil, üretecin ofseti, potansiyometre ya da direnç).',
      note: 'Her nokta devrenin DC çalışma noktası: AC kaynakların ve üretecin sinyali sıfır (yalnız ofset), kondansatörler açık devre; güç kaynağının akım sınırı geçerli.',
      toTable: 'Tabloya ekle',
      added: (n: number) => `${n} satır tabloya eklendi.`,
      cursorSource: (x: string) => `imleç ${x}`,
      csv: 'CSV indir',
      fileName: 'tarama',
      curveLabel: (name: string, value: string) => `${name} = ${value}`,
      /** Föy grafiğinin işaretleri (Deney 5 transfer): V_{P} ve V_{GS} = 0'daki akım (I_{DSS} değil; o kartta). */
      vpMark: (v: string) => `V_{P} ≈ ${v}`,
      zeroMark: (y: string, x: string, at: string | null, value: string) => `${y} (${x} = 0${at ? `, ${at}` : ''}) = ${value}`,
    },
    picker: {
      search: 'Büyüklük ara',
      groups: { meters: 'Ölçü aletleri', parts: 'Parçalar', nodes: 'Düğümler' },
      none: 'Aramaya uyan büyüklük yok.',
      fromSchematic: 'Şemadan seç',
      nodeDetail: (name: string) => `${name} düğümünün gerilimi (toprağa göre)`,
      title: 'Büyüklük ekle',
      inGraph: 'grafikte',
      xAxis: 'Yatay eksen',
      xTime: 'Zaman',
      settings: 'Ayarlar',
    },
    trace: {
      current: (part: string) => `${part} akımı`,
      voltage: (node: string) => `${node} gerilimi`,
      difference: (a: string, b: string) => `${a} ile ${b} arası gerilim`,
      voltmeter: (part: string) => `${part} voltmetresinin okuduğu gerilim`,
      ammeter: (part: string) => `${part} ampermetresinin okuduğu akım`,
      across: (part: string) => `${part} uçları arası gerilim`,
      power: (part: string) => `${part} gücü`,
      scope: (part: string, ch: string) => `${part} ${ch} kanalı (COM’a göre)`,
      terminal: (part: string, q: string) => `${part} ${TERMINAL_DETAIL[q] ?? q}`,
    },
    graph: {
      traces: 'İZLER',
      add: 'İz ekle',
      addShort: 'İz',
      picking: 'Şemada bir düğüme ya da parçaya tıkla. Fark gerilimi için iki nokta seç.',
      pickSecond: (node: string) => `${node} seçildi. Fark gerilimi için ikinci düğüme tıkla ya da toprağa göre ekle.`,
      groundAdd: 'Toprağa göre ekle',
      cancel: 'Vazgeç',
      noGround: 'Toprak düğümünün gerilimi her zaman 0 V; başka bir düğüm seç.',
      remove: (name: string) => `${name} izini kaldır`,
      empty: 'Kaydedilecek büyüklüğü seç: İz ekle, sonra şemada bir düğüme ya da parçaya tıkla.',
      status: { recording: 'Kayıt sürüyor', paused: 'Kayıt duraklatıldı', idle: 'Oynat’a basınca kayıt başlar' },
      record: 'Kayıt',
      interval: 'Aralık',
      points: (n: number) => `${n} nokta`,
      perFrame: 'AC kaynaklı devrede karede bir örnek alınır: dalga biçimi için osiloskobu kullan ya da hızı düşür.',
      cursor: (t: string) => `İmleç · t = ${t}`,
      cursorPhone: (t: string) => `İmleç t = ${t} · sürükle`,
      cursorSlider: 'İmleç zamanı',
      toTable: 'Tabloya ekle',
      added: (n: number) => (n === 1 ? 'Değer tabloya eklendi' : `${n} değer tabloya eklendi`),
      cursorSource: (t: string) => `imleç ${t}`,
      png: 'PNG',
      csv: 'CSV indir',
      csvShare: 'CSV paylaş',
      /** Telefonda (Web Share API destekleniyorsa) grafiğin resmi. */
      pngShare: 'PNG paylaş',
      noData: 'Henüz örnek yok',
      chartLabel: (names: string, span: string) => `Grafik: ${names}, ${span}`,
      timeAxis: (unit: string) => `t (${unit})`,
      fileName: 'grafik',
    },
    files: { table: 'tablo', graph: 'grafik-verisi' },
    table: {
      title: (circuit: string) => `ÖLÇÜM TABLOSU · ${circuit.toLocaleUpperCase('tr')}`,
      name: 'Büyüklük',
      formula: 'Formül',
      theory: 'Teorik',
      theoryHint: 'Teorik (sen gir)',
      measured: 'Ölçülen',
      measuredHint: 'Ölçülen (simülasyon)',
      unit: 'Birim',
      source: 'Kaynak',
      error: '% Hata',
      lab: 'Laboratuvar',
      labColumn: 'Laboratuvar sütunu',
      labRemove: 'Laboratuvar sütununu kaldır',
      addRow: 'Satır ekle',
      removeRow: (name: string) => `${name || 'Satır'} satırını sil`,
      nameLabel: 'Büyüklüğün adı',
      formulaLabel: 'Formül',
      theoryLabel: (name: string) => `${name || 'Satır'}: teorik değer`,
      labLabel: (name: string) => `${name || 'Satır'}: laboratuvar değeri`,
      pickMeasured: 'Ölçülen seç…',
      pickMeasuredLabel: (name: string) => `${name || 'Satır'}: ölçülen değerin kaynağı`,
      cursorOption: (name: string, t: string) => `${name} · imleç ${t}`,
      fitOption: (name: string) => `Uydurma: ${name}`,
      empty: 'Tablo boş. Grafikte imleci koyup "Tabloya ekle"ye bas ya da satır ekle.',
      newRow: 'Yeni büyüklük',
      copy: 'Kopyala',
      copied: 'Tablo panoya kopyalandı',
      copyFailed: 'Kopyalanamadı',
      csv: 'CSV',
      csvMenu: 'CSV seçenekleri',
      separator: 'Ayırıcı',
      semicolon: 'Noktalı virgül ; (Türkçe Excel)',
      comma: 'Virgül , (uluslararası)',
      tableFile: (name: string) => `${name} indir`,
      graphFile: (name: string, rows: number) => `${name} (${rows} satır)`,
      errorNote: '% Hata = |Ölçülen − Teorik| / Teorik × 100',
      removeColumn: 'Sil',
      unitLabel: (name: string) => `${name || 'Satır'}: birim`,
      unitNone: '—',
      unitOther: 'Diğer…',
      unitOtherLabel: (name: string) => `${name || 'Satır'}: birim (serbest metin)`,
      unitOtherPlaceholder: 'birim',
      unitGroups: { voltage: 'Gerilim', current: 'Akım', resistance: 'Direnç', power: 'Güç', other: 'Diğerleri' },
    },
    curve: {
      part: 'Parça',
      partOption: (label: string, model: string, kind: string) => `${label} · ${model ? `${model}, ` : ''}${kind}`,
      none: 'Devrede taranacak parça yok: diyot, zener, LED, JFET, MOSFET ya da BJT ekle.',
      modes: { output: 'Çıkış ailesi', transfer: 'Transfer', diode: 'I–V eğrisi' },
      settingsSummary: (part: string, mode: string, x: string, from: string, to: string, steps: number) =>
        `${part} · ${mode} · ${x} ${from}–${to} V${steps > 0 ? ` · ${steps} basamak` : ''}`,
      modeLabel: 'Eğri türü',
      swept: 'Taranan',
      stepsLabel: 'Basamak',
      from: 'Başlangıç',
      to: 'Bitiş',
      step: 'Adım',
      addStep: 'Basamak ekle',
      addStepLabel: 'Yeni basamak değeri (Enter ile ekle)',
      removeStep: (v: string) => `${v} basamağını kaldır`,
      load: 'Yük doğrusu ve Q noktası',
      noLoad: (r: string) => `Devrede ${r} yok`,
      loadInfo: (r: string, v: string) => `${r} · kaynak ${v}`,
      summary: (curves: number, points: number) => `${curves} × ${points} noktalık DC tarama`,
      progress: (done: number, total: number) => `Taranıyor: ${done} / ${total}`,
      rerun: 'Yeniden tara',
      cancel: 'İptal',
      csv: 'CSV indir',
      chartLabel: (part: string, n: number) => `Eğri izleyici: ${part}, ${n} eğri`,
      scanned: (label: string) => `Taranan parça: ${label}`,
      failed: 'Tarama yapılamadı (çözüm bulunamadı).',
      file: 'egri',
      q: 'Q',
    },
    bode: {
      input: 'Giriş',
      output: 'Çıkış',
      funcgenInput: (label: string) => `${label} çıkışı (OUT − COM)`,
      acInput: (label: string) => `${label} (+ ile − arası)`,
      scopeOutput: (node: string, osc: string, ch: string) => `${node} · ${osc} ${ch}`,
      noSource: 'Devrede fonksiyon üreteci ya da AC kaynak yok: Bode için giriş sinyali gerekir.',
      noOutput: 'Çıkış seç: osiloskobun bir kanalını bağla ya da Grafik’te bir gerilim izi ekle.',
      frequency: 'Frekans',
      from: 'Başlangıç frekansı (Hz)',
      to: 'Bitiş frekansı (Hz)',
      points: 'Nokta sayısı (logaritmik)',
      rangeText: (a: string, b: string, n: number) => `${a} → ${b} · ${n} nokta`,
      settingsSummary: (input: string, output: string, from: string, to: string, n: number) => `${input} → ${output} · ${from}–${to} · ${n} nokta`,
      method: 'Her noktada oturmayı bekler, 2 periyot ölçer.',
      limit: (max: string) => `Kaynak en çok ${max} verir; aralık bu sınırda kalır.`,
      measuring: 'Ölçülüyor',
      done: 'Ölçüm bitti',
      stale: 'Ölçülmedi',
      progressLabel: 'Bode ölçümünün ilerlemesi',
      notSettled: (n: number) => `${n} noktada oturma sınırına gelindi (sonuç yaklaşık).`,
      failed: 'Ölçüm yapılamadı (çözüm bulunamadı).',
      rerun: 'Yeniden ölç',
      cancel: 'İptal',
      toTable: 'Tabloya aktar',
      added: (n: number) => `${n} değer tabloya aktarıldı`,
      csv: 'CSV indir',
      gain: 'Kazanç (dB)',
      /** Föy grafiğinde kazancın föydeki adıyla: "Kazanç K_{υ} (dB)". */
      gainNamed: (name: string) => `Kazanç ${name} (dB)`,
      phase: 'Faz (°)',
      freqAxis: 'f (Hz)',
      mid: (f: string) => `Orta bant (${f})`,
      midValue: (g: string, db: string) => `${g} kat · ${db} dB`,
      fH: 'f_{H} (−3 dB)',
      fL: 'f_{L} (−3 dB)',
      fHNote: (a: string, b: string) => `−3 dB noktası ${a} ile ${b} arasında; iki ölçüm noktası arasında doğrusal ara değer (dB – log f).`,
      minus3: (db: string) => `−3 dB · ${db} dB`,
      cursor: (f: string, g: string, db: string, ph: string) => `f = ${f} · ${g} kat (${db} dB) · ${ph}°`,
      gainLabel: (n: number, theory = false) => `Bode kazanç grafiği, ${n} ölçüm noktası${theory ? ' ve kesikli teori eğrisi' : ''}`,
      phaseLabel: (n: number, theory = false) => `Bode faz grafiği, ${n} ölçüm noktası${theory ? ' ve kesikli teori eğrisi' : ''}`,
      measured: 'Ölçülen',
      theory: 'Teori (küçük sinyal)',
      theoryShort: 'Teori',
      theoryToggleLabel: 'Teori eğrisini göster',
      theoryFailedShort: 'hesaplanamadı',
      infoLabel: 'Ölçüm yöntemi ve teori eğrisi',
      infoClose: 'Açıklamayı kapat',
      showPhase: 'Fazı göster',
      hidePhase: 'Fazı gizle',
      theoryValue: (g: string, fh: string | null) => (fh ? `${g} kat · f_{H} ≈ ${fh}` : `${g} kat`),
      theoryNote:
        'Kesikli çizgi teoridir: devre çalışma noktasında doğrusallaştırılır (küçük sinyal AC), parça modelleri ölçümle aynı. Genlik büyükse ölçülen kazanç teoriden ayrılır (transistör doğrusal değil).',
      theoryFailed: {
        run: 'Teori hesaplanamadı: devre DC çalışma noktasına oturmadı.',
        linear: 'Teori hesaplanamadı: devrede küçük sinyalde doğrusallaştırılamayan bir parça var.',
        probe: 'Teori hesaplanamadı: giriş ya da çıkış devrede bulunamadı.',
      },
      theoryCursor: (g: string, ph: string) => `teori ${g} kat · ${ph}°`,
      rows: { mid: 'Orta bant kazancı', midDb: 'Orta bant kazancı (dB)', fH: 'f_{H} (−3 dB)', fL: 'f_{L} (−3 dB)' },
      source: (f: string) => `Bode, ${f}`,
      sourceInterp: 'Bode, ara değer',
      file: 'bode',
      csvHeader: ['f (Hz)', 'giriş genliği (V)', 'çıkış genliği (V)', 'kazanç (kat)', 'kazanç (dB)', 'faz (°)', 'oturdu', 'teori kazanç (kat)', 'teori faz (°)'],
      inputMark: 'Giriş',
      outputMark: 'Çıkış',
    },
    fit: {
      title: 'Doğru uydur',
      y: 'y',
      x: 'x',
      time: 't (zaman)',
      transform: 'y dönüşümü',
      none: 'yok',
      ln: (a: string) => `ln(${a} − y)`,
      offset: 'a',
      offsetLabel: 'ln(a − y) için a',
      range: 'Aralık',
      from: 'x en az',
      to: 'x en çok',
      fromCursor: 'İmleçten',
      fromCursorLabel: 'Aralığı imleçten başlat',
      slope: 'Eğim',
      intercept: 'Kesişim',
      tau: 'τ = −1 / eğim',
      r2: 'R²',
      points: (n: number) => `${n} nokta`,
      noData: 'Uydurma için grafikte kayıt gerekir (en az iki nokta).',
      toTable: 'τ’yu tabloya ekle',
      slopeToTable: 'Eğimi tabloya ekle',
      autoFrom: 'Aralık, sinyalin değişmeye başladığı andan başlıyor.',
      notLinear: 'Veri doğruya benzemiyor. Üstel bir değişimse ln dönüşümünü dene.',
      notLinearLn: 'Veri doğruya benzemiyor. Aralığı ya da a değerini değiştirmeyi dene.',
      tauRow: 'τ (uydurma)',
      slopeRow: 'Eğim (uydurma)',
      source: (r2: string) => `doğru uydurma, R² = ${r2}`,
      chartLabel: (y: string, x: string, n: number) => `Doğru uydurma: ${y}, ${x}'e göre, ${n} nokta`,
    },
  },
  diagnostics: {
    describe: describeDiagnostic,
    severity: { error: 'Hata', warning: 'Uyarı', info: 'Bilgi' } as const,
  },
};

export type Translations = typeof tr;
