// Kur ve kontrol et (gömülü mod, ?kur=): adres parametresi, kur ayarları, sessionStorage'daki kurulu devre,
// üst sayfayla mesajlaşma. Olağan gömülü görünümün (?ornek=) ayarları değişmez.

import { describe, expect, it } from 'vitest';
import { exampleDoc } from '../src/examples';
import { DEFAULT_EMBED, KUR_HEDEF_KOKEN, hazirMesaji, kontrolMesaji, kurKomutuKabul, kurOptions, kurStorageKey, loadKurDoc, parseEmbedParams, parseEmbedTema, parseKurCommand, parseKurParam, saveKurDoc } from '../src/model/embed';
import { devreKarsilastir } from '../src/model/devreKarsilastir';

function fakeStorage() {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (key: string): string | null => store.get(key) ?? null,
    setItem: (key: string, value: string): void => {
      store.set(key, value);
    },
  };
}

describe('Gömülü kur modu', () => {
  it('?kur= okunur; olağan gömülü ayarlar etkilenmez', () => {
    expect(parseKurParam('?kur=seri-kirpici')).toBe('seri-kirpici');
    expect(parseKurParam('?ornek=rc-dolma')).toBeNull();
    expect(parseKurParam('?kur=')).toBeNull();
    expect(parseEmbedParams('?kur=seri-kirpici')).toEqual({ ...DEFAULT_EMBED, readOnly: false, example: null });
    expect(parseEmbedParams('?ornek=rc-dolma&salt-okunur=1')).toEqual({ ...DEFAULT_EMBED, example: 'rc-dolma' });
  });

  it('?tema=elektronik yalnız o değerle okunur; yoksa null ve diğer ayarlar değişmez', () => {
    expect(parseEmbedTema('?ornek=rc-dolma&tema=elektronik')).toBe('elektronik');
    expect(parseEmbedTema('?kur=seri-kirpici&tema=elektronik')).toBe('elektronik');
    expect(parseEmbedTema('?ornek=rc-dolma')).toBeNull();
    expect(parseEmbedTema('')).toBeNull();
    expect(parseEmbedTema('?tema=koyu')).toBeNull();
    expect(parseEmbedTema('?tema=')).toBeNull();
    expect(parseEmbedParams('?ornek=rc-dolma&tema=elektronik')).toEqual(parseEmbedParams('?ornek=rc-dolma'));
  });

  it('kur ayarları: tam görünüm, düzenlenebilir, devre adresten gelmez', () => {
    const o = kurOptions(parseEmbedParams('?kur=seri-kirpici&salt-okunur=1&ornek=rc-dolma'));
    expect(o.view).toBe('tam');
    expect(o.readOnly).toBe(false);
    expect(o.example).toBeNull();
  });

  it('kurulan devre sessionStorage’da kur:<örnek> anahtarıyla saklanır ve geri okunur', () => {
    const storage = fakeStorage();
    const doc = exampleDoc('seri-kirpici')!;
    expect(loadKurDoc(storage, 'seri-kirpici')).toBeNull();
    saveKurDoc(storage, 'seri-kirpici', doc);
    expect([...storage.store.keys()]).toEqual(['kur:seri-kirpici']);
    expect(kurStorageKey('seri-kirpici')).toBe('kur:seri-kirpici');
    const back = loadKurDoc(storage, 'seri-kirpici')!;
    expect(back.parts.map((p) => p.label)).toEqual(doc.parts.map((p) => p.label));
    expect(devreKarsilastir(doc, back).dogru).toBe(true);
    storage.store.set('kur:seri-kirpici', '{bozuk');
    expect(loadKurDoc(storage, 'seri-kirpici')).toBeNull();
  });

  it('kur mesajları yalnız Elektronik Lab kökenine gönderilir', () => {
    expect(KUR_HEDEF_KOKEN).toBe('https://yigitkasap.github.io');
  });

  it('kur komutu yalnız izinli kökendeki üst pencereden kabul edilir', () => {
    const parent = {} as Window;
    const other = {} as Window;
    expect(kurKomutuKabul(KUR_HEDEF_KOKEN, parent, parent)).toBe(true);
    expect(kurKomutuKabul('https://example.com', parent, parent)).toBe(false);
    expect(kurKomutuKabul(KUR_HEDEF_KOKEN, other, parent)).toBe(false);
    expect(kurKomutuKabul(KUR_HEDEF_KOKEN, null, parent)).toBe(false);
  });

  it('üst sayfaya giden ve gelen mesajlar', () => {
    expect(hazirMesaji('seri-kirpici')).toEqual({ kaynak: 'devre-simulatoru', tip: 'hazir', ornek: 'seri-kirpici' });
    expect(kontrolMesaji('seri-kirpici', { dogru: false, hatalar: ['D1 ters bağlı'] })).toEqual({
      kaynak: 'devre-simulatoru',
      tip: 'kontrol',
      ornek: 'seri-kirpici',
      dogru: false,
      hatalar: ['D1 ters bağlı'],
    });
    expect(parseKurCommand({ tip: 'kontrol-et' })).toBe('kontrol-et');
    expect(parseKurCommand({ tip: 'temizle' })).toBe('temizle');
    expect(parseKurCommand({ tip: 'baska' })).toBeNull();
    expect(parseKurCommand('kontrol-et')).toBeNull();
    expect(parseKurCommand(null)).toBeNull();
  });
});
