import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell, CaretRight, Command, GearSix, House, List, MagnifyingGlass, Moon, Shapes,
  SignOut, SlidersHorizontal, Sun, User, X,
} from '@phosphor-icons/react';
import { SECTIONS } from './sections';
import { Avatar, Button, IconButton, Menu, Segmented, useOverlay, useToast } from './components';
import { NotificationBell, NotificationProvider } from './notifications';
import { BrandLogo, useReducedMotion } from './motion';
import { HamburgerButton } from './hamburger';
import { ThemeColorButton } from './theme-color';
import './intro.css';

/* Intro full screen hero-90 dimuat lazy: three.js hanya untuk pintu masuk. */
import { DashboardLanding } from './dashboard';
const IntroFlow = lazy(() => import('./intro').then((m) => ({ default: m.IntroFlow })));

type ThemePref = 'light' | 'dark' | 'system';
function applyTheme(pref: ThemePref) {
  const dark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themePref = pref;
  try { localStorage.setItem('lintag-theme', pref); } catch { /* abaikan */ }
}

function CommandPalette({ open, onClose, nav }: { open: boolean; onClose: () => void; nav: (id: string) => void }) {
  const [q, setQ] = useState(''); const [sel, setSel] = useState(0);
  const ref = useOverlay(open, onClose);
  const items = useMemo(() => SECTIONS.filter((s) => (s.label + ' ' + s.group).toLowerCase().includes(q.toLowerCase())), [q]);
  useEffect(() => { if (open) { setQ(''); setSel(0); } }, [open ]);
  if (!open) return null;
  const go = (id: string) => { onClose(); nav(id); };
  return (
    <div className="overlay" style={{ alignItems: 'flex-start' }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="command-box" role="dialog" aria-modal="true" aria-label="Command palette" ref={ref} tabIndex={-1}>
        <div className="cmd-input">
          <MagnifyingGlass size={21} />
          <input autoFocus value={q} placeholder="Cari section… (mis. buttons, warna, ikon)" aria-label="Cari section"
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === 'Enter' && items[sel]) go(items[sel].id);
            }} />
          <kbd>Esc</kbd>
        </div>
        <div className="command-list" role="listbox" aria-label="Hasil pencarian section">
          {items.length === 0 ? <p className="small" style={{ padding: '14px 12px' }}>Tidak ada section yang cocok dengan “{q}”.</p>
            : items.map((s, i) => (
              <button key={s.id} role="option" aria-selected={i === sel} className={i === sel ? 'sel' : ''}
                onMouseEnter={() => setSel(i)} onClick={() => go(s.id)}>
                {s.icon}<span style={{ flex: 1 }}>{s.label}</span><span className="small">{s.group}</span>
              </button>))}
        </div>
      </div>
    </div>
  );
}

function DashboardWithScatter({ nav, scatterIn }: { nav: (id: string) => void; scatterIn: boolean }) {
  return <div className={scatterIn ? 'scatter-wrap' : undefined}><DashboardLanding nav={nav} scatterIn={scatterIn} /></div>;
}

function Shell() {
  const toast = useToast();
  const [route, setRoute] = useState(() => {
    const h = window.location.hash.replace('#/', '');
    return SECTIONS.some((s) => s.id === h) ? h : 'overview';
  });
  const [expanded, setExpanded] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [entered, setEntered] = useState(() => {
    const h = window.location.hash.replace('#/', '');
    return h !== '' && h !== 'overview';
  });
  const [scatterIn, setScatterIn] = useState(false);
  const hamburgerRef = useRef<HTMLSpanElement>(null);
  const [palette, setPalette] = useState(false);
  const [themePref, setThemePref] = useState<ThemePref>(() => (document.documentElement.dataset.themePref as ThemePref) || 'system');
  const mainRef = useRef<HTMLElement>(null);

  const nav = useCallback((id: string) => {
    setEntered(true);
    setRoute(id); setMobileNav(false);
    window.history.replaceState(null, '', `#/${id}`);
    mainRef.current?.scrollTo({ top: 0 }); window.scrollTo({ top: 0 });
  }, []);
  const enterDesign = useCallback(() => {
    setEntered(true); setScatterIn(true); setRoute('overview'); setMobileNav(false);
    window.history.replaceState(null, '', '#/overview');
    window.scrollTo({ top: 0 });
    window.setTimeout(() => setScatterIn(false), 1600);
  }, []);
  useEffect(() => {
    const onHash = () => { const h = window.location.hash.replace('#/', ''); if (SECTIONS.some((s) => s.id === h)) setRoute(h); };
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); } };
    window.addEventListener('hashchange', onHash); window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if (themePref === 'system') applyTheme('system'); };
    mq.addEventListener('change', onChange); return () => mq.removeEventListener('change', onChange);
  }, [themePref]);
  const reducedMotion = useReducedMotion();
  const setTheme = (p: ThemePref) => {
    const apply = () => { setThemePref(p); applyTheme(p); };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!reducedMotion && doc.startViewTransition) doc.startViewTransition(apply);
    else apply();
  };

  useEffect(() => { document.documentElement.classList.add('motion-ready'); }, []);
  useEffect(() => {
    if (!mobileNav) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMobileNav(false); hamburgerRef.current?.querySelector('button')?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [mobileNav]);
  useEffect(() => {
    let raf = 0; let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      document.documentElement.style.setProperty('--scroll-p', String(p));
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [route]);

  const current = SECTIONS.find((s) => s.id === route) || SECTIONS[0];
  const groups = [...new Set(SECTIONS.map((s) => s.group))];
  const navList = (onPick?: () => void) => groups.map((g) => (
    <React.Fragment key={g}>
      <div className="side-group">{g}</div>
      {SECTIONS.filter((s) => s.group === g).map((s, i) => (
        <button key={s.id} className={`nav-item${route === s.id ? ' active' : ''}`} aria-current={route === s.id ? 'page' : undefined}
          title={s.label} style={{ '--i': i } as React.CSSProperties} onClick={() => { nav(s.id); onPick?.(); }}>{s.icon}<span>{s.label}</span></button>
      ))}
    </React.Fragment>
  ));
  const bottomItems = [
    { id: 'overview', label: 'Beranda', icon: <House size={21} /> },
    { id: 'icon-library', label: 'Ikon', icon: <Shapes size={21} /> },
    { id: 'buttons', label: 'Komponen', icon: <SlidersHorizontal size={21} /> },
    { id: 'playground', label: 'Playground', icon: <Command size={21} /> },
  ];
  /* 2.7.2: section yang bukan tujuan bottom-nav langsung tetap punya
     induk aktif berlabel (kelompoknya), navbar tidak pernah mati. */
  const bottomParent: Record<string, string> = {
    Mulai: 'overview', Foundations: 'icon-library', Components: 'buttons',
    Patterns: 'buttons', Guidelines: 'semua',
  };
  const bottomActive = bottomItems.some((b) => b.id === route) ? route : bottomParent[current.group];

  if (!entered && route === 'overview') {
    return (
      <Suspense fallback={<div className="intro-loading" role="status">Memuat LINTANG…</div>}>
        <IntroFlow nav={nav} onEnter={enterDesign} />
      </Suspense>
    );
  }

  return (
    <div className="shell">
      <div className="scroll-progress" aria-hidden><div /></div>
      <a className="skip-link" href="#konten" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}>Lewati ke konten</a>
      <aside className={`sidebar${expanded ? ' expanded' : ''}`} aria-label="Navigasi dokumentasi">
        <div className="side-logo">
          <BrandLogo />
          <strong className="side-logo-text">Design System 2.7.6</strong>
        </div>
        <nav aria-label="Section dokumentasi">{navList()}</nav>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <span ref={hamburgerRef}>
            <HamburgerButton open={mobileNav || expanded}
              label={mobileNav ? 'Tutup navigasi' : expanded ? 'Ciutkan sidebar' : 'Buka menu navigasi'}
              testId="shell-hamburger"
              onClick={() => {
                if (window.innerWidth < 768) setMobileNav(!mobileNav); else setExpanded(!expanded);
              }} />
          </span>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <span>{current.group}</span><CaretRight size={14} aria-hidden />
            <span aria-current="page">{current.label}</span>
          </nav>
          <div className="spacer" />
          <Button variant="secondary" size="sm" icon={<MagnifyingGlass size={16} />} onClick={() => setPalette(true)} aria-label="Buka command palette">
            <span className="hide-sm">Cari</span><kbd>Ctrl K</kbd>
          </Button>
          <Segmented label="Tema" value={themePref} onChange={setTheme} options={[
            { id: 'light', label: 'Light', icon: <Sun size={15} /> },
            { id: 'dark', label: 'Dark', icon: <Moon size={15} /> },
            { id: 'system', label: 'System' },
          ]} />
          <ThemeColorButton />
          <NotificationBell onOpenItem={(item) => { if (item.target) nav(item.target); }} />
          <Menu label="Menu profil" align="right" trigger={({ open, toggle }) => (
            <button className="icon-btn" aria-label="Menu profil Muhammad" aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
              <Avatar name="Muhammad Abdurrahman" size="sm" /></button>)}>
            {(close) => (<>
              <button role="menuitem" onClick={() => { close(); toast({ kind: 'info', title: 'Profil (contoh)' }); }}><User size={18} />Profil saya</button>
              <button role="menuitem" onClick={() => { close(); nav('usage'); }}><GearSix size={18} />Panduan pakai</button>
              <hr />
              <button role="menuitem" className="danger" onClick={() => { close(); toast({ kind: 'info', title: 'Keluar (contoh)' }); }}><SignOut size={18} />Keluar</button>
            </>)}
          </Menu>
        </header>

        <main className="content" id="konten" ref={mainRef} tabIndex={-1}>
          {route === 'overview' ? <DashboardWithScatter nav={nav} scatterIn={scatterIn} /> : current.render(nav)}
          <hr className="divider" />
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <p className="small">LINTANG Design System 2.7.6 · Montserrat · Phosphor eksklusif · Primary #2341C4 · Accent #F0FFFA</p>
            <Button variant="ghost" size="sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Kembali ke atas</Button>
          </div>
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Navigasi utama mobile">
        {bottomItems.map((b) => (
          <button key={b.id} className={bottomActive === b.id ? 'active' : ''} aria-label={b.label}
            aria-current={route === b.id ? 'page' : undefined} onClick={() => nav(b.id)}>
            <span className="bn-icon" aria-hidden>{b.icon}</span>
            <span className="bn-label" aria-hidden>{b.label}</span>
          </button>
        ))}
        <button className={mobileNav || bottomActive === 'semua' ? 'active' : ''} onClick={() => setMobileNav(!mobileNav)}
          aria-label={mobileNav ? 'Tutup semua section' : 'Buka semua section'} aria-expanded={mobileNav}>
          <span className="bn-icon" aria-hidden><span className={`hb-mini${mobileNav ? ' open' : ''}`}><i /><i /><i /></span></span>
          <span className="bn-label" aria-hidden>Semua</span>
        </button>
      </nav>

      {/* 2.7.3: drawer selalu terpasang, buka/tutup murni transition
          transform+opacity (bisa diinterupsi), bukan keyframes clip-path. */}
      <div className="drawer-wrap nav-drawer-wrap" data-open={mobileNav || undefined} aria-hidden={!mobileNav}
        onMouseDown={(e) => { if (e.target === e.currentTarget) setMobileNav(false); }}>
        <div className="drawer left morph-drawer" role="dialog" aria-modal="true" aria-label="Semua section dokumentasi" data-testid="nav-drawer">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <BrandLogo />
            <HamburgerButton open label="Tutup drawer navigasi" testId="drawer-close" onClick={() => { setMobileNav(false); hamburgerRef.current?.querySelector('button')?.focus(); }} />
          </div>
          <div style={{ marginTop: 14 }}><p className="demo-label">Tema</p>
            <Segmented label="Tema" value={themePref} onChange={setTheme} options={[
              { id: 'light', label: 'Light', icon: <Sun size={15} /> },
              { id: 'dark', label: 'Dark', icon: <Moon size={15} /> },
              { id: 'system', label: 'System' },
            ]} /></div>
          <nav aria-label="Section dokumentasi mobile" style={{ marginTop: 12 }}>
            {navList(() => setMobileNav(false))}
          </nav>
        </div>
      </div>

      <CommandPalette open={palette} onClose={() => setPalette(false)} nav={nav} />
    </div>
  );
}

export default function App() {
  return <NotificationProvider><Shell /></NotificationProvider>;
}
