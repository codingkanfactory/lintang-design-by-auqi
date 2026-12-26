import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowCounterClockwise, Bell, BellRinging, Check, CheckCircle, Checks, Eye, Info, RocketLaunch,
  Shapes, ShieldCheck, Sparkle, Trash, Warning, X, XCircle,
} from '@phosphor-icons/react';

/* =====================================================================
   Sistem notifikasi LINTANG 2.3 — dua lapis + banner:
   1) Pusat notifikasi (panel lonceng): persisten, riwayat, triase.
   2) Toast/snackbar: umpan balik seketika, satu aksi, auto-dismiss.
   3) Banner/alert inline: kondisi persisten yang wajib diketahui.
   Prinsip: badge jujur (hanya belum dibaca, dibatasi 9+), unread =
   titik + tint + judul bold (bukan warna saja), aksi destruktif tidak
   inline secara default, error tetap bisa ditemukan di panel setelah
   toast hilang.
   ===================================================================== */

export type NotifKind = 'release' | 'success' | 'review' | 'icon' | 'reminder' | 'warning' | 'info';
export interface NotifItem {
  id: string;
  kind: NotifKind;
  title: string;
  body: string;
  /** menit yang lalu; menentukan grup waktu + label relatif */
  ageMinutes: number;
  read: boolean;
  /** tujuan section bila item diklik (id section dokumentasi) */
  target?: string;
  actionLabel?: string;
}

const seed = (): NotifItem[] => [
  { id: 'n-rilis', kind: 'release', title: 'Versi 2.3.0 siap ditinjau', body: 'Sistem notifikasi baru: pusat notifikasi, toast, dan banner dalam satu bahasa round. (contoh)', ageMinutes: 12, read: false, target: 'changelog', actionLabel: 'Lihat changelog' },
  { id: 'n-tes', kind: 'success', title: 'Smoke dan motion test hijau', body: 'Seluruh pemeriksaan runtime lulus pada build terakhir. (contoh)', ageMinutes: 48, read: false, target: 'feedback', actionLabel: 'Lihat Feedback' },
  { id: 'n-review', kind: 'review', title: 'Review elemen menunggu', body: 'Panel Feedback di dashboard berubah; periksa sebelum rilis berikutnya. (contoh)', ageMinutes: 180, read: false, target: 'overview', actionLabel: 'Buka dashboard' },
  { id: 'n-ikon', kind: 'icon', title: 'Katalog Phosphor lengkap', body: '1.512 ikon kanonis terdokumentasi, tanpa satu pun terlewat. (contoh)', ageMinutes: 60 * 26, read: false, target: 'icon-library', actionLabel: 'Jelajahi ikon' },
  { id: 'n-token', kind: 'info', title: 'Token warna diperbarui', body: 'Pasangan token light dan dark lulus kontras AA. (contoh)', ageMinutes: 60 * 30, read: true, target: 'colors', actionLabel: 'Lihat token' },
  { id: 'n-akses', kind: 'warning', title: 'Periksa target sentuh', body: 'Tombol kecil 36px hanya untuk toolbar desktop; kontrol utama tetap 44px. (contoh)', ageMinutes: 60 * 24 * 4, read: true, target: 'accessibility', actionLabel: 'Lihat aksesibilitas' },
  { id: 'n-motion', kind: 'reminder', title: 'Pengingat: uji reduced-motion', body: 'Pastikan keadaan akhir tetap terbaca tanpa animasi. (contoh)', ageMinutes: 60 * 24 * 6, read: true, target: 'motion', actionLabel: 'Lihat Motion' },
];

export function relativeTime(ageMinutes: number): string {
  if (ageMinutes < 1) return 'Baru saja';
  if (ageMinutes < 60) return `${Math.round(ageMinutes)} mnt lalu`;
  if (ageMinutes < 60 * 24) return `${Math.round(ageMinutes / 60)} jam lalu`;
  if (ageMinutes < 60 * 48) return 'Kemarin';
  return `${Math.round(ageMinutes / (60 * 24))} hari lalu`;
}
function groupOf(ageMinutes: number): string {
  if (ageMinutes < 60 * 24) return 'Hari ini';
  if (ageMinutes < 60 * 48) return 'Kemarin';
  return 'Lebih lama';
}

const KIND_META: Record<NotifKind, { label: string; icon: React.ReactNode }> = {
  release: { label: 'Rilis', icon: <RocketLaunch size={19} weight="fill" aria-hidden /> },
  success: { label: 'Berhasil', icon: <CheckCircle size={19} weight="fill" aria-hidden /> },
  review: { label: 'Review', icon: <Eye size={19} weight="fill" aria-hidden /> },
  icon: { label: 'Ikon', icon: <Shapes size={19} weight="fill" aria-hidden /> },
  reminder: { label: 'Pengingat', icon: <BellRinging size={19} weight="fill" aria-hidden /> },
  warning: { label: 'Perhatian', icon: <Warning size={19} weight="fill" aria-hidden /> },
  info: { label: 'Info', icon: <Info size={19} weight="fill" aria-hidden /> },
};

/* ---------- Toast ---------- */
export type ToastKind = 'success' | 'warning' | 'error' | 'info';
export interface ToastInput {
  kind: ToastKind;
  title: string;
  body?: string;
  /** satu aksi opsional, mis. Urungkan; toast beraksi tidak auto-dismiss cepat */
  action?: { label: string; onAction: () => void };
  /** ms; abaikan untuk bawaan per jenis */
  duration?: number;
}
interface ToastItem extends ToastInput { id: number; duration: number; leaving?: boolean }

const TOAST_META: Record<ToastKind, { label: string; icon: React.ReactNode }> = {
  success: { label: 'Berhasil', icon: <CheckCircle size={19} weight="fill" aria-hidden /> },
  warning: { label: 'Perhatian', icon: <Warning size={19} weight="fill" aria-hidden /> },
  error: { label: 'Gagal', icon: <XCircle size={19} weight="fill" aria-hidden /> },
  info: { label: 'Info', icon: <Info size={19} weight="fill" aria-hidden /> },
};

interface NotifApi {
  items: NotifItem[];
  unread: number;
  markRead: (id: string) => void;
  markUnread: (id: string) => void;
  markAllRead: () => void;
  remove: (id: string) => void;
  clearAll: () => void;
  reset: () => void;
  notify: (item: Omit<NotifItem, 'id' | 'read' | 'ageMinutes'> & { ageMinutes?: number }) => void;
  toast: (t: ToastInput) => void;
}
const NotifCtx = createContext<NotifApi | null>(null);
export function useNotifications(): NotifApi {
  const ctx = useContext(NotifCtx);
  if (!ctx) throw new Error('useNotifications harus di dalam NotificationProvider');
  return ctx;
}
/** Kompatibilitas API lama: useToast() mengembalikan fungsi push toast. */
export function useToast() {
  return useNotifications().toast;
}

function ToastCard({ t, onDismiss }: { t: ToastItem; onDismiss: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(1);
  const remainRef = useRef(t.duration);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = now - lastRef.current;
      lastRef.current = now;
      if (!paused) {
        remainRef.current -= dt;
        setProgress(Math.max(0, remainRef.current / t.duration));
        if (remainRef.current <= 0) { onDismiss(t.id); return; }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, t.id]);

  const meta = TOAST_META[t.kind];
  return (
    <div
      className={`toast toast-${t.kind}${t.leaving ? ' leaving' : ''}`}
      role={t.kind === 'error' ? 'alert' : 'status'}
      aria-live={t.kind === 'error' ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className={`notif-chip chip-${t.kind}`} aria-hidden>{meta.icon}</span>
      <div className="toast-text">
        <strong><span className="sr-only">{meta.label}: </span>{t.title}</strong>
        {t.body ? <p>{t.body}</p> : null}
        {t.action ? (
          <button type="button" className="toast-action" onClick={() => { t.action?.onAction(); onDismiss(t.id); }}>
            <ArrowCounterClockwise size={15} weight="bold" aria-hidden />{t.action.label}
          </button>
        ) : null}
      </div>
      <button type="button" className="notif-icon-btn" aria-label={`Tutup toast: ${t.title}`} onClick={() => onDismiss(t.id)}>
        <X size={16} weight="bold" aria-hidden />
      </button>
      <span className="toast-progress" aria-hidden style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<NotifItem[]>(seed);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((s) => s.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    window.setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), 240);
  }, []);

  const toast = useCallback((t: ToastInput) => {
    const id = Date.now() + Math.random();
    // Material: toast beraksi jangan auto-dismiss cepat; beri waktu membaca.
    const duration = t.duration ?? (t.action ? 10000 : t.kind === 'error' ? 8000 : 5200);
    setToasts((s) => [{ ...t, id, duration }, ...s].slice(0, 3));
  }, []);

  const api = useMemo<NotifApi>(() => ({
    items,
    unread: items.filter((i) => !i.read).length,
    markRead: (id) => setItems((s) => s.map((i) => (i.id === id ? { ...i, read: true } : i))),
    markUnread: (id) => setItems((s) => s.map((i) => (i.id === id ? { ...i, read: false } : i))),
    markAllRead: () => setItems((s) => s.map((i) => ({ ...i, read: true }))),
    remove: (id) => setItems((s) => s.filter((i) => i.id !== id)),
    clearAll: () => setItems([]),
    reset: () => setItems(seed()),
    notify: (item) => setItems((s) => [{ ...item, id: `n-${Date.now()}`, read: false, ageMinutes: item.ageMinutes ?? 0 }, ...s]),
    toast,
  }), [items, toast]);

  return (
    <NotifCtx.Provider value={api}>
      {children}
      <div className="toast-region" aria-label="Toast notifikasi">
        {toasts.map((t) => <ToastCard key={t.id} t={t} onDismiss={dismissToast} />)}
      </div>
    </NotifCtx.Provider>
  );
}
/** Nama lama tetap bekerja. */
export const ToastProvider = NotificationProvider;

/* ---------- Daftar notifikasi (dipakai panel lonceng + demo dokumentasi) ---------- */
export function NotificationList({ onOpenItem, compact = false }: { onOpenItem?: (item: NotifItem) => void; compact?: boolean }) {
  const { items, unread, markRead, markUnread, markAllRead, remove } = useNotifications();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const visible = filter === 'unread' ? items.filter((i) => !i.read) : items;
  const groups = ['Hari ini', 'Kemarin', 'Lebih lama']
    .map((g) => ({ g, rows: visible.filter((i) => groupOf(i.ageMinutes) === g) }))
    .filter((x) => x.rows.length > 0);

  return (
    <div className={`notif-list-wrap${compact ? ' compact' : ''}`}>
      <div className="notif-head">
        <div>
          <strong className="notif-head-title">Notifikasi</strong>
          <span className="notif-head-sub">{unread > 0 ? `${unread} belum dibaca` : 'Semua sudah dibaca'} · contoh</span>
        </div>
        <button type="button" className="notif-mark-all" onClick={markAllRead} disabled={unread === 0}>
          <Checks size={16} weight="bold" aria-hidden />Tandai semua dibaca
        </button>
      </div>
      <div className="notif-filter" role="group" aria-label="Saring notifikasi">
        <button type="button" aria-pressed={filter === 'all'} className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>
          Semua<span className="notif-count">{items.length}</span>
        </button>
        <button type="button" aria-pressed={filter === 'unread'} className={filter === 'unread' ? 'on' : ''} onClick={() => setFilter('unread')}>
          Belum dibaca<span className="notif-count">{unread}</span>
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="notif-empty" role="status">
          <span className="notif-empty-icon" aria-hidden><Bell size={30} weight="duotone" /></span>
          <strong>{items.length === 0 ? 'Tidak ada notifikasi' : 'Semua sudah dibaca'}</strong>
          <p>{items.length === 0
            ? 'Kotak masukmu bersih. Hal penting akan muncul di sini, bukan mengganggu layar.'
            : 'Tidak ada yang menunggu. Notifikasi terbaca tetap tersimpan di tab Semua.'}</p>
        </div>
      ) : (
        <div className="notif-scroll">
          {groups.map(({ g, rows }) => (
            <section key={g} aria-label={`Notifikasi ${g.toLowerCase()}`}>
              <p className="notif-group-label">{g}<span className="notif-count">{rows.length}</span></p>
              <ul className="notif-list">
                {rows.map((item) => {
                  const meta = KIND_META[item.kind];
                  return (
                    <li key={item.id} className={`notif-row${item.read ? '' : ' unread'}`}>
                      <span className={`notif-chip chip-${item.kind}`} aria-hidden>{meta.icon}</span>
                      <button
                        type="button"
                        className="notif-main"
                        aria-label={`${item.read ? '' : 'Belum dibaca. '}${meta.label}: ${item.title}. ${relativeTime(item.ageMinutes)}.${item.actionLabel ? ` ${item.actionLabel}.` : ''}`}
                        onClick={() => { markRead(item.id); onOpenItem?.(item); }}
                      >
                        <span className="notif-row-top">
                          <strong>{item.title}</strong>
                          <time>{relativeTime(item.ageMinutes)}</time>
                        </span>
                        <span className="notif-body">{item.body}</span>
                        {item.actionLabel ? <span className="notif-cta">{item.actionLabel}</span> : null}
                      </button>
                      {!item.read ? <span className="notif-dot" aria-hidden /> : null}
                      <span className="notif-row-actions">
                        <button
                          type="button" className="notif-icon-btn"
                          aria-label={item.read ? `Tandai belum dibaca: ${item.title}` : `Tandai dibaca: ${item.title}`}
                          title={item.read ? 'Tandai belum dibaca' : 'Tandai dibaca'}
                          onClick={() => (item.read ? markUnread(item.id) : markRead(item.id))}
                        >
                          {item.read ? <BellRinging size={16} aria-hidden /> : <Check size={16} weight="bold" aria-hidden />}
                        </button>
                        <button
                          type="button" className="notif-icon-btn danger"
                          aria-label={`Hapus notifikasi: ${item.title}`}
                          title="Hapus"
                          onClick={() => remove(item.id)}
                        >
                          <Trash size={16} aria-hidden />
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
      <p className="notif-foot"><ShieldCheck size={15} weight="fill" aria-hidden />Data contoh di peramban ini saja; tidak dikirim ke server.</p>
    </div>
  );
}

/* ---------- Lonceng topbar + panel ---------- */
export function NotificationBell({ onOpenItem }: { onOpenItem?: (item: NotifItem) => void }) {
  const { unread } = useNotifications();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) bellRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey, true);
    // Fokus masuk ke panel agar keyboard langsung bisa menelusuri isinya.
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('.notif-mark-all:not(:disabled), .notif-filter button, .notif-main')?.focus();
    }, 60);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey, true); window.clearTimeout(t); };
  }, [open, close]);

  return (
    <span className="menu-anchor notif-anchor" ref={wrapRef}>
      <button
        type="button" ref={bellRef} className="icon-btn notif-bell"
        aria-label={unread > 0 ? `Notifikasi, ${unread} belum dibaca` : 'Notifikasi, tidak ada yang belum dibaca'}
        aria-haspopup="dialog" aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Bell size={20} weight={unread > 0 ? 'fill' : 'regular'} aria-hidden />
        {unread > 0 ? <span className="dot-badge notif-badge" key={unread} aria-hidden>{unread > 9 ? '9+' : unread}</span> : null}
      </button>
      {open ? (
        <div className="notif-panel" role="dialog" aria-label="Pusat notifikasi" ref={panelRef}>
          <NotificationList compact onOpenItem={(item) => { if (item.target) { setOpen(false); onOpenItem?.(item); } }} />
        </div>
      ) : null}
    </span>
  );
}

/* ---------- Banner / alert inline + notification card ---------- */
export function Banner({ tone = 'info', title, children, action, onDismiss }: {
  tone?: ToastKind; title: string; children?: React.ReactNode;
  action?: { label: string; onAction: () => void }; onDismiss?: () => void;
}) {
  const meta = TOAST_META[tone];
  return (
    <div className={`banner banner-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <span className={`notif-chip chip-${tone}`} aria-hidden>{meta.icon}</span>
      <div className="banner-text">
        <strong><span className="sr-only">{meta.label}: </span>{title}</strong>
        {children ? <p>{children}</p> : null}
      </div>
      {action ? <button type="button" className="banner-action" onClick={action.onAction}>{action.label}</button> : null}
      {onDismiss ? (
        <button type="button" className="notif-icon-btn" aria-label={`Tutup banner: ${title}`} onClick={onDismiss}>
          <X size={16} weight="bold" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

export function NotificationCard({ item, onOpen }: { item: NotifItem; onOpen?: (item: NotifItem) => void }) {
  const { markRead, remove } = useNotifications();
  const meta = KIND_META[item.kind];
  return (
    <article className={`notif-card${item.read ? '' : ' unread'}`}>
      <span className={`notif-chip chip-${item.kind}`} aria-hidden>{meta.icon}</span>
      <div className="notif-card-text">
        <strong>{item.title}</strong>
        <p>{item.body}</p>
        <span className="notif-card-meta">{meta.label} · {relativeTime(item.ageMinutes)} · contoh</span>
      </div>
      {!item.read ? <span className="notif-dot" aria-hidden /> : null}
      <span className="notif-row-actions always">
        <button type="button" className="notif-icon-btn" aria-label={`Tandai dibaca: ${item.title}`} title="Tandai dibaca"
          onClick={() => { markRead(item.id); onOpen?.(item); }}><Check size={16} weight="bold" aria-hidden /></button>
        <button type="button" className="notif-icon-btn danger" aria-label={`Hapus notifikasi: ${item.title}`} title="Hapus"
          onClick={() => remove(item.id)}><Trash size={16} aria-hidden /></button>
      </span>
    </article>
  );
}

export function NotificationEmptyDemo() {
  return (
    <div className="notif-empty" role="status">
      <span className="notif-empty-icon" aria-hidden><Sparkle size={30} weight="duotone" /></span>
      <strong>Semua sudah dibaca</strong>
      <p>Tidak ada yang menunggu. Ini keadaan kosong yang disengaja, bukan halaman rusak.</p>
    </div>
  );
}
