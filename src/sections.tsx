import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Bell, BookOpen, CalendarBlank, Cards as CardsGlyph, ChartBar, Check, CheckCircle, Clock, Compass,
  CursorClick, DeviceMobile, Eye, EyeSlash, FileText, Folder, Funnel, Gear, HandTap, Heart, House,
  Info, Layout, Lightning, List, Lock, MagnifyingGlass, Moon, Palette, PersonArmsSpread, Plus,
  Ruler, Shapes, ShieldCheck, ShoppingCart, SidebarSimple, SlidersHorizontal, SortAscending, SortDescending,
  Sparkle, SquaresFour, Stack, Sun, Table, TextAa, Textbox, Trash, TrendUp, UploadSimple, User,
  Warning, Wind, X, XCircle, DotsThreeVertical, PencilSimple, SignOut, Question, Command, CirclesThree,
  Rows, ArrowsOut, CreditCard, MapPin, ChatCircle, BellRinging, Files, FolderOpen, Image as ImageIcon,
  MusicNote, Star, GearSix, Password, Receipt, Package, Tray, Archive, ArrowDown,
} from '@phosphor-icons/react';
import {
  Accordion, Alert, Avatar, Badge, BRAND, Button, Checkbox, CodeBlock, CopyButton, Demo, Drawer,
  DualTheme, Field, Guide, IconButton, Menu, Modal, Pagination, Progress, ProgressCircle, Radio,
  SectionHead, Segmented, Select, Sheet, Slider, Switch, Tabs, TextInput, Tooltip, useToast,
} from './components';
import { BrandLogo, Reveal, Scramble } from './motion';
import { ThemeColorPanel } from './theme-color';
import { DashboardLanding } from './dashboard';
import { LogoPhilosophy } from './philosophy';
import { About } from './about';
import { Banner, NotificationCard, NotificationList, useNotifications } from './notifications';

const IconLibrary = lazy(() => import('./IconLibrary'));
export type SectionDef = { id: string; label: string; group: string; icon: React.ReactNode; render: (nav: (id: string) => void) => React.ReactNode };
const I = (C: React.ElementType) => <C size={21} />;

/* ================= FOUNDATIONS ================= */
function Brand({ nav }: { nav: (id: string) => void }) {
  return (<>
    <SectionHead overline="Brand Identity" title="Identitas LINTANG" lead="Di teks biasa nama brand ditulis LINTANG. Di elemen logo, artwork logo tampil apa adanya dan tidak diubah. Konsep asal namanya, LINTA[\\]G dengan dua backslash di dalam kurung array, adalah filosofinya — dijelaskan lengkap di halaman Filosofi Logo." />
    <div className="row" style={{ marginBottom: 8 }}>
      <Button icon={<Star size={17} weight="fill" />} onClick={() => nav('filosofi-logo')} data-testid="brand-ke-filosofi">Mengapa mengambil nama LINTANG?</Button>
    </div>
    <DualTheme label="Logo resmi">
      <BrandLogo style={{ width: 'min(320px, 100%)' }} />
      <p className="small" style={{ marginTop: 12 }}>Logo baru dari berkas pemilik (LINTANF.svg), desainnya dipakai apa adanya dan disusun horizontal. Berkas aslinya vertikal berisi dua varian berdampingan; varian light/dark hanya crop viewBox per varian plus font Source Sans 3 tertanam agar teks logo tidak terpotong. Bentuk tidak digambar ulang dan tidak diubah.</p>
    </DualTheme>
    <div className="grid grid-2">
      <div className="card"><h4>Penulisan nama</h4>
        <ul>
          <li>Teks biasa: <strong>LINTANG</strong> — judul, paragraf, label, percakapan.</li>
          <li>Elemen logo: artwork logo apa adanya, bentuk tidak diubah.</li>
          <li>Konsep asal: <strong>LINTANG</strong> (dua backslash di kurung array) — asal-usul dan filosofi nama, dibedah di halaman Filosofi Logo.</li>
          <li>Salah: menulis konsepnya dengan satu backslash, atau menggambar ulang logonya.</li>
        </ul></div>
      <div className="card"><h4>Logo</h4>
        <ul>
          <li><code>logo-lintanf-asli.svg</code> — berkas asli pemilik, byte identik (SHA-256 sama).</li>
          <li><code>logo-light.svg</code> — crop varian kanan (logo hitam di transparan).</li>
          <li><code>logo-dark.svg</code> — crop varian kiri (logo putih di hitam), juga favicon.</li>
          <li>Tampilan horizontal adalah rotasi CSS 90° dari crop vertikal aslinya.</li>
          <li>Ruang aman minimal setinggi huruf L di semua sisi; jangan regangkan, warnai ulang, atau beri efek.</li>
        </ul></div>
    </div>
    <h2>Warna identitas</h2>
    <div className="grid grid-3">
      <div className="swatch"><div className="fill" style={{ background: '#2341C4' }} /><div className="meta"><strong>Primary</strong>#2341C4 · aksi utama, tautan, indikator aktif</div></div>
      <div className="swatch"><div className="fill" style={{ background: '#F0FFFA', borderBottom: '1px solid var(--color-border-subtle)' }} /><div className="meta"><strong>Accent</strong>#F0FFFA · permukaan aksen lembut, chip, sorotan tenang</div></div>
      <div className="swatch"><div className="fill" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border-subtle)' }} /><div className="meta"><strong>Tipografi</strong>Montserrat untuk semua teks antarmuka</div></div>
    </div>
    <h2>Suara brand</h2>
    <p>Konkret dan membantu, bukan slogan kosong. Tulis apa yang terjadi dan apa langkah berikutnya: “Tersimpan. Perubahan berlaku untuk semua anggota tim.” bukan “Pengalaman yang mulus dan luar biasa.”</p>
  </>);
}

function Principles() {
  const items = [
    ['Bulat dan taktil', 'Geometri ROUND di semua permukaan: pill untuk aksi, radius besar untuk kartu dan dialog. Kontrol terasa bisa ditekan: hover naik sedikit, press menyusut halus.'],
    ['Satu token, dua tema', 'Komponen tidak pernah memakai hex acak. Semua warna berasal dari token semantik sehingga light dan dark selalu konsisten.'],
    ['Ikon satu keluarga', 'Phosphor eksklusif di seluruh produk. Tidak ada campuran Lucide, Material, FontAwesome, atau emoji sebagai ikon.'],
    ['Motion punya tujuan', 'Animasi menjelaskan perubahan: dari mana panel datang, item mana yang aktif, apa yang sedang dimuat. Tanpa dekorasi melayang.'],
    ['Aksesibel secara bawaan', 'Kontras AA, target 44px, keyboard penuh, focus terlihat, dan status yang terbaca tanpa warna.'],
    ['Jujur pada data', 'Contoh ditandai contoh. Tidak ada metrik karangan, testimoni palsu, atau tautan mati di dokumentasi.'],
  ];
  return (<>
    <SectionHead overline="Design Principles" title="Prinsip desain" lead="Enam prinsip yang memutuskan setiap pilihan visual dan interaksi di sistem ini." />
    <div className="grid grid-2">{items.map(([t, b], i) => (
      <div className="card" key={t}><Badge tone="accent">Prinsip {i + 1}</Badge><h3 style={{ marginTop: 12 }}>{t}</h3><p>{b}</p></div>))}
    </div>
    <h2>Anti-slop</h2>
    <p>Tidak ada gradient acak, glassmorphism berlebihan, neumorphism berat, neon, lingkaran melayang dekoratif, pola latar tanpa fungsi, radius tak konsisten, atau layout dashboard generik. Kartu hanya untuk modul fungsional yang terkelompok; konten lain dipisah whitespace, divider tipis, dan skala tipografi.</p>
  </>);
}

function Foundations({ nav }: { nav: (id: string) => void }) {
  const rows: [string, string, string][] = [
    ['Colors', 'colors', 'Token warna semantik light & dark'],
    ['Typography', 'typography', 'Skala Montserrat dari display sampai caption'],
    ['Spacing', 'spacing', 'Skala 4–96px'],
    ['Border Radius', 'radius', 'Geometri ROUND 6px–pill'],
    ['Elevation', 'elevation', 'Shadow XS–XL'],
    ['Motion', 'motion', 'Durasi, easing, reduced-motion'],
    ['Iconography', 'iconography', 'Aturan pakai ikon Phosphor'],
  ];
  return (<>
    <SectionHead overline="Foundations" title="Fondasi" lead="Token adalah kontrak: komponen mengonsumsi token semantik, bukan nilai mentah. Ubah token, seluruh produk ikut berubah secara konsisten." />
    <div className="table-wrap"><table className="doc"><thead><tr><th>Area</th><th>Isi</th><th /></tr></thead>
      <tbody>{rows.map(([t, id, d]) => <tr key={id}><td><strong>{t}</strong></td><td>{d}</td><td><Button variant="ghost" size="sm" onClick={() => nav(id)}>Buka</Button></td></tr>)}</tbody></table></div>
    <h2>Satu sumber kebenaran</h2>
    <p>Semua token didefinisikan di <code>src/tokens.css</code> sebagai CSS variables. Tema diganti dengan atribut <code>data-theme</code> pada elemen root; tidak ada komponen yang tahu tema aktif selain lewat token.</p>
    <CodeBlock title="Pemakaian token" code={`.btn-primary {\n  background: var(--color-primary);\n  color: var(--color-primary-foreground);\n  border-radius: var(--radius-full);\n  transition: background var(--motion-fast) var(--ease-standard);\n}`} />
  </>);
}

const COLOR_TOKENS: [string, string][] = [
  ['--color-primary', 'Aksi utama'], ['--color-primary-hover', 'Hover aksi utama'], ['--color-primary-active', 'Press aksi utama'],
  ['--color-primary-foreground', 'Teks di atas primary'], ['--color-secondary', 'Aksi sekunder'], ['--color-secondary-foreground', 'Teks di atas secondary'],
  ['--color-accent', 'Permukaan aksen #F0FFFA'], ['--color-accent-foreground', 'Teks di atas accent'], ['--color-accent-strong', 'Aksen teks/garis'],
  ['--color-background', 'Latar halaman'], ['--color-surface', 'Kartu & panel'], ['--color-surface-elevated', 'Dialog & menu'],
  ['--color-surface-muted', 'Permukaan redam'], ['--color-surface-interactive', 'Hover/aktif lembut'],
  ['--color-foreground', 'Teks utama'], ['--color-foreground-secondary', 'Teks sekunder'], ['--color-foreground-muted', 'Teks redam'],
  ['--color-border', 'Border standar'], ['--color-border-subtle', 'Divider halus'], ['--color-border-strong', 'Border tegas'],
  ['--color-focus-ring', 'Cincin fokus'], ['--color-success', 'Sukses'], ['--color-success-bg', 'Latar sukses'],
  ['--color-warning', 'Peringatan'], ['--color-warning-bg', 'Latar peringatan'], ['--color-error', 'Error'], ['--color-error-bg', 'Latar error'],
  ['--color-info', 'Info'], ['--color-info-bg', 'Latar info'], ['--color-disabled-bg', 'Latar nonaktif'], ['--color-disabled-foreground', 'Teks nonaktif'],
];
function Colors() {
  const toast = useToast();
  const pane = (theme: 'light' | 'dark') => (
    <div className="theme-pane" data-theme={theme}>
      <p className="demo-label">{theme === 'light' ? 'Light' : 'Dark'} — klik swatch untuk salin nama token</p>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(132px,1fr))' }}>
        {COLOR_TOKENS.map(([name, desc]) => (
          <button key={name} className="swatch" style={{ textAlign: 'left', cursor: 'pointer', padding: 0, font: 'inherit', color: 'inherit' }}
            onClick={async () => { const { copyText } = await import('./components'); const ok = await copyText(`var(${name})`); toast(ok ? { kind: 'success', title: `var(${name}) tersalin` } : { kind: 'error', title: 'Gagal menyalin' }); }}>
            <div className="fill" style={{ background: `var(${name})`, height: 52 }} />
            <div className="meta"><strong style={{ fontSize: 11, wordBreak: 'break-all' }}>{name}</strong><span className="small">{desc}</span></div>
          </button>
        ))}
      </div>
    </div>
  );
  return (<>
    <SectionHead overline="Foundations" title="Colors" lead="Bawaan primary biru LINTANG #2341C4 dan accent #F0FFFA. Sejak 2.7.6 pengguna bisa pick warna tema sendiri: seluruh token primary dan turunannya mengikuti pilihan itu di light dan dark, accent dan warna status tetap." />
    <div className="demo"><ThemeColorPanel />
      <p className="small">Cara kerja: pilihanmu disimpan di perangkat ini dan diterapkan lewat token <code>--user-primary</code>; primary, hover, active, secondary, surface-interactive, border, dan focus ring diturunkan darinya di light dan dark. Warna terlalu terang digelapkan secukupnya agar teks putih di atasnya lulus AA 4.5:1. Reset mengembalikan biru LINTANG #2341C4. Logo tidak berubah warna; sukses, peringatan, dan error tetap warna semantiknya.</p>
    </div>
    <div className="stack">{pane('light')}{pane('dark')}</div>
    <h2>Aturan pakai</h2>
    <ul>
      <li>Satu aksi primary per area pandang. Aksi lain memakai secondary, outline, atau ghost.</li>
      <li>Status selalu disertai ikon dan teks, tidak hanya warna.</li>
      <li>Overlay memakai <code>--color-overlay</code>; jangan membuat hitam transparan sendiri.</li>
      <li>Rasio kontras pasangan utama dihitung skrip dan dicatat di <code>docs/AKSESIBILITAS.md</code>.</li>
    </ul>
  </>);
}

function Typography() {
  const rows: [string, string, React.CSSProperties][] = [
    ['Display L', 'clamp 40–56px / 800', { fontSize: 'var(--text-display-l)', fontWeight: 800, lineHeight: 1.05 }],
    ['Display M', 'clamp 32–44px / 800', { fontSize: 'var(--text-display-m)', fontWeight: 800, lineHeight: 1.1 }],
    ['Heading 1', 'clamp 28–36px / 800', { fontSize: 'var(--text-h1)', fontWeight: 800 }],
    ['Heading 2', '24px / 700', { fontSize: 'var(--text-h2)', fontWeight: 700 }],
    ['Heading 3', '20px / 700', { fontSize: 'var(--text-h3)', fontWeight: 700 }],
    ['Heading 4', '17px / 700', { fontSize: 'var(--text-h4)', fontWeight: 700 }],
    ['Body L', '17px / 400', { fontSize: 'var(--text-body-l)' }],
    ['Body M', '15px / 400', { fontSize: 'var(--text-body-m)' }],
    ['Body S', '13px / 400', { fontSize: 'var(--text-body-s)' }],
    ['Label L', '15px / 700', { fontSize: 'var(--text-label-l)', fontWeight: 700 }],
    ['Label M', '13px / 700', { fontSize: 'var(--text-label-m)', fontWeight: 700 }],
    ['Label S', '12px / 700', { fontSize: 'var(--text-label-s)', fontWeight: 700 }],
    ['Caption', '12px / 400', { fontSize: 'var(--text-caption)', color: 'var(--color-foreground-muted)' }],
    ['Overline', '11px / 800 · tracking 14%', { fontSize: 'var(--text-overline)', fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase' }],
    ['Code', '13px JetBrains Mono / monospace', { fontSize: 'var(--text-code)', fontFamily: 'var(--font-code)' }],
  ];
  return (<>
    <SectionHead overline="Foundations" title="Typography" lead="Montserrat untuk semua teks antarmuka, dimuat lokal lewat @fontsource agar bekerja offline. Kode memakai JetBrains Mono bila tersedia, jatuh ke monospace sistem." />
    <div className="demo">
      {rows.map(([name, spec, style]) => (
        <div className="type-row" key={name}><span style={{ ...style, minWidth: 0 }}>{name} — LINTANG</span><span className="spec">{spec}</span></div>
      ))}
    </div>
    <p>Judul rata kiri secara bawaan; teks tengah hanya untuk empty state dan dialog konfirmasi pendek. Panjang baris body maksimal ±72 karakter.</p>
  </>);
}

function Spacing() {
  const vals = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
  return (<>
    <SectionHead overline="Foundations" title="Spacing" lead="Skala spacing berbasis kelipatan 4. Gunakan token --space-*, bukan angka bebas, agar ritme vertikal konsisten." />
    <div className="demo"><div className="stack">
      {vals.map((v) => <div className="row" key={v} style={{ flexWrap: 'nowrap' }}><code style={{ width: 120, flex: '0 0 auto' }}>--space-{v / 4}</code><div className="space-demo" style={{ width: v }} /><span className="small">{v}px</span></div>)}
    </div></div>
    <p>Jarak antar kontrol utama minimal 12px; target sentuh 44px dengan celah yang cukup agar tidak salah tekan. Padding kartu 22–24px, padding section mengikuti skala 32–64px.</p>
  </>);
}

function Radius() {
  const rows: [string, string][] = [['XS', '--radius-xs · 6px'], ['SM', '--radius-sm · 10px'], ['MD', '--radius-md · 14px'], ['LG', '--radius-lg · 18px'], ['XL', '--radius-xl · 24px'], ['2XL', '--radius-2xl · 32px'], ['Full', '--radius-full · pill']];
  return (<>
    <SectionHead overline="Foundations" title="Border Radius" lead="Tema ROUND: semua permukaan membulat dengan skala yang sama. Radius dalam = radius luar dikurangi padding, agar kurva bersarang tetap sejajar optis." />
    <div className="grid grid-4">
      {rows.map(([n, s]) => <div key={n}><div className="radius-demo" style={{ borderRadius: `var(--radius-${n.toLowerCase()})` }}>{n}</div><p className="small" style={{ textAlign: 'center', marginTop: 8 }}>{s}</p></div>)}
    </div>
    <Demo label="Konsentris: kartu XL, tombol pill di dalamnya">
      <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}><p>Kartu radius 24px dengan padding 22px; kontrol di dalamnya pill penuh.</p><Button>Simpan perubahan</Button></div>
    </Demo>
  </>);
}

function Elevation() {
  return (<>
    <SectionHead overline="Foundations" title="Elevation" lead="Bayangan lembut berlapis untuk memisahkan permukaan, bukan efek melayang dramatis. Di dark mode bayangan digelapkan dan border mengambil peran pemisah utama." />
    <DualTheme label="Shadow XS–XL">
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(96px,1fr))' }}>
        {['xs', 'sm', 'md', 'lg', 'xl'].map((s) => <div key={s} className="shadow-demo" style={{ boxShadow: `var(--shadow-${s})`, background: 'var(--color-surface-elevated)' }}>{s.toUpperCase()}</div>)}
      </div>
    </DualTheme>
    <div className="table-wrap"><table className="doc"><thead><tr><th>Token</th><th>Dipakai untuk</th></tr></thead><tbody>
      <tr><td><code>--shadow-xs</code></td><td>Kartu diam di atas latar</td></tr>
      <tr><td><code>--shadow-sm</code></td><td>Tombol primary, tab aktif, thumb switch</td></tr>
      <tr><td><code>--shadow-md</code></td><td>Kartu interaktif saat hover</td></tr>
      <tr><td><code>--shadow-lg</code></td><td>Menu, popover, bottom navigation, FAB</td></tr>
      <tr><td><code>--shadow-xl</code></td><td>Modal, drawer, command palette</td></tr>
    </tbody></table></div>
  </>);
}

function Motion() {
  const [on, setOn] = useState(false);
  const [blob, setBlob] = useState(false);
  return (<>
    <SectionHead overline="Foundations" title="Motion" lead="Semua elemen bermorph dan beranimasi dengan tujuan: menjelaskan perubahan, memandu alur cerita, dan memberi umpan balik sentuhan. Durasi dan easing sebagai token; prefers-reduced-motion mematikan parallax, pinned, horizontal scroll, dan kinetic text lalu menampilkan keadaan akhir yang terbaca." />
    <div className="table-wrap"><table className="doc"><thead><tr><th>Token</th><th>Nilai</th><th>Dipakai untuk</th></tr></thead><tbody>
      <tr><td><code>--motion-instant</code></td><td>80ms</td><td>Press feedback</td></tr>
      <tr><td><code>--motion-fast</code></td><td>140ms</td><td>Hover, fokus, warna</td></tr>
      <tr><td><code>--motion-normal</code></td><td>220ms</td><td>Tab, switch, tooltip, tema</td></tr>
      <tr><td><code>--motion-slow</code></td><td>340ms</td><td>Modal, drawer, accordion, sidebar</td></tr>
      <tr><td><code>--motion-emphasized</code></td><td>480ms</td><td>Morphing bentuk dan indikator</td></tr>
    </tbody></table></div>

    <h2>Sistem animasi cerita</h2>
    <p>Overview adalah scroll story: pengunjung dipandu bab demi bab supaya tahu alur ceritanya, sementara dokumentasi detail tetap diakses normal lewat sidebar. Lima teknik dipadukan, bukan satu efek diulang di mana-mana:</p>
    <div className="motion-demo-grid">
      <div className="card"><h4>Morph di semua elemen</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Indikator aktif sidebar, bottom nav, tabs, dan segmented meluncur bermorph (shared layout). Tombol, kartu, input, ikon, avatar, dan badge bermorph radius + skala saat hover, fokus, dan press. Dialog, drawer, dropdown, dan toast masuk dengan clip-path membulat membesar. Ganti tema bermorph lewat View Transitions bila tersedia.</p></div>
      <div className="card"><h4>Hyper frame / kinetic</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Teks scramble frame-by-frame lalu mengunci jadi kata final di hero dan judul bab, kata headline berganti bermorph (Bulat → Taktil → Hidup → Konsisten), dan angka statistik menghitung naik. Kata final selalu tersedia untuk screen reader.</p>
        <p style={{ fontWeight: 800, fontSize: '1.2rem', margin: '10px 0 0' }}><Scramble text="HYPER FRAME MENGUNCI KATA" /></p></div>
      <div className="card"><h4>Parallax</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Glyph kurung raksasa dan logo hero bergerak beda kecepatan dari konten saat scroll, halus dan tidak mengganggu baca. Logo hero juga bermorph skala, posisi, dan radius wadahnya mengikuti progres scroll.</p></div>
      <div className="card"><h4>Pinned section</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Bab prinsip terpaku di layar sementara isinya berganti bermorph mengikuti progres scroll, lengkap dengan bar progres, titik bab, dan label bab aktif. Tidak memerangkap keyboard dan bisa dilewati dengan scroll biasa.</p></div>
      <div className="card"><h4>Horizontal scroll</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Perjalanan memakai sistem bergeser menyamping mengikuti scroll vertikal: fondasi → ikon → komponen → playground → aksesibilitas, dengan penanda langkah. Tombol di panel yang difokus keyboard menggulir halaman ke posisi panelnya.</p></div>
      <div className="card"><h4>Reduced motion</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Dengan <code>prefers-reduced-motion</code>, parallax, pinned, horizontal, scramble, dan reveal dimatikan; bab dan panel tampil sebagai tumpukan vertikal keadaan akhir. Konten tidak pernah hilang bila JS animasi gagal.</p></div>
    </div>

    <Demo label="Coba: morph bentuk organik">
      <div className={`morph-blob${blob ? ' alt' : ''}`} aria-hidden />
      <div className="row" style={{ justifyContent: 'center' }}>
        <Button onClick={() => setBlob(!blob)}>{blob ? 'Kembalikan bentuk' : 'Morph bentuknya'}</Button>
      </div>
      <p className="small" style={{ marginTop: 12, textAlign: 'center' }}>Border-radius asimetris + rotasi + warna bermorph dalam satu gerakan spring.</p>
    </Demo>

    <Demo label="Coba: indikator bergerak & morphing">
      <div className="row">
        <Button onClick={() => setOn(!on)}>{on ? 'Kembalikan' : 'Gerakkan'}</Button>
        <div style={{ flex: 1, minWidth: 200, height: 56, background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-full)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 6, left: 6, width: 44, height: 44, borderRadius: on ? 'var(--radius-md)' : '50%', background: 'var(--color-primary)', transform: on ? 'translateX(min(320px, 55vw)) rotate(45deg)' : 'none', transition: 'transform var(--motion-emphasized) var(--ease-emphasized), border-radius var(--motion-emphasized)' }} />
        </div>
      </div>
      <p className="small" style={{ marginTop: 12 }}>Hanya transform, opacity, clip-path, dan border-radius yang dianimasikan; lebar/tinggi tidak dianimasikan kecuali grid-template-rows accordion yang terkendali. Scroll handler memakai requestAnimationFrame dan listener pasif.</p>
    </Demo>

    <Guide use="Pakai morph untuk menjelaskan perubahan keadaan dan memandu cerita; satu gerakan utama per elemen, jangan tumpuk semua efek sekaligus."
      a11y="Reduced-motion menampilkan keadaan akhir; scramble menyediakan kata final untuk screen reader; pinned dan horizontal tidak memerangkap fokus keyboard."
      responsive="Di mobile pinned dan horizontal tetap berjalan dengan panel 84vw dan bottom navigation tetap terlihat; tidak ada overflow horizontal tak sengaja." />
  </>);
}

function Iconography({ nav }: { nav: (id: string) => void }) {
  return (<>
    <SectionHead overline="Foundations" title="Iconography" lead="Phosphor adalah satu-satunya keluarga ikon, disajikan round dan sedikit tebal. Standar UI sejak 2.7.1: bold untuk navigasi, tombol, dan kontrol; fill untuk status dan keadaan aktif; duotone untuk ilustrasi fungsional di tile besar. Enam weight tetap tersedia di katalog." />
    <Demo label="Enam weight, satu ikon">
      <div className="row" style={{ gap: 28 }}>
        {(['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const).map((w) => (
          <figure key={w} style={{ margin: 0, textAlign: 'center' }}><Heart size={40} weight={w} /><figcaption className="small">{w}</figcaption></figure>
        ))}
      </div>
    </Demo>
    <ul>
      <li>Ukuran UI: 18–22px di kontrol, 21–24px di navigasi, 32px+ hanya untuk empty state/ilustrasi. Weight bold membuat ikon kecil tetap terbaca tanpa jadi blob; thin/light hanya untuk pratinjau katalog.</li>
      <li>Default aplikasi diatur sekali lewat <code>IconContext</code> weight bold, jadi ikon tanpa weight eksplisit otomatis mengikuti standar.</li>
      <li>Ikon selalu punya tujuan semantik; ikon dekoratif diberi <code>aria-hidden</code>, tombol ikon wajib <code>aria-label</code>.</li>
      <li>Tidak ada emoji sebagai ikon, tidak ada keluarga ikon lain.</li>
    </ul>
    <Button onClick={() => nav('icon-library')}>Buka Icon Library lengkap</Button>
  </>);
}

function IconLibrarySection() {
  return (<>
    <SectionHead overline="Iconography" title="Icon Library" lead="Seluruh ikon Phosphor dari paket terpasang, dienumerasi otomatis dari ekspor paket — bukan daftar manual. Cari, filter kelompok nama, ganti weight dan ukuran, lalu salin import-nya." />
    <Suspense fallback={<div className="demo"><div className="skeleton" style={{ height: 120 }} /><p className="small" style={{ marginTop: 12 }}>Memuat katalog ikon…</p></div>}>
      <IconLibrary />
    </Suspense>
  </>);
}

/* ================= COMPONENTS ================= */
function Buttons() {
  const toast = useToast(); const [loading, setLoading] = useState(false);
  const demo = (
    <div className="stack">
      <div className="row">
        <Button onClick={() => toast({ kind: 'success', title: 'Primary ditekan' })}>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="accent">Accent</Button>
        <Button variant="destructive" icon={<Trash size={17} />}>Hapus</Button>
        <Button variant="link">Tautan aksi</Button>
      </div>
      <div className="row">
        <Button size="sm">Kecil 36px</Button><Button>Standar 44px</Button><Button size="lg">Besar 54px</Button>
        <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); toast({ kind: 'success', title: 'Selesai dimuat' }); }, 1400); }}>{loading ? 'Memproses…' : 'Coba loading'}</Button>
        <Button disabled>Nonaktif</Button>
      </div>
      <div className="row">
        <Tooltip label="Tambah item"><IconButton label="Tambah item" primary><Plus size={20} weight="bold" /></IconButton></Tooltip>
        <Tooltip label="Pengaturan"><IconButton label="Pengaturan" filled><Gear size={20} /></IconButton></Tooltip>
        <Tooltip label="Suka"><IconButton label="Suka"><Heart size={20} /></IconButton></Tooltip>
        <button className="fab" onClick={() => toast({ kind: 'info', title: 'FAB ditekan', body: 'Aksi utama melayang di atas konten.' })}><Plus size={20} weight="bold" />Buat baru</button>
      </div>
    </div>
  );
  return (<>
    <SectionHead overline="Components" title="Buttons" lead="Hierarki aksi yang tegas: primary untuk satu aksi utama, secondary/outline/ghost untuk pendukung, destructive untuk yang merusak, link untuk aksi sebaris teks." />
    <Demo label="Varian, ukuran, state">{demo}</Demo>
    <DualTheme label="Tombol kunci">{demo}</DualTheme>
    <Guide use="Label kata kerja konkret: “Simpan perubahan”, bukan “OK”. Satu primary per area; destructive selalu meminta konfirmasi bila tidak bisa dibatalkan."
      a11y="Target minimal 44px (kecil 36px hanya untuk toolbar padat desktop), focus ring 3px, state loading memakai aria-busy dan menonaktifkan klik ganda, disabled tidak hanya dibedakan warna."
      responsive="Di mobile tombol aksi utama boleh melebar penuh; kelompok tombol membungkus (wrap) tanpa overflow." />
    <CodeBlock title="Button" code={`<Button variant="primary" icon={<Plus size={18} />}>Buat baru</Button>\n<Button variant="outline">Batal</Button>\n<Button variant="destructive" loading={saving}>Hapus</Button>`} />
  </>);
}

function Forms() {
  const toast = useToast();
  const [name, setName] = useState(''); const [email, setEmail] = useState('');
  const [showPw, setShowPw] = useState(false); const [errors, setErrors] = useState<Record<string, string>>({});
  const [tags, setTags] = useState<string[]>(['Desain', 'Java']); const [tagInput, setTagInput] = useState('');
  const [vol, setVol] = useState(60); const [notif, setNotif] = useState(true); const [agree, setAgree] = useState(false);
  const [plan, setPlan] = useState('tim'); const [files, setFiles] = useState<string[]>([]); const [drag, setDrag] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (name.trim().length < 3) er.name = 'Nama minimal 3 karakter.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Format email belum benar, contoh: nama@contoh.id';
    if (!agree) er.agree = 'Centang persetujuan untuk melanjutkan.';
    setErrors(er);
    if (Object.keys(er).length) toast({ kind: 'error', title: 'Formulir belum lengkap', body: 'Periksa kolom yang ditandai.' });
    else toast({ kind: 'success', title: 'Formulir terkirim (contoh)', body: `Halo ${name}, data contoh tidak disimpan ke server.` });
  };
  return (<>
    <SectionHead overline="Components" title="Forms" lead="Semua kontrol formulir bekerja: validasi nyata, pesan error yang diumumkan, helper text, dan state nonaktif. Kirim formulir kosong untuk melihat validasinya." />
    <form className="demo" onSubmit={submit} noValidate>
      <p className="demo-label">Formulir contoh — validasi langsung</p>
      <div className="grid grid-2">
        <Field label="Nama lengkap" htmlFor="f-name" error={errors.name} helper="Sesuai nama yang tampil di profil.">
          <TextInput id="f-name" icon={<User size={19} />} placeholder="mis. Muhammad Abdurrahman" value={name} invalid={!!errors.name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="f-email" error={errors.email}>
          <TextInput id="f-email" type="email" icon={<ChatCircle size={19} />} placeholder="nama@contoh.id" value={email} invalid={!!errors.email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Kata sandi" htmlFor="f-pw" helper="Minimal 8 karakter.">
          <TextInput id="f-pw" type={showPw ? 'text' : 'password'} icon={<Lock size={19} />} placeholder="••••••••" autoComplete="new-password"
            suffix={<button type="button" className="icon-btn" style={{ width: 36, height: 36 }} aria-label={showPw ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} onClick={() => setShowPw(!showPw)}>{showPw ? <EyeSlash size={18} /> : <Eye size={18} />}</button>} />
        </Field>
        <Field label="Cari" htmlFor="f-search">
          <TextInput id="f-search" type="search" icon={<MagnifyingGlass size={19} />} placeholder="Cari komponen…" />
        </Field>
        <Field label="Harga (prefix/suffix)" htmlFor="f-price">
          <TextInput id="f-price" inputMode="numeric" prefix="Rp" suffix="/bulan" placeholder="0" />
        </Field>
        <Field label="Kelas" htmlFor="f-class">
          <Select id="f-class" defaultValue="D3IF-50-02"><option>D3IF-50-01</option><option>D3IF-50-02</option><option>D3IF-50-03</option></Select>
        </Field>
        <Field label="Tanggal" htmlFor="f-date"><TextInput id="f-date" type="date" /></Field>
        <Field label="Waktu" htmlFor="f-time"><TextInput id="f-time" type="time" /></Field>
      </div>
      <div style={{ marginTop: 16 }}>
        <Field label="Catatan" htmlFor="f-note" helper="Textarea membulat LG, bisa diubah ukurannya vertikal.">
          <textarea id="f-note" className="input-area" placeholder="Tulis catatan…" />
        </Field>
      </div>
      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div>
          <p className="field-label" style={{ fontWeight: 700, fontSize: 'var(--text-label-m)' }}>Multi-select (chip)</p>
          <div className="row" style={{ margin: '8px 0' }}>
            {tags.map((t) => <span className="chip" key={t}>{t}<button type="button" aria-label={`Hapus ${t}`} onClick={() => setTags(tags.filter((x) => x !== t))}><X size={14} weight="bold" /></button></span>)}
          </div>
          <TextInput aria-label="Tambah tag, tekan Enter" placeholder="Ketik lalu Enter…" value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); const v = tagInput.trim(); if (v && !tags.includes(v)) setTags([...tags, v]); setTagInput(''); } }} />
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 'var(--text-label-m)', margin: '0 0 4px' }}>Slider volume: {vol}%</p>
          <Slider label="Volume" value={vol} onChange={setVol} />
          <Switch label="Notifikasi email" checked={notif} onChange={(e) => setNotif(e.target.checked)} />
        </div>
      </div>
      <fieldset style={{ border: 0, padding: 0, margin: '16px 0 0' }}>
        <legend style={{ fontWeight: 700, fontSize: 'var(--text-label-m)', marginBottom: 6 }}>Pilih paket (radio)</legend>
        <div className="row">
          <Radio label="Pribadi" name="plan" checked={plan === 'pribadi'} onChange={() => setPlan('pribadi')} />
          <Radio label="Tim" name="plan" checked={plan === 'tim'} onChange={() => setPlan('tim')} />
          <Radio label="Kampus" name="plan" checked={plan === 'kampus'} onChange={() => setPlan('kampus')} />
        </div>
      </fieldset>
      <div style={{ marginTop: 8 }}>
        <Checkbox label="Saya setuju dengan ketentuan penggunaan" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        {errors.agree ? <span className="error-text" role="alert"><Warning size={15} weight="bold" />{errors.agree}</span> : null}
        <Checkbox label="Opsi nonaktif (contoh)" disabled />
      </div>
      <div className={`upload-zone${drag ? ' drag' : ''}`} style={{ marginTop: 16 }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); setFiles([...files, ...[...e.dataTransfer.files].map((f) => f.name)]); }}>
        <UploadSimple size={36} />
        <p style={{ margin: '8px 0' }}><strong>Seret berkas ke sini</strong> atau</p>
        <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>Pilih berkas
          <input type="file" multiple hidden onChange={(e) => setFiles([...files, ...[...(e.target.files || [])].map((f) => f.name)])} />
        </label>
        {files.length ? <ul className="list" style={{ textAlign: 'left', marginTop: 12 }}>{files.map((f, i) => <li key={i}><FileText size={19} /><span style={{ flex: 1 }}>{f}</span><button type="button" className="icon-btn" aria-label={`Hapus ${f}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}><Trash size={17} /></button></li>)}</ul> : null}
      </div>
      <div className="row" style={{ marginTop: 20 }}>
        <Button type="submit">Kirim formulir</Button>
        <Button variant="outline" onClick={() => { setErrors({}); setName(''); setEmail(''); }}>Reset</Button>
        <TextInput aria-label="Kolom nonaktif contoh" placeholder="Nonaktif" disabled style={{ maxWidth: 200 }} />
      </div>
    </form>
    <DualTheme label="Kontrol kunci">
      <div className="stack">
        <Field label="Email" htmlFor={undefined}><TextInput type="email" placeholder="nama@contoh.id" icon={<ChatCircle size={19} />} /></Field>
        <Switch label="Mode gelap otomatis" defaultChecked />
        <Checkbox label="Ingat saya" defaultChecked />
        <Button>Simpan</Button>
      </div>
    </DualTheme>
    <Guide use="Label selalu terlihat di atas kolom (bukan placeholder saja). Error ditulis spesifik dan dekat kolomnya; helper menjelaskan format sebelum pengguna salah."
      a11y="Setiap kolom berlabel, error memakai role=alert dan aria-invalid, target sentuh 44px+, urutan Tab mengikuti urutan visual."
      responsive="Dua kolom di desktop menjadi satu kolom di mobile; input pill tetap penuh tanpa overflow." />
  </>);
}

function NavigationDemo({ nav }: { nav: (id: string) => void }) {
  const [tab, setTab] = useState('ringkasan'); const [page, setPage] = useState(3);
  return (<>
    <SectionHead overline="Components" title="Navigation" lead="Sidebar desktop icon-only yang bisa diperluas, top navigation, breadcrumbs, tabs, pagination, bottom navigation mobile pill morph, navigation menu, dan command menu (Ctrl+K) — semuanya hidup di shell aplikasi ini." />
    <Demo label="Breadcrumbs">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/overview" onClick={(e) => { e.preventDefault(); nav('overview'); }}>Beranda</a><span aria-hidden>›</span>
        <a href="#/buttons" onClick={(e) => { e.preventDefault(); nav('buttons'); }}>Components</a><span aria-hidden>›</span>
        <span aria-current="page">Navigation</span>
      </nav>
    </Demo>
    <Demo label="Tabs (panah kiri/kanan untuk berpindah)">
      <Tabs label="Contoh tab" value={tab} onChange={setTab} items={[
        { id: 'ringkasan', label: 'Ringkasan', icon: <House size={17} /> },
        { id: 'aktivitas', label: 'Aktivitas', icon: <Clock size={17} /> },
        { id: 'pengaturan', label: 'Pengaturan', icon: <Gear size={17} /> },
      ]} />
      <p style={{ marginTop: 14 }}>Panel aktif: <strong>{tab}</strong>. Indikator aktif berpindah halus; tab terpilih memakai permukaan elevated dan teks primary.</p>
    </Demo>
    <Demo label="Pagination"><Pagination page={page} total={12} onChange={setPage} /><p className="small" style={{ marginTop: 8 }}>Halaman {page} dari 12</p></Demo>
    <Demo label="Bottom navigation mobile — pill morph">
      <p style={{ margin: 0 }}>Di mobile, item aktif melebar jadi pill berisi ikon dan label sebaris,
        misalnya <strong>[⌂ Beranda]</strong>, sedangkan item lain hanya ikon: <strong>[⌂ Beranda] [ikon] [ikon] [ikon]</strong>.
        Saat pindah, label lama menyusut hilang dan item baru melebar dengan spring; pill primary ikut bermorph.
        Coba di lebar mobile: ketuk Beranda, Ikon, Komponen, Playground, atau Semua di bar bawah.</p>
    </Demo>
    <Demo label="Top navigation & navigation menu (contoh)">
      <div className="row" style={{ justifyContent: 'space-between', background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-full)', padding: '6px 8px 6px 18px' }}>
        <strong>{BRAND}</strong>
        <div className="row" style={{ gap: 4 }}>
          <Button variant="ghost" size="sm">Produk</Button>
          <Menu label="Menu sumber daya" trigger={({ open, toggle }) => <Button variant="ghost" size="sm" aria-haspopup="menu" aria-expanded={open} onClick={toggle}>Sumber daya</Button>}>
            {(close) => (<>
              <button role="menuitem" onClick={() => { close(); nav('colors'); }}><Palette size={18} />Token warna</button>
              <button role="menuitem" onClick={() => { close(); nav('icon-library'); }}><Shapes size={18} />Icon Library</button>
              <button role="menuitem" onClick={() => { close(); nav('accessibility'); }}><PersonArmsSpread size={18} />Aksesibilitas</button>
            </>)}
          </Menu>
          <Button size="sm">Masuk</Button>
        </div>
      </div>
      <p className="small" style={{ marginTop: 10 }}>Sidebar asli ada di kiri (tombol hamburger di topbar memperluasnya); di mobile ia menjadi bottom navigation pill morph + drawer. Command menu: tekan <kbd>Ctrl</kbd>+<kbd>K</kbd>.</p>
    </Demo>
    <Guide use="Indikator aktif harus terlihat tanpa membaca label: pill primary penuh. Di bottom nav mobile hanya item aktif yang menampilkan label di samping ikon; label kata benda singkat dan konsisten."
      a11y="Landmark nav berlabel, aria-current pada halaman aktif, label item tidak aktif tersembunyi visual tetapi nama aksesibelnya tetap ada di aria-label, tabs mendukung panah keyboard, menu bisa ditutup Esc."
      responsive="Desktop sidebar icon-only 76px → expanded 272px; tablet menyempit; mobile bottom navigation pill morph 5 tujuan (aktif ikon+label, lain ikon saja, target 52px, safe-area dihormati) + drawer untuk sisanya." />
  </>);
}

function Cards() {
  const toast = useToast(); const [liked, setLiked] = useState(false);
  const { items } = useNotifications();
  return (<>
    <SectionHead overline="Components" title="Cards" lead="Kartu hanya untuk modul fungsional terkelompok. Varian basic, interactive, stat, profile, info, feature, media, empty, dan notification." />
    <div className="grid grid-3">
      <div className="card"><h4>Basic card</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Konten terkelompok dengan satu topik. Judul, isi singkat, satu aksi.</p><Button variant="secondary" size="sm">Lihat detail</Button></div>
      <button className="card interactive" onClick={() => toast({ kind: 'success', title: 'Kartu interaktif ditekan' })}>
        <Badge tone="accent">Interactive</Badge><h4 style={{ marginTop: 10 }}>Seluruh kartu bisa diklik</h4>
        <p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Hover mengangkat kartu (shadow MD), press menyusut halus, focus ring terlihat.</p>
      </button>
      <div className="card"><p className="demo-label">Stat card (contoh)</p><div className="stat-value">128</div><p className="small"><TrendUp size={15} /> Komponen terdokumentasi di katalog contoh</p></div>
      <div className="card"><div className="row"><Avatar name="Muhammad Abdurrahman" size="lg" /><div><h4 style={{ margin: 0 }}>Muhammad Abdurrahman</h4><p className="small" style={{ margin: 0 }}>D3 RPLA · Telkom University (contoh profil)</p></div></div>
        <div className="row" style={{ marginTop: 14 }}><Button size="sm">Ikuti</Button><Button variant="outline" size="sm">Pesan</Button></div></div>
      <div className="card"><div className="row" style={{ justifyContent: 'space-between' }}><h4 style={{ margin: 0 }}>Info card</h4><Info size={21} /></div>
        <p className="small" style={{ color: 'var(--color-foreground-secondary)', marginTop: 8 }}>Token warna intro kini semantik. Periksa kontras sebelum rilis.</p></div>
      <div className="card"><Sparkle size={28} /><h4 style={{ marginTop: 10 }}>Feature card</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Satu kemampuan, satu ikon Phosphor, satu kalimat konkret.</p></div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ height: 130, background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18 }}><img src="/plush-logo.png" alt="Artwork logo LINTANG pada tile plush" style={{ maxHeight: '100%', maxWidth: '80%', objectFit: 'contain' }} /></div>
        <div style={{ padding: 20 }}><h4>Media card</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Artwork logo di atas, teks di bawah, radius luar XL konsisten.</p>
          <div className="row"><IconButton label={liked ? 'Batalkan suka' : 'Suka'} filled={liked} onClick={() => setLiked(!liked)}><Heart size={19} weight={liked ? 'fill' : 'regular'} /></IconButton><span className="small">{liked ? 'Disukai' : 'Belum disukai'}</span></div></div>
      </div>
      <div className="card empty-state"><Tray size={40} /><h4>Empty card</h4><p className="small">Belum ada item. Buat item pertama untuk memulai.</p><Button size="sm" icon={<Plus size={16} weight="bold" />}>Buat item</Button></div>
      {items[0] ? <NotificationCard item={items[0]} /> : <div className="card empty-state"><BellRinging size={40} /><h4>Notification card</h4><p className="small">Semua notifikasi contoh sudah dihapus. Pulihkan dari section Feedback.</p></div>}
    </div>
    <Guide use="Jangan menumpuk kartu di dalam kartu. Bila isinya hanya teks berurutan, pakai whitespace dan divider."
      a11y="Kartu interaktif adalah button sungguhan; kartu biasa tidak menerima fokus. Judul kartu mengikuti hierarki heading halaman."
      responsive="Grid auto-fit: 3 kolom desktop, 2 tablet, 1 mobile, tanpa overflow." />
  </>);
}

function Feedback() {
  const toast = useToast(); const [prog, setProg] = useState(64); const [pop, setPop] = useState(false);
  return (<>
    <SectionHead overline="Components" title="Feedback" lead="Alert, toast, snackbar, tooltip, popover, progress, skeleton, loading, empty, error, dan success — status selalu ikon + teks, tidak hanya warna." />
    <div className="stack">
      <Alert tone="info" icon={<Info size={22} weight="fill" />} title="Info">Ikon center terukur, scrollbar tipis token, logo utuh di versi 2.7.6.</Alert>
      <Alert tone="success" icon={<CheckCircle size={22} weight="fill" />} title="Berhasil">Perubahan tersimpan dan berlaku untuk semua anggota.</Alert>
      <Alert tone="warning" icon={<Warning size={22} weight="fill" />} title="Perhatian">Sesi akan berakhir dalam 5 menit. Simpan pekerjaanmu.</Alert>
      <Alert tone="error" icon={<XCircle size={22} weight="fill" />} title="Gagal">Koneksi terputus. Periksa jaringan lalu coba lagi.</Alert>
    </div>
    <Demo label="Toast & snackbar — umpan balik seketika, maks 3 bertumpuk">
      <div className="row">
        <Button onClick={() => toast({ kind: 'success', title: 'Tersimpan', body: 'Perubahan berlaku untuk semua anggota.' })}>Toast sukses</Button>
        <Button variant="secondary" onClick={() => toast({ kind: 'info', title: 'Token diperbarui', body: 'Pasangan light dan dark tetap lulus AA.' })}>Toast info</Button>
        <Button variant="outline" onClick={() => toast({ kind: 'warning', title: 'Sesi hampir berakhir', body: 'Simpan pekerjaanmu dalam 5 menit.' })}>Toast peringatan</Button>
        <Button variant="outline" onClick={() => toast({ kind: 'error', title: 'Gagal menyimpan', body: 'Koneksi terputus. Error tetap bisa ditemukan di pusat notifikasi.' })}>Toast error</Button>
        <Button variant="secondary" onClick={() => toast({ kind: 'success', title: 'Item dihapus (contoh)', body: 'Tindakan bisa dibatalkan selama toast tampil.', action: { label: 'Urungkan', onAction: () => toast({ kind: 'info', title: 'Penghapusan dibatalkan (contoh)' }) } })}>Toast + Urungkan</Button>
        <Tooltip label="Tooltip muncul saat hover/fokus"><Button variant="secondary">Arahkan ke saya</Button></Tooltip>
        <span className="menu-anchor">
          <Button variant="secondary" aria-haspopup="dialog" aria-expanded={pop} onClick={() => setPop(!pop)}>Popover</Button>
          {pop ? <div className="popover" role="dialog" aria-label="Contoh popover"><strong>Popover</strong><p className="small" style={{ marginTop: 6 }}>Konten tambahan yang terikat pada pemicunya. Klik tombol lagi untuk menutup.</p><Button size="sm" onClick={() => setPop(false)}>Mengerti</Button></div> : null}
        </span>
      </div>
    </Demo>
    <Demo label="Progress & loading">
      <div className="grid grid-2">
        <div className="stack"><Progress value={prog} label="Kemajuan unggahan contoh" /><span className="small">Unggahan contoh: {prog}%</span>
          <Slider label="Atur progress contoh" value={prog} onChange={setProg} /></div>
        <div className="row"><ProgressCircle value={prog} label="Kemajuan melingkar contoh" />
          <div className="stack" style={{ flex: 1, minWidth: 180 }}><div className="skeleton" style={{ height: 22, width: '70%' }} /><div className="skeleton" style={{ height: 16 }} /><div className="skeleton" style={{ height: 16, width: '85%' }} /></div></div>
      </div>
    </Demo>
    <div className="grid grid-2">
      <div className="card empty-state"><Tray size={42} /><h4>Belum ada data</h4><p className="small">Empty state menjelaskan sebab dan langkah berikutnya.</p><Button size="sm">Tambah data</Button></div>
      <div className="card empty-state"><Warning size={42} /><h4>Terjadi kesalahan</h4><p className="small">Error state menawarkan jalan keluar, bukan jalan buntu.</p><Button size="sm" variant="outline">Coba lagi</Button></div>
    </div>
    <Demo label="Banner — kondisi persisten yang wajib diketahui">
      <div className="stack">
        <Banner tone="warning" title="Sesi akan berakhir" action={{ label: 'Perpanjang sesi', onAction: () => toast({ kind: 'success', title: 'Sesi diperpanjang (contoh)' }) }}>
          Banner menetap sampai kamu bertindak atau menutupnya; bukan untuk kabar sesaat.
        </Banner>
        <Banner tone="info" title="Versi 2.7.6 tersedia" onDismiss={() => toast({ kind: 'info', title: 'Banner ditutup (contoh)' })}>
          Hasil audit slop bisa dilihat di docs/AUDIT-SLOP.md dan section ini.
        </Banner>
      </div>
    </Demo>
    <div className="grid grid-3">
      <div className="card"><h4>Toast / snackbar</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Sementara, di pojok. Untuk hasil aksi yang baru kamu lakukan. Satu aksi maksimal (mis. Urungkan); toast beraksi tidak hilang cepat. Maksimal 3 bertumpuk, terbaru di atas.</p></div>
      <div className="card"><h4>Banner / alert</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Persisten di dalam konten. Untuk kondisi yang menetap sampai ditindak atau ditutup: sesi berakhir, koneksi putus, pembaruan wajib.</p></div>
      <div className="card"><h4>Pusat notifikasi</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>Riwayat di balik lonceng. Untuk hal yang boleh dibaca nanti: rilis, review, pengingat. Badge hanya menghitung belum dibaca dan dibatasi 9+.</p></div>
    </div>
    <Guide use="Prioritas menentukan permukaan: mendesak dan harus ditindak sekarang = banner/dialog; hasil aksi sesaat = toast; boleh nanti = pusat notifikasi. Jangan mengirim notifikasi berulang untuk hal yang sama, dan jangan menumpuk lebih dari 3 toast."
      a11y="Toast diumumkan aria-live polite (error assertive) tanpa memindahkan fokus; progress berhenti saat hover/fokus; status selalu ikon + teks label, bukan warna saja; panel lonceng bisa ditutup Esc dan fokus kembali ke lonceng."
      responsive="Toast melebar di mobile dan duduk di atas bottom navigation; panel notifikasi menjadi lembar lebar adaptif di layar kecil, tanpa overflow." />
  </>);
}

function Overlays() {
  const toast = useToast();
  const [modal, setModal] = useState(false); const [confirm, setConfirm] = useState(false);
  const [alertDlg, setAlertDlg] = useState(false); const [drawer, setDrawer] = useState(false);
  const [sheet, setSheet] = useState(false); const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  return (<>
    <SectionHead overline="Components" title="Overlays" lead="Modal, confirm, alert dialog, drawer, sheet, dropdown, context menu, dan command palette (Ctrl+K). Semua: focus trap, Esc menutup, fokus kembali ke pemicu." />
    <Demo label="Buka overlay">
      <div className="row">
        <Button onClick={() => setModal(true)}>Modal</Button>
        <Button variant="outline" onClick={() => setConfirm(true)}>Confirm dialog</Button>
        <Button variant="outline" onClick={() => setAlertDlg(true)}>Alert dialog</Button>
        <Button variant="secondary" onClick={() => setDrawer(true)}>Drawer kanan</Button>
        <Button variant="secondary" onClick={() => setSheet(true)}>Bottom sheet</Button>
        <Menu label="Menu dropdown contoh" trigger={({ open, toggle }) => <Button variant="secondary" aria-haspopup="menu" aria-expanded={open} onClick={toggle}>Dropdown</Button>}>
          {(close) => (<>
            <button role="menuitem" onClick={() => { close(); toast({ kind: 'info', title: 'Edit dipilih' }); }}><PencilSimple size={18} />Edit</button>
            <button role="menuitem" onClick={() => { close(); toast({ kind: 'info', title: 'Duplikat dipilih' }); }}><Files size={18} />Duplikat</button>
            <hr />
            <button role="menuitem" className="danger" onClick={() => { close(); setConfirm(true); }}><Trash size={18} />Hapus</button>
          </>)}
        </Menu>
      </div>
      <div className="card" style={{ marginTop: 16 }} onContextMenu={(e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY }); }}>
        <strong>Area context menu</strong><p className="small">Klik kanan di area ini untuk membuka context menu.</p>
      </div>
      {ctx ? (
        <div className="menu" role="menu" aria-label="Context menu" style={{ position: 'fixed', left: Math.min(ctx.x, window.innerWidth - 250), top: Math.min(ctx.y, window.innerHeight - 220), zIndex: 120 }}>
          <button role="menuitem" onClick={() => { setCtx(null); toast({ kind: 'info', title: 'Buka dipilih' }); }}><FolderOpen size={18} />Buka</button>
          <button role="menuitem" onClick={() => { setCtx(null); toast({ kind: 'info', title: 'Ganti nama dipilih' }); }}><PencilSimple size={18} />Ganti nama</button>
          <hr />
          <button role="menuitem" className="danger" onClick={() => { setCtx(null); setConfirm(true); }}><Trash size={18} />Hapus</button>
          <button role="menuitem" onClick={() => setCtx(null)}><X size={18} />Tutup menu</button>
        </div>
      ) : null}
    </Demo>
    <Modal open={modal} onClose={() => setModal(false)} title="Modal contoh"
      actions={<><Button variant="outline" onClick={() => setModal(false)}>Batal</Button><Button onClick={() => { setModal(false); toast({ kind: 'success', title: 'Modal dikonfirmasi' }); }}>Simpan</Button></>}>
      <p>Fokus terperangkap di dalam dialog. Tekan <kbd>Tab</kbd> untuk berkeliling, <kbd>Esc</kbd> untuk menutup; fokus kembali ke tombol pembuka.</p>
      <Field label="Nama proyek" htmlFor="m-name"><TextInput id="m-name" placeholder="mis. LINTA[\\]G Kit" /></Field>
    </Modal>
    <Modal open={confirm} onClose={() => setConfirm(false)} title="Hapus item ini?"
      actions={<><Button variant="outline" onClick={() => setConfirm(false)}>Batal</Button><Button variant="destructive" onClick={() => { setConfirm(false); toast({ kind: 'success', title: 'Item dihapus (contoh)' }); }}>Ya, hapus</Button></>}>
      <p>Tindakan ini tidak bisa dibatalkan. Confirm dialog dipakai hanya untuk aksi merusak atau tidak dapat dibalik.</p>
    </Modal>
    <Modal open={alertDlg} onClose={() => setAlertDlg(false)} title="Sesi berakhir"
      actions={<Button onClick={() => setAlertDlg(false)}>Mengerti</Button>}>
      <p>Alert dialog menyampaikan satu hal penting dan satu jalan keluar yang jelas.</p>
    </Modal>
    <Drawer open={drawer} onClose={() => setDrawer(false)} title="Drawer contoh">
      <p>Drawer untuk detail atau filter yang tidak perlu meninggalkan halaman. Di mobile, drawer navigasi masuk dari kiri.</p>
      <div className="stack"><Switch label="Hanya yang belum dibaca" defaultChecked /><Switch label="Sertakan arsip" /><Button onClick={() => setDrawer(false)}>Terapkan filter</Button></div>
    </Drawer>
    <Sheet open={sheet} onClose={() => setSheet(false)} title="Bottom sheet">
      <p>Sheet untuk aksi kontekstual di mobile, dengan grab handle dan radius 2XL di atas.</p>
      <div className="stack"><Button variant="secondary" onClick={() => setSheet(false)}>Bagikan</Button><Button variant="secondary" onClick={() => setSheet(false)}>Simpan ke koleksi</Button></div>
    </Sheet>
    <Guide use="Modal untuk keputusan yang memblokir; drawer/sheet untuk detail; dropdown untuk daftar aksi pendek; command palette untuk lompat cepat."
      a11y="role=dialog + aria-modal, label dari judul, focus trap, Esc, klik overlay menutup (kecuali keputusan kritis), fokus kembali ke pemicu."
      responsive="Modal maksimal 560px dan 88dvh; drawer 92vw di layar kecil; sheet menempel bawah." />
  </>);
}

const TABLE_ROWS = [
  { name: 'Button', group: 'Components', status: 'Stabil', updated: '2026-12-20' },
  { name: 'Icon Library', group: 'Iconography', status: 'Stabil', updated: '2026-12-26' },
  { name: 'Command Palette', group: 'Navigation', status: 'Baru', updated: '2026-12-26' },
  { name: 'Date Range Picker', group: 'Forms', status: 'Beta', updated: '2026-12-24' },
  { name: 'Data Table', group: 'Data Display', status: 'Stabil', updated: '2026-12-22' },
  { name: 'File Manager', group: 'Patterns', status: 'Beta', updated: '2026-12-25' },
];
function DataDisplay() {
  const [sortKey, setSortKey] = useState<'name' | 'group' | 'updated'>('name');
  const [asc, setAsc] = useState(true); const [q, setQ] = useState('');
  const rows = useMemo(() => TABLE_ROWS.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (asc ? 1 : -1) * a[sortKey].localeCompare(b[sortKey])), [sortKey, asc, q]);
  const head = (key: typeof sortKey, label: string) => (
    <th aria-sort={sortKey === key ? (asc ? 'ascending' : 'descending') : undefined}>
      <button style={{ border: 0, background: 'none', font: 'inherit', fontWeight: 800, color: 'inherit', display: 'inline-flex', gap: 6, alignItems: 'center', cursor: 'pointer', padding: '4px 0' }}
        onClick={() => { if (sortKey === key) setAsc(!asc); else { setSortKey(key); setAsc(true); } }}>
        {label}{sortKey === key ? (asc ? <SortAscending size={15} /> : <SortDescending size={15} />) : null}
      </button></th>
  );
  const chart = [42, 68, 55, 80, 63, 92, 74];
  const max = Math.max(...chart);
  return (<>
    <SectionHead overline="Components" title="Data Display" lead="Data table sortable, badge, avatar, status indicator, timeline, accordion, list, chart container, key-value, dan activity feed. Data di bawah adalah data contoh." />
    <Demo label="Data table — klik judul kolom untuk mengurutkan">
      <div style={{ maxWidth: 360, marginBottom: 14 }}><TextInput aria-label="Filter tabel" icon={<MagnifyingGlass size={18} />} placeholder="Filter nama komponen…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="table-wrap"><table className="doc">
        <thead><tr>{head('name', 'Komponen')}{head('group', 'Kelompok')}<th>Status</th>{head('updated', 'Diperbarui')}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.name}><td><strong>{r.name}</strong></td><td>{r.group}</td>
          <td><Badge tone={r.status === 'Stabil' ? 'success' : r.status === 'Baru' ? 'primary' : 'warning'}>{r.status}</Badge></td><td>{r.updated}</td></tr>)}
          {rows.length === 0 ? <tr><td colSpan={4}>Tidak ada baris yang cocok dengan filter.</td></tr> : null}</tbody>
      </table></div>
    </Demo>
    <div className="grid grid-2">
      <div className="card"><h4>Badge, avatar & status</h4>
        <div className="row"><Badge>Netral</Badge><Badge tone="success"><Check size={13} weight="bold" />Selesai</Badge><Badge tone="warning"><Clock size={13} />Menunggu</Badge><Badge tone="error"><X size={13} weight="bold" />Gagal</Badge><Badge tone="accent">Accent</Badge></div>
        <div className="row" style={{ marginTop: 16 }}>
          <span className="avatar-group"><Avatar name="Muhammad Abdurrahman" /><Avatar name="Hasna Tsaniya" /><Avatar name="Tiara Putri" /><Avatar name="+9" /></span>
          <span className="row" style={{ gap: 7 }}><span className="status-dot" style={{ background: 'var(--color-success)' }} />Online</span>
          <span className="row" style={{ gap: 7 }}><span className="status-dot" style={{ background: 'var(--color-warning)' }} />Sibuk</span>
          <span className="row" style={{ gap: 7 }}><span className="status-dot" style={{ background: 'var(--color-foreground-muted)' }} />Offline</span>
        </div>
        <dl className="kv" style={{ marginTop: 18 }}>
          <dt>Versi</dt><dd>2.0.0</dd><dt>Primary</dt><dd>#2341C4</dd><dt>Accent</dt><dd>#F0FFFA</dd><dt>Ikon</dt><dd>Phosphor eksklusif</dd>
        </dl></div>
      <div className="card"><h4>Chart container (data contoh)</h4>
        <svg viewBox="0 0 340 170" width="100%" role="img" aria-label={`Grafik batang contoh dengan nilai ${chart.join(', ')}`}>
          {chart.map((v, i) => { const h = (v / max) * 120; return (
            <g key={i}><rect x={18 + i * 46} y={140 - h} width="30" height={h} rx="8" fill={i === 5 ? 'var(--color-accent-strong)' : 'var(--color-primary)'} />
            <text x={33 + i * 46} y={132 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-foreground)">{v}</text>
            <text x={33 + i * 46} y={160} textAnchor="middle" fontSize="11" fill="var(--color-foreground-muted)">{['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][i]}</text></g>); })}
        </svg>
        <p className="small">Chart SVG sederhana dari data nyata di kode contoh; nilai selalu dilabeli teks, bukan hanya tinggi batang.</p></div>
      <div className="card"><h4>Timeline</h4>
        <ul className="timeline">
          <li><span className="t-dot" /><strong>Versi 2.0 dirilis</strong><p className="small" style={{ margin: 0 }}>Token semantik light/dark dan Icon Library penuh.</p></li>
          <li><span className="t-dot" /><strong>Audit kontras</strong><p className="small" style={{ margin: 0 }}>Rasio pasangan token utama dihitung dengan skrip.</p></li>
          <li><span className="t-dot" /><strong>Geometri ROUND dikunci</strong><p className="small" style={{ margin: 0 }}>Radius 6px sampai pill penuh di semua komponen.</p></li>
        </ul></div>
      <div className="card"><h4>Activity feed & list</h4>
        <ul className="list">
          <li><Avatar name="Hasna Tsaniya" size="sm" /><div style={{ flex: 1 }}><strong>Hasna</strong> mengomentari token warna<p className="small" style={{ margin: 0 }}>2 jam lalu · contoh</p></div><ChatCircle size={19} /></li>
          <li><Avatar name="Tiara Putri" size="sm" /><div style={{ flex: 1 }}><strong>Tiara</strong> menambahkan ikon ke favorit<p className="small" style={{ margin: 0 }}>Kemarin · contoh</p></div><Star size={19} /></li>
          <li><Avatar name="Muhammad Abdurrahman" size="sm" /><div style={{ flex: 1 }}><strong>Muhammad</strong> memperbarui changelog<p className="small" style={{ margin: 0 }}>Kemarin · contoh</p></div><FileText size={19} /></li>
        </ul></div>
    </div>
    <Demo label="Accordion">
      <Accordion items={[
        { title: 'Kapan memakai accordion?', body: 'Untuk konten sekunder yang bisa dibuka-tutup tanpa meninggalkan halaman, seperti FAQ atau rincian token. Konten utama jangan disembunyikan di accordion.' },
        { title: 'Apakah bisa dibuka dengan keyboard?', body: 'Ya. Header accordion adalah button dengan aria-expanded; Enter/Space membuka dan menutup.' },
        { title: 'Berapa item yang boleh terbuka?', body: 'Di sistem ini satu item terbuka pada satu waktu agar halaman tidak melompat terlalu jauh.' },
      ]} />
    </Demo>
    <Guide use="Tabel untuk membandingkan baris; list untuk urutan; key-value untuk satu entitas; timeline untuk urutan waktu."
      a11y="Header tabel memakai aria-sort, status disertai teks, chart punya label nilai dan aria-label ringkasan."
      responsive="Tabel bergeser horizontal di dalam wadahnya di layar kecil; halaman tidak pernah overflow." />
  </>);
}

function CalendarDemo() {
  const now = new Date(); const [cursor, setCursor] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [sel, setSel] = useState<number[]>([]);
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const startDay = (first.getDay() + 6) % 7; const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const monthName = cursor.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const pick = (d: number) => setSel(sel.length === 1 && sel[0] !== d ? [Math.min(sel[0], d), Math.max(sel[0], d)] : [d]);
  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{monthName}</strong>
        <span className="row" style={{ gap: 4 }}>
          <IconButton label="Bulan sebelumnya" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>‹</IconButton>
          <IconButton label="Bulan berikutnya" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>›</IconButton>
        </span>
      </div>
      <div className="cal" role="grid" aria-label={`Kalender ${monthName}`}>
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => <span className="dow" key={d}>{d}</span>)}
        {Array.from({ length: startDay }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => i + 1).map((d) => {
          const isToday = d === now.getDate() && cursor.getMonth() === now.getMonth() && cursor.getFullYear() === now.getFullYear();
          const inRange = sel.length === 2 && d > sel[0] && d < sel[1];
          return <button key={d} aria-pressed={sel.includes(d)} aria-label={`${d} ${monthName}${isToday ? ' (hari ini)' : ''}`}
            className={`${isToday ? 'today' : ''}${sel.includes(d) ? ' sel' : ''}${inRange ? ' range' : ''}`} onClick={() => pick(d)}>{d}</button>;
        })}
      </div>
      <p className="small" style={{ marginTop: 10 }}>{sel.length === 2 ? `Rentang terpilih: ${sel[0]}–${sel[1]} ${monthName}` : sel.length === 1 ? `Tanggal mulai: ${sel[0]} ${monthName}. Klik tanggal lain untuk rentang.` : 'Klik satu tanggal, lalu tanggal lain untuk memilih rentang.'}</p>
    </div>
  );
}

function NotificationDemo({ nav }: { nav?: (id: string) => void }) {
  const { clearAll, reset, notify, toast } = useNotifications();
  return (
    <div>
      <div style={{ maxWidth: 460 }}>
        <NotificationList onOpenItem={(item) => { if (item.target && nav) nav(item.target); }} />
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        <Button size="sm" onClick={() => notify({ kind: 'release', title: 'Notifikasi baru (contoh)', body: 'Baru ditambahkan dari demo; badge lonceng ikut berubah.' })}>Tambah notifikasi</Button>
        <Button size="sm" variant="outline" onClick={() => { clearAll(); toast({ kind: 'info', title: 'Semua notifikasi dihapus (contoh)', action: { label: 'Urungkan', onAction: reset } }); }}>Kosongkan</Button>
        <Button size="sm" variant="ghost" onClick={reset}>Pulihkan contoh</Button>
      </div>
      <p className="small" style={{ marginTop: 10 }}>Klik baris untuk menandai dibaca dan membuka tujuannya. Aksi tandai/hapus muncul saat hover atau fokus; di layar sentuh selalu terlihat. Membuka panel tidak menandai semuanya dibaca — itu keputusan eksplisit lewat tombol Tandai semua dibaca.</p>
    </div>
  );
}

function LayoutPatterns({ nav }: { nav: (id: string) => void }) {
  const toast = useToast(); const [color, setColor] = useState('#2341C4');
  const [folder, setFolder] = useState('Proyek');
  const files: Record<string, { name: string; kind: string }[]> = {
    'Proyek': [{ name: 'tokens.css', kind: 'CSS' }, { name: 'components.tsx', kind: 'TSX' }, { name: 'logo-lintanf-asli.svg', kind: 'SVG' }],
    'Dokumen': [{ name: 'AKSESIBILITAS.md', kind: 'MD' }, { name: 'HASIL-TES.md', kind: 'MD' }],
    'Arsip': [{ name: 'versi-1.zip', kind: 'ZIP' }],
  };
  return (<>
    <SectionHead overline="Patterns" title="Layout Patterns" lead="Pola siap pakai: calendar & date range picker, file manager sederhana, code block, copy button, color picker, theme selector, user profile menu, notification center, dan search command." />
    <div className="grid grid-2">
      <div><h3 style={{ marginTop: 0 }}>Calendar & date range</h3><CalendarDemo /></div>
      <div>
        <h3 style={{ marginTop: 0 }}>File manager sederhana</h3>
        <div className="card">
          <div className="row" style={{ gap: 6 }}>
            {Object.keys(files).map((f) => <Button key={f} size="sm" variant={folder === f ? 'primary' : 'secondary'} icon={<Folder size={16} />} onClick={() => setFolder(f)}>{f}</Button>)}
          </div>
          <ul className="list" style={{ marginTop: 10 }}>
            {files[folder].map((f) => <li key={f.name}><FileText size={20} /><span style={{ flex: 1 }}><strong>{f.name}</strong></span><Badge>{f.kind}</Badge>
              <IconButton label={`Unduh ${f.name} (contoh)`} onClick={() => toast({ kind: 'info', title: 'Contoh file manager', body: `${f.name} tidak benar-benar diunduh.` })}><UploadSimple size={17} style={{ transform: 'rotate(180deg)' }} /></IconButton></li>)}
          </ul>
        </div>
        <h3>Color picker</h3>
        <div className="card"><div className="row">
          <input type="color" aria-label="Pilih warna" value={color} onChange={(e) => setColor(e.target.value)}
            style={{ width: 56, height: 48, border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-surface)', padding: 4, cursor: 'pointer' }} />
          <div><strong>{color.toUpperCase()}</strong><p className="small" style={{ margin: 0 }}>Warna terpilih untuk pratinjau di samping.</p></div>
          <div style={{ width: 72, height: 48, borderRadius: 'var(--radius-md)', background: color }} aria-hidden />
          <CopyButton text={color.toUpperCase()} label="Salin hex" />
        </div></div>
      </div>
    </div>
    <Demo label="Profile menu, notification center, theme selector, search command">
      <div className="row">
        <Menu label="Menu profil" trigger={({ open, toggle }) => <button className="btn btn-secondary" aria-haspopup="menu" aria-expanded={open} onClick={toggle}><Avatar name="Muhammad Abdurrahman" size="sm" />Muhammad</button>}>
          {(close) => (<>
            <button role="menuitem" onClick={() => { close(); toast({ kind: 'info', title: 'Profil (contoh)' }); }}><User size={18} />Profil saya</button>
            <button role="menuitem" onClick={() => { close(); toast({ kind: 'info', title: 'Pengaturan (contoh)' }); }}><GearSix size={18} />Pengaturan</button>
            <hr />
            <button role="menuitem" className="danger" onClick={() => { close(); toast({ kind: 'info', title: 'Keluar (contoh)' }); }}><SignOut size={18} />Keluar</button>
          </>)}
        </Menu>
        <span className="small">Pusat notifikasi hidup ada di lonceng topbar dan demo lengkapnya di bawah. Theme selector juga di topbar (Light / Dark / System). Search command: <kbd>Ctrl</kbd>+<kbd>K</kbd>.</span>
      </div>
    </Demo>
    <Demo label="Pusat notifikasi — panel yang sama dengan lonceng topbar">
      <NotificationDemo nav={nav} />
    </Demo>
    <CodeBlock title="Code block + copy button" code={`import { House } from "@phosphor-icons/react";\n\n<House size={24} weight="regular" />`} />
    <Guide use="Pola menghemat keputusan: pakai pola yang ada sebelum membuat varian baru."
      a11y="Kalender adalah grid tombol berlabel tanggal lengkap; menu profil/notifikasi bisa ditutup Esc dan klik luar."
      responsive="Dua kolom pola menjadi satu kolom di mobile; kalender tetap 7 kolom dengan target 40px+." />
  </>);
}

function Responsive() {
  return (<>
    <SectionHead overline="Guidelines" title="Responsive Guidelines" lead="Breakpoint terdokumentasi dan perilaku shell di tiap lebar. Tidak ada overflow horizontal di 320, 375, 430, 768, 1024, 1280, 1440, dan 1920px." />
    <div className="table-wrap"><table className="doc"><thead><tr><th>Lebar</th><th>Navigasi</th><th>Konten</th></tr></thead><tbody>
      <tr><td>320–767px (mobile)</td><td>Bottom navigation + drawer hamburger</td><td>Satu kolom, padding 16px, tombol utama boleh penuh</td></tr>
      <tr><td>768–1023px (tablet)</td><td>Sidebar icon-only 68px, bisa diperluas 248px</td><td>Grid 2 kolom, padding 18px</td></tr>
      <tr><td>1024px+ (desktop)</td><td>Sidebar icon-only 76px default, expanded 272px</td><td>Konten maks 1180px, grid 3–4 kolom</td></tr>
    </tbody></table></div>
    <ul>
      <li>Target sentuh kontrol utama minimal 44×44px di semua lebar.</li>
      <li>Grid memakai <code>auto-fit + minmax(min(…,100%),1fr)</code> agar tidak pernah memaksa overflow.</li>
      <li>Tabel lebar bergeser di dalam wadahnya sendiri, bukan menggeser halaman.</li>
      <li>Tipografi display memakai <code>clamp()</code> agar mengecil halus di layar sempit.</li>
    </ul>
    <Alert tone="info" icon={<DeviceMobile size={22} weight="fill" />} title="Uji di perangkat nyata">
      Emulasi lebar membuktikan layout, bukan rasa sentuh. Periksa bottom navigation dan sheet di ponsel sungguhan sebelum rilis.
    </Alert>
  </>);
}

function Accessibility() {
  return (<>
    <SectionHead overline="Guidelines" title="Accessibility" lead="Target WCAG 2.2 AA: kontras terhitung, keyboard penuh, focus terlihat, HTML semantik, ARIA seperlunya, dan status yang tidak hanya warna." />
    <div className="grid grid-2">
      {[
        ['Kontras', 'Rasio pasangan token utama light & dark dihitung skrip scripts/contrast.mjs dan dicatat angkanya di docs/AKSESIBILITAS.md. Teks normal ≥ 4.5:1, teks besar & komponen UI ≥ 3:1.'],
        ['Keyboard', 'Semua aksi bisa dicapai Tab; tabs memakai panah; dialog menjebak fokus dan Esc menutup; skip link melompat ke konten.'],
        ['Fokus terlihat', 'Cincin fokus 3px --color-focus-ring dengan offset 2px di semua elemen interaktif.'],
        ['Formulir', 'Label terlihat, error role=alert + aria-invalid, helper text sebelum kesalahan terjadi.'],
        ['Status bukan hanya warna', 'Sukses/gagal/menunggu selalu ikon + teks. Indikator online disertai kata “Online”.'],
        ['Gerak', 'prefers-reduced-motion mematikan translasi dan shimmer; konten tetap terbaca penuh.'],
      ].map(([t, b]) => <div className="card" key={t}><h4>{t}</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{b}</p></div>)}
    </div>
    <Demo label="Coba keyboard di sini">
      <div className="row"><Button>Tab ke saya</Button><Button variant="outline">Lalu ke saya</Button>
        <Switch label="Switch keyboard" defaultChecked /></div>
      <p className="small" style={{ marginTop: 10 }}>Tekan Tab berulang kali: cincin fokus harus selalu terlihat jelas di kedua tema.</p>
    </Demo>
  </>);
}

function ThemeSection({ mode }: { mode: 'dark' | 'light' }) {
  const dark = mode === 'dark';
  return (<>
    <SectionHead overline="Themes" title={dark ? 'Dark Mode' : 'Light Mode'}
      lead={dark ? 'Permukaan gelap berlapis (#0C1020 → #141A2E → #1B2340), primary diterangkan agar AA, accent #F0FFFA dipertahankan persis, border mengambil peran pemisah dari bayangan.'
        : 'Latar #F7F8FC, permukaan putih, primary #2341C4 penuh, accent #F0FFFA sebagai permukaan lembut. Tema bawaan untuk dokumentasi dan formulir panjang.'} />
    <div className="theme-pane" data-theme={mode}>
      <p className="demo-label">Pratinjau {mode}</p>
      <BrandLogo style={{ width: 'min(300px, 100%)' }} label={`Logo LINTANG ${mode}`} />
      <h3 style={{ marginTop: 16 }}>Judul di tema {mode}</h3>
      <p>Teks sekunder tetap terbaca; aksi utama tetap paling menonjol.</p>
      <div className="row"><Button>Aksi utama</Button><Button variant="secondary">Sekunder</Button><Badge tone="accent">Accent</Badge><Badge tone="success">Berhasil</Badge></div>
      <div style={{ marginTop: 16, maxWidth: 420 }}><Field label="Email" htmlFor={undefined}><TextInput type="email" placeholder="nama@contoh.id" /></Field></div>
    </div>
    <ul>
      <li>Switcher di topbar: Light / Dark / System, persisten di <code>localStorage</code>.</li>
      <li>Skrip inline di <code>index.html</code> menerapkan tema sebelum render pertama — tanpa flash.</li>
      <li>Semua komponen memakai token, jadi tidak ada komponen yang “lupa” tema.</li>
    </ul>
  </>);
}

function Usage() {
  return (<>
    <SectionHead overline="Guidelines" title="Usage Guidelines" lead="Aturan praktis memakai sistem ini di produk nyata." />
    <div className="grid grid-2">
      {[
        ['Mulai dari token', 'Tulis CSS dengan var(--color-…), var(--space-…), var(--radius-…). Hex mentah hanya di tokens.css.'],
        ['Satu primary per layar', 'Bila semua tombol primary, tidak ada yang utama. Turunkan sisanya ke secondary/outline/ghost.'],
        ['Ikon Phosphor saja', 'Impor dari @phosphor-icons/react; weight regular bawaan, bold untuk penekanan kecil.'],
        ['Label konkret', 'Tombol kata kerja + objek. Error menyebut cara memperbaiki. Empty state menyebut langkah berikutnya.'],
        ['Jangan karang data', 'Angka contoh ditandai contoh. Metrik produk harus berasal dari sumber nyata.'],
        ['Uji dua tema + mobile', 'Setiap layar baru diperiksa light, dark, 375px, dan keyboard sebelum dianggap selesai.'],
      ].map(([t, b]) => <div className="card" key={t}><h4>{t}</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{b}</p></div>)}
    </div>
    <CodeBlock title="Memasang di proyek React" code={`npm install @phosphor-icons/react @fontsource/montserrat\n\n// main.tsx\nimport "@fontsource/montserrat/400.css";\nimport "@fontsource/montserrat/700.css";\nimport "@fontsource/montserrat/800.css";\nimport "./tokens.css";`} />
  </>);
}

function DoDont() {
  const pairs: [string, string][] = [
    ['Satu tombol primary “Simpan perubahan”, sisanya outline/ghost.', 'Tiga tombol primary sejajar yang berebut perhatian.'],
    ['Radius pill untuk aksi, XL untuk kartu, konsisten di semua layar.', 'Radius acak: kartu 4px, tombol 8px, dialog 20px tanpa skala.'],
    ['Status “Gagal” dengan ikon X dan teks penjelas.', 'Hanya titik merah tanpa kata apa pun.'],
    ['Ikon Phosphor satu keluarga, weight konsisten.', 'Campuran Lucide, Material, dan emoji sebagai ikon.'],
    ['Label form terlihat di atas kolom.', 'Placeholder sebagai satu-satunya label yang hilang saat mengetik.'],
    ['Motion menjelaskan perubahan (panel masuk dari kanan).', 'Lingkaran melayang dan gradient neon tanpa fungsi.'],
  ];
  return (<>
    <SectionHead overline="Guidelines" title="Do and Don't" lead="Pasangan lakukan/hindari yang paling sering menentukan kualitas hasil akhir." />
    <div className="stack">
      {pairs.map(([doText, dontText]) => (
        <div className="dodont" key={doText}>
          <div className="do-card"><div className="row"><CheckCircle size={22} weight="fill" /><strong>Lakukan</strong></div><p style={{ marginTop: 8 }}>{doText}</p></div>
          <div className="dont-card"><div className="row"><XCircle size={22} weight="fill" /><strong>Hindari</strong></div><p style={{ marginTop: 8 }}>{dontText}</p></div>
        </div>
      ))}
    </div>
  </>);
}

function Playground() {
  const [variant, setVariant] = useState<'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'accent'>('primary');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [state, setState] = useState<'normal' | 'loading' | 'disabled'>('normal');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [radius, setRadius] = useState(999); const [pad, setPad] = useState(22);
  const [label, setLabel] = useState('Simpan perubahan');
  const code = `<Button variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''}${state === 'loading' ? ' loading' : ''}${state === 'disabled' ? ' disabled' : ''}>\n  ${label}\n</Button>`;
  return (<>
    <SectionHead overline="Playground" title="Component Playground" lead="Ubah varian, ukuran, state, tema, radius, dan spacing token — pratinjau memakai komponen produksi sungguhan, lalu salin kodenya." />
    <div className="grid grid-2">
      <div className="demo" style={{ margin: 0 }}>
        <p className="demo-label">Kontrol</p>
        <div className="stack">
          <Field label="Label tombol" htmlFor="pg-label"><TextInput id="pg-label" value={label} onChange={(e) => setLabel(e.target.value)} /></Field>
          <div><p className="demo-label" style={{ marginBottom: 8 }}>Varian</p>
            <Segmented label="Varian tombol" value={variant} onChange={setVariant} options={(['primary', 'secondary', 'outline', 'ghost', 'destructive', 'accent'] as const).map((v) => ({ id: v, label: v }))} /></div>
          <div className="row">
            <div><p className="demo-label" style={{ marginBottom: 8 }}>Ukuran</p>
              <Segmented label="Ukuran tombol" value={size} onChange={setSize} options={[{ id: 'sm', label: 'sm' }, { id: 'md', label: 'md' }, { id: 'lg', label: 'lg' }]} /></div>
            <div><p className="demo-label" style={{ marginBottom: 8 }}>State</p>
              <Segmented label="State tombol" value={state} onChange={setState} options={[{ id: 'normal', label: 'Normal' }, { id: 'loading', label: 'Loading' }, { id: 'disabled', label: 'Disabled' }]} /></div>
            <div><p className="demo-label" style={{ marginBottom: 8 }}>Tema pratinjau</p>
              <Segmented label="Tema pratinjau" value={theme} onChange={setTheme} options={[{ id: 'light', label: 'Light', icon: <Sun size={16} /> }, { id: 'dark', label: 'Dark', icon: <Moon size={16} /> }]} /></div>
          </div>
          <div><p className="demo-label" style={{ marginBottom: 2 }}>Radius: {radius >= 999 ? 'full (pill)' : `${radius}px`}</p>
            <Slider label="Radius tombol" value={radius >= 999 ? 40 : radius} min={0} max={40} onChange={(v) => setRadius(v >= 40 ? 999 : v)} /></div>
          <div><p className="demo-label" style={{ marginBottom: 2 }}>Padding horizontal (spacing): {pad}px</p>
            <Slider label="Padding horizontal" value={pad} min={10} max={44} onChange={setPad} /></div>
        </div>
      </div>
      <div>
        <div className="theme-pane" data-theme={theme} style={{ minHeight: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <p className="demo-label">Pratinjau {theme}</p>
          <Button variant={variant} size={size === 'md' ? undefined : size} loading={state === 'loading'} disabled={state === 'disabled'}
            style={{ borderRadius: radius, paddingLeft: pad, paddingRight: pad }}>{label}</Button>
          <div className="row"><Badge tone="accent">--radius-{radius >= 999 ? 'full' : 'kustom'}</Badge><Badge>--color-{variant === 'accent' ? 'accent' : variant}</Badge></div>
        </div>
        <CodeBlock title="Kode hasil playground" code={code} />
        <div className="card"><h4>Token terkait</h4>
          <dl className="kv">
            <dt>Warna</dt><dd><code>--color-{variant}</code> / <code>--color-{variant}-foreground</code></dd>
            <dt>Radius</dt><dd><code>--radius-full</code> (bawaan tombol)</dd>
            <dt>Motion</dt><dd><code>--motion-fast</code> + <code>--ease-spring</code> saat press</dd>
            <dt>Target</dt><dd>44px (md) · 36px (sm) · 54px (lg)</dd>
          </dl></div>
      </div>
    </div>
  </>);
}

function Changelog() {
  return (<>
    <SectionHead overline="Releases" title="Changelog" lead="Riwayat perubahan sistem desain. Versi mengikuti semver: mayor untuk perubahan token/komponen yang mematahkan, minor untuk tambahan, patch untuk perbaikan." />
    <ul className="timeline changelog" style={{ marginTop: 20 }}>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.6</strong><Badge tone="primary">Saat ini</Badge><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Galaksi pembuka dihapus, diganti pick warna tema</strong>: section Infinity Canvas dicabut tuntas, alur masuk kembali hero full screen bubar-bersatu Buka Desain. Pengguna kini bisa memilih warna tema sendiri (preset, pemilih bebas, hex) dan seluruh warna sistem mengikutinya, tersimpan persisten, reset ke biru LINTANG.</li>
          <li><strong>Ikon center dipertahankan</strong>: selisih pusat ikon sidebar dan bottom nav tetap &le;1px terukur.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.5</strong><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Galaksi pembuka</strong>: Infinity Canvas Originkit verbatim dengan tile galaksi lokal, drag dan zoom, tombol lanjut ke hero bubar-bersatu. (Dihapus di 2.7.6.)</li>
          <li><strong>Ikon center terukur</strong>: ikon sidebar collapsed sebelumnya bergeser 6px ke kiri karena gap ke label tersembunyi tetap dihitung; sekarang tepat di tengah (selisih &le;1px terukur), logo collapsed juga center.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.4</strong><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Scrollbar selaras sistem</strong>: tipis, round, warna token, tanpa tombol panah di sidebar, drawer, panel notifikasi, kode/tabel, dan halaman — sebelumnya scrollbar native tebal abu-abu mencolok (bukti screenshot pemilik).</li>
          <li><strong>Logo sidebar utuh</strong>: collapsed vertikal terbaca, tidak lagi serpihan terjepit; expanded teks versi tidak terpotong scrollbar.</li>
          <li><strong>Fase bubar berjangkar</strong>: pill logo + petunjuk memuncak di tengah bubar lalu hilang, halaman tidak terasa kosong rusak.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.3</strong><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Animasi drawer navbar halus</strong>: sebelumnya keyframes <code>clip-path</code> lingkaran dianimasikan tiap frame (patah-patah di HP), item berurutan sampai lebih dari 1 detik, dan menutup langsung hilang tanpa animasi. Sekarang drawer selalu terpasang dan buka/tutup murni transition transform + opacity yang bisa diinterupsi di tengah, backdrop fade, item masuk berurutan cepat, scroll terkunci selama terbuka.</li>
          <li><strong>Band Review Semua lega dan terbaca</strong>: padding dan jarak teks ke tombol diperlebar, tombol tidak menempel tepi, di mobile tombol turun dengan jarak lega; teks tombol dark terang di atas pill gelap (sebelumnya biru tua hampir tak terbaca).</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.2</strong><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Navbar mobile tidak pernah mati</strong>: section yang bukan tujuan bottom-nav langsung (mis. Changelog, Data Display) kini menandai induk kelompoknya sebagai pill aktif berlabel, morph tetap berjalan saat pindah.</li>
          <li><strong>Changelog mobile seimbang</strong>: daftar isi tidak lagi mewarisi padding timeline bersarang yang menjepit teks; versi, badge, dan tanggal sebaris ringkas, isi lebar penuh terbaca tanpa diperkecil.</li>
          <li><strong>Bar atas full</strong>: topbar membentang penuh selebar layar dan dokumen tidak lagi melebar melewati viewport di halaman changelog.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.1</strong><span className="small">2 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Perbaikan sisa samar transisi</strong>: opacity elemen hero sebelumnya berhenti di 0,18 sehingga elemen fase sebelumnya terlihat transparan di belakang fase bersatu (bukti screenshot HP pemilik). Sekarang opacity mencapai tepat 0 dan fase yang lewat dimatikan dengan <code>visibility: hidden</code> dua arah; gate juga hilang total saat scroll naik ke hero.</li>
          <li><strong>Standar ikon UI Phosphor bold</strong> (round, sedikit tebal) lewat <code>IconContext</code>; fill untuk status/aktif, duotone untuk ilustrasi fungsional. Katalog tetap 1.512 ikon, enam weight, default pratinjau bold.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.7.0</strong><span className="small">1 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Navbar mobile pill morph</strong>: item aktif melebar menampilkan ikon dan label sebaris, item lain hanya ikon; pindah item bermorph spring, label menyusut dan muncul mengikuti. Nama aksesibel item tidak aktif tetap ada, target sentuh 52px, safe-area dihormati.</li>
          <li><strong>Halaman About</strong> (section ke-30, grup Mulai): hanya nama Muhammad Abdurrahman As-Syauqi, produk LINTANG Design System, dan GitHub codingkanfactory. Hitungan section 29 → 30 diperbarui di KPI, chart (Mulai 5), chip bersatu, dan panel Sistem hero.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.6.0</strong><span className="small">1 Januari 2027</span></div>
        <ul className="changelog-items">
          <li><strong>Audit slop menyeluruh</strong> memakai semua skill desain (tactile precision, anti-slop, impeccable, emil/improve-animations, better typography/colors/layout/microcopy, frontend aesthetics, humanizer, vercel guidelines, verify rendered) — laporan per skill di <code>docs/AUDIT-SLOP.md</code>. Design system tidak dihilangkan: identitas ROUND, token, Montserrat, Phosphor 1.512 ikon, hero/bubar/bersatu/Buka Desain, hamburger morph, 29 section tetap utuh.</li>
          <li>Dirapikan: warna dan radius intro menjadi token semantik, glass blur dihapus, avatar hanya dari ramp token, teks versi basi diselaraskan, label mungil naik ke lantai caption, input mobile 16px, angka tabular, hover gerak digerbang pointer halus, petunjuk scroll berhenti berputar, grid kartu setinggi isi, microcopy dipadatkan.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.5.0</strong><span className="small">31 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Halaman pertama dibuka <strong>hero full screen Originkit hero-90</strong> (source verbatim di <code>src/originkit/</code>, kubus puzzle BULAT/TAKTIL/HIDUP/ARAH, font Michroma/Switzer lokal di <code>public/originkit/hero-90/</code>). Saat scroll elemen hero <strong>bubar</strong> menyebar lalu elemen section kedua <strong>bersatu</strong> kembali di sekitar tombol <strong>Buka Desain</strong>, yang menuju dashboard dengan elemen masuk bubar lalu bersatu.</li>
          <li><strong>Hamburger morph</strong>: garis menyatu berputar menjadi X, panel menu/drawer membesar bermorph dari tombol, item masuk berurutan; Esc dan klik luar menutup, fokus kembali.</li>
          <li>Dashboard, KPI, review seluruh elemen, Review Semua, pinned, horizontal, notifikasi, Filosofi Logo, 29 section, dan katalog 1.512 ikon tetap utuh; yang berubah pintu masuknya.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.4.0</strong><span className="small">26 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Halaman khusus <strong>Filosofi Logo</strong> (section ke-29, grup Mulai): mengapa mengambil nama LINTANG — bintang sebagai pemandu arah, standar tertinggi, dan titik fokus; anatomi konsep {BRAND} (escape + kurung array menjembatani seni dan kode); array [ design, sistem, deploy ]; ruang aman, ukuran minimum, dan Do &amp; Don’t logo visual.</li>
          <li>Aturan teks diselaraskan di Brand Identity, footer, dan label logo: teks biasa ditulis LINTANG, artwork logo apa adanya; konsep {BRAND} dijelaskan sebagai asal-usul/filosofi, bukan dihapus.</li>
          <li>Hitungan section diperbarui jujur 28 → 29 di KPI dashboard, chart section per kelompok (Mulai 4), dan teks review.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.3.0</strong><span className="small">26 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Sistem notifikasi lengkap hasil riset Pinterest, Apple HIG, Material, GitHub, dan Linear: pusat notifikasi di lonceng topbar (badge belum-dibaca bermorph, grup waktu Hari ini/Kemarin/Lebih lama, filter Semua/Belum dibaca, tandai dibaca, hapus, tandai semua, empty state), toast bertumpuk maks 3 dengan empat jenis, satu aksi Urungkan, progress yang berhenti saat hover/fokus, serta banner inline dan notification card satu anatomi round.</li>
          <li>Unread ditandai titik + tint + judul bold (bukan warna saja); error tetap bisa ditemukan di panel setelah toast hilang; data contoh ditandai contoh.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.2.0</strong><span className="small">26 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Halaman pertama menjadi dashboard landing page: hero dengan tile plush berlogo (komponen Originkit Plush Tile dipakai apa adanya, artwork-nya logo pemilik), kartu KPI, bento ringkasan, dan review seluruh elemen dengan komponen produksi yang hidup.</li>
          <li>Tombol Review Semua membawa pengunjung ke dokumentasi lengkap; tiap panel review mengarah ke section detailnya.</li>
          <li>Di teks biasa nama brand ditulis LINTANG; di elemen logo, artwork logo tampil apa adanya tanpa diubah.</li>
          <li>Pinned prinsip dan horizontal journey tetap hidup di bawah dashboard; 28 section, katalog Phosphor, token, dan playground tidak berubah.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.1.0</strong><span className="small">26 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Logo baru pemilik (LINTANF.svg) dipakai apa adanya, disusun horizontal di sidebar, hero, brand identity, drawer, tema, dan favicon; menggantikan logo lama.</li>
          <li>Semua elemen bermorph dan beranimasi: indikator aktif meluncur, tombol/kartu/input/overlay bermorph radius dan clip-path, ganti tema bermorph.</li>
          <li>Overview menjadi scroll story: hero logo morph + hyper frame kinetic + parallax, pinned section prinsip, dan horizontal journey lima langkah dengan penanda progres.</li>
          <li>Reduced-motion mematikan parallax/pinned/horizontal/kinetic dan menampilkan keadaan akhir; dokumentasi Motion diperbarui dengan contoh hidup.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row changelog-head"><strong>2.0.0</strong><span className="small">26 Desember 2026</span></div>
        <ul className="changelog-items">
          <li>Token semantik lengkap light &amp; dark sebagai CSS variables satu sumber.</li>
          <li>Icon Library: seluruh ikon Phosphor dienumerasi dari paket, pencarian, filter kelompok nama, 6 weight, salin import.</li>
          <li>Component library interaktif: forms tervalidasi, overlays dengan focus trap, data table sortable, command palette.</li>
          <li>Shell responsif: sidebar icon-only/expanded, bottom navigation mobile, theme switcher persisten tanpa flash.</li>
          <li>Dokumentasi 28 section termasuk Playground dengan komponen produksi.</li>
        </ul></li>
      <li><span className="t-dot" /><div className="row"><strong>1.x</strong><span className="small">Sebelumnya</span></div>
        <p>Iterasi design system terdahulu (termasuk varian terpadu dan full-stack) menjadi bahan audit untuk penyatuan di 2.0; proyek lama tidak diubah.</p></li>
    </ul>
  </>);
}

export const SECTIONS: SectionDef[] = [
  { id: 'overview', label: 'Dashboard', group: 'Mulai', icon: I(House), render: (nav) => <DashboardLanding nav={nav} /> },
  { id: 'brand', label: 'Brand Identity', group: 'Mulai', icon: I(Sparkle), render: (nav) => <Brand nav={nav} /> },
  { id: 'filosofi-logo', label: 'Filosofi Logo', group: 'Mulai', icon: I(Star), render: (nav) => <LogoPhilosophy nav={nav} /> },
  { id: 'about', label: 'About', group: 'Mulai', icon: I(User), render: (nav) => <About nav={nav} /> },
  { id: 'principles', label: 'Design Principles', group: 'Mulai', icon: I(Compass), render: () => <Principles /> },
  { id: 'foundations', label: 'Foundations', group: 'Foundations', icon: I(Stack), render: (nav) => <Foundations nav={nav} /> },
  { id: 'colors', label: 'Colors', group: 'Foundations', icon: I(Palette), render: () => <Colors /> },
  { id: 'typography', label: 'Typography', group: 'Foundations', icon: I(TextAa), render: () => <Typography /> },
  { id: 'spacing', label: 'Spacing', group: 'Foundations', icon: I(Rows), render: () => <Spacing /> },
  { id: 'radius', label: 'Border Radius', group: 'Foundations', icon: I(CirclesThree), render: () => <Radius /> },
  { id: 'elevation', label: 'Elevation', group: 'Foundations', icon: I(Stack), render: () => <Elevation /> },
  { id: 'motion', label: 'Motion', group: 'Foundations', icon: I(Wind), render: () => <Motion /> },
  { id: 'iconography', label: 'Iconography', group: 'Foundations', icon: I(Shapes), render: (nav) => <Iconography nav={nav} /> },
  { id: 'icon-library', label: 'Icon Library', group: 'Foundations', icon: I(SquaresFour), render: () => <IconLibrarySection /> },
  { id: 'buttons', label: 'Buttons', group: 'Components', icon: I(CursorClick), render: () => <Buttons /> },
  { id: 'forms', label: 'Forms', group: 'Components', icon: I(Textbox), render: () => <Forms /> },
  { id: 'navigation', label: 'Navigation', group: 'Components', icon: I(SidebarSimple), render: (nav) => <NavigationDemo nav={nav} /> },
  { id: 'cards', label: 'Cards', group: 'Components', icon: I(CardsGlyph), render: () => <Cards /> },
  { id: 'feedback', label: 'Feedback', group: 'Components', icon: I(Bell), render: () => <Feedback /> },
  { id: 'overlays', label: 'Overlays', group: 'Components', icon: I(ArrowsOut), render: () => <Overlays /> },
  { id: 'data-display', label: 'Data Display', group: 'Components', icon: I(Table), render: () => <DataDisplay /> },
  { id: 'layout-patterns', label: 'Layout Patterns', group: 'Patterns', icon: I(Layout), render: (nav) => <LayoutPatterns nav={nav} /> },
  { id: 'responsive', label: 'Responsive Guidelines', group: 'Guidelines', icon: I(DeviceMobile), render: () => <Responsive /> },
  { id: 'accessibility', label: 'Accessibility', group: 'Guidelines', icon: I(PersonArmsSpread), render: () => <Accessibility /> },
  { id: 'dark-mode', label: 'Dark Mode', group: 'Guidelines', icon: I(Moon), render: () => <ThemeSection mode="dark" /> },
  { id: 'light-mode', label: 'Light Mode', group: 'Guidelines', icon: I(Sun), render: () => <ThemeSection mode="light" /> },
  { id: 'usage', label: 'Usage Guidelines', group: 'Guidelines', icon: I(BookOpen), render: () => <Usage /> },
  { id: 'do-dont', label: "Do and Don't", group: 'Guidelines', icon: I(CheckCircle), render: () => <DoDont /> },
  { id: 'playground', label: 'Component Playground', group: 'Guidelines', icon: I(SlidersHorizontal), render: () => <Playground /> },
  { id: 'changelog', label: 'Changelog', group: 'Guidelines', icon: I(Clock), render: () => <Changelog /> },
];
