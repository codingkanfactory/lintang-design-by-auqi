import React, { useEffect, useRef, useState } from 'react';

/* Lapisan motion LINTA[\\]G: morph, hyper frame (kinetic scramble), parallax,
   pinned section, horizontal journey. Semua menghormati prefers-reduced-motion
   dan keadaan akhir adalah default yang aman bila JS animasi gagal. */

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** Logo baru Muhammad (LINTANF.svg) apa adanya, disusun horizontal.
    Berkas aslinya vertikal (dibaca bawah-ke-atas); varian light/dark hanya
    crop viewBox + font Source Sans 3 tertanam agar teksnya tidak terpotong.
    Di sini hanya diputar 90 derajat lewat CSS, bentuk tidak diubah. */
export function BrandLogo({ className = '', style, label }: { className?: string; style?: React.CSSProperties; label?: string }) {
  return (
    <span className={`brand-logo ${className}`} style={style} role="img" aria-label={label || 'Logo LINTA[\\\\]G'}>
      <img src="/logo-light.svg" alt="" aria-hidden className="only-light-logo" />
      <img src="/logo-dark.svg" alt="" aria-hidden className="only-dark-logo" />
    </span>
  );
}

/** Reveal morph saat elemen masuk viewport (clip-path + radius + translate).
    Tanpa JS / reduced-motion: konten langsung tampil keadaan akhir. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }:
  { children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'article' }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (reduced) { setInView(true); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={`reveal${inView ? ' in' : ''} ${className}`}
      style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789[]\\/<>#*+=';
/** Hyper frame: teks scramble frame-by-frame lalu mengunci jadi kata final.
    Kata final selalu tersedia untuk screen reader; animasi aria-hidden. */
export function Scramble({ text, className = '', speed = 24 }: { text: string; className?: string; speed?: number }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (reduced) { setShown(text); return; }
    const el = ref.current; if (!el) return;
    let raf = 0; let timer = 0;
    const run = () => {
      if (started.current) return; started.current = true;
      const total = text.length;
      let frame = 0;
      const tick = () => {
        frame += 1;
        const locked = Math.floor((frame / Math.min(total * 1.4, 30)) * total);
        let out = '';
        for (let i = 0; i < total; i += 1) {
          const ch = text[i];
          if (ch === ' ' || i < locked) out += ch;
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setShown(out);
        if (locked < total) timer = window.setTimeout(tick, speed);
        else setShown(text);
      };
      tick();
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(); io.disconnect(); } }), { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [text, reduced, speed]);
  return (
    <span ref={ref} className={`scramble ${className}`} aria-label={text}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}

/** Kata berganti dengan morph scramble (hyper frame) untuk headline hero. */
export function MorphWord({ words, className = '' }: { words: string[]; className?: string }) {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (reduced || words.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [reduced, words.length]);
  return <Scramble key={words[idx]} text={words[idx]} className={className} speed={30} />;
}

/** Parallax: lapisan bergeser beda kecepatan mengikuti posisi elemen di viewport. */
export function Parallax({ children, speed = 0.12, className = '' }:
  { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const el = ref.current; if (!el) return;
    let raf = 0; let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [reduced, speed]);
  return <div ref={ref} className={`parallax-layer ${className}`}>{children}</div>;
}

/** Progres scroll 0..1 melewati elemen tinggi (untuk pinned & horizontal).
    Mengembalikan ref wadah dan progres; reduced-motion -> progres 1 (keadaan akhir). */
export function usePinnedProgress<T extends HTMLElement>(reduced: boolean) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) { setProgress(1); return; }
    let raf = 0; let ticking = false;
    const update = () => {
      ticking = false;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total));
      setProgress(p);
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);
  return { ref, progress };
}

/** Angka statistik morph menghitung naik saat terlihat. */
export function CountUp({ value, suffix = '', className = '' }: { value: number; suffix?: string; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(reduced ? value : 0);
  useEffect(() => {
    if (reduced) { setShown(value); return; }
    const el = ref.current; if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.disconnect();
      const start = performance.now(); const dur = 1100;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }), { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, reduced]);
  return <span ref={ref} className={className}>{shown.toLocaleString('id-ID')}{suffix}</span>;
}
