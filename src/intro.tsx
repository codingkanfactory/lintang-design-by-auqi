import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Bell, Compass, Shapes, Sparkle, Star } from '@phosphor-icons/react';
import OnyxRiddle from '@/components/originkit/ui/hero-90/onyx-riddle';
import ScanGridButton from '@/components/originkit/ui/hero-90/scan-grid-button';
import TextColourSweep from '@/components/originkit/ui/hero-90/text-colour-sweep';
import { michroma, switzer } from '@/components/originkit/ui/hero-90/fonts';
import './originkit/post.css';
import './originkit/fonts-local.css';

import { BrandLogo, useReducedMotion } from './motion';
import { HamburgerButton } from './hamburger';
import InfiniteGallery from './originkit/InfiniteGallery';

const GALAXY_IMAGES = Array.from({ length: 8 }, (_, i) => ({ src: `/galaxy/galaxy-${i + 1}.svg`, alt: `Tile galaksi LINTANG ${i + 1}` }));

/* Pintu masuk LINTANG 2.5.0.
   Section pertama: hero full screen Originkit hero-90 ("Vanta Hero").
   Source hero-90 terpasang verbatim di src/originkit/ (entry hero-90.tsx,
   post.css, fonts-local.css, ui/hero-90/*). File konten bawaannya
   (vanta-hero-content.tsx) memuat teks contoh "Vanta Robotics" yang
   ter-bake tanpa props, jadi komposisi di sini memakai subkomponen
   verbatim yang sama (OnyxRiddle, ScanGridButton, TextColourSweep)
   dengan props LINTANG dan kelas vt-* dari post.css yang sama.
   Saat scroll elemen hero BUBAR menyebar, lalu elemen section kedua
   BERSATU kembali di sekitar tombol Buka Desain. */

const PRIMARY = '#2341C4';
const MINT = '#00B7B5';
const FINISHES = [
  { id: 'lintang', label: 'Lintang', body: '#141E5E', panel: PRIMARY, glow: MINT, swatch: PRIMARY },
  { id: 'onyx', label: 'Onyx', body: '#1C1A18', panel: '#302D2A', glow: '#E5383B', swatch: '#1C1A18' },
  { id: 'mint', label: 'Mint', body: '#063B3A', panel: '#0B6B68', glow: '#F0FFFA', swatch: MINT },
] as const;
type Finish = (typeof FINISHES)[number]['id'];

const MENU = [
  { id: 'overview', label: 'Dashboard', icon: <Sparkle size={19} weight="bold" aria-hidden /> },
  { id: 'filosofi-logo', label: 'Filosofi Logo', icon: <Star size={19} weight="bold" aria-hidden /> },
  { id: 'icon-library', label: 'Icon Library', icon: <Shapes size={19} weight="bold" aria-hidden /> },
  { id: 'feedback', label: 'Notifikasi & Feedback', icon: <Bell size={19} weight="bold" aria-hidden /> },
  { id: 'foundations', label: 'Review Semua', icon: <Compass size={19} weight="bold" aria-hidden /> },
];

function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function IntroFlow({ nav, onEnter }: { nav: (id: string) => void; onEnter: () => void }) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const galaxyRef = useRef<HTMLElement>(null);
  const [galaxyVisible, setGalaxyVisible] = useState(true);
  useEffect(() => {
    const el = galaxyRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setGalaxyVisible(e.isIntersecting), { threshold: 0.04 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const [finish, setFinish] = useState<Finish>('lintang');
  const [walk, setWalk] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [log, setLog] = useState<string[]>(['[ design, sistem, deploy ]']);
  const say = (s: string) => setLog((l) => [s, ...l].slice(0, 3));
  const f = FINISHES.find((x) => x.id === finish)!;

  /* Scroll-driven bubar -> bersatu: --scatter 0..1 membubarkan hero,
     --unite 0..1 menyatukan section kedua. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (reduced) {
      stage.style.setProperty('--scatter', '0');
      stage.style.setProperty('--unite', '1');
      stage.style.setProperty('--gatevis', '1');
      delete stage.dataset.herogone;
      delete stage.dataset.gategone;
      stage.dataset.phase = 'bersatu';
      return;
    }
    let raf = 0; let ticking = false;
    const update = () => {
      ticking = false;
      const rect = stage.getBoundingClientRect();
      const total = stage.offsetHeight - window.innerHeight;
      const p = total <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / total));
      const scatter = smooth(0.05, 0.42, p);
      const unite = smooth(0.5, 0.88, p);
      const gatevis = smooth(0.16, 0.36, p);
      stage.style.setProperty('--scatter', scatter.toFixed(4));
      stage.style.setProperty('--unite', unite.toFixed(4));
      stage.style.setProperty('--intro-p', p.toFixed(4));
      stage.style.setProperty('--gatevis', gatevis.toFixed(4));
      /* 2.7.1: fase yang sudah lewat dimatikan total (visibility hidden),
         bukan hanya transparan — tidak ada sisa samar di belakang. */
      if (scatter >= 0.999) stage.dataset.herogone = '1'; else delete stage.dataset.herogone;
      if (gatevis <= 0.001) stage.dataset.gategone = '1'; else delete stage.dataset.gategone;
      stage.dataset.phase = p < 0.06 ? 'hero' : unite > 0.92 ? 'bersatu' : scatter > 0.5 && unite < 0.5 ? 'bubar' : 'transisi';
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const scrollToGate = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const top = stage.offsetTop + stage.offsetHeight - window.innerHeight;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  const scrollToHero = () => {
    const stage = stageRef.current;
    if (stage) window.scrollTo({ top: stage.offsetTop, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (<>
    {/* 2.7.5: galaksi pembuka — Infinity Canvas Originkit verbatim
        (src/originkit/InfiniteGallery.tsx), tile galaksi lokal. */}
    <section ref={galaxyRef} className="galaxy-opening" aria-label="Galaksi LINTANG" data-testid="galaxy-opening">
      {galaxyVisible && <InfiniteGallery images={GALAXY_IMAGES} density={typeof window !== 'undefined' && window.innerWidth < 640 ? 8 : 3} imageWidth={typeof window !== 'undefined' && window.innerWidth < 640 ? 92 : 150} imageHeight={typeof window !== 'undefined' && window.innerWidth < 640 ? 92 : 150}
        rounded={24} dragSpeed={16} driftAmount={reduced ? 0 : 14} friction={12}
        backgroundColor="#070B1E" style={{ minWidth: 0, minHeight: 0, pointerEvents: reduced ? 'none' : 'auto' }} />}
      <div className="galaxy-overlay">
        <p className="galaxy-eyebrow">LINTANG · BINTANG PEMANDU</p>
        <h1>Galaksi desainmu.</h1>
        <p>Seret untuk menjelajah, gulir di atas kanvas untuk zoom. Siap lanjut, tekan tombolnya.</p>
        <button type="button" className="galaxy-next" onClick={scrollToHero} data-testid="galaxy-next">
          Lanjut ke Desain <ArrowDown size={18} weight="bold" aria-hidden />
        </button>
      </div>
    </section>
    <div ref={stageRef} className={`intro-stage${reduced ? ' reduced' : ''}`} data-testid="intro-stage">
      <div className="intro-sticky">
        {/* ---------- SECTION 1: FULL SCREEN HERO-90 ---------- */}
        <section className="intro-hero" aria-label="LINTANG Design System" data-testid="intro-hero">
          <MotionConfig reducedMotion="user">
            <div className={`vt lintang-vt ${michroma.variable} ${switzer.variable}`}>
              <motion.span className="vt-word scatter-el" style={{ '--dx': '0px', '--dy': '-46vh', '--rot': '-4deg' } as React.CSSProperties}
                aria-hidden initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 1.6, ease: [0.16, 1, 0.3, 1] }}>
                LINTANG
              </motion.span>

              <div className="vt-glass scatter-el" style={{ '--dx': '34vw', '--dy': '-18vh', '--rot': '10deg' } as React.CSSProperties}
                role="img" aria-label="Kubus puzzle LINTANG bertuliskan BULAT, TAKTIL, HIDUP dan ARAH yang menyusun dirinya sendiri. Seret untuk memutar.">
                <OnyxRiddle
                  words={['BULAT', 'TAKTIL', 'HIDUP', 'ARAH']}
                  background="transparent"
                  grid="3"
                  font={{ fontFamily: michroma.style.fontFamily, fontWeight: 400, fontStyle: 'normal' }}
                  textColor="#F0FFFA"
                  colors={{ body: f.body, panel: f.panel, glow: f.glow }}
                  scale={80}
                  twist={-3}
                  speed={reduced || !walk ? 0 : 5}
                  parallax={reduced ? 0 : 10}
                  drag
                  placement={{ x: 0, y: 2, angle: 0, tilt: 0 }}
                  style={{ minWidth: 0, minHeight: 0 }}
                />
              </div>

              <motion.header className="vt-top scatter-el" style={{ '--dx': '0px', '--dy': '-24vh', '--rot': '0deg' } as React.CSSProperties}
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                <span className="vt-logo lintang-logo">
                  <BrandLogo label="Logo LINTANG" />
                  <span>LINTANG<em>Design System 2.7.5</em></span>
                </span>
                <nav aria-label="Pintasan hero">
                  <button type="button" onClick={() => nav('filosofi-logo')}>Filosofi</button>
                  <button type="button" onClick={() => nav('icon-library')}>Ikon</button>
                  <button type="button" onClick={() => nav('buttons')}>Komponen</button>
                </nav>
                <span className="intro-top-actions">
                  <span onClick={onEnter}><ScanGridButton
                    label="Buka Desain"
                    font={{ fontFamily: 'var(--font-michroma), system-ui, sans-serif', fontSize: 12, fontWeight: 400, letterSpacing: '0.03em', lineHeight: '1.2em' }}
                    padding="12px 20px" rounded={999} gap={10}
                    colors={{ fill: PRIMARY, hoverFill: PRIMARY, textColor: '#FFFFFF', hoverTextColor: '#F0FFFA' }}
                    border={{ borderColor: 'rgba(35,65,196,0.5)', borderStyle: 'solid', borderWidth: 1 }}
                    scan={{ color: MINT, speed: 50 }}
                    glitchIntensity={reduced ? 0 : 0.12}
                    addIcon
                    icon={{ side: 'right', size: 14, type: 'symbol', symbol: '→', color: MINT, hoverColor: '#FFFFFF', padding: 0, rounded: 0 }}
                    link="#/overview"
                  /></span>
                  <HamburgerButton open={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
                    label={menuOpen ? 'Tutup menu' : 'Buka menu'} testId="intro-hamburger" />
                </span>
              </motion.header>

              {menuOpen ? (
                <div className="intro-menu-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) setMenuOpen(false); }}>
                  <nav className="intro-menu morph-panel" aria-label="Menu utama" data-testid="intro-menu">
                    {MENU.map((m, i) => (
                      <button key={m.id} type="button" style={{ '--i': i } as React.CSSProperties}
                        onClick={() => { setMenuOpen(false); if (m.id === 'overview') onEnter(); else nav(m.id); }}>
                        {m.icon}<span>{m.label}</span><ArrowRight size={16} weight="bold" aria-hidden />
                      </button>
                    ))}
                  </nav>
                </div>
              ) : null}

              <motion.p className="vt-mission scatter-el" style={{ '--dx': '-30vw', '--dy': '16vh', '--rot': '-8deg' } as React.CSSProperties}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.5 }}>
                <span className="vt-tag">ROUND · Phosphor · Montserrat</span>
                <span className="vt-head">Antarmuka yang<br />Bulat.</span>
                Satu array terpadu. Tanpa terjemahan ulang. Dari sketsa pastel hingga produksi.
              </motion.p>

              <motion.aside className="vt-tele scatter-el" style={{ '--dx': '30vw', '--dy': '10vh', '--rot': '7deg' } as React.CSSProperties}
                initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduced ? 0 : 0.6 }}>
                <div className="vt-tele-head"><b>Sistem</b><span><i data-on="" />{walk ? 'Bermorph' : 'Diam'}</span></div>
                <dl>
                  <div><dt>Section</dt><dd>30</dd></div>
                  <div><dt>Ikon</dt><dd>1.512</dd></div>
                  <div><dt>Versi</dt><dd>2.7.5</dd></div>
                </dl>
                <ul className="vt-log" aria-label="Array LINTANG">
                  {log.map((l, k) => <li key={`${l}-${k}`} style={{ opacity: 1 - k * 0.3 }}>{l}</li>)}
                </ul>
              </motion.aside>

              <motion.div className="vt-stat scatter-el" style={{ '--dx': '-26vw', '--dy': '30vh', '--rot': '6deg' } as React.CSSProperties}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.7 }}>
                <TextColourSweep text="1.512" tag="span" color="#111114" waveColor={PRIMARY} colorSpread={90}
                  startY={reduced ? 0 : 10} stagger={0.05}
                  transition={{ type: 'tween', duration: 0.7, ease: 'easeOut' }}
                  font={{ fontFamily: 'var(--font-michroma), system-ui, sans-serif', fontSize: '44px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: '1em' }} />
                <span>ikon Phosphor round, tanpa satu pun terlewat</span>
              </motion.div>

              <motion.div className="vt-console scatter-el" style={{ '--dx': '24vw', '--dy': '30vh', '--rot': '-6deg' } as React.CSSProperties}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.8 }}>
                <div className="vt-seg" role="radiogroup" aria-label="Warna kubus">
                  {FINISHES.map((x) => (
                    <button key={x.id} type="button" role="radio" aria-checked={finish === x.id}
                      data-on={finish === x.id || undefined}
                      onClick={() => { setFinish(x.id); say(`Warna · ${x.label}`); }}>
                      <i style={{ background: x.swatch }} /><em>{x.label}</em>
                    </button>
                  ))}
                </div>
                <button type="button" className="vt-walk" data-on={walk || undefined} aria-pressed={walk}
                  onClick={() => { setWalk(!walk); say(walk ? 'Kubus diam' : 'Kubus bermorph'); }}>
                  {walk ? 'Diam' : 'Putar'}
                </button>
              </motion.div>

              <button type="button" className="intro-scroll-cue scatter-el"
                style={{ '--dx': '0px', '--dy': '26vh', '--rot': '0deg' } as React.CSSProperties}
                onClick={scrollToGate} data-testid="intro-scroll-cue">
                Gulir, elemennya bubar lalu bersatu <ArrowDown size={16} weight="bold" aria-hidden />
              </button>
            </div>
          </MotionConfig>
        </section>

        {/* ---------- SECTION 2: BUBAR -> BERSATU + BUKA DESAIN ---------- */}
        <section className="intro-gate" aria-label="Buka desain LINTANG" data-testid="intro-gate">
          <span className="gate-chip unite-el" style={{ '--dx': '-20vw', '--dy': '-18vh', '--rot': '-14deg' } as React.CSSProperties}><Shapes size={17} weight="bold" aria-hidden />1.512 ikon Phosphor</span>
          <span className="gate-chip unite-el" style={{ '--dx': '20vw', '--dy': '-16vh', '--rot': '12deg' } as React.CSSProperties}><Sparkle size={17} weight="bold" aria-hidden />30 section</span>
          <span className="gate-chip unite-el" style={{ '--dx': '-20vw', '--dy': '16vh', '--rot': '10deg' } as React.CSSProperties}><Bell size={17} weight="bold" aria-hidden />Pusat notifikasi</span>
          <span className="gate-chip unite-el" style={{ '--dx': '20vw', '--dy': '18vh', '--rot': '-11deg' } as React.CSSProperties}><Star size={17} weight="bold" aria-hidden />Filosofi logo</span>
          <span className="gate-chip unite-el" style={{ '--dx': '0px', '--dy': '-20vh', '--rot': '5deg' } as React.CSSProperties}><Compass size={17} weight="bold" aria-hidden />Review seluruh elemen</span>

          <div className="gate-center unite-el" style={{ '--dx': '0px', '--dy': '18vh', '--rot': '0deg' } as React.CSSProperties}>
            <BrandLogo className="gate-logo" label="Logo LINTANG" />
            <h2>Satu array terpadu.</h2>
            <p>Elemennya tadi bubar, sekarang bersatu. Di dalamnya dashboard, review seluruh elemen, dan 30 section dokumentasi menunggu.</p>
            <span className="gate-cta" onClick={onEnter}>
              <ScanGridButton
                label="Buka Desain"
                font={{ fontFamily: 'var(--font-michroma), system-ui, sans-serif', fontSize: 15, fontWeight: 400, letterSpacing: '0.04em', lineHeight: '1.2em' }}
                padding="18px 34px" rounded={999} gap={12}
                colors={{ fill: PRIMARY, hoverFill: PRIMARY, textColor: '#FFFFFF', hoverTextColor: '#F0FFFA' }}
                border={{ borderColor: 'rgba(35,65,196,0.5)', borderStyle: 'solid', borderWidth: 1 }}
                scan={{ color: MINT, speed: 50 }}
                glitchIntensity={reduced ? 0 : 0.12}
                addIcon
                icon={{ side: 'right', size: 16, type: 'symbol', symbol: '→', color: MINT, hoverColor: '#FFFFFF', padding: 0, rounded: 0 }}
                link="#/overview"
              />
            </span>
            <button type="button" className="gate-skip" onClick={() => nav('foundations')}>atau langsung Review Semua</button>
          </div>
        </section>
        {/* 2.7.5: jangkar visual fase bubar tengah — pill logo + petunjuk
            yang memuncak saat scatter penuh dan unite belum mulai, lalu
            hilang total di hero dan bersatu (konsep bubar-bersatu utuh). */}
        <div className="intro-anchor" aria-hidden data-testid="intro-anchor">
          <BrandLogo label="" />
          <span>Elemennya bubar — terus gulir, nanti bersatu</span>
        </div>
      </div>
    </div>
  </>);
}
