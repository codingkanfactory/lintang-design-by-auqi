import React, { useEffect, useState } from 'react';
import { ArrowCounterClockwise, Check, Palette } from '@phosphor-icons/react';

/* 2.7.6 pick warna tema: pengguna memilih warna, seluruh token primary
   sistem mengikutinya (turunan di tokens.css lewat --user-primary).
   Warna yang terlalu terang digelapkan secukupnya sampai kontras teks
   putih di atasnya >= 4.5:1, supaya tombol/tautan tetap terbaca AA. */
export const DEFAULT_THEME_COLOR = '#2341C4';
const KEY = 'lintag-theme-color';
export const THEME_PRESETS: [string, string][] = [
  ['#2341C4', 'Biru LINTANG'], ['#0B7A5C', 'Zamrud'], ['#7C3AED', 'Ungu'],
  ['#C2185B', 'Merah muda'], ['#D84315', 'Oranye'], ['#B45309', 'Amber'],
  ['#0E7490', 'Teal'], ['#334155', 'Slate'],
];

export function normalizeHex(v: string): string | null {
  const m = v.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(m)) return '#' + m.split('').map((c) => c + c).join('').toUpperCase();
  if (/^[0-9a-fA-F]{6}$/.test(m)) return '#' + m.toUpperCase();
  return null;
}
function rgb(hex: string) { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function luminance(hex: string) {
  return rgb(hex).map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; })
    .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
}
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
function toHsl(hex: string) {
  const [r, g, b] = rgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function fromHsl(h: number, s: number, l: number) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const seg = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h / 60) % 6];
  return '#' + seg.map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
/** Gelapkan sampai teks putih di atasnya lulus AA 4.5:1. */
export function readablePrimary(hex: string) {
  let [h, s, l] = toHsl(hex); let out = hex;
  while (contrast(out, '#FFFFFF') < 4.5 && l > 0.04) { l -= 0.02; out = fromHsl(h, s, l); }
  return out;
}

export function currentThemeColor(): string {
  try { return normalizeHex(localStorage.getItem(KEY) || '') || DEFAULT_THEME_COLOR; } catch { return DEFAULT_THEME_COLOR; }
}
export function applyThemeColor(hex: string | null) {
  const root = document.documentElement;
  if (!hex || hex === DEFAULT_THEME_COLOR) {
    root.style.removeProperty('--user-primary');
    delete root.dataset.userColor;
    try { localStorage.removeItem(KEY); } catch { /* abaikan */ }
  } else {
    root.style.setProperty('--user-primary', readablePrimary(hex));
    root.dataset.userColor = hex;
    try { localStorage.setItem(KEY, hex); } catch { /* abaikan */ }
  }
  window.dispatchEvent(new CustomEvent('lintag-theme-color', { detail: hex || DEFAULT_THEME_COLOR }));
}
export function initThemeColor() {
  const saved = currentThemeColor();
  if (saved !== DEFAULT_THEME_COLOR) applyThemeColor(saved);
}
export function useThemeColor() {
  const [color, setColor] = useState(currentThemeColor);
  useEffect(() => {
    const on = (e: Event) => setColor((e as CustomEvent<string>).detail);
    window.addEventListener('lintag-theme-color', on);
    return () => window.removeEventListener('lintag-theme-color', on);
  }, []);
  return color;
}

export function ThemeColorPanel({ compact = false }: { compact?: boolean }) {
  const color = useThemeColor();
  const [hex, setHex] = useState(color);
  useEffect(() => setHex(color), [color]);
  const applied = readablePrimary(color);
  const adjusted = applied !== color;
  const pick = (v: string) => { const n = normalizeHex(v); if (n) applyThemeColor(n); };
  return (
    <div className="theme-color-panel" data-testid="theme-color-panel">
      <p className="demo-label" style={{ marginTop: 0 }}>Warna tema</p>
      <div className="theme-presets" role="radiogroup" aria-label="Preset warna tema">
        {THEME_PRESETS.map(([hexv, label]) => (
          <button key={hexv} type="button" role="radio" aria-checked={color === hexv}
            aria-label={`Warna ${label} ${hexv}`} title={`${label} ${hexv}`}
            className={`theme-swatch${color === hexv ? ' on' : ''}`} style={{ background: hexv }}
            onClick={() => pick(hexv)}>
            {color === hexv && <Check size={16} weight="bold" aria-hidden />}
          </button>
        ))}
      </div>
      <div className="theme-color-row">
        <label className="theme-color-input">
          <input type="color" aria-label="Pilih warna bebas" data-testid="theme-color-input"
            value={color} onChange={(e) => pick(e.target.value)} />
          <span style={{ background: color }} aria-hidden />
        </label>
        <input className="theme-hex" aria-label="Kode hex warna tema" data-testid="theme-color-hex"
          value={hex} spellCheck={false}
          onChange={(e) => { setHex(e.target.value); pick(e.target.value); }} />
        <button type="button" className="btn ghost sm" data-testid="theme-color-reset"
          onClick={() => applyThemeColor(null)}>
          <ArrowCounterClockwise size={15} weight="bold" aria-hidden />Reset
        </button>
      </div>
      <p className="small" style={{ margin: '8px 0 0' }}>
        Seluruh warna sistem mengikuti pilihanmu dan tersimpan di perangkat ini.
        {adjusted && <> Warna {color} digelapkan jadi {applied} supaya teks di atasnya tetap terbaca.</>}
        {!compact && <> Status sukses, peringatan, dan error tetap warna semantiknya.</>}
      </p>
    </div>
  );
}

export function ThemeColorButton() {
  const color = useThemeColor();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open ]);
  return (
    <span className="menu-anchor">
      <button type="button" className="icon-btn" aria-label="Pick warna tema" aria-haspopup="dialog"
        aria-expanded={open} data-testid="theme-color-button" onClick={() => setOpen(!open)}>
        <Palette size={20} aria-hidden />
        <span className="theme-dot" style={{ background: readablePrimary(color) }} aria-hidden />
      </button>
      {open && (
        <>
          <span className="menu-scrim" onMouseDown={() => setOpen(false)} />
          <div className="menu right theme-color-menu" role="dialog" aria-label="Pick warna tema">
            <ThemeColorPanel compact />
          </div>
        </>
      )}
    </span>
  );
}
