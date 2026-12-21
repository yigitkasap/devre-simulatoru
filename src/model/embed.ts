// Sayfaya gömme (C4, C5, C8; N7, N8): /embed/ adresinin parametreleri ve iframe kodu. Hazır örnek
// adıyla (?ornek=rc-dolma), kendi devresi # kısmında sıkıştırılmış (#d=…, paylaşım bağlantısı gibi).
// Gömülü görünüm hiçbir şeyi kaydetmez: tarayıcıdaki otomatik kayda dokunmaz.

import type { DevreSonucu } from './devreKarsilastir';
import { parseDoc, serializeDoc } from './serialize';
import { encodeDoc } from './share';
import type { CircuitDoc } from './types';

export interface EmbedOptions {
  /** Sade: yalnız tezgâh ve ince üst şerit; Tam: bütün uygulama. */
  readonly view: 'sade' | 'tam';
  /** Parça ve kablo değişmez (anahtar, potansiyometre gibi kullanma denetimleri ve ölçü aletleri serbest). */
  readonly readOnly: boolean;
  /** Şeritte Oynat ve Başa al. */
  readonly controls: boolean;
  /** Defter paneli (parçaların değerleri ve canlı ölçümler). */
  readonly notebook: boolean;
  /** Şeritte "Simülatörde aç" (yeni sekmede tam uygulama). */
  readonly fullLink: boolean;
}

export const DEFAULT_EMBED: EmbedOptions = { view: 'sade', readOnly: true, controls: true, notebook: false, fullLink: true };
export const DEFAULT_EMBED_HEIGHT = 560;
export const EMBED_HEIGHT_LIMITS = { min: 320, max: 1200 } as const;

/** Adres parametreleri: yalnız varsayılandan farklı olanlar yazılır (salt okunur her zaman açıkça). */
const PARAM = { example: 'ornek', readOnly: 'salt-okunur', view: 'gorunum', controls: 'oynat', notebook: 'defter', fullLink: 'tam-ekran' } as const;

/** /embed/ adresinin sorgu kısmından ayarlar ve (varsa) örneğin adı. Parametresi olmayan ayar varsayılandır; salt okunur yalnız `salt-okunur=1` ile. */
export function parseEmbedParams(search: string): EmbedOptions & { readonly example: string | null } {
  const q = new URLSearchParams(search);
  const flag = (key: string, fallback: boolean) => {
    const v = q.get(key);
    return v === null ? fallback : v === '1';
  };
  return {
    example: q.get(PARAM.example),
    view: q.get(PARAM.view) === 'tam' ? 'tam' : 'sade',
    readOnly: q.get(PARAM.readOnly) === '1',
    controls: flag(PARAM.controls, DEFAULT_EMBED.controls),
    notebook: flag(PARAM.notebook, DEFAULT_EMBED.notebook),
    fullLink: flag(PARAM.fullLink, DEFAULT_EMBED.fullLink),
  };
}

/**
 * Gömülü görünümün adresi. `pageUrl` simülatörün ana sayfası (ör. https://…/devre-simulatoru/).
 * Örnek değişmemişse adıyla, değilse devre # kısmında.
 */
export function embedSrc(pageUrl: string, options: EmbedOptions, source: { readonly example: string } | { readonly doc: CircuitDoc }): string {
  const base = `${pageUrl.split('#')[0]!.split('?')[0]!.replace(/\/?$/, '/')}embed/`;
  const q: string[] = [];
  if ('example' in source) q.push(`${PARAM.example}=${encodeURIComponent(source.example)}`);
  if (options.readOnly) q.push(`${PARAM.readOnly}=1`);
  if (options.view === 'tam') q.push(`${PARAM.view}=tam`);
  if (options.view === 'sade') {
    if (options.controls !== DEFAULT_EMBED.controls) q.push(`${PARAM.controls}=${options.controls ? 1 : 0}`);
    if (options.notebook !== DEFAULT_EMBED.notebook) q.push(`${PARAM.notebook}=${options.notebook ? 1 : 0}`);
    if (options.fullLink !== DEFAULT_EMBED.fullLink) q.push(`${PARAM.fullLink}=${options.fullLink ? 1 : 0}`);
  }
  const query = q.length > 0 ? `?${q.join('&')}` : '';
  return 'doc' in source ? `${base}${query}#d=${encodeDoc(source.doc)}` : `${base}${query}`;
}

// --- Kur ve kontrol et (sınav provası): /embed/?kur=<ornek-kimligi> ----------------------------------
// Tezgâh boş ve düzenlenebilir başlar; "Kontrol et" kurulan devreyi föy örneğiyle karşılaştırır
// (model/devreKarsilastir.ts) ve sonucu üst sayfaya postMessage ile bildirir.

export const KUR_PARAM = 'kur';
export const KUR_SOURCE = 'devre-simulatoru';
// Elektronik Lab (/elektronik-laboratuvari/) bu kökende; kur mesajları yalnız bu kökenle paylaşılır.
export const KUR_HEDEF_KOKEN = 'https://yigitkasap.github.io';

/** Komut yalnız izinli kökendeki doğrudan üst pencereden kabul edilir. */
export function kurKomutuKabul(origin: string, source: MessageEventSource | null, parent: Window): boolean {
  return origin === KUR_HEDEF_KOKEN && source === parent;
}

/** `tema=elektronik`: gömülü görünümde çalışma sitesinin teması; başka her değer ve parametresizlik null (davranış değişmez). */
export function parseEmbedTema(search: string): 'elektronik' | null {
  return new URLSearchParams(search).get('tema') === 'elektronik' ? 'elektronik' : null;
}

/** `degerler=0`: kur modunda parça değerleri denetlenmez (tasarım deneyleri). */
export function parseKurDegerler(search: string): boolean {
  return new URLSearchParams(search).get('degerler') !== '0';
}

/** Adresteki `kur` parametresi (örnek kimliği; geçerli olup olmadığına bakılmaz). */
export function parseKurParam(search: string): string | null {
  const v = new URLSearchParams(search).get(KUR_PARAM);
  return v === null || v === '' ? null : v;
}

/** Kur modunda ayarlar: tam görünüm (bütün düzenleme araçları) ve düzenlenebilir; devre adresten gelmez. */
export function kurOptions(options: EmbedOptions & { readonly example: string | null }): EmbedOptions & { readonly example: string | null } {
  return { ...options, example: null, view: 'tam', readOnly: false };
}

/** Kurulan devrenin sessionStorage anahtarı. */
export const kurStorageKey = (example: string): string => `kur:${example}`;

type KurStorage = Pick<Storage, 'getItem' | 'setItem'>;

/**
 * Kur modunun kurulu devresi sayfa yenilenince kaybolmasın diye sessionStorage'da tutulur. Bu, gömülü
 * görünümün "hiçbir şey kaydetmez" kuralına bilinçli istisnadır: yalnız bu modda, yalnız sessionStorage'da
 * (sekme kapanınca silinir) ve `kur:<örnek>` anahtarıyla; tarayıcının asıl otomatik kaydına dokunulmaz.
 */
export function loadKurDoc(storage: KurStorage, example: string): CircuitDoc | null {
  try {
    const raw = storage.getItem(kurStorageKey(example));
    return raw ? parseDoc(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function saveKurDoc(storage: KurStorage, example: string, doc: CircuitDoc): void {
  try {
    storage.setItem(kurStorageKey(example), serializeDoc(doc));
  } catch {
    // Depolama kapalı ya da dolu: devre yalnızca bu açılışta kalır.
  }
}

export interface KurMessage {
  readonly kaynak: typeof KUR_SOURCE;
  readonly tip: 'hazir' | 'kontrol';
  readonly ornek: string;
  readonly dogru?: boolean;
  readonly hatalar?: readonly string[];
}

export const hazirMesaji = (ornek: string): KurMessage => ({ kaynak: KUR_SOURCE, tip: 'hazir', ornek });
export const kontrolMesaji = (ornek: string, sonuc: DevreSonucu): KurMessage => ({ kaynak: KUR_SOURCE, tip: 'kontrol', ornek, dogru: sonuc.dogru, hatalar: sonuc.hatalar });

/** Üst sayfadan gelen komut: `{ tip: 'kontrol-et' }` ya da `{ tip: 'temizle' }`; başka her şey null. */
export function parseKurCommand(data: unknown): 'kontrol-et' | 'temizle' | null {
  if (typeof data !== 'object' || data === null) return null;
  const tip = (data as { tip?: unknown }).tip;
  return tip === 'kontrol-et' || tip === 'temizle' ? tip : null;
}

/** Sayfaya yapıştırılacak iframe kodu (tasarımdaki biçim: N7). */
export function iframeCode(src: string, height: number, title: string): string {
  // & olduğu gibi kalır (tasarımdaki gibi okunaklı; "&salt-okunur" bir HTML adı değil), tırnak ve < kaçırılır.
  const attr = (s: string) => s.replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return [
    `<iframe src="${attr(src)}"`,
    `  width="100%" height="${Math.round(height)}" style="border: 0"`,
    `  allow="fullscreen" loading="lazy"`,
    `  title="${attr(title)}"></iframe>`,
  ].join('\n');
}
