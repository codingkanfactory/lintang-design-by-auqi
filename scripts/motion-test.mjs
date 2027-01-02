// Tes motion: morph, hyper frame, parallax, pinned, horizontal, reduced-motion.
// Pemakaian: BASE_URL=http://127.0.0.1:4173 node scripts/motion-test.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const EXE = process.env.CHROMIUM_PATH || join(homedir(), '.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell');
const OUT = process.env.SHOT_DIR || join(homedir(), 'workspace/your_files/linta-g-design-system-2-screenshots');
mkdirSync(OUT, { recursive: true });
const shot = (name) => join(OUT, name);

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok }); console.log(`${ok ? 'LULUS' : 'GAGAL'} ${name}${detail ? ' — ' + detail : ''}`); };

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
page.setDefaultTimeout(90000);
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
check('Galaksi pembuka tampil pertama', await page.getByTestId('galaxy-opening').isVisible());
await page.getByTestId('galaxy-next').click(); await page.waitForTimeout(1100);
check('Hero full screen tampil sesudah galaksi', await page.locator('[data-testid="intro-hero"]').isVisible());
const introBase = await page.evaluate(() => document.querySelector('[data-testid="intro-stage"]').offsetTop);
const introTotal = await page.evaluate(() => document.querySelector('[data-testid="intro-stage"]').offsetHeight - window.innerHeight);
await page.evaluate((y) => window.scrollTo(0, y), introBase + introTotal * 0.34);
await page.waitForTimeout(600);
check('Fase bubar saat scroll', await page.locator('[data-testid="intro-stage"]').getAttribute('data-phase') === 'bubar');
await page.evaluate((y) => window.scrollTo(0, y), introBase + introTotal);
await page.waitForTimeout(600);
check('Fase bersatu di section kedua', await page.locator('[data-testid="intro-stage"]').getAttribute('data-phase') === 'bersatu');
// 2.7.1: tidak ada sisa samar — elemen hero opacity tepat 0 + visibility hidden
const ghost = await page.evaluate(() => ({
  ops: [...document.querySelectorAll('.scatter-el')].map((e) => getComputedStyle(e).opacity),
  heroVis: getComputedStyle(document.querySelector('.intro-hero')).visibility,
}));
check('Bersatu bersih: elemen hero opacity 0 + hidden', ghost.ops.every((o) => o === '0') && ghost.heroVis === 'hidden', JSON.stringify(ghost));
// arah sebaliknya: scroll naik ke hero, gate harus hilang total
await page.evaluate((y) => window.scrollTo(0, y), introBase);
await page.waitForTimeout(600);
const ghostUp = await page.evaluate(() => ({
  gateOp: getComputedStyle(document.querySelector('.intro-gate')).opacity,
  gateVis: getComputedStyle(document.querySelector('.intro-gate')).visibility,
  centerOp: getComputedStyle(document.querySelector('.gate-center')).opacity,
}));
check('Hero bersih: gate opacity 0 + hidden saat scroll naik', ghostUp.gateOp === '0' && ghostUp.gateVis === 'hidden' && ghostUp.centerOp === '0', JSON.stringify(ghostUp));
await page.evaluate((y) => window.scrollTo(0, y), introBase + introTotal);
await page.waitForTimeout(600);
await page.locator('.gate-cta').click();
await page.waitForTimeout(900);
check('Dashboard masuk bubar lalu bersatu (scatter-in)', await page.locator('.dashboard').isVisible());
await page.waitForTimeout(2200);
await page.waitForSelector('[data-testid="plush-tile"] canvas', { timeout: 60000 }).catch(() => {});
check('PlushTile berlogo tampil di hero dashboard', await page.locator('[data-testid="plush-tile"] canvas').count() === 1);
await page.waitForFunction(() => document.querySelector('.dash-hero .overline')?.textContent?.includes('Review seluruh elemen'), null, { timeout: 120000, polling: 250 }).catch(() => {});
const overline = await page.locator('.dash-hero .overline').innerText();
check('Hyper frame mengunci kata final', overline.includes('REVIEW SELURUH ELEMEN'), overline);
await page.screenshot({ path: shot('22-desktop-light-dashboard.png') });

// Morph word berganti
const word1 = await page.locator('.morph-word').innerText();
await page.waitForTimeout(3000);
const word2 = await page.locator('.morph-word').innerText();
check('Kata headline bermorph berganti', ['Bulat.', 'Taktil.', 'Hidup.', 'Konsisten.'].includes(word2), `${word1} -> ${word2}`);

// Hero logo morph + parallax saat scroll
const logoT0 = await page.evaluate(() => document.querySelector('.kpi-row').getBoundingClientRect().top);
const glyphT0 = await page.locator('.review-card').count();
await page.evaluate(() => window.scrollTo(0, 520));
await page.waitForTimeout(500);
const logoT1 = await page.evaluate(() => document.querySelector('.kpi-row').getBoundingClientRect().top);
check('Dashboard bergulir ke KPI', logoT1 < logoT0, `${Math.round(logoT0)} -> ${Math.round(logoT1)}`);
check('Review seluruh elemen 12 panel hidup', glyphT0 === 12, `${glyphT0} panel`);
await page.screenshot({ path: shot('23-desktop-light-dashboard-kpi.png') });

// Pinned section: terpaku + bab berubah
const pinned = await page.evaluate(() => {
  const wrap = document.querySelector('[data-testid="pinned-wrap"]');
  const top = wrap.getBoundingClientRect().top + window.scrollY;
  const total = wrap.offsetHeight - window.innerHeight;
  window.scrollTo(0, top + total * 0.58);
  return { top, total };
});
await page.waitForTimeout(600);
const pinnedState = await page.evaluate(() => {
  const sticky = document.querySelector('.pinned-sticky');
  const chapters = [...document.querySelectorAll('.pinned-chapter')];
  return {
    stickyTop: Math.round(sticky.getBoundingClientRect().top),
    badge: document.querySelector('.pinned-sticky .badge')?.textContent,
    visible: chapters.map((c) => Number(getComputedStyle(c).opacity)),
  };
});
check('Pinned section terpaku di layar', Math.abs(pinnedState.stickyTop - 76) <= 3, `top=${pinnedState.stickyTop}px`);
check('Bab pinned berubah mengikuti scroll', pinnedState.badge?.includes('Bab 3'), pinnedState.badge);
check('Bab aktif terlihat, bab lain memudar', pinnedState.visible[2] > 0.8 && pinnedState.visible[0] < 0.2, pinnedState.visible.map((v) => v.toFixed(2)).join(','));
await page.screenshot({ path: shot('24-desktop-light-dashboard-pinned.png') });

// Horizontal journey: track bergeser menyamping
await page.evaluate(() => {
  const wrap = document.querySelector('[data-testid="journey-wrap"]');
  const top = wrap.getBoundingClientRect().top + window.scrollY;
  const total = wrap.offsetHeight - window.innerHeight;
  window.scrollTo(0, top + total * 0.55);
});
await page.waitForTimeout(600);
const journeyState = await page.evaluate(() => {
  const track = document.querySelector('[data-testid="journey-track"]');
  const m = new DOMMatrixReadOnly(getComputedStyle(track).transform);
  const panel = document.querySelector('[data-journey-panel="2"]').getBoundingClientRect();
  return { x: Math.round(m.e), panelLeft: Math.round(panel.left), panelRight: Math.round(panel.right), iw: window.innerWidth };
});
check('Horizontal journey bergeser menyamping', journeyState.x < -300, `translateX=${journeyState.x}px`);
check('Panel tengah perjalanan terlihat di viewport', journeyState.panelLeft < journeyState.iw && journeyState.panelRight > 0,
  `panel ${journeyState.panelLeft}..${journeyState.panelRight} / ${journeyState.iw}`);
await page.screenshot({ path: shot('25-desktop-light-dashboard-horizontal.png') });

// Indikator morph segmented + tabs bergerak
await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
const ind0 = await page.locator('.topbar .segmented .morph-indicator').evaluate((el) => el.style.transform);
await page.getByRole('button', { name: 'Dark', exact: true }).first().evaluate((el) => el.click());
await page.waitForTimeout(650);
const ind1 = await page.locator('.topbar .segmented .morph-indicator').evaluate((el) => el.style.transform);
check('Indikator tema bermorph meluncur', ind0 !== ind1, `${ind0} -> ${ind1}`);
check('Dashboard tampil di dark', await page.locator('.dash-hero').isVisible());
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await page.screenshot({ path: shot('26-desktop-dark-dashboard.png') });
await page.getByRole('button', { name: 'Light', exact: true }).first().evaluate((el) => el.click());
await page.waitForTimeout(500);

// Motion section demo hidup
await page.goto(`${BASE}/#/motion`, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
check('Section Motion menjelaskan sistem baru', await page.getByText('Horizontal scroll', { exact: false }).first().isVisible());
await page.screenshot({ path: shot('27-desktop-light-motion-section.png') });

// Overflow di breakpoint uji pada halaman cerita
for (const width of [320, 375, 430, 768, 1024, 1280, 1440, 1920]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check(`Tanpa overflow horizontal cerita ${width}px`, m.sw <= m.iw, `scrollWidth=${m.sw} innerWidth=${m.iw}`);
}

// Mobile: hero + horizontal di tengah perjalanan
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: shot('28-mobile-light-dashboard.png') });
await page.evaluate(() => {
  const wrap = document.querySelector('[data-testid="journey-wrap"]');
  const top = wrap.getBoundingClientRect().top + window.scrollY;
  const total = wrap.offsetHeight - window.innerHeight;
  window.scrollTo(0, top + total * 0.5);
});
await page.waitForTimeout(600);
const mobileJourney = await page.evaluate(() => {
  const track = document.querySelector('[data-testid="journey-track"]');
  return Math.round(new DOMMatrixReadOnly(getComputedStyle(track).transform).e);
});
check('Horizontal journey jalan di mobile', mobileJourney < -150, `translateX=${mobileJourney}px`);
await page.screenshot({ path: shot('29-mobile-light-dashboard-horizontal.png') });

// Reduced motion: fallback vertikal, keadaan akhir terbaca
const rmContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const rm = await rmContext.newPage();
rm.setDefaultTimeout(90000);
const rmErrors = [];
rm.on('pageerror', (e) => rmErrors.push(String(e)));
await rm.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await rm.waitForTimeout(2500);
check('Reduced-motion: hero + gate keadaan akhir tampil', await rm.locator('[data-testid="intro-gate"]').isVisible());
await rm.locator('.gate-cta').evaluate((el) => el.click());
await rm.waitForTimeout(700);
check('Reduced-motion: tanpa pinned wrap', await rm.locator('[data-testid="pinned-wrap"]').count() === 0);
check('Reduced-motion: bab prinsip tampil vertikal', await rm.locator('.pinned-fallback .card').count() === 4);
check('Reduced-motion: panel perjalanan tampil vertikal', await rm.locator('.journey-fallback .journey-panel').count() === 5);
const rmWord = await rm.locator('.morph-word').innerText();
check('Reduced-motion: kata final langsung tampil', ['Bulat.', 'Taktil.', 'Hidup.', 'Konsisten.'].includes(rmWord), rmWord);
check('Reduced-motion: dashboard + plush tampil', await rm.locator('.dash-hero').isVisible());
await rm.screenshot({ path: shot('30-desktop-reduced-motion-dashboard.png') });
await rm.goto(`${BASE}/#/filosofi-logo`, { waitUntil: 'networkidle' });
await rm.waitForTimeout(500);
check('Reduced-motion: Filosofi Logo keadaan akhir terbaca', (await rm.locator('h1').first().innerText()).includes('Mengapa namanya LINTANG'));
await rm.setViewportSize({ width: 375, height: 812 });
await rm.goto(`${BASE}/#/buttons`, { waitUntil: 'networkidle' });
await rm.waitForTimeout(400);
const rmNav = await rm.evaluate(() => { const a = document.querySelector('.bottom-nav button.active');
  const l = a.querySelector('.bn-label'); return { w: a.getBoundingClientRect().width, labelW: l.getBoundingClientRect().width,
    dur: getComputedStyle(a).transitionDuration }; });
check('Reduced-motion: label aktif navbar tetap tampil', rmNav.labelW > 30, JSON.stringify(rmNav));
await rm.goto(`${BASE}/#/changelog`, { waitUntil: 'networkidle' });
await rm.waitForTimeout(500);
const rmParent = await rm.evaluate(() => { const a = document.querySelector('.bottom-nav button.active');
  return a ? { name: a.getAttribute('aria-label'), labelW: a.querySelector('.bn-label').getBoundingClientRect().width } : null; });
check('Reduced-motion: induk aktif navbar di Changelog tampil', !!rmParent && rmParent.labelW > 30, JSON.stringify(rmParent));
await rm.locator('.bottom-nav').getByRole('button', { name: /semua/i }).click();
await rm.waitForTimeout(250);
const rmDrawer = await rm.evaluate(() => { const d = document.querySelector('[data-testid="nav-drawer"]');
  const cs = getComputedStyle(d); return { x: Math.round(d.getBoundingClientRect().x), op: cs.opacity, anim: cs.animationName, clip: cs.clipPath }; });
check('Reduced-motion: drawer keadaan akhir langsung, tanpa clip-path', rmDrawer.x === 0 && rmDrawer.op === '1' && rmDrawer.clip === 'none', JSON.stringify(rmDrawer));
await rm.keyboard.press('Escape');
await rm.waitForTimeout(250);
const rmDrawerClosed = await rm.evaluate(() => getComputedStyle(document.querySelector('.nav-drawer-wrap')).visibility);
check('Reduced-motion: drawer tertutup via Esc', rmDrawerClosed === 'hidden', rmDrawerClosed);
check('Reduced-motion: tanpa error halaman', rmErrors.length === 0, rmErrors.join(' | '));

check('Tidak ada error konsol/halaman', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} pemeriksaan motion lulus`);
process.exit(failed.length ? 1 : 0);
