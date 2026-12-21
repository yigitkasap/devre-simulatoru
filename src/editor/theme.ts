// Renk teması: Sistem (cihazın açık / koyu ayarı), Açık ya da Koyu. Sonuç <html data-theme> ile
// uygulanır; renkler global.css'teki belirteçlerin koyu karşılıklarından gelir. Sayfa açılırken
// yanıp sönmesin diye aynı karar BaseLayout.astro'daki küçük betikte React'ten önce de verilir.

import { useEffect, useLayoutEffect, useState } from 'react';
import { setColorTheme } from './colors';
import type { ThemeChoice } from './settings';

export type Theme = 'light' | 'dark';

const DARK_QUERY = '(prefers-color-scheme: dark)';
/** Tarayıcı çubuğunun rengi (--color-app). */
const THEME_COLORS: Record<Theme, string> = { light: '#eef0f3', dark: '#0e1318' };

function systemDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.(DARK_QUERY).matches === true;
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  setColorTheme(theme === 'dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

/** Çalışma sitesinin yazı tipi (yalnız elektronik temada, bir kez); yüklenemezse mevcut yazı tipi kullanılır. */
const FONT_LINK_ID = 'tema-elektronik-yazi';
const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&display=swap';

/** Elektronik tema (gömülü görünüm, ?tema=elektronik): kayıtlı tema ayarı kullanılmaz ve yazılmaz. */
export function applyElektronik(): void {
  const root = document.documentElement;
  root.dataset.theme = 'elektronik';
  root.style.colorScheme = 'light';
  setColorTheme(false);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f4efe3');
  if (!document.getElementById(FONT_LINK_ID)) {
    const link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }
}

/**
 * Seçimi uygular; Sistem'de cihazın ayarı değişince izler. Uygulanan temayı döndürür. `forced`
 * (elektronik) verilmişse seçim yok sayılır; renkler açık temanın şema renkleridir ('light' döner).
 */
export function useTheme(choice: ThemeChoice, forced: 'elektronik' | null = null): Theme {
  const [dark, setDark] = useState(systemDark);
  useEffect(() => {
    const query = window.matchMedia?.(DARK_QUERY);
    if (!query) return undefined;
    const onChange = () => setDark(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  const theme: Theme = forced ? 'light' : choice === 'system' ? (dark ? 'dark' : 'light') : choice;
  // Kablo renkleri bu çizimde hesaplanır: bayrak çizimden önce ayarlanır.
  setColorTheme(theme === 'dark');
  useLayoutEffect(() => (forced ? applyElektronik() : applyTheme(theme)), [theme, forced]);
  return theme;
}
