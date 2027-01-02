// Smoke test runtime: jalankan terhadap server preview/dev yang sudah hidup.
// Pemakaian: BASE_URL=http://127.0.0.1:4173 node scripts/smoke.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const EXE = process.env.CHROMIUM_PATH || join(homedir(), '.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell');
mkdirSync(new URL('../screenshots', import.meta.url), { recursive: true });
const shot = (name) => fileURLToPath(new URL(`../screenshots/${name}`, import.meta.url));
const PUB = join(homedir(), 'workspace/your_files/linta-g-design-system-2-screenshots');
mkdirSync(PUB, { recursive: true });
const pubShot = (name) => join(PUB, name);

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'LULUS' : 'GAGAL'} ${name}${detail ? ' — ' + detail : ''}`); };

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
page.setDefaultTimeout(90000);
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(BASE, { waitUntil: 'networkidle' });
check('Halaman termuat, judul benar', (await page.title()) === 'LINTANG Design System 2.7.6', await page.title());
await page.waitForTimeout(3000);
check('Galaksi pembuka sudah dihapus, hero langsung pertama', await page.getByTestId('galaxy-opening').count() === 0 && !(await page.locator('body').innerText()).includes('Galaksi desainmu') && await page.evaluate(() => Math.abs(document.querySelector('[data-testid="intro-stage"]').getBoundingClientRect().top) < 80));
await page.screenshot({ path: pubShot('78-desktop-light-hero-pertama-276.png') });
check('Section pertama full screen hero-90 tampil', await page.locator('[data-testid="intro-hero"]').isVisible());
check('Hero tanpa teks contoh Vanta', !(await page.locator('body').innerText()).includes('Vanta Robotics'));
check('Kubus hero-90 ter-render (canvas)', await page.locator('[data-testid="intro-hero"] canvas').count() >= 1);
await page.screenshot({ path: pubShot('42-desktop-light-hero-fullscreen.png') });
// Hamburger morph di hero
await page.getByTestId('intro-hamburger').click();
await page.waitForTimeout(650);
check('Hamburger morph membuka menu', await page.getByTestId('intro-menu').isVisible()
  && await page.getByTestId('intro-hamburger').getAttribute('aria-expanded') === 'true');
await page.screenshot({ path: pubShot('45-desktop-light-hamburger-morph.png') });
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('Menu hamburger tertutup via Esc', await page.getByTestId('intro-menu').count() === 0);
// Scroll: bubar -> bersatu terukur
const introBase = await page.evaluate(() => document.querySelector('[data-testid="intro-stage"]').offsetTop);
const introTotal = await page.evaluate(() => document.querySelector('[data-testid="intro-stage"]').offsetHeight - window.innerHeight);
const missionX = () => page.evaluate(() => {
  const el = document.querySelector('.vt-mission');
  return Math.round(new DOMMatrixReadOnly(getComputedStyle(el).transform).e);
});
const chipX = () => page.evaluate(() => {
  const el = document.querySelector('.gate-chip');
  return Math.round(new DOMMatrixReadOnly(getComputedStyle(el).transform).e);
});
const mx0 = await missionX();
await page.evaluate((y) => window.scrollTo(0, y), introBase + introTotal * 0.34);
await page.waitForTimeout(700);
const mx1 = await missionX();
check('Scroll membubarkan elemen hero', mx1 < mx0 - 100, `mission x ${mx0} -> ${mx1}`);
check('Fase bubar terbaca', await page.locator('[data-testid="intro-stage"]').getAttribute('data-phase') === 'bubar');
await page.screenshot({ path: pubShot('68-desktop-light-bubar-berjangkar-274.png') });
const anchorOp = await page.evaluate(() => +getComputedStyle(document.querySelector('[data-testid="intro-anchor"]')).opacity);
check('Fase bubar tengah berjangkar visual (pill logo+petunjuk)', anchorOp > 0.4, `opacity ${anchorOp}`);
const cx1 = await chipX();
await page.evaluate((y) => window.scrollTo(0, y), introBase + introTotal);
await page.waitForTimeout(700);
const cx2 = await chipX();
check('Elemen section kedua bersatu kembali', Math.abs(cx2) < Math.abs(cx1) - 50, `chip x ${cx1} -> ${cx2}`);
check('Tombol Buka Desain tampil di section kedua', await page.locator('.gate-cta').isVisible());
await page.screenshot({ path: pubShot('44-desktop-light-bersatu-buka-desain.png') });
await page.locator('.gate-cta').click();
await page.waitForTimeout(900);
if (await page.locator('[data-testid="intro-stage"]').count()) {
  // klik nyata kadang mendarat di glitch char tombol; klik DOM sebagai cadangan
  await page.locator('.gate-cta').evaluate((el) => el.click());
  await page.waitForTimeout(900);
}
const h1 = await page.locator('h1').first().innerText();
check('H1 teks brand LINTANG', h1.includes('LINTANG Design System'), h1);
check('Buka Desain menuju dashboard', await page.locator('.dash-hero').isVisible());
await page.waitForTimeout(2500);
check('PlushTile berlogo ter-render (canvas)', await page.locator('[data-testid="plush-tile"] canvas').count() === 1);
check('Review seluruh elemen 12 panel', await page.locator('.review-card').count() === 12, `${await page.locator('.review-card').count()} panel`);
await page.getByTestId('review-semua').evaluate((el) => el.scrollIntoView());
await page.waitForTimeout(700);
await page.getByTestId('review-semua').evaluate((el) => el.click());
await page.waitForTimeout(500);
check('Tombol Review Semua ke dokumentasi lengkap', (await page.locator('h1').first().innerText()) === 'Fondasi');
await page.goto(BASE + '/#/overview', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.screenshot({ path: shot('desktop-light-overview.png') });

// 2.7.6 pick warna tema: preset, hex terang disesuaikan, persisten, dark, reset
await page.getByTestId('theme-color-button').click(); await page.waitForTimeout(350);
check('Panel pick warna terbuka dari topbar', await page.getByTestId('theme-color-panel').isVisible());
await page.getByRole('radio', { name: /Zamrud/ }).click(); await page.waitForTimeout(300);
const prim1 = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--user-primary').trim());
check('Preset mengubah token primary sistem', prim1.toUpperCase() === '#0B7A5C', prim1);
await page.screenshot({ path: pubShot('79-desktop-light-pick-warna-zamrud-276.png') });
await page.getByTestId('theme-color-hex').fill('#FACC15'); await page.waitForTimeout(300);
const bright = await page.evaluate(() => {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--user-primary').trim();
  const n = parseInt(v.slice(1), 16), rgb = [n >> 16 & 255, n >> 8 & 255, n & 255];
  const lum = rgb.map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; })
    .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  return { v, ratio: 1.05 / (lum + 0.05) };
});
check('Hex terang digelapkan sampai teks putih AA', bright.ratio >= 4.5, JSON.stringify(bright));
await page.keyboard.press('Escape'); await page.waitForTimeout(200);
await page.getByRole('button', { name: 'Dark', exact: true }).first().click(); await page.waitForTimeout(450);
const darkPrim = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim());
check('Dark mode primary mengikuti warna pilihan', darkPrim.length > 0 && !darkPrim.includes('35, 65, 196'), darkPrim);
await page.screenshot({ path: pubShot('80-desktop-dark-tema-kuning-276.png') });
await page.goto(BASE + '/#/colors', { waitUntil: 'networkidle' }); await page.waitForTimeout(600);
await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(800);
const persisted = await page.evaluate(() => localStorage.getItem('lintag-theme-color'));
check('Warna tema persisten sesudah reload', persisted === '#FACC15', String(persisted));
await page.getByTestId('theme-color-reset').first().click(); await page.waitForTimeout(300);
const afterReset = await page.evaluate(() => ({ saved: localStorage.getItem('lintag-theme-color'), v: getComputedStyle(document.documentElement).getPropertyValue('--user-primary').trim() }));
check('Reset kembali biru LINTANG bawaan', afterReset.saved === null && afterReset.v === '', JSON.stringify(afterReset));
await page.getByRole('button', { name: 'Light', exact: true }).first().click(); await page.waitForTimeout(350);
await page.locator('.sidebar').getByRole('button', { name: 'Dashboard' }).click(); await page.waitForTimeout(700);

// Halaman Filosofi Logo: dari dashboard, logo light/dark, anatomi, array, sidebar
check('Hitungan 30 section konsisten di dashboard', await page.getByText('30 section dokumentasi').first().isVisible());
await page.getByTestId('ke-filosofi-logo').click();
await page.waitForTimeout(700);
check('Tombol dashboard membuka Filosofi Logo', await page.getByTestId('filosofi-page').isVisible());
check('H1 Mengapa namanya LINTANG', (await page.locator('h1').first().innerText()).includes('Mengapa namanya LINTANG'));
check('Logo besar tampil di hero filosofi', await page.locator('.philo-hero-logo .brand-logo').isVisible());
check('Logo varian light tampil', await page.locator('.theme-pane[data-theme="light"] .only-light-logo').first().isVisible());
check('Logo varian dark tampil', await page.locator('.theme-pane[data-theme="dark"] .only-dark-logo').first().isVisible());
check('Tiga makna bintang tampil', await page.locator('.philo-meaning').count() === 3, `${await page.locator('.philo-meaning').count()} kartu`);
const anatomi = await page.locator('.philo-anatomy').innerText();
check('Anatomi konsep dua backslash tampil', anatomi.includes('[\\\\]'), anatomi.replace(/\n/g, ' | ').slice(0, 90));
check('Tiga kartu array index tampil', await page.locator('.philo-array').count() === 3);
await page.screenshot({ path: pubShot('37-desktop-light-filosofi-logo.png') });
await page.locator('.philo-anatomy').evaluate((el) => el.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(650);
await page.screenshot({ path: pubShot('38-desktop-light-filosofi-anatomi-array.png') });
await page.getByRole('button', { name: /Lihat motion/ }).click();
await page.waitForTimeout(500);
check('Tautan array deploy membuka Motion', (await page.locator('h1').first().innerText()) === 'Motion');
await page.locator('.sidebar').getByRole('button', { name: 'Filosofi Logo' }).click();
await page.waitForTimeout(600);
check('Sidebar membuka Filosofi Logo', await page.getByTestId('filosofi-page').isVisible());
check('Positioning satu array terpadu tampil', await page.getByText('Satu array terpadu. Tanpa terjemahan ulang.').isVisible());
await page.locator('.philo-positioning').evaluate((el) => el.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(650);
await page.screenshot({ path: pubShot('41-desktop-light-filosofi-array-positioning.png') });
await page.getByRole('button', { name: 'Dark', exact: true }).first().click();
await page.waitForTimeout(450);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(350);
check('Filosofi Logo tampil di dark', await page.locator('.philo-hero').isVisible());
await page.screenshot({ path: pubShot('39-desktop-dark-filosofi-logo.png') });
await page.getByRole('button', { name: 'Light', exact: true }).first().click();
await page.waitForTimeout(350);
await page.goto(BASE + '/#/overview', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

// Halaman About: hanya nama, produk, GitHub
await page.getByTestId('ke-about').click();
await page.waitForTimeout(600);
check('About: nama tampil', await page.getByRole('heading', { name: 'Muhammad Abdurrahman As-Syauqi' }).first().isVisible());
check('About: produk tampil', await page.getByText('LINTANG Design System — sistem desain bertema ROUND').isVisible());
check('About: tautan GitHub benar', await page.locator('a[href="https://github.com/codingkanfactory"]').isVisible());
const aboutText = await page.locator('main').innerText();
check('About: tanpa NIM/Instagram/kampus', !/607062630012|auqirahman|Telkom|D3IF/.test(aboutText));
await page.screenshot({ path: pubShot('53-desktop-light-about.png') });
await page.goto(BASE + '/#/overview', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

// Pusat notifikasi: badge, panel, filter, tandai dibaca, Esc + fokus kembali
const bell = page.getByRole('button', { name: /Notifikasi, 4 belum dibaca/ });
check('Badge lonceng menunjukkan 4 belum dibaca', await bell.isVisible());
await bell.click();
await page.waitForTimeout(450);
check('Panel pusat notifikasi terbuka', await page.getByRole('dialog', { name: 'Pusat notifikasi' }).isVisible());
check('Grup waktu Hari ini tampil', await page.getByText('Hari ini', { exact: false }).first().isVisible());
await page.getByRole('button', { name: /Belum dibaca/ }).first().click();
await page.waitForTimeout(250);
check('Filter belum dibaca menampilkan 4 baris', await page.locator('.notif-panel .notif-row').count() === 4, `${await page.locator('.notif-panel .notif-row').count()} baris`);
await page.locator('.notif-panel').getByRole('button', { name: /Tandai dibaca:/ }).first().click();
await page.waitForTimeout(300);
check('Tandai satu dibaca mengurangi badge jadi 3', await page.getByRole('button', { name: /Notifikasi, 3 belum dibaca/ }).isVisible());
await page.getByRole('button', { name: 'Tandai semua dibaca' }).click();
await page.waitForTimeout(300);
check('Tandai semua: badge hilang', await page.locator('.notif-badge').count() === 0);
check('Empty state semua sudah dibaca tampil', await page.locator('.notif-panel .notif-empty').getByText('Semua sudah dibaca').isVisible());
await page.screenshot({ path: shot('desktop-light-notifications-empty.png') });
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('Panel tertutup via Esc', await page.getByRole('dialog', { name: 'Pusat notifikasi' }).count() === 0);
const bellFocus = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') || '');
check('Fokus kembali ke lonceng', /Notifikasi/.test(bellFocus), `fokus: ${bellFocus}`);

// Sidebar toggle
const w0 = await page.locator('.sidebar').evaluate((el) => el.getBoundingClientRect().width);
await page.getByTestId('shell-hamburger').click();
await page.waitForTimeout(450);
const w1 = await page.locator('.sidebar').evaluate((el) => el.getBoundingClientRect().width);
check('Sidebar expand', w0 < 90 && w1 > 240, `${w0}px -> ${w1}px`);
const side274 = await page.evaluate(() => {
  const sb = document.querySelector('.sidebar'); const logo = sb.querySelector('.brand-logo');
  const txt = sb.querySelector('.side-logo-text'); const cs = getComputedStyle(sb);
  return { logoW: Math.round(logo.getBoundingClientRect().width),
    txtRight: Math.round(txt.getBoundingClientRect().right), sbRight: Math.round(sb.getBoundingClientRect().right),
    txtW: Math.round(txt.getBoundingClientRect().width), txtScrollW: txt.scrollWidth,
    sbw: cs.scrollbarWidth, sbc: cs.scrollbarColor };
});
check('Scrollbar sidebar tipis token (thin + warna)', side274.sbw === 'thin' && side274.sbc !== 'auto', JSON.stringify(side274));
check('Teks versi sidebar expanded utuh tidak terpotong', side274.txtRight <= side274.sbRight - 8 && side274.txtW >= side274.txtScrollW - 1, JSON.stringify(side274));
await page.screenshot({ path: pubShot('69-desktop-light-sidebar-expanded-274.png') });
await page.getByTestId('shell-hamburger').click();
await page.waitForTimeout(450);
const collapsedLogo = await page.evaluate(() => { const l = document.querySelector('.sidebar .brand-logo').getBoundingClientRect();
  return { w: Math.round(l.width), h: Math.round(l.height) }; });
check('Logo sidebar collapsed utuh terbaca (>=26px lebar)', collapsedLogo.w >= 26 && collapsedLogo.h >= 100, JSON.stringify(collapsedLogo));
await page.screenshot({ path: pubShot('70-desktop-light-sidebar-collapsed-274.png') });
const center275 = await page.evaluate(() => {
  const sb = document.querySelector('.sidebar'); const sr = sb.getBoundingClientRect();
  const ds = [...sb.querySelectorAll('.nav-item')].map((el) => { const r = el.getBoundingClientRect(); const i = el.querySelector('svg').getBoundingClientRect();
    return Math.abs((i.x + i.width / 2) - (r.x + r.width / 2)); });
  const logo = sb.querySelector('.brand-logo').getBoundingClientRect();
  return { maxIconD: +Math.max(...ds).toFixed(2), logoD: +Math.abs((logo.x + logo.width / 2) - (sr.x + sr.width / 2)).toFixed(2) };
});
check('Ikon sidebar collapsed center terukur (<=1px)', center275.maxIconD <= 1 && center275.logoD <= 1, JSON.stringify(center275));
await page.screenshot({ path: pubShot('74-desktop-light-sidebar-collapsed-center-275.png') });

// Tema dark + persistensi
await page.getByRole('button', { name: 'Dark', exact: true }).first().click();
await page.waitForTimeout(350);
check('Tema dark aktif', await page.evaluate(() => document.documentElement.dataset.theme) === 'dark');
check('Dashboard dark tampil', await page.locator('.dash-hero').isVisible());
await page.screenshot({ path: shot('desktop-dark-overview.png') });
await page.reload({ waitUntil: 'networkidle' });
check('Tema persisten setelah reload', await page.evaluate(() => document.documentElement.dataset.theme) === 'dark');
await page.waitForTimeout(2500);
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await page.waitForTimeout(600);
await page.locator('.gate-cta').click();
await page.waitForTimeout(700);
await page.getByRole('button', { name: 'Light', exact: true }).first().click();
await page.waitForTimeout(300);

// Command palette
await page.keyboard.press('Control+k');
await page.waitForTimeout(300);
check('Command palette terbuka (Ctrl+K)', await page.getByRole('dialog', { name: 'Command palette' }).isVisible());
await page.getByLabel('Cari section').fill('buttons');
await page.waitForTimeout(200);
await page.keyboard.press('Enter');
await page.waitForTimeout(400);
check('Command palette navigasi ke Buttons', (await page.locator('h1').first().innerText()) === 'Buttons');
await page.screenshot({ path: shot('desktop-light-buttons.png') });

// Dropdown (overlays) + modal + Esc + fokus kembali
await page.goto(`${BASE}/#/overlays`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Dropdown' }).click();
await page.waitForTimeout(250);
check('Dropdown terbuka', await page.getByRole('menuitem', { name: /Edit/ }).isVisible());
await page.keyboard.press('Escape');
await page.getByRole('button', { name: 'Modal', exact: true }).click();
await page.waitForTimeout(400);
check('Modal terbuka', await page.getByRole('dialog', { name: /Modal contoh/ }).isVisible());
await page.screenshot({ path: shot('desktop-light-modal.png') });
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
check('Modal tertutup via Esc', await page.getByRole('dialog', { name: /Modal contoh/ }).count() === 0);
const focusBack = await page.evaluate(() => document.activeElement?.textContent?.trim());
check('Fokus kembali ke pemicu modal', focusBack === 'Modal', `fokus: ${focusBack}`);

// Validasi form
await page.goto(`${BASE}/#/forms`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Kirim formulir' }).click();
await page.waitForTimeout(350);
check('Validasi form menampilkan error', await page.getByText('Nama minimal 3 karakter.').isVisible());
await page.screenshot({ path: shot('desktop-light-forms.png') });
await page.getByLabel('Nama lengkap').fill('Muhammad Abdurrahman');
await page.getByLabel('Email', { exact: true }).fill('muhammad@contoh.id');
await page.getByLabel(/Saya setuju/).check();
await page.getByRole('button', { name: 'Kirim formulir' }).click();
await page.waitForTimeout(350);
check('Form valid terkirim (toast sukses)', await page.getByText(/Formulir terkirim/).isVisible());

// Icon library: muat katalog, cari, hitung
await page.goto(`${BASE}/#/icon-library`, { waitUntil: 'networkidle' });
await page.waitForSelector('.icon-cell', { timeout: 20000 });
const cellCount = await page.locator('.icon-cell').count();
check('Katalog ikon render halaman pertama', cellCount === 120, `${cellCount} sel`);
check('Hitungan katalog 1.512 tampil', await page.getByText('1.512').first().isVisible());
check('Standar ikon UI bold: katalog default weight bold', await page.locator('.segmented[aria-label="Weight ikon"] button[aria-pressed="true"]').innerText() === 'bold');
await page.getByLabel('Cari ikon').fill('house');
await page.waitForTimeout(400);
const houseCount = await page.locator('.icon-cell').count();
check('Pencarian ikon "house" menyaring', houseCount > 0 && houseCount < 120, `${houseCount} hasil`);
await page.locator('.icon-cell').first().click();
await page.waitForTimeout(250);
check('Detail ikon + salin import tampil', await page.getByRole('button', { name: 'Salin import' }).isVisible());
await page.screenshot({ path: shot('desktop-light-icon-library.png') });

// Toast bertumpuk + banner + pusat notifikasi demo (kosongkan + urungkan)
await page.goto(`${BASE}/#/feedback`, { waitUntil: 'networkidle' });
for (const label of ['Toast sukses', 'Toast info', 'Toast peringatan', 'Toast error']) {
  await page.getByRole('button', { name: label }).click();
  await page.waitForTimeout(180);
}
check('Toast bertumpuk maksimal 3', await page.locator('.toast').count() === 3, `${await page.locator('.toast').count()} toast`);
check('Toast error tampil dengan label Gagal', await page.locator('.toast-error').getByText(/Gagal menyimpan/).isVisible());
await page.screenshot({ path: shot('desktop-light-toasts.png') });
await page.locator('.toast').first().getByRole('button', { name: /Tutup toast/ }).click();
await page.waitForTimeout(450);
check('Toast bisa ditutup manual', await page.locator('.toast').count() === 2);
await page.goto(`${BASE}/#/layout-patterns`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Kosongkan' }).click();
await page.waitForTimeout(400);
check('Empty state tidak ada notifikasi tampil', await page.getByText('Tidak ada notifikasi').first().isVisible());
await page.getByRole('button', { name: 'Urungkan' }).first().click();
await page.waitForTimeout(400);
check('Urungkan memulihkan notifikasi contoh', await page.locator('.notif-row').count() > 0, `${await page.locator('.notif-row').count()} baris`);

// Overflow di berbagai lebar (overview + forms + icon library)
for (const width of [320, 375, 430, 768, 1024, 1280, 1440, 1920]) {
  await page.setViewportSize({ width, height: 900 });
  for (const route of ['overview', 'forms', 'buttons', 'filosofi-logo', 'about']) {
    await page.goto(`${BASE}/#/${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    check(`Tanpa overflow horizontal ${width}px #/${route}`, m.sw <= m.iw, `scrollWidth=${m.sw} innerWidth=${m.iw}`);
  }
}

// Mobile: bottom nav + drawer + screenshot
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await page.waitForTimeout(350);
check('Bottom navigation mobile tampil', await page.locator('.bottom-nav').isVisible());
const bnCenter = await page.evaluate(() => [...document.querySelectorAll('.bottom-nav button:not(.active)')].filter((el) => el.querySelector('svg')).map((el) => {
  const r = el.getBoundingClientRect(); const i = el.querySelector('svg').getBoundingClientRect();
  return +Math.abs((i.x + i.width / 2) - (r.x + r.width / 2)).toFixed(2); }));
check('Ikon bottom nav tidak aktif center terukur (<=1px)', bnCenter.length > 0 && Math.max(...bnCenter) <= 1, JSON.stringify(bnCenter));
// Navbar morph: aktif ikon+label sebaris dan lebih lebar, lain ikon saja
const navState = () => page.evaluate(() => [...document.querySelectorAll('.bottom-nav button')].map((x) => {
  const r = x.getBoundingClientRect(); const l = x.querySelector('.bn-label'); const lr = l.getBoundingClientRect();
  const icon = x.querySelector('.bn-icon').getBoundingClientRect();
  return { name: x.getAttribute('aria-label'), w: r.width, h: r.height, labelW: lr.width, labelScroll: l.scrollWidth,
    inline: Math.abs((icon.top + icon.height / 2) - (lr.top + lr.height / 2)) < 4, current: x.getAttribute('aria-current') };
}));
let ns = await navState();
const act = ns.find((n) => n.current === 'page'); const inact = ns.filter((n) => n.current !== 'page');
check('Navbar morph: aktif lebih lebar + label sebaris', !!act && act.w > Math.max(...inact.map((n) => n.w)) + 30 && act.labelW > 30 && act.inline, JSON.stringify(ns.map((n) => [n.name, Math.round(n.w)])));
check('Navbar morph: tidak aktif ikon saja, target >=44x52', inact.every((n) => n.labelW === 0 && n.w >= 44 && n.h >= 52));
await page.locator('.bottom-nav').getByRole('button', { name: 'Playground' }).click();
await page.waitForTimeout(900);
ns = await navState();
const pg = ns.find((n) => n.name === 'Playground');
check('Navbar morph: klik memindahkan pill + label mengikuti', pg.current === 'page' && pg.labelW >= pg.labelScroll - 1, `label ${Math.round(pg.labelW)}/${pg.labelScroll}`);
await page.setViewportSize({ width: 320, height: 700 });
await page.waitForTimeout(700);
ns = await navState();
const pg320 = ns.find((n) => n.name === 'Playground');
check('Navbar morph 320px: label terpanjang muat, tanpa overflow', pg320.labelW >= pg320.labelScroll - 1 &&
  await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `label ${Math.round(pg320.labelW)}/${pg320.labelScroll}`);
await page.screenshot({ path: pubShot('55-mobile-320-navbar-morph-playground.png') });

// 2.7.2: induk aktif navbar + changelog seimbang + topbar full (screenshot HP pemilik)
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${BASE}/#/changelog`, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
ns = await navState();
const semua = ns.find((n) => /semua/i.test(n.name));
check('Navbar Changelog: induk Semua aktif berlabel', !!semua && semua.labelW > 30, JSON.stringify(ns.map((n) => [n.name, Math.round(n.labelW)])));
const cl = await page.evaluate(() => { const li = document.querySelector('.changelog-items li'); const tb = document.querySelector('.topbar');
  return { itemW: li.getBoundingClientRect().width, docW: document.documentElement.scrollWidth, iw: innerWidth,
    topX: tb.getBoundingClientRect().x, topW: tb.getBoundingClientRect().width }; });
check('Changelog mobile lebar penuh tanpa overflow/zoom', cl.itemW >= 300 && cl.docW <= cl.iw, JSON.stringify(cl));
check('Topbar mobile full width terukur', cl.topX === 0 && cl.topW === cl.iw, JSON.stringify(cl));
await page.screenshot({ path: pubShot('60-mobile-light-changelog-272.png') });
await page.goto(`${BASE}/#/data-display`, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
ns = await navState();
const komp = ns.find((n) => n.name === 'Komponen');
check('Navbar Data Display: induk Komponen aktif berlabel', !!komp && komp.labelW > 30, JSON.stringify(ns.map((n) => [n.name, Math.round(n.labelW)])));
await page.screenshot({ path: pubShot('61-mobile-light-data-display-272.png') });
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${BASE}/#/overview`, { waitUntil: 'networkidle' });
await page.waitForTimeout(350);
await page.evaluate(() => localStorage.setItem('lintag-theme', 'light'));
await page.goto(BASE + '/#/filosofi-logo', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
check('Filosofi Logo tampil di mobile', await page.locator('.philo-hero').isVisible());
await page.waitForFunction(() => /pemandu arah\.|standar tertinggi\.|titik fokus\./.test(document.querySelector('.philo-hero .lead')?.textContent || ''), null, { timeout: 20000, polling: 250 }).catch(() => {});
await page.screenshot({ path: pubShot('40-mobile-light-filosofi-logo.png') });
await page.goto(BASE + '/#/overview', { waitUntil: 'networkidle' });
await page.waitForTimeout(350);
await page.screenshot({ path: shot('mobile-light-overview.png') });
// 2.7.5: band Review Semua lega + kontras tombol dark AA
await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
await page.waitForTimeout(500);
const band = await page.evaluate(() => {
  const b = document.querySelector('.review-all-band'); const btn = b.querySelector('.btn');
  const br = b.getBoundingClientRect(); const tr = btn.getBoundingClientRect();
  const cs = getComputedStyle(btn);
  const lum = (rgb) => { const c = rgb.match(/[\d.]+/g).slice(0,3).map((v) => { v = +v/255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]; };
  const ratio = (lum(cs.color) + 0.05) / (lum(cs.backgroundColor) + 0.05);
  return { gapRight: Math.round(br.right - tr.right), pad: getComputedStyle(b).padding, ratio: +ratio.toFixed(2), color: cs.color, bg: cs.backgroundColor };
});
check('Band Review Semua: tombol tidak menempel tepi', band.gapRight >= 20, JSON.stringify(band));
check('Band Review Semua dark: kontras teks tombol AA', band.ratio >= 4.5, JSON.stringify(band));
await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
await page.waitForTimeout(400);
await page.locator('.bottom-nav').getByRole('button', { name: /semua/i }).click();
await page.waitForTimeout(400);
check('Drawer navigasi mobile terbuka', await page.getByRole('dialog', { name: 'Semua section dokumentasi' }).isVisible());
await page.screenshot({ path: shot('mobile-light-drawer.png') });
await page.getByTestId('drawer-close').click();
await page.waitForTimeout(650);
const drawerClosed = await page.evaluate(() => getComputedStyle(document.querySelector('.nav-drawer-wrap')).visibility);
check('Drawer tertutup bersih sesudah animasi keluar', drawerClosed === 'hidden', drawerClosed);
// interupsi: buka lalu tutup di tengah animasi, harus berbalik halus tanpa nyangkut
await page.locator('.bottom-nav').getByRole('button', { name: /semua/i }).click();
await page.waitForTimeout(130);
await page.getByTestId('drawer-close').click();
await page.waitForTimeout(700);
const drawerInterrupt = await page.evaluate(() => ({ vis: getComputedStyle(document.querySelector('.nav-drawer-wrap')).visibility,
  x: Math.round(document.querySelector('[data-testid="nav-drawer"]').getBoundingClientRect().x) }));
check('Drawer bisa diinterupsi di tengah animasi', drawerInterrupt.vis === 'hidden' && drawerInterrupt.x < -200, JSON.stringify(drawerInterrupt));
await page.evaluate(() => { localStorage.setItem('lintag-theme', 'dark'); });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(350);
await page.screenshot({ path: shot('mobile-dark-overview.png') });
check('Mobile dark aktif', await page.evaluate(() => document.documentElement.dataset.theme) === 'dark');

check('Tidak ada error konsol/halaman', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} pemeriksaan lulus`);
process.exit(failed.length ? 1 : 0);
