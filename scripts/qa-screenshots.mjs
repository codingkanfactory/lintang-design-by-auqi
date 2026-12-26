// Screenshot QA final: desktop/tablet/mobile x light/dark + section kunci.
// Pemakaian: BASE_URL=http://127.0.0.1:4173 node scripts/qa-screenshots.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const EXE = process.env.CHROMIUM_PATH || join(homedir(), '.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell');
const OUT = join(homedir(), 'workspace/your_files/linta-g-design-system-2-screenshots');
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const errors = [];
async function shot(name, width, height, theme, hash = '#/overview', scrollY = 0) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(name + ': ' + e));
  await page.addInitScript((t) => localStorage.setItem('lintag-theme', t), theme);
  await page.goto(BASE + '/' + hash, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  if (scrollY) { await page.evaluate((y) => window.scrollTo(0, y), scrollY); await page.waitForTimeout(500); }
  const ow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.screenshot({ path: join(OUT, name + '.png') });
  console.log(name, 'overflowX=' + ow);
  await ctx.close();
}
await shot('01-desktop-light-overview', 1440, 950, 'light');
await shot('02-desktop-dark-overview', 1440, 950, 'dark');
await shot('03-tablet-light-overview', 768, 1024, 'light');
await shot('04-tablet-dark-overview', 768, 1024, 'dark');
await shot('05-mobile-light-overview', 390, 844, 'light');
await shot('06-mobile-dark-overview', 390, 844, 'dark');
await shot('07-desktop-light-buttons', 1440, 950, 'light', '#/buttons');
await shot('08-desktop-dark-forms', 1440, 950, 'dark', '#/forms');
await shot('09-desktop-light-icon-library', 1440, 950, 'light', '#/icon-library');
await shot('10-desktop-dark-data-display', 1440, 950, 'dark', '#/data-display');
await shot('11-desktop-light-playground', 1440, 950, 'light', '#/playground');
await shot('12-mobile-light-forms', 390, 844, 'light', '#/forms');
console.log('pageerrors:', errors.length ? errors : 'tidak ada');
await browser.close();
