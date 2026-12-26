import React, { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { CaretDown, Check, Copy, WarningCircle, X } from '@phosphor-icons/react';

export const BRAND = 'LINTA[\\\\]G';

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove(); return ok;
  }
}

/* ---------- Toast ---------- */
type Toast = { id: number; kind: 'success' | 'error' | 'info'; title: string; body?: string };
const ToastCtx = createContext<(t: Omit<Toast, 'id'>) => void>(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random();
    setToasts((s) => [...s.slice(-3), { ...t, id }]);
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), 5200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toast-region" aria-live="polite" aria-atomic="false">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind === 'info' ? '' : t.kind}`} role="status">
            {t.kind === 'success' ? <Check size={20} weight="bold" /> : t.kind === 'error' ? <WarningCircle size={20} weight="bold" /> : <Check size={20} />}
            <div style={{ flex: 1 }}><strong>{t.title}</strong>{t.body ? <div className="small">{t.body}</div> : null}</div>
            <button className="icon-btn" style={{ width: 32, height: 32 }} aria-label="Tutup notifikasi" onClick={() => setToasts((s) => s.filter((x) => x.id !== t.id))}><X size={16} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Button ---------- */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'accent';
export function Button({ variant = 'primary', size, loading, icon, children, style, ...rest }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'sm' | 'lg'; loading?: boolean; icon?: React.ReactNode }) {
  return (
    <button type="button" {...rest} style={style} disabled={rest.disabled || loading} aria-busy={loading || undefined}
      className={`btn btn-${variant}${size ? ` btn-${size}` : ''}${rest.className ? ` ${rest.className}` : ''}`}>
      {loading ? <span className="spinner" aria-hidden /> : icon}
      {children}
    </button>
  );
}
export function IconButton({ label, filled, primary, children, ...rest }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; filled?: boolean; primary?: boolean }) {
  return <button type="button" {...rest} aria-label={label} title={label}
    className={`icon-btn${filled ? ' filled' : ''}${primary ? ' primary' : ''}`}>{children}</button>;
}
export function CopyButton({ text, label = 'Salin' }: { text: string; label?: string }) {
  const toast = useToast(); const [done, setDone] = useState(false);
  return (
    <Button variant="secondary" size="sm" icon={done ? <Check size={16} weight="bold" /> : <Copy size={16} />}
      onClick={async () => { const ok = await copyText(text); setDone(ok); toast(ok ? { kind: 'success', title: 'Tersalin ke clipboard' } : { kind: 'error', title: 'Gagal menyalin', body: 'Salin manual dari blok kode.' }); setTimeout(() => setDone(false), 2000); }}>
      {done ? 'Tersalin' : label}
    </Button>
  );
}
export function CodeBlock({ title, code }: { title: string; code: string }) {
  const toast = useToast();
  return (
    <div className="codeblock">
      <header><span>{title}</span>
        <button className="icon-btn" aria-label={`Salin kode ${title}`} onClick={async () => { const ok = await copyText(code); toast(ok ? { kind: 'success', title: 'Kode tersalin' } : { kind: 'error', title: 'Gagal menyalin' }); }}><Copy size={17} /></button>
      </header>
      <pre tabIndex={0}>{code}</pre>
    </div>
  );
}

/* ---------- Form primitives ---------- */
export function Field({ label, helper, error, htmlFor, children }: { label: string; helper?: string; error?: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? <span className="error-text" role="alert"><WarningCircle size={15} weight="bold" />{error}</span>
        : helper ? <span className="helper">{helper}</span> : null}
    </div>
  );
}
export function TextInput({ icon, prefix, suffix, invalid, ...rest }:
  React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode; prefix?: string; suffix?: React.ReactNode; invalid?: boolean }) {
  return (
    <div className={`input-wrap${invalid ? ' invalid' : ''}${rest.disabled ? ' disabled' : ''}`}>
      {icon}{prefix ? <span className="affix">{prefix}</span> : null}
      <input {...rest} aria-invalid={invalid || undefined} />
      {suffix ? (typeof suffix === 'string' ? <span className="affix">{suffix}</span> : suffix) : null}
    </div>
  );
}
export function Select({ invalid, children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return <div className={`input-wrap${invalid ? ' invalid' : ''}${rest.disabled ? ' disabled' : ''}`}><select {...rest} aria-invalid={invalid || undefined}>{children}</select></div>;
}
export function Checkbox({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="check-row"><input type="checkbox" {...rest} /><span className="check-box"><Check size={16} weight="bold" /></span>{label}</label>;
}
export function Radio({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="check-row"><input type="radio" {...rest} /><span className="radio-dot" />{label}</label>;
}
export function Switch({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  const sw = (<span className="switch"><input type="checkbox" role="switch" aria-label={label} {...rest} /><span className="track" /><span className="thumb">{rest.checked ? <Check size={14} weight="bold" /> : null}</span></span>);
  return label ? <label className="check-row" style={{ justifyContent: 'space-between', width: '100%' }}><span>{label}</span>{sw}</label> : sw;
}
export function Slider({ value, min = 0, max = 100, label, onChange }: { value: number; min?: number; max?: number; label: string; onChange: (v: number) => void }) {
  const fill = ((value - min) / (max - min)) * 100;
  return <input type="range" className="slider" aria-label={label} min={min} max={max} value={value}
    style={{ ['--fill' as string]: `${fill}%` }} onChange={(e) => onChange(Number(e.target.value))} />;
}

/* ---------- Display ---------- */
export function Badge({ tone, children }: { tone?: 'success' | 'warning' | 'error' | 'info' | 'accent' | 'primary'; children: React.ReactNode }) {
  return <span className={`badge${tone ? ` ${tone}` : ''}`}>{children}</span>;
}
const AVATAR_COLORS = ['var(--color-primary)', 'var(--color-accent-strong)', '#7C3AED', '#B45309', '#0E7490', '#BE185D'];
export function Avatar({ name, size }: { name: string; size?: 'sm' | 'lg' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const color = AVATAR_COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
  return <span className={`avatar${size ? ` ${size}` : ''}`} style={{ background: color, color: '#fff' }} role="img" aria-label={`Avatar ${name}`}>{initials}</span>;
}
export function Progress({ value, label }: { value: number; label: string }) {
  return <div className="progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}
export function ProgressCircle({ value, label }: { value: number; label: string }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <circle cx="44" cy="44" r={r} fill="none" stroke="var(--color-surface-muted)" strokeWidth="9" />
      <circle cx="44" cy="44" r={r} fill="none" stroke="var(--color-primary)" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c - (c * Math.min(100, value)) / 100} transform="rotate(-90 44 44)"
        style={{ transition: 'stroke-dashoffset var(--motion-slow) var(--ease-emphasized)' }} />
      <text x="44" y="49" textAnchor="middle" fontSize="17" fontWeight="800" fill="var(--color-foreground)" fontFamily="var(--font-sans)">{Math.round(value)}%</text>
    </svg>
  );
}
export function Alert({ tone = 'info', title, children, icon }: { tone?: 'info' | 'success' | 'warning' | 'error'; title: string; children?: React.ReactNode; icon: React.ReactNode }) {
  return <div className={`alert ${tone}`} role={tone === 'error' ? 'alert' : 'status'}>{icon}<div><strong>{title}</strong>{children ? <p>{children}</p> : null}</div></div>;
}
export function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return <span className="tooltip-wrap">{children}<span className="tooltip" role="tooltip">{label}</span></span>;
}
export function Tabs({ items, value, onChange, label }: { items: { id: string; label: string; icon?: React.ReactNode }[]; value: string; onChange: (id: string) => void; label: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, y: 0, w: 0, h: 0, on: false });
  useEffect(() => {
    const measure = () => {
      const i = items.findIndex((it) => it.id === value);
      const el = refs.current[i];
      if (el) setInd({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, on: true });
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' && wrapRef.current ? new ResizeObserver(measure) : null;
    if (ro && wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    return () => { ro?.disconnect(); window.removeEventListener('resize', measure); };
  }, [value, items]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    onChange(items[next].id); refs.current[next]?.focus();
  };
  return (
    <div className="tabs" role="tablist" aria-label={label} ref={wrapRef}>
      <span className="morph-indicator" aria-hidden style={{ width: ind.w, height: ind.h, opacity: ind.on ? 1 : 0, transform: `translate(${ind.x}px, ${ind.y}px)` }} />
      {items.map((it, i) => (
        <button key={it.id} ref={(el) => { refs.current[i] = el; }} role="tab" aria-selected={value === it.id}
          tabIndex={value === it.id ? 0 : -1} onClick={() => onChange(it.id)} onKeyDown={(e) => onKey(e, i)}>{it.icon}{it.label}</button>
      ))}
    </div>
  );
}
export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {items.map((it, i) => (
        <div className="accordion-item" key={it.title}>
          <button className="accordion-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {it.title}<span aria-hidden style={{ transition: 'transform var(--motion-normal)', transform: open === i ? 'rotate(180deg)' : 'none', display: 'inline-flex' }}><CaretDown size={20} weight="bold" /></span>
          </button>
          <div className={`accordion-panel${open === i ? ' open' : ''}`}><div><p>{it.body}</p></div></div>
        </div>
      ))}
    </div>
  );
}
export function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (p: number) => void }) {
  const pages = Array.from({ length: total }, (_, i) => i + 1).filter((p) => p === 1 || p === total || Math.abs(p - page) <= 1);
  const withDots: (number | '…')[] = [];
  pages.forEach((p, i) => { if (i && p - (pages[i - 1] as number) > 1) withDots.push('…'); withDots.push(p); });
  return (
    <nav className="pagination" aria-label="Paginasi">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya">‹</button>
      {withDots.map((p, i) => p === '…' ? <span key={`d${i}`} aria-hidden>…</span>
        : <button key={p} aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>{p}</button>)}
      <button disabled={page >= total} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya">›</button>
    </nav>
  );
}
export function Segmented<T extends string>({ options, value, onChange, label }: { options: { id: T; label: string; icon?: React.ReactNode }[]; value: T; onChange: (v: T) => void; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [ind, setInd] = useState({ x: 0, y: 0, w: 0, h: 0, on: false });
  useEffect(() => {
    const measure = () => {
      const i = options.findIndex((o) => o.id === value);
      const el = btnRefs.current[i];
      if (el) setInd({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, on: true });
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' && wrapRef.current ? new ResizeObserver(measure) : null;
    if (ro && wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    return () => { ro?.disconnect(); window.removeEventListener('resize', measure); };
  }, [value, options]);
  return (
    <div className="segmented" role="group" aria-label={label} ref={wrapRef}>
      <span className="morph-indicator" aria-hidden style={{ width: ind.w, height: ind.h, opacity: ind.on ? 1 : 0, transform: `translate(${ind.x}px, ${ind.y}px)` }} />
      {options.map((o, i) => <button key={o.id} ref={(el) => { btnRefs.current[i] = el; }} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.icon}{o.label}</button>)}
    </div>
  );
}

/* ---------- Overlays with focus management ---------- */
export function useOverlay(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const focusables = () => el ? [...el.querySelectorAll<HTMLElement>('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter((x) => !x.hasAttribute('disabled')) : [];
    (focusables()[0] || el)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab') {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey, true);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey, true); document.body.style.overflow = ''; prev?.focus?.(); };
  }, [open, onClose]);
  return ref;
}
export function Modal({ open, onClose, title, children, actions }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  const ref = useOverlay(open, onClose); const titleId = useId();
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={ref} tabIndex={-1}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h2 id={titleId}>{title}</h2>
          <IconButton label="Tutup dialog" onClick={onClose}><X size={20} /></IconButton>
        </div>
        {children}
        {actions ? <div className="row" style={{ justifyContent: 'flex-end', marginTop: 22 }}>{actions}</div> : null}
      </div>
    </div>
  );
}
export function Drawer({ open, onClose, title, side = 'right', children }: { open: boolean; onClose: () => void; title: string; side?: 'left' | 'right'; children: React.ReactNode }) {
  const ref = useOverlay(open, onClose); const titleId = useId();
  if (!open) return null;
  return (
    <div className="drawer-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`drawer${side === 'left' ? ' left' : ''}`} role="dialog" aria-modal="true" aria-labelledby={titleId} ref={ref} tabIndex={-1}>
        <div className="row" style={{ justifyContent: 'space-between' }}><h2 id={titleId} style={{ margin: 0, fontSize: 'var(--text-h3)' }}>{title}</h2>
          <IconButton label="Tutup panel" onClick={onClose}><X size={20} /></IconButton></div>
        <div style={{ marginTop: 16 }}>{children}</div>
      </div>
    </div>
  );
}
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useOverlay(open, onClose); const titleId = useId();
  if (!open) return null;
  return (
    <div className="drawer-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={ref} tabIndex={-1}>
        <div className="grab" aria-hidden />
        <div className="row" style={{ justifyContent: 'space-between' }}><h2 id={titleId} style={{ margin: 0, fontSize: 'var(--text-h3)' }}>{title}</h2>
          <IconButton label="Tutup sheet" onClick={onClose}><X size={20} /></IconButton></div>
        <div style={{ marginTop: 14 }}>{children}</div>
      </div>
    </div>
  );
}
/* Dropdown / menu with outside-click + Esc */
export function Menu({ trigger, children, align = 'left', label }: { trigger: (props: { open: boolean; toggle: () => void }) => React.ReactNode; children: (close: () => void) => React.ReactNode; align?: 'left' | 'right'; label: string }) {
  const [open, setOpen] = useState(false); const wrap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <span className="menu-anchor" ref={wrap}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open ? <div className={`menu${align === 'right' ? ' right' : ''}`} role="menu" aria-label={label}>{children(() => setOpen(false))}</div> : null}
    </span>
  );
}
export function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="demo"><p className="demo-label">{label}</p>{children}</div>;
}
export function DualTheme({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="demo-label" style={{ marginTop: 18 }}>{label} — light &amp; dark berdampingan</p>
      <div className="dual">
        <div className="theme-pane" data-theme="light"><p className="demo-label">Light</p>{children}</div>
        <div className="theme-pane" data-theme="dark"><p className="demo-label">Dark</p>{children}</div>
      </div>
    </div>
  );
}
export function SectionHead({ overline, title, lead }: { overline: string; title: string; lead: string }) {
  return (<><p className="overline">{overline}</p><h1>{title}</h1><p className="lead">{lead}</p></>);
}
export function Guide({ use, a11y, responsive }: { use: string; a11y: string; responsive: string }) {
  return (
    <div className="grid grid-3" style={{ marginTop: 22 }}>
      <div className="card"><h4>Panduan pakai</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{use}</p></div>
      <div className="card"><h4>Aksesibilitas</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{a11y}</p></div>
      <div className="card"><h4>Responsif</h4><p className="small" style={{ color: 'var(--color-foreground-secondary)' }}>{responsive}</p></div>
    </div>
  );
}
