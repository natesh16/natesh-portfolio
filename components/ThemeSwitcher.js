'use client';

import { useEffect, useState } from 'react';

export const COSMIC_THEMES = [
  { id: 'aurora', label: 'Aurora Mint', swatch: 'linear-gradient(135deg, #34d399, #38bdf8)' },
  { id: 'nebula', label: 'Cosmic Violet', swatch: 'linear-gradient(135deg, #a78bfa, #f472b6)' },
  { id: 'supernova', label: 'Solar Amber', swatch: 'linear-gradient(135deg, #fbbf24, #fb7185)' },
  { id: 'arctic', label: 'Arctic Cyan', swatch: 'linear-gradient(135deg, #38bdf8, #2dd4bf)' },
];

export const THEME_STORAGE_KEY = 'natesh-theme';
const VALID_IDS = new Set(COSMIC_THEMES.map((t) => t.id));

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState('aurora');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current && VALID_IDS.has(current)) {
      setTheme(current);
      return;
    }
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && VALID_IDS.has(saved)) {
        document.documentElement.dataset.theme = saved;
        setTheme(saved);
      }
    } catch {}
  }, []);

  const selectTheme = (id) => {
    if (!VALID_IDS.has(id)) return;
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {}
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: id } }));
  };

  return (
    <div className="theme-switcher" role="group" aria-label="Color theme">
      {COSMIC_THEMES.map((t) => {
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            className={`theme-swatch${active ? ' is-active' : ''}`}
            onClick={() => selectTheme(t.id)}
            aria-pressed={active}
            aria-label={`Switch theme to ${t.label}`}
            title={t.label}
          >
            <span className="theme-swatch-core" style={{ background: t.swatch }} />
          </button>
        );
      })}
    </div>
  );
}
