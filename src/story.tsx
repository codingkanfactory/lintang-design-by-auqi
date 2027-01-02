import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, Compass, CursorClick, Info, Palette, Shapes, ShieldCheck, SlidersHorizontal, Stack,
} from '@phosphor-icons/react';
import { Alert, Badge, BRAND, Button } from './components';
import { BrandLogo, CountUp, MorphWord, Parallax, Reveal, Scramble, usePinnedProgress, useReducedMotion } from './motion';

/* Alur cerita Overview: hero logo morph -> prinsip (pinned) -> perjalanan
   menyamping (horizontal) -> ringkasan. Dokumentasi detail tetap di sidebar. */

function HeroStory({ nav }: { nav: (id: string) => void }) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced) return;
    let raf = 0; let ticking = false;
    const update = () => {
      ticking = false;
      const wrap = wrapRef.current; const logo = logoRef.current;
      if (!wrap || !logo) return;
      const r = wrap.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.85)));
      logo.style.transform = `translate3d(${(-p * 26).toFixed(1)}px, ${(p * 34).toFixed(1)}px, 0) scale(${(1 - p * 0.24).toFixed(3)}) rotate(${(-p * 2.2).toFixed(2)}deg)`;
      wrap.style.borderRadius = `${32 + p * 44}px`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  return (
    <div className="hero hero-story" ref={wrapRef}>
      <Parallax speed={0.16} className="hero-glyph-wrap"><span className="hero-glyph" aria-hidden>{'[\\\\]'}</span></Parallax>
      <Parallax speed={-0.1} className="hero-glyph-wrap"><span className="hero-glyph two" aria-hidden>{'[\\\\]'}</span></Parallax>
      <div className="hero-inner">
        <div className="hero-logo-wrap" ref={logoRef}>
          <BrandLogo className="big" />
        </div>
        <p className="overline" style={{ marginTop: 22 }}>
          <Scramble text="Design System · Versi 2.7.3 · Scroll untuk bercerita" />
        </p>
        <h1>{BRAND} Design System 2.0
          <span style={{ display: 'block' }}>Antarmuka yang <MorphWord words={['Bulat.', 'Taktil.', 'Hidup.', 'Konsisten.']} className="morph-word" /></span>
        </h1>
        <p className="lead">Satu sistem desain untuk membangun antarmuka yang bulat, taktil, dan konsisten: token semantik light &amp; dark, ikon Phosphor eksklusif, dan component library yang benar-benar bekerja — bukan gambar statis. Gulir ke bawah: logo bermorph, prinsip terpaku bercerita, lalu perjalanan menyamping memandu alurnya.</p>
        <div className="row" style={{ marginTop: 20 }}>
          <Button icon={<ArrowRight size={18} weight="bold" />} onClick={() => nav('playground')}>Coba Playground</Button>
          <Button variant="secondary" onClick={() => nav('icon-library')}>Jelajahi Icon Library</Button>
          <Button variant="outline" onClick={() => nav('colors')}>Lihat Token Warna</Button>
        </div>
        <div className="hero-stats" aria-label="Angka sistem desain">
          <div className="hero-stat"><strong><CountUp value={1512} /></strong><span className="small">ikon Phosphor terdokumentasi, tanpa satu pun terlewat</span></div>
          <div className="hero-stat"><strong><CountUp value={30} /></strong><span className="small">section dokumentasi interaktif</span></div>
          <div className="hero-stat"><strong><CountUp value={38} /></strong><span className="small">pasangan token lulus kontras AA</span></div>
          <div className="hero-stat"><strong><CountUp value={47} suffix="/47" /></strong><span className="small">smoke test runtime lulus</span></div>
        </div>
        <span className="scroll-hint"><ArrowDown size={18} weight="bold" aria-hidden /> Gulir — bab pertama: prinsip</span>
      </div>
    </div>
  );
}

const CHAPTERS = [
  { icon: <Compass size={38} weight="duotone" />, tag: 'Bab 1 · Prinsip', title: 'Bulat dan taktil, bukan dekorasi', body: 'Geometri ROUND di semua permukaan: pill untuk aksi, radius besar untuk kartu dan dialog. Setiap elemen bermorph saat disentuh — hover naik, press menyusut, indikator aktif meluncur — supaya tangan tahu apa yang bisa ditekan sebelum mata selesai membaca.' },
  { icon: <Palette size={38} weight="duotone" />, tag: 'Bab 2 · Token', title: 'Satu token, dua tema', body: 'Komponen tidak pernah memakai hex acak. Warna, radius, spacing, elevasi, dan motion hidup sebagai token semantik, jadi light dan dark selalu konsisten dan ganti tema bermorph halus tanpa satu pun komponen tertinggal.' },
  { icon: <Shapes size={38} weight="duotone" />, tag: 'Bab 3 · Ikon', title: 'Satu keluarga ikon, lengkap', body: 'Phosphor eksklusif di seluruh produk: 1.512 ikon dienumerasi dari paketnya, bisa dicari, dipratinjau enam weight, dan disalin import-nya. Tes inventaris membuktikan tidak ada ikon yang hilang, duplikat, atau invalid.' },
  { icon: <ShieldCheck size={38} weight="duotone" />, tag: 'Bab 4 · Akses', title: 'Aksesibel secara bawaan', body: 'Kontras AA terhitung, target sentuh 44px, keyboard penuh, fokus terlihat, dan reduced-motion yang menghentikan parallax, pinned, dan horizontal scroll lalu menampilkan keadaan akhir yang terbaca. Gerak tidak pernah mengunci pembaca.' },
];

export function PinnedPrinciples() {
  const reduced = useReducedMotion();
  const { ref, progress } = usePinnedProgress<HTMLDivElement>(reduced);
  const active = Math.min(CHAPTERS.length - 1, Math.floor(progress * CHAPTERS.length));
  if (reduced) {
    return (
      <section aria-label="Prinsip design system">
        <h2>Empat bab prinsip</h2>
        <div className="pinned-fallback">
          {CHAPTERS.map((c) => (
            <article className="card" key={c.title}>
              <Badge tone="accent">{c.tag}</Badge>
              <h3 style={{ marginTop: 12 }}>{c.title}</h3><p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }
  return (
    <div className="pinned-wrap" ref={ref} data-testid="pinned-wrap">
      <div className="pinned-sticky">
        <div className="pinned-head">
          <div>
            <p className="overline">Pinned · Terus gulir</p>
            <h2 style={{ margin: 0 }}>Prinsip yang memandu sistem</h2>
          </div>
          <Badge tone="primary">Bab {active + 1} / {CHAPTERS.length}</Badge>
        </div>
        <div className="pinned-stage" data-testid="pinned-stage">
          {CHAPTERS.map((c, i) => {
            const d = progress * CHAPTERS.length - i;
            const ad = Math.abs(d);
            const opacity = ad < 0.3 ? 1 : Math.max(0, 1 - (ad - 0.3) * 2.6);
            return (
              <article key={c.title} className="pinned-chapter" aria-hidden={i !== active}
                style={{
                  opacity,
                  transform: `translate3d(0, ${(d * -64).toFixed(1)}px, 0) scale(${(1 - Math.min(ad, 1) * 0.07).toFixed(3)})`,
                  clipPath: `inset(${Math.min(ad, 1) * 7}% 0 ${Math.min(ad, 1) * 7}% 0 round 36px)`,
                  pointerEvents: i === active ? 'auto' : 'none',
                  visibility: opacity <= 0.01 ? 'hidden' : 'visible',
                }}>
                <span className="chapter-num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <span className="chapter-icon" aria-hidden>{c.icon}</span>
                <Badge tone="accent">{c.tag}</Badge>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            );
          })}
        </div>
        <div className="pinned-progress" aria-hidden>
          <span className="small" style={{ fontWeight: 800 }}>{CHAPTERS[active].tag}</span>
          <div className="pinned-bar"><div style={{ transform: `scaleX(${progress})` }} /></div>
          <div className="pinned-dots">{CHAPTERS.map((c, i) => <span key={c.title} className={i === active ? 'on' : ''} />)}</div>
        </div>
      </div>
    </div>
  );
}

const JOURNEY = [
  { icon: <Stack size={36} weight="duotone" />, tag: 'Langkah 1', title: 'Mulai dari fondasi', body: 'Token warna, tipografi Montserrat, spacing 8px, radius ROUND, elevasi, dan motion. Satu sumber kebenaran untuk light dan dark.', cta: 'Buka Foundations', target: 'foundations' },
  { icon: <Shapes size={36} weight="duotone" />, tag: 'Langkah 2', title: 'Kenali ikonnya', body: 'Seluruh 1.512 ikon Phosphor dalam katalog yang bisa dicari dan disalin. Enam weight, satu keluarga, tanpa campuran.', cta: 'Buka Icon Library', target: 'icon-library' },
  { icon: <CursorClick size={36} weight="duotone" />, tag: 'Langkah 3', title: 'Rakit komponennya', body: 'Button, form tervalidasi, navigasi, kartu, feedback, overlay, sampai data table — semua contohnya komponen produksi yang hidup.', cta: 'Lihat Buttons', target: 'buttons' },
  { icon: <SlidersHorizontal size={36} weight="duotone" />, tag: 'Langkah 4', title: 'Main di playground', body: 'Ubah varian, ukuran, state, tema, radius, dan spacing, lalu salin kodenya. Pratinjau memakai komponen aslinya, bukan gambar.', cta: 'Coba Playground', target: 'playground' },
  { icon: <ShieldCheck size={36} weight="duotone" />, tag: 'Langkah 5', title: 'Periksa aksesnya', body: 'Kontras AA, keyboard, fokus, target sentuh, dan reduced-motion. Sistem yang bagus adalah sistem yang bisa dipakai semua orang.', cta: 'Baca Accessibility', target: 'accessibility' },
];

export function HorizontalJourney({ nav }: { nav: (id: string) => void }) {
  const reduced = useReducedMotion();
  const { ref, progress } = usePinnedProgress<HTMLDivElement>(reduced);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current; const view = viewRef.current;
      if (track && view) setShift(Math.max(0, track.scrollWidth - view.clientWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 350);
    return () => { window.removeEventListener('resize', measure); clearTimeout(t); };
  }, []);
  const active = Math.min(JOURNEY.length - 1, Math.round(progress * (JOURNEY.length - 1)));
  const focusPanel = (i: number) => {
    const wrap = ref.current; if (!wrap || reduced) return;
    const total = wrap.offsetHeight - window.innerHeight;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (JOURNEY.length - 1)) * total, behavior: 'auto' });
  };
  const panels = JOURNEY.map((j, i) => (
    <article className="journey-panel" key={j.title} data-journey-panel={i}>
      <span className="chapter-icon" aria-hidden>{j.icon}</span>
      <Badge tone="accent">{j.tag} / {JOURNEY.length}</Badge>
      <h3>{j.title}</h3>
      <p>{j.body}</p>
      <Button variant={i === JOURNEY.length - 1 ? 'primary' : 'secondary'} icon={<ArrowRight size={17} weight="bold" />}
        onFocus={() => focusPanel(i)} onClick={() => nav(j.target)}>{j.cta}</Button>
    </article>
  ));
  if (reduced) {
    return (
      <section aria-label="Perjalanan memakai design system">
        <h2>Perjalanan memakai sistem ini</h2>
        <div className="journey-fallback">{panels}</div>
      </section>
    );
  }
  return (
    <div className="journey-wrap" ref={ref} data-testid="journey-wrap">
      <div className="journey-sticky">
        <div className="pinned-head">
          <div>
            <p className="overline">Horizontal scroll · Terus gulir ke bawah</p>
            <h2 style={{ margin: 0 }}>Perjalanan memakai sistem ini</h2>
          </div>
          <Badge tone="primary">Langkah {active + 1} / {JOURNEY.length}</Badge>
        </div>
        <div className="journey-viewport" ref={viewRef}>
          <div className="journey-track" ref={trackRef} data-testid="journey-track"
            style={{ transform: `translate3d(${(-progress * shift).toFixed(1)}px, 0, 0)` }}>
            {panels}
          </div>
        </div>
        <div className="journey-meta" aria-hidden>
          <span className="small" style={{ fontWeight: 800 }}>{JOURNEY[active].title}</span>
          <div className="pinned-bar"><div style={{ transform: `scaleX(${progress})` }} /></div>
          <div className="pinned-dots">{JOURNEY.map((j, i) => <span key={j.title} className={i === active ? 'on' : ''} />)}</div>
        </div>
      </div>
    </div>
  );
}

export function OverviewStory({ nav }: { nav: (id: string) => void }) {
  return (<>
    <HeroStory nav={nav} />
    <PinnedPrinciples />
    <HorizontalJourney nav={nav} />
    <Reveal><h2>Apa yang ada di versi 2.7.3</h2></Reveal>
    <div className="grid grid-3">
      {[['Token semantik', 'Warna, tipografi, spacing, radius, elevasi, dan motion sebagai CSS variables satu sumber kebenaran untuk light dan dark.'],
        ['Ikon Phosphor penuh', 'Seluruh ikon dari paket @phosphor-icons/react dienumerasi otomatis, bisa dicari, difilter, dan disalin import-nya.'],
        ['Komponen interaktif', 'Button sampai command palette: semua contoh di dokumentasi ini adalah komponen produksi yang bisa diklik dan dioperasikan keyboard.'],
        ['Geometri ROUND', 'Radius konsisten dari 6px sampai pill penuh, target sentuh minimal 44px, dan motion bertujuan yang menghormati reduced-motion.'],
        ['Aksesibilitas AA', 'Kontras terhitung dengan skrip, focus visible, label form, focus trap dialog, dan status yang tidak hanya mengandalkan warna.'],
        ['Responsif nyata', 'Sidebar icon-only di desktop, bottom navigation di mobile, tanpa overflow horizontal dari 320px sampai 1920px.'],
      ].map(([t, b], i) => (
        <Reveal key={t} delay={i * 70}><div className="card" style={{ height: '100%' }}><h4>{t}</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{b}</p></div></Reveal>
      ))}
    </div>
    <Reveal>
      <h2>Cara membaca dokumentasi ini</h2>
      <p>Mulai dari <button className="btn btn-link" onClick={() => nav('principles')}>Design Principles</button>, lalu Foundations untuk token, kemudian kelompok komponen. Setiap kelompok komponen dilengkapi panduan pakai, aksesibilitas, responsif, dan preview light/dark berdampingan untuk komponen kunci. Tekan <kbd>Ctrl</kbd>+<kbd>K</kbd> untuk membuka command palette dan melompat ke section mana pun. Cerita di halaman ini hanya pintu masuk — dokumentasi detailnya selalu bisa diakses normal lewat sidebar, tanpa harus mengikuti scroll story-nya.</p>
      <Alert tone="info" icon={<Info size={22} weight="fill" />} title="Data contoh ditandai sebagai contoh">
        Nama, angka, dan daftar pada demo komponen adalah data contoh realistis untuk menunjukkan perilaku komponen, bukan metrik produk nyata.
      </Alert>
    </Reveal>
  </>);
}
