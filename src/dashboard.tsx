import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowRight, Bell, Cards as CardsGlyph, ChartBar, CheckCircle, CursorClick, House, Info, Layout,
  MagnifyingGlass, Palette, Shapes, ShieldCheck, SlidersHorizontal, Sparkle, Stack, Star, Table, TextAa,
  Textbox, TrendUp, Wind, ArrowsOut,
} from '@phosphor-icons/react';
import {
  Accordion, Alert, Avatar, Badge, Button, Checkbox, Field, Menu, Modal, Pagination, Progress,
  ProgressCircle, Segmented, Slider, Switch, Tabs, TextInput, Tooltip, useToast,
} from './components';
import { BrandLogo, CountUp, MorphWord, Reveal, Scramble, useReducedMotion } from './motion';
import { HorizontalJourney, PinnedPrinciples } from './story';

/* Dashboard landing page LINTANG: pintu masuk sebelum dokumentasi.
   Teks biasa memakai nama LINTANG; elemen logo memakai artwork logo apa
   adanya (BrandLogo dan tile plush berlogo). Review seluruh elemen memakai
   komponen produksi yang benar-benar bekerja. */

const PlushTile = lazy(() => import('originkit/PlushTile'));

/* Satu sumber kebenaran angka tes: badge plush dan kartu KPI membaca
   konstanta yang sama. Perbarui di sini saja tiap rilis (smoke + motion). */
export const SMOKE_TESTS = 133;
export const MOTION_TESTS = 42;
export const TOTAL_TESTS = SMOKE_TESTS + MOTION_TESTS;

function PlushLogo() {
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 2500); return () => clearTimeout(t); }, []);
  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebgl(!!c.getContext('webgl2'));
    } catch { setWebgl(false); }
  }, []);
  if (webgl === false) {
    return (
      <div className="plush-fallback" data-testid="plush-fallback">
        <BrandLogo className="big" label="Logo LINTANG" />
        <p className="small">WebGL2 tidak tersedia di browser ini, logo ditampilkan statis.</p>
      </div>
    );
  }
  return (
    <div className="plush-wrap" data-testid="plush-tile" role="img"
      aria-label="Tile plush berlogo LINTANG, bulunya bereaksi terhadap kursor">
      {!mounted ? <div className="plush-fallback" style={{ width: '100%', aspectRatio: 'auto', height: '100%' }}><BrandLogo className="big" label="Logo LINTANG" /></div> : (
      <Suspense fallback={<div className="plush-fallback"><BrandLogo className="big" label="Logo LINTANG" /></div>}>
        <PlushTile
          image={{ src: '/plush-logo.png', alt: 'Logo LINTANG' }}
          artwork={{ fit: 'contain', size: 94, offsetY: 0 }}
          background="#141E5E"
          furColor="#F3EDE4"
          fur={{ flow: 'art', lift: 5, frizz: 6, length: 6, density: 2.5 }}
          scale={104}
          radius={48}
          puff={5}
          breeze={reduced ? 0 : 1}
          entrance={{ animate: !reduced, delay: 0.1, duration: 1.6 }}
          response={{ reach: 5, parallax: 4, strength: 6 }}
        />
      </Suspense>)}
      <span className="plush-chip chip-a"><Shapes size={16} weight="bold" aria-hidden />1.512 ikon</span>
      <span className="plush-chip chip-b"><CheckCircle size={16} weight="bold" aria-hidden />Tes {TOTAL_TESTS}/{TOTAL_TESTS}</span>
    </div>
  );
}

function Kpi({ icon, value, suffix, label, delta }: {
  icon: React.ReactNode; value: number; suffix?: string; label: string; delta: string;
}) {
  return (
    <article className="dash-card kpi">
      <div className="kpi-top"><span className="icon-tile" aria-hidden>{icon}</span>
        <span className="delta-chip"><TrendUp size={14} weight="bold" aria-hidden />{delta}</span></div>
      <strong className="kpi-num"><CountUp value={value} suffix={suffix} /></strong>
      <span className="small">{label}</span>
    </article>
  );
}

const GROUP_BARS: [string, number][] = [
  ['Mulai', 5], ['Foundations', 9], ['Components', 7], ['Patterns', 1], ['Guidelines', 8],
];

function ReviewCard({ icon, title, desc, target, nav, children }: {
  icon: React.ReactNode; title: string; desc: string; target: string;
  nav: (id: string) => void; children: React.ReactNode;
}) {
  return (
    <article className="dash-card review-card">
      <header>
        <span className="icon-tile" aria-hidden>{icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3>{title}</h3><p className="small">{desc}</p>
        </div>
      </header>
      <div className="review-body">{children}</div>
      <footer>
        <Button variant="ghost" size="sm" icon={<ArrowRight size={16} weight="bold" />}
          onClick={() => nav(target)} aria-label={`Buka section ${title}`}>Buka section</Button>
      </footer>
    </article>
  );
}

export function DashboardLanding({ nav, scatterIn = false }: { nav: (id: string) => void; scatterIn?: boolean }) {
  const toast = useToast();
  const [tab, setTab] = useState('ringkas');
  const [page, setPage] = useState(2);
  const [modal, setModal] = useState(false);
  const [volume, setVolume] = useState(64);
  const [notify, setNotify] = useState(true);
  const [agree, setAgree] = useState(true);
  const [seg, setSeg] = useState('semua');

  return (<div className={`dashboard${scatterIn ? ' scatter-in' : ''}`} data-testid="dashboard">
    {/* ---------- HERO DASHBOARD ---------- */}
    <section className="dash-hero" aria-label="Dashboard LINTANG Design System">
      <div className="dash-hero-text">
        <Badge tone="accent"><Sparkle size={14} weight="fill" aria-hidden /> Dashboard · Versi 2.7.6</Badge>
        <p className="overline" style={{ marginTop: 18 }}>
          <Scramble text="LINTANG Design System · Review seluruh elemen" speed={6} />
        </p>
        <h1>LINTANG Design System
          <span style={{ display: 'block' }}>Antarmuka yang <MorphWord words={['Bulat.', 'Taktil.', 'Hidup.', 'Konsisten.']} className="morph-word" /></span>
        </h1>
        <p className="lead">Token, 1.512 ikon Phosphor, komponen, dan motion dalam satu dashboard. Gerakkan kursor di atas tile plush berlogo, bulunya bereaksi. Gulir untuk meninjau semua elemennya.</p>
        <div className="row" style={{ marginTop: 22 }}>
          <Button size="lg" icon={<ArrowRight size={19} weight="bold" />} onClick={() => nav('foundations')}
            data-testid="review-semua-hero">Review Semua</Button>
          <Button size="lg" variant="outline" onClick={() => nav('playground')}>Coba Playground</Button>
          <Button size="lg" variant="ghost" icon={<Star size={19} weight="fill" />} onClick={() => nav('filosofi-logo')}
            data-testid="ke-filosofi-logo">Mengapa LINTANG?</Button>
          <Button size="lg" variant="ghost" onClick={() => nav('about')} data-testid="ke-about">About</Button>
        </div>
        <p className="small" style={{ marginTop: 14 }}>30 section dokumentasi · light &amp; dark · Montserrat · Phosphor eksklusif</p>
      </div>
      <PlushLogo />
    </section>

    {/* ---------- KPI ---------- */}
    <section aria-label="Angka sistem desain">
      <div className="kpi-row">
        <Kpi icon={<Shapes size={22} weight="duotone" />} value={1512} label="ikon Phosphor terdokumentasi, tanpa satu pun terlewat" delta="lengkap" />
        <Kpi icon={<Stack size={22} weight="duotone" />} value={30} label="section dokumentasi interaktif" delta="5 kelompok" />
        <Kpi icon={<Palette size={22} weight="duotone" />} value={38} label="pasangan token lulus kontras AA" delta="light+dark" />
        <Kpi icon={<ShieldCheck size={22} weight="duotone" />} value={TOTAL_TESTS} suffix={`/${TOTAL_TESTS}`} label="smoke + motion test runtime lulus" delta="terverifikasi" />
      </div>
    </section>

    {/* ---------- BENTO: CHART + RAIL ---------- */}
    <section className="bento" aria-label="Ringkasan sistem">
      <article className="dash-card bento-chart">
        <header className="dash-card-head">
          <div><p className="overline">Dokumentasi</p><h2>Section per kelompok</h2></div>
          <Badge tone="primary">30 section</Badge>
        </header>
        <div className="bar-chart" role="img" aria-label="Grafik batang jumlah section: Mulai 5, Foundations 9, Components 7, Patterns 1, Guidelines 8">
          {GROUP_BARS.map(([label, n]) => (
            <div className="bar-col" key={label}>
              <span className="bar-num">{n}</span>
              <div className="bar-track"><div className="bar-fill" style={{ height: `${(n / 9) * 100}%` }} /></div>
              <span className="bar-label">{label}</span>
            </div>
          ))}
        </div>
        <p className="small">Foundations paling besar karena token, ikon, dan motion didokumentasikan satu per satu.</p>
      </article>

      <div className="bento-rail">
        <article className="dash-card">
          <p className="overline">Token inti</p>
          <div className="token-rows">
            <span><i style={{ background: 'var(--color-primary)' }} />Primary <code>var(--color-primary)</code></span>
            <span><i style={{ background: '#F0FFFA' }} />Accent <code>#F0FFFA</code></span>
            <span><i style={{ background: 'var(--color-surface-muted)' }} />Radius ROUND <code>6–999px</code></span>
            <span><i style={{ background: 'var(--color-secondary)' }} />Tipografi <code>Montserrat</code></span>
          </div>
          <Button variant="ghost" size="sm" icon={<ArrowRight size={16} weight="bold" />} onClick={() => nav('colors')}>Lihat token warna</Button>
        </article>
        <article className="dash-card">
          <p className="overline">Aktivitas terakhir</p>
          <ul className="activity">
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.7.6</strong> — galaksi dihapus, pick warna tema, ikon center dipertahankan</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.7.2</strong> — navbar induk aktif, changelog mobile seimbang, bar atas full</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.7.1</strong> — transisi bubar/bersatu bersih tanpa sisa samar, ikon UI Phosphor bold</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.7.0</strong> — navbar mobile pill morph + halaman About</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.6.0</strong> — audit slop semua skill, token intro, tipografi, microcopy</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.5.0</strong> — hero full screen Originkit, bubar lalu bersatu, tombol Buka Desain, hamburger morph</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.4.0</strong> — halaman khusus Filosofi Logo: mengapa nama LINTANG</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.3.0</strong> — sistem notifikasi lengkap: panel lonceng, toast, banner</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.2.0</strong> — dashboard landing + tile plush berlogo</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.1.0</strong> — logo baru, morph, pinned, horizontal</span></li>
            <li><CheckCircle size={18} weight="fill" aria-hidden /><span><strong>2.0.0</strong> — token semantik + Icon Library penuh</span></li>
          </ul>
          <Button variant="ghost" size="sm" icon={<ArrowRight size={16} weight="bold" />} onClick={() => nav('changelog')}>Buka changelog</Button>
        </article>
      </div>
    </section>

    {/* ---------- REVIEW SELURUH ELEMEN ---------- */}
    <section aria-label="Review seluruh elemen">
      <Reveal>
        <p className="overline">Review seluruh elemen</p>
        <h2 style={{ marginTop: 0 }}>Semua elemen, hidup di satu halaman</h2>
        <p className="lead">Panel di bawah memakai komponen yang sama dengan dokumentasi. Klik, ketik, dan geser untuk mencobanya.</p>
      </Reveal>

      <div className="review-grid">
        <ReviewCard icon={<Palette size={22} weight="duotone" />} title="Token Warna" desc="Swatch semantik light & dark" target="colors" nav={nav}>
          <div className="swatch-row" aria-label="Contoh token warna">
            {['--color-primary', '--color-accent', '--color-success', '--color-warning', '--color-error', '--color-info'].map((t) => (
              <span key={t} className="swatch-dot" style={{ background: `var(${t})` }} title={t} />
            ))}
          </div>
          <p className="small">Primary #2341C4 · Accent #F0FFFA · status tidak hanya lewat warna.</p>
        </ReviewCard>

        <ReviewCard icon={<TextAa size={22} weight="duotone" />} title="Tipografi" desc="Skala Montserrat" target="typography" nav={nav}>
          <div className="type-specimen"><span className="type-aa">Aa</span>
            <div><strong>Montserrat</strong><p className="small">Display sampai caption, satu keluarga.</p></div></div>
        </ReviewCard>

        <ReviewCard icon={<CursorClick size={22} weight="duotone" />} title="Buttons" desc="Varian, ukuran, state" target="buttons" nav={nav}>
          <div className="row">
            <Button size="sm" onClick={() => toast({ kind: 'success', title: 'Tombol primer bekerja' })}>Primer</Button>
            <Button size="sm" variant="secondary">Sekunder</Button>
            <Button size="sm" variant="outline">Outline</Button>
            <Button size="sm" variant="destructive">Hapus</Button>
            <Button size="sm" loading>Memuat</Button>
          </div>
        </ReviewCard>

        <ReviewCard icon={<Textbox size={22} weight="duotone" />} title="Forms" desc="Input, switch, slider hidup" target="forms" nav={nav}>
          <Field label="Cari elemen" htmlFor="dash-search">
            <TextInput id="dash-search" icon={<MagnifyingGlass size={18} />} placeholder="Ketik untuk mencoba…" />
          </Field>
          <Switch label="Notifikasi" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
          <Checkbox label="Setuju panduan pakai" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <label className="small" htmlFor="dash-volume">Radius morph: {volume}%</label>
          <Slider value={volume} label="Radius morph" onChange={setVolume} />
        </ReviewCard>

        <ReviewCard icon={<Layout size={22} weight="duotone" />} title="Navigation" desc="Tabs, pagination, segmented" target="navigation" nav={nav}>
          <Tabs label="Contoh tab dashboard" value={tab} onChange={setTab} items={[
            { id: 'ringkas', label: 'Ringkas' }, { id: 'detail', label: 'Detail' }, { id: 'riwayat', label: 'Riwayat' },
          ]} />
          <p className="small" style={{ margin: '10px 0' }}>Tab aktif: <strong>{tab}</strong> — indikatornya meluncur bermorph.</p>
          <Segmented label="Filter contoh" value={seg} onChange={setSeg} options={[
            { id: 'semua', label: 'Semua' }, { id: 'baru', label: 'Baru' }, { id: 'favorit', label: 'Favorit' },
          ]} />
          <div style={{ marginTop: 12 }}><Pagination page={page} total={6} onChange={setPage} /></div>
        </ReviewCard>

        <ReviewCard icon={<CardsGlyph size={22} weight="duotone" />} title="Cards" desc="Stat, profil, informasi" target="cards" nav={nav}>
          <div className="mini-profile">
            <Avatar name="Muhammad Abdurrahman" size="lg" />
            <div><strong>Muhammad</strong><p className="small">Pemilik sistem desain · contoh</p></div>
            <Badge tone="success">Aktif</Badge>
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <Badge tone="primary">ROUND</Badge><Badge tone="accent">Phosphor</Badge><Badge>Montserrat</Badge>
          </div>
        </ReviewCard>

        <ReviewCard icon={<Bell size={22} weight="duotone" />} title="Feedback" desc="Pusat notifikasi, toast, banner" target="feedback" nav={nav}>
          <Alert tone="success" icon={<CheckCircle size={22} weight="fill" />} title="Semua tes lulus">
            Smoke dan motion test hijau.
          </Alert>
          <div className="row" style={{ marginTop: 14, alignItems: 'center' }}>
            <div style={{ flex: 1 }}><Progress value={86} label="Cakupan review elemen" /></div>
            <ProgressCircle value={86} label="Cakupan review elemen 86 persen" />
          </div>
          <div className="row">
            <Button variant="secondary" size="sm" onClick={() => toast({ kind: 'success', title: 'Toast dari dashboard', body: 'Toast ini memakai komponen Feedback yang sama.' })}>Coba toast</Button>
            <Button variant="ghost" size="sm" onClick={() => toast({ kind: 'info', title: 'Item dihapus (contoh)', action: { label: 'Urungkan', onAction: () => toast({ kind: 'success', title: 'Dibatalkan (contoh)' }) } })}>Toast + Urungkan</Button>
          </div>
          <p className="small" style={{ marginTop: 10 }}>Pusat notifikasi hidup ada di lonceng topbar: badge belum-dibaca, grup waktu, tandai dibaca.</p>
        </ReviewCard>

        <ReviewCard icon={<ArrowsOut size={22} weight="duotone" />} title="Overlays" desc="Modal, dropdown, tooltip" target="overlays" nav={nav}>
          <div className="row">
            <Button size="sm" onClick={() => setModal(true)}>Buka modal</Button>
            <Menu label="Menu contoh dashboard" trigger={({ open, toggle }) => (
              <Button size="sm" variant="secondary" aria-haspopup="menu" aria-expanded={open} onClick={toggle}>Dropdown</Button>)}>
              {(close) => (<>
                <button role="menuitem" onClick={close}><House size={18} />Beranda</button>
                <button role="menuitem" onClick={() => { close(); nav('playground'); }}><SlidersHorizontal size={18} />Playground</button>
              </>)}
            </Menu>
            <Tooltip label="Tooltip morph dari sistem">
              <Button size="sm" variant="outline">Arahkan kursor</Button>
            </Tooltip>
          </div>
          <p className="small" style={{ marginTop: 10 }}>Modal memakai focus trap dan Esc, sama seperti di dokumentasi.</p>
        </ReviewCard>

        <ReviewCard icon={<Table size={22} weight="duotone" />} title="Data Display" desc="Baris tabel, status pill" target="data-display" nav={nav}>
          <ul className="data-rows">
            <li><Avatar name="Token Warna" size="sm" /><span>Token warna</span><Badge tone="success">Lulus AA</Badge></li>
            <li><Avatar name="Icon Library" size="sm" /><span>Icon Library</span><Badge tone="success">1.512 ikon</Badge></li>
            <li><Avatar name="Motion Story" size="sm" /><span>Motion story</span><Badge tone="info">Pinned</Badge></li>
          </ul>
          <Accordion items={[{ title: 'Kenapa baris kartu?', body: 'Baris tabel sebagai kartu rounded dengan status pill pastel lebih mudah dipindai daripada grid garis penuh.' }]} />
        </ReviewCard>

        <ReviewCard icon={<Shapes size={22} weight="duotone" />} title="Ikon Phosphor" desc="1.512 ikon round, 6 weight" target="icon-library" nav={nav}>
          <div className="icon-weights" aria-label="Contoh weight ikon Phosphor">
            {(['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const).map((w) => (
              <span key={w}><Sparkle size={30} weight={w} aria-hidden /><small>{w}</small></span>
            ))}
          </div>
          <p className="small">Eksklusif satu keluarga, katalognya bisa dicari dan disalin import-nya.</p>
        </ReviewCard>

        <ReviewCard icon={<Wind size={22} weight="duotone" />} title="Motion" desc="Morph, hyper frame, parallax" target="motion" nav={nav}>
          <p className="overline" style={{ margin: 0 }}><Scramble text="Hyper frame mengunci kata final" /></p>
          <p className="small" style={{ marginTop: 10 }}>Semua elemen bermorph; pinned dan horizontal scroll ada di bawah halaman ini. Reduced-motion menampilkan keadaan akhir.</p>
          <div className="row"><Badge tone="primary">Morph</Badge><Badge tone="accent">Parallax</Badge><Badge>Pinned</Badge><Badge>Horizontal</Badge></div>
        </ReviewCard>

        <ReviewCard icon={<ChartBar size={22} weight="duotone" />} title="Playground" desc="Ubah varian, salin kode" target="playground" nav={nav}>
          <p className="small">Pratinjau memakai komponen produksi asli: ganti varian, ukuran, state, tema, radius, dan spacing, lalu salin kodenya.</p>
          <Button size="sm" icon={<SlidersHorizontal size={16} weight="bold" />} onClick={() => nav('playground')}>Main sekarang</Button>
        </ReviewCard>
      </div>

      <div className="review-all-band">
        <div>
          <h2 style={{ margin: 0 }}>Sudah lihat ringkasnya?</h2>
          <p style={{ margin: '6px 0 0' }}>Dokumentasi lengkapnya 30 section: fondasi, komponen, pola, panduan, playground, changelog.</p>
        </div>
        <Button size="lg" icon={<ArrowRight size={19} weight="bold" />} onClick={() => nav('foundations')}
          data-testid="review-semua">Review Semua</Button>
      </div>
    </section>

    {/* ---------- CERITA LAMA TETAP HIDUP ---------- */}
    <PinnedPrinciples />
    <HorizontalJourney nav={nav} />

    <section className="review-all-band final" aria-label="Masuk dokumentasi lengkap">
      <div>
        <h2 style={{ margin: 0 }}>Masuk ke dokumentasi lengkap</h2>
        <p style={{ margin: '6px 0 0' }}>Mulai dari fondasi token, lalu komponen, pola, dan panduan aksesibilitas.</p>
      </div>
      <Button size="lg" icon={<ArrowRight size={19} weight="bold" />} onClick={() => nav('foundations')}>Review Semua</Button>
    </section>

    <Modal open={modal} onClose={() => setModal(false)} title="Modal dari dashboard"
      actions={<>
        <Button variant="ghost" onClick={() => setModal(false)}>Tutup</Button>
        <Button onClick={() => { setModal(false); nav('overlays'); }}>Lihat Overlays</Button>
      </>}>
      <p>Ini modal produksi yang sama dengan di section Overlays: focus trap, Esc untuk menutup, fokus kembali ke tombol pemicu.</p>
      <Alert tone="info" icon={<Info size={22} weight="fill" />} title="Review elemen hidup">
        Semua panel review di halaman ini komponen asli, bukan tangkapan layar.
      </Alert>
    </Modal>
  </div>);
}
