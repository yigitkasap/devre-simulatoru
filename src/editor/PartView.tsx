// Tuvaldeki bir parça: döndürülmüş sembol, dik duran ad/değer yazıları, seçim çerçevesi.

import { memo } from 'react';
import { CATALOG, type Box } from '../model/catalog';
import { boxesIntersect, rotatedBox } from '../model/geometry';
import { GRID, type Part } from '../model/types';
import { tr } from '../i18n/tr';
import { funcgenSettings } from '../sim/devices/funcgen';
import { LED_COLORS } from '../sim/devices/led';
import { useDrawStyle } from './drawStyle';
import { numProp, strProp, type DeviceType } from '../sim/netlist';
import { formatNumber, formatSI } from '../sim/units';
import { meterRole } from './readouts';
import type { ResistorStyle } from './settings';
import { PartSymbol, type LiveVisual } from './symbols';

/** Seçilen parça modelinin adı (ör. "1N4001"); eski genel modelde boş (tuvalde eskisi gibi). */
function modelName(part: Part): string {
  const model = part.props.model;
  const def = CATALOG[part.type];
  return typeof model === 'string' && model !== def.legacyProps?.model ? model : '';
}

/** Parçanın tuvalde adının altında görünen değeri (ör. "4,7 kΩ"). */
export function partValueText(part: Part): string {
  const p = part.props;
  switch (part.type) {
    case 'battery':
      return formatSI(numProp(p, 'voltage', 0), 'V', { trim: true, digits: 4 });
    case 'currentsource':
      return formatSI(numProp(p, 'current', 0), 'A', { trim: true, digits: 4 });
    case 'reg7805':
      return '5 V';
    case 'lm317':
    case 'opto':
    case 'scr':
      return modelName(part);
    case 'acsource': {
      const peak = formatSI(numProp(p, 'amplitude', 0), 'V', { trim: true, digits: 4 });
      const offset = numProp(p, 'offset', 0);
      const frequency = formatSI(numProp(p, 'frequency', 0), 'Hz', { trim: true, digits: 4 });
      return offset === 0
        ? `${peak} · ${frequency}`
        : `${peak} ${formatSI(offset, 'V', { trim: true, digits: 4, plusSign: true })} · ${frequency}`;
    }
    case 'resistor':
      return formatSI(numProp(p, 'resistance', 0), 'Ω', { trim: true, digits: 4 });
    case 'capacitor':
      return formatSI(numProp(p, 'capacitance', 0), 'F', { trim: true, digits: 4 });
    case 'inductor': {
      const L = formatSI(numProp(p, 'inductance', 0), 'H', { trim: true, digits: 4 });
      const r = numProp(p, 'dcResistance', 0);
      return r > 0 ? `${L} · ${formatSI(r, 'Ω', { trim: true, digits: 3 })}` : L;
    }
    case 'transformer':
      return `${formatNumber(numProp(p, 'turnsRatio', 16), 2)} : 1`;
    case 'relay':
      return formatSI(numProp(p, 'coilResistance', 275), 'Ω', { trim: true, digits: 4 });
    case 'potentiometer':
      return `${formatSI(numProp(p, 'resistance', 10e3), 'Ω', { trim: true, digits: 4 })} · %${formatNumber(numProp(p, 'position', 50), 0)}`;
    case 'ldr':
      return tr.properties.luxShort(formatNumber(numProp(p, 'illuminance', 100), numProp(p, 'illuminance', 100) < 10 ? 1 : 0));
    case 'ntc':
      return `${formatSI(numProp(p, 'resistance25', 10e3), 'Ω', { trim: true, digits: 4 })} · ${formatNumber(numProp(p, 'temperature', 25), 0)} °C`;
    case 'opamp':
    case 'timer555':
      // Sembolün içinde "741" / "555" yazar.
      return '';
    case 'ic7400':
    case 'ic7402':
    case 'ic7404':
    case 'ic7408':
    case 'ic7432':
    case 'ic7486':
    case 'ic7474':
    case 'cd4017':
    case 'cd4511':
    case 'seg7':
      return String(p.model ?? CATALOG[part.type].defaultProps.model ?? '');
    case 'arduino':
      return tr.properties.optionLabel('program', String(p.program ?? ''));
    case 'speaker':
      return '8 Ω · 5 W';
    case 'buzzer':
      return '5 V · 2,4 kHz';
    case 'fuse':
      return tr.properties.fuseShort(formatSI(numProp(p, 'rating', 1), 'A', { trim: true, digits: 3 }));
    case 'lamp':
      return `${formatSI(numProp(p, 'ratedVoltage', 12), 'V', { trim: true, digits: 3 })} · ${formatSI(numProp(p, 'ratedPower', 1.2), 'W', { trim: true, digits: 3 })}`;
    case 'motor': {
      const load = numProp(p, 'loadTorque', 0);
      return load > 0 ? tr.properties.motorLoadShort(formatNumber(load, 3)) : tr.properties.motorNoLoad;
    }
    case 'led':
      return tr.devices.ledColors[strProp(p, 'color', LED_COLORS, 'red')] ?? '';
    case 'zener':
      return formatSI(numProp(p, 'zenerVoltage', 5.1), 'V', { trim: true, digits: 4 });
    case 'diode':
    case 'schottky':
    case 'bridge':
    case 'njfet':
    case 'nmos':
      return modelName(part);
    case 'npn': {
      const beta = `β = ${formatNumber(numProp(p, 'beta', 200), 0)}`;
      const model = modelName(part);
      return model ? `${model} · ${beta}` : beta;
    }
    case 'pnp':
      return `β = ${formatNumber(numProp(p, 'beta', 200), 0)}`;
    case 'funcgen': {
      const s = funcgenSettings(p);
      const amplitude = formatSI(s.amplitude * (s.attenuate ? 0.1 : 1), 'V', { trim: true, digits: 3 });
      return `${formatSI(s.frequency, 'Hz', { trim: true, digits: 4 })} · ${amplitude} t-t`;
    }
    default:
      return '';
  }
}

export type PartTone = 'normal' | 'selected' | 'hover' | 'error' | 'warning';

const TONE_COLORS: Record<PartTone, string> = {
  normal: 'var(--color-symbol)',
  selected: 'var(--color-select)',
  hover: '#3d63b8',
  error: 'var(--color-danger)',
  warning: 'var(--color-warn)',
};

export interface PartViewProps {
  readonly part: Part;
  readonly tone: PartTone;
  readonly resistorStyle: ResistorStyle;
  readonly live?: LiveVisual;
  /** Ölçü aletlerinin ekranındaki metin; null ise boş ekran gösterilir. */
  readonly meterText?: string | null;
  /** Kırmızı yanıp sönen çerçeve (ör. kısa devre). */
  readonly alarm?: boolean;
  /** Ölçü aleti ekranı öbür tarafa açılsın (yanında başka bir parça varsa). */
  readonly displayFlip?: boolean;
  /** Değer yazısı gizlensin (telefonda uzaklaşınca; tasarım: P04). */
  readonly hideValue?: boolean;
}

const LABEL_STYLE = { fontFamily: 'var(--font-sans)', fontSize: 11 } as const;
/** Not: etiketin altında küçük ve soluk. */
const NOTE_STYLE = { fontFamily: 'var(--font-sans)', fontSize: 9.5 } as const;
/** Not satırının yüksekliği (px). */
const NOTE_H = 11;

export const PartView = memo(function PartView({
  part,
  tone,
  resistorStyle,
  live,
  meterText,
  alarm,
  displayFlip = false,
  hideValue = false,
}: PartViewProps) {
  const def = CATALOG[part.type];
  const box = rotatedBox(def.bounds, part.rotation, { x: 0, y: 0 });
  const left = box.x * GRID;
  const top = box.y * GRID;
  const right = (box.x + box.w) * GRID;
  const bottom = (box.y + box.h) * GRID;
  const cx = (left + right) / 2;
  const cy = (top + bottom) / 2;
  const horizontal = part.rotation % 180 === 0;
  const isMeter = METER_DISPLAY.has(part.type);
  const value = partValueText(part);
  const color = TONE_COLORS[tone];

  // Ölçü aletinde ekran üstte (dikeyde sağda), ad karşı tarafta; displayFlip ile yer değiştirir.
  const role = meterRole(part);
  // Sade çizimde (dışa aktarım, o anki değerler kapalı) boş gösterge ("– – – A") çizilmez.
  const plain = useDrawStyle().plain;
  const display = isMeter && !(plain && !meterText) ? meterDisplay(role === 'ohm' ? 'Ω' : role === 'ammeter' ? 'A' : 'V', meterText ?? null) : null;
  const displayRect = meterDisplayRect(part, displayFlip);
  const displayX = displayRect.x * GRID - part.x * GRID;
  const displayY = displayRect.y * GRID - part.y * GRID;
  const { anchor, nameX, nameY, valueY, noteY } = labelLayout(part, displayFlip);

  return (
    <g transform={`translate(${part.x * GRID} ${part.y * GRID})`} style={{ color }}>
      {(tone === 'selected' || tone === 'error' || tone === 'warning') && (
        <rect
          x={left - 4}
          y={top - 4}
          width={right - left + 8}
          height={bottom - top + 8}
          rx={3}
          // Seçili: açık mavi dolgu ve mavi çerçeve (v3: kartı açık parça). Hata: kesintisiz kırmızı
          // çerçeve; uyarı: kesikli amber çerçeve (renk tek başına değil).
          fill={tone === 'selected' ? 'var(--color-accent-soft)' : tone === 'error' ? 'var(--color-danger-soft)' : 'var(--color-warn-soft)'}
          fillOpacity={tone === 'selected' ? 0.9 : tone === 'error' ? 0.75 : 0.6}
          stroke={color}
          strokeWidth={tone === 'selected' ? 1.4 : tone === 'error' ? 2 : 1.5}
          strokeDasharray={tone === 'warning' ? '4 3' : undefined}
          data-selected={tone === 'selected' ? '' : undefined}
        />
      )}
      {alarm && (
        <rect
          x={left - 6}
          y={top - 6}
          width={right - left + 12}
          height={bottom - top + 12}
          rx={4}
          fill="none"
          stroke="var(--color-danger)"
          strokeWidth={2.5}
          className="alarm-blink"
        />
      )}
      <g transform={part.rotation ? `rotate(${part.rotation})` : undefined}>
        <PartSymbol
          type={part.type}
          props={part.props}
          resistorStyle={resistorStyle}
          rotation={part.rotation}
          {...(live ? { live } : {})}
        />
      </g>
      {display && <g transform={`translate(${displayX} ${displayY})`}>{display}</g>}
      {live?.charge !== undefined &&
        (horizontal ? (
          <ChargeBar charge={live.charge} x={cx - CHARGE_LENGTH / 2} y={valueY + 5} vertical={false} />
        ) : (
          <ChargeBar charge={live.charge} x={left - 10} y={cy - CHARGE_LENGTH / 2} vertical />
        ))}
      {def.showLabel && (
        <text x={nameX} y={nameY} textAnchor={anchor} style={LABEL_STYLE} fontWeight={600} fill="var(--color-ink)">
          {part.label}
        </text>
      )}
      {noteY !== null && !hideValue && (
        <text x={nameX} y={noteY} textAnchor={anchor} style={NOTE_STYLE} fill="var(--color-muted)" opacity={0.8} data-note="">
          {part.note}
        </text>
      )}
      {value && !isMeter && !hideValue && (
        <text x={nameX} y={valueY} textAnchor={anchor} style={LABEL_STYLE} fill="var(--color-muted)" className="tabular">
          {value}
        </text>
      )}
    </g>
  );
});

type LabelLayout = { anchor: 'middle' | 'start' | 'end'; nameX: number; nameY: number; valueY: number };

/**
 * Ad, not ve değer yazılarının yeri (px, parçanın konumuna göre; yazının taban çizgisi). Not (varsa)
 * adın hemen altında: ad gövdenin üstündeyse ad bir satır yukarı çıkar, not adın yerine gelir; ad
 * gövdenin altındaysa (ölçü aleti) not onun altına; yandaysa ad, not ve değer üst üste ortalanır.
 */
export function labelLayout(part: Part, displayFlip: boolean): LabelLayout & { noteY: number | null } {
  const base = baseLabelLayout(part, displayFlip);
  if (!part.note) return { ...base, noteY: null };
  const box = rotatedBox(CATALOG[part.type].bounds, part.rotation, { x: 0, y: 0 });
  const top = box.y * GRID;
  const bottom = (box.y + box.h) * GRID;
  if (base.nameY < top || base.valueY === base.nameY) return { ...base, nameY: base.nameY - NOTE_H, noteY: base.nameY };
  if (base.nameY > bottom) return { ...base, noteY: base.nameY + NOTE_H };
  return { ...base, nameY: base.nameY - NOTE_H / 2, noteY: base.nameY + NOTE_H / 2, valueY: base.valueY + NOTE_H / 2 };
}

/**
 * Ad ve değer yazılarının yeri (notsuz): yatay parçada ad üstte, değer altta; dikey parçada ikisi de
 * sağda. Ölçü aletinde ad ekranın karşı tarafında.
 */
function baseLabelLayout(part: Part, displayFlip: boolean): LabelLayout {
  const def = CATALOG[part.type];
  const box = rotatedBox(def.bounds, part.rotation, { x: 0, y: 0 });
  const left = box.x * GRID;
  const top = box.y * GRID;
  const right = (box.x + box.w) * GRID;
  const bottom = (box.y + box.h) * GRID;
  const cx = (left + right) / 2;
  const cy = (top + bottom) / 2;
  const isMeter = METER_DISPLAY.has(part.type);
  if (part.type === 'opamp' && part.rotation === 0) {
    // İşlemsel yükselteç: üstte V+, sağda çıkış kablosu var; ad üçgenin sağ üst köşesinde.
    return { anchor: 'start', nameX: 8, nameY: -16, valueY: -16 };
  }
  if ((part.type === 'reg7805' || part.type === 'lm317') && part.rotation === 0) {
    // Regülatör: altta GND / ADJ bacağı var; ad ve değer bacağın sağında.
    return { anchor: 'start', nameX: 6, nameY: top - 5, valueY: bottom + 13 };
  }
  if (part.type === 'bridge') {
    // Köprü diyot: dört kenarda da bacak var; ad sol üstte, model sol altta (çapraz boşluklarda).
    return { anchor: 'end', nameX: -12, nameY: -22, valueY: 33 };
  }
  if (def.labelRight && part.rotation === 0) {
    // Transistör: üst ve alt uçlar kablolu olduğu için yazılar sağda (dönmüşse eski kurallar).
    return { anchor: 'start', nameX: right + 4, nameY: cy - 3, valueY: cy + 11 };
  }
  if (part.rotation % 180 === 0) {
    // Multimetrenin kip işareti (⎓, ∿) yatayda her döndürmede çemberin altında: ad onun altına.
    const below = part.type === 'multimeter' ? Math.max(bottom, 2.7 * GRID) : bottom;
    return { anchor: 'middle', nameX: cx, nameY: isMeter && !displayFlip ? below + 13 : top - 5, valueY: below + 13 };
  }
  const anchor = isMeter && displayFlip ? 'end' : 'start';
  return { anchor, nameX: anchor === 'end' ? left - 6 : right + 6, nameY: isMeter ? cy + DISPLAY_H / 2 + 14 : cy - 3, valueY: cy + 11 };
}

/** Yazı kutusu için harf genişliği ve yazının boyu (px; 11 px yazıda yaklaşık, biraz geniş). */
const CHAR_W = 6.4;
const TEXT_ASCENT = 8.5;
const TEXT_H = 11.5;

/**
 * Parçanın tuvaldeki yazılarının kutuları (ızgara birimi). Genişlik harf sayısından yaklaşık; `measure` (11 px
 * yazının px genişliği) verilirse gerçek genişlik.
 */
export function partTextBoxes(part: Part, displayFlip: boolean, measure: (text: string) => number = (t) => t.length * CHAR_W): Box[] {
  const def = CATALOG[part.type];
  const { anchor, nameX, nameY, valueY, noteY } = labelLayout(part, displayFlip);
  const isMeter = METER_DISPLAY.has(part.type);
  const box = (text: string, x: number, baseline: number, scale = 1): Box => {
    const w = measure(text) * scale;
    const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    return { x: part.x + left / GRID, y: part.y + (baseline - TEXT_ASCENT * scale) / GRID, w: w / GRID, h: (TEXT_H * scale) / GRID };
  };
  const value = partValueText(part);
  const noteScale = NOTE_STYLE.fontSize / LABEL_STYLE.fontSize;
  return [
    ...(def.showLabel ? [box(part.label, nameX, nameY)] : []),
    ...(value && !isMeter ? [box(value, nameX, valueY)] : []),
    ...(part.note && noteY !== null ? [box(part.note, nameX, noteY, noteScale)] : []),
  ];
}

const CHARGE_LENGTH = 30;

/**
 * Kondansatörün dolma oranı: |V| / (devredeki en büyük kaynak gerilimi). Kırmızı: + ucu daha
 * yüksek gerilimde; mavi: ters yönde dolu. Dikey parçada aşağıdan yukarı dolar.
 */
function ChargeBar({ charge, x, y, vertical }: { charge: number; x: number; y: number; vertical: boolean }) {
  const ratio = Math.min(1, Math.abs(charge));
  const fill = charge >= 0 ? '#e5484d' : '#3e7bfa';
  const filled = CHARGE_LENGTH * ratio;
  return vertical ? (
    <g transform={`translate(${x} ${y})`}>
      <rect width={4} height={CHARGE_LENGTH} rx={2} fill="#d9dde3" />
      <rect y={CHARGE_LENGTH - filled} width={4} height={filled} rx={2} fill={fill} />
    </g>
  ) : (
    <g transform={`translate(${x} ${y})`}>
      <rect width={CHARGE_LENGTH} height={4} rx={2} fill="#d9dde3" />
      <rect width={filled} height={4} rx={2} fill={fill} />
    </g>
  );
}

/** Şemada göstergesi (ekranı) olan ölçü aletleri. */
export const METER_DISPLAY: ReadonlySet<DeviceType> = new Set(['voltmeter', 'ammeter', 'multimeter']);

const DISPLAY_W = 70;
const DISPLAY_H = 19;

/**
 * Ölçü aleti ekranının dünya konumu (ızgara birimi). Yatay alette ekran üstte (flip: altta),
 * dikey alette sağda (flip: solda).
 */
export function meterDisplayRect(part: Part, flip: boolean): { x: number; y: number; w: number; h: number } {
  const b = rotatedBox(CATALOG[part.type].bounds, part.rotation, part);
  const w = DISPLAY_W / GRID;
  const h = DISPLAY_H / GRID;
  const gap = 0.6;
  if (part.rotation % 180 === 0) {
    const x = b.x + b.w / 2 - w / 2;
    return { x, y: flip ? b.y + b.h + gap : b.y - h - gap, w, h };
  }
  const y = b.y + b.h / 2 - h / 2;
  return { x: flip ? b.x - gap - w : b.x + b.w + gap, y, w, h };
}

/** Ölçü aleti ekranı öbür tarafa açılır mı: ekran başka bir parçanın üstüne biniyor ve öbür taraf boş. */
export function meterFlipped(part: Part, others: readonly Box[]): boolean {
  const blocked = (flip: boolean) => {
    const r = meterDisplayRect(part, flip);
    return others.some((b) => boxesIntersect(b, r));
  };
  return blocked(false) && !blocked(true);
}

/** Ölçü aletinin küçük ekranı; uzun okuma ("≈ 230,0 V~") ekrana sığsın diye yazı küçülür. */
function meterDisplay(unit: string, text: string | null) {
  const shown = text ?? `– – – ${unit}`;
  const fontSize = Math.min(11.5, (DISPLAY_W - 10) / (0.6 * shown.length));
  return (
    <g>
      <rect width={DISPLAY_W} height={DISPLAY_H} rx={3} fill="#1e2a25" stroke="#0f1512" strokeWidth={1} />
      <text
        x={DISPLAY_W - 6}
        y={DISPLAY_H / 2 + 0.5}
        textAnchor="end"
        dominantBaseline="central"
        fill={text ? '#a6f4bd' : '#5e7a68'}
        style={{ fontFamily: 'var(--font-mono)', fontSize }}
        className="tabular"
      >
        {shown}
      </text>
    </g>
  );
}
