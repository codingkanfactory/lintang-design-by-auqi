// Menghitung rasio kontras WCAG pasangan token utama dari src/tokens.css.
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/tokens.css', import.meta.url), 'utf8');
function block(selector) {
  const i = css.indexOf(selector); const open = css.indexOf('{', i); const close = css.indexOf('}', open);
  const vars = {};
  for (const m of css.slice(open, close).matchAll(/(--color-[\w-]+)\s*:\s*(#[0-9A-Fa-f]{6})/g)) vars[m[1]] = m[2];
  return vars;
}
const light = block('[data-theme="light"]');
const dark = block('[data-theme="dark"]');
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  ['--color-foreground', '--color-background', 'Teks utama / latar', 4.5],
  ['--color-foreground', '--color-surface', 'Teks utama / permukaan', 4.5],
  ['--color-foreground-secondary', '--color-background', 'Teks sekunder / latar', 4.5],
  ['--color-foreground-secondary', '--color-surface', 'Teks sekunder / permukaan', 4.5],
  ['--color-foreground-muted', '--color-background', 'Teks redam / latar', 4.5],
  ['--color-foreground-muted', '--color-surface', 'Teks redam / permukaan', 4.5],
  ['--color-primary', '--color-background', 'Primary (teks/tautan) / latar', 4.5],
  ['--color-primary', '--color-surface', 'Primary (teks/tautan) / permukaan', 4.5],
  ['--color-primary-foreground', '--color-primary', 'Teks tombol primary', 4.5],
  ['--color-primary-foreground', '--color-primary-hover', 'Teks tombol primary (hover)', 4.5],
  ['--color-secondary-foreground', '--color-secondary', 'Teks tombol secondary', 4.5],
  ['--color-accent-foreground', '--color-accent', 'Teks di atas accent', 4.5],
  ['--color-accent-strong', '--color-background', 'Accent-strong / latar', 4.5],
  ['--color-success', '--color-success-bg', 'Sukses / latarnya', 4.5],
  ['--color-warning', '--color-warning-bg', 'Peringatan / latarnya', 4.5],
  ['--color-error', '--color-error-bg', 'Error / latarnya', 4.5],
  ['--color-info', '--color-info-bg', 'Info / latarnya', 4.5],
  ['--color-focus-ring', '--color-background', 'Cincin fokus / latar (UI)', 3],
  ['--color-border-strong', '--color-surface', 'Border tegas / permukaan (UI)', 3],
];
let fail = 0;
for (const [theme, vars] of [['LIGHT', light], ['DARK', dark]]) {
  console.log(`\n=== ${theme} ===`);
  for (const [fg, bg, label, min] of pairs) {
    const r = ratio(vars[fg], vars[bg]); const ok = r >= min; if (!ok) fail++;
    console.log(`${ok ? 'LULUS' : 'GAGAL'} ${r.toFixed(2)}:1 (min ${min}) ${label} [${fg} ${vars[fg]} / ${bg} ${vars[bg]}]`);
  }
}
console.log(fail ? `\n${fail} pasangan GAGAL` : '\nSemua pasangan LULUS');
process.exit(fail ? 1 : 0);
