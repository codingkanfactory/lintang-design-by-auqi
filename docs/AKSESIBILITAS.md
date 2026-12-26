# Aksesibilitas — LINTA[\\]G Design System 2.0

Target: **WCAG 2.2 AA**. Dokumen ini mencatat angka kontras yang benar-benar dihitung dengan skrip (`npm run contrast`, membaca `src/tokens.css`) dan perilaku aksesibilitas yang diimplementasikan serta dites. Batas yang belum terverifikasi dinyatakan di bagian akhir.

## Rasio kontras pasangan token utama

Dihitung dengan rumus luminansi relatif WCAG. Ambang: teks normal ≥ 4.5:1; komponen UI/cincin fokus ≥ 3:1. Hasil terakhir: **semua 38 pasangan lulus**.

### Light

| Pasangan | Token | Rasio | Ambang |
|---|---|---|---|
| Teks utama / latar | `--color-foreground` #141A2E / `--color-background` #F7F8FC | 16.26:1 | 4.5 |
| Teks utama / permukaan | #141A2E / `--color-surface` #FFFFFF | 17.26:1 | 4.5 |
| Teks sekunder / latar | `--color-foreground-secondary` #3F4A66 / #F7F8FC | 8.30:1 | 4.5 |
| Teks sekunder / permukaan | #3F4A66 / #FFFFFF | 8.81:1 | 4.5 |
| Teks redam / latar | `--color-foreground-muted` #55638A / #F7F8FC | 5.59:1 | 4.5 |
| Teks redam / permukaan | #55638A / #FFFFFF | 5.94:1 | 4.5 |
| Primary (teks/tautan) / latar | `--color-primary` #2341C4 / #F7F8FC | 7.54:1 | 4.5 |
| Primary (teks/tautan) / permukaan | #2341C4 / #FFFFFF | 8.00:1 | 4.5 |
| Teks tombol primary | `--color-primary-foreground` #FFFFFF / #2341C4 | 8.00:1 | 4.5 |
| Teks tombol primary (hover) | #FFFFFF / `--color-primary-hover` #1B34A3 | 10.16:1 | 4.5 |
| Teks tombol secondary | `--color-secondary-foreground` #1B34A3 / `--color-secondary` #E8ECFA | 8.62:1 | 4.5 |
| Teks di atas accent | `--color-accent-foreground` #07503C / `--color-accent` #F0FFFA | 9.18:1 | 4.5 |
| Accent-strong / latar | `--color-accent-strong` #0B7A5C / #F7F8FC | 5.01:1 | 4.5 |
| Sukses / latarnya | `--color-success` #0B6E37 / `--color-success-bg` #E3F5EA | 5.61:1 | 4.5 |
| Peringatan / latarnya | `--color-warning` #8A5600 / `--color-warning-bg` #FFF2D2 | 5.53:1 | 4.5 |
| Error / latarnya | `--color-error` #B4232B / `--color-error-bg` #FDECEC | 5.72:1 | 4.5 |
| Info / latarnya | `--color-info` #1753B8 / `--color-info-bg` #E6EFFE | 6.12:1 | 4.5 |
| Cincin fokus / latar | `--color-focus-ring` #2341C4 / #F7F8FC | 7.54:1 | 3 |
| Border tegas / permukaan | `--color-border-strong` #6B7FB0 / #FFFFFF | 3.97:1 | 3 |

Catatan: border tegas light awalnya #8FA0C9 (2.61:1, gagal ambang UI 3:1) dan digelapkan ke #6B7FB0 (3.97:1) setelah skrip kontras menangkapnya.

### Dark

| Pasangan | Token | Rasio | Ambang |
|---|---|---|---|
| Teks utama / latar | `--color-foreground` #F2F5FF / `--color-background` #0C1020 | 17.36:1 | 4.5 |
| Teks utama / permukaan | #F2F5FF / `--color-surface` #141A2E | 15.84:1 | 4.5 |
| Teks sekunder / latar | `--color-foreground-secondary` #C3CCE6 / #0C1020 | 11.80:1 | 4.5 |
| Teks sekunder / permukaan | #C3CCE6 / #141A2E | 10.76:1 | 4.5 |
| Teks redam / latar | `--color-foreground-muted` #A3B0D1 / #0C1020 | 8.72:1 | 4.5 |
| Teks redam / permukaan | #A3B0D1 / #141A2E | 7.96:1 | 4.5 |
| Primary (teks/tautan) / latar | `--color-primary` #8FA6FF / #0C1020 | 8.16:1 | 4.5 |
| Primary (teks/tautan) / permukaan | #8FA6FF / #141A2E | 7.45:1 | 4.5 |
| Teks tombol primary | `--color-primary-foreground` #0B1230 / #8FA6FF | 7.93:1 | 4.5 |
| Teks tombol primary (hover) | #0B1230 / `--color-primary-hover` #A8BBFF | 9.81:1 | 4.5 |
| Teks tombol secondary | `--color-secondary-foreground` #D6E0FF / `--color-secondary` #232D52 | 10.18:1 | 4.5 |
| Teks di atas accent | `--color-accent-foreground` #06382A / `--color-accent` #F0FFFA | 12.69:1 | 4.5 |
| Accent-strong / latar | `--color-accent-strong` #5EE0B8 / #0C1020 | 11.55:1 | 4.5 |
| Sukses / latarnya | `--color-success` #4FD68A / `--color-success-bg` #123524 | 7.25:1 | 4.5 |
| Peringatan / latarnya | `--color-warning` #FFC24D / `--color-warning-bg` #3A2C0E | 8.46:1 | 4.5 |
| Error / latarnya | `--color-error` #FF8A8A / `--color-error-bg` #3D1A1E | 6.78:1 | 4.5 |
| Info / latarnya | `--color-info` #8AB8FF / `--color-info-bg` #16294D | 7.12:1 | 4.5 |
| Cincin fokus / latar | `--color-focus-ring` #A8BBFF / #0C1020 | 10.10:1 | 3 |
| Border tegas / permukaan | `--color-border-strong` #54679F / #141A2E | 3.14:1 | 3 |

Di dark mode primary diterangkan dari #2341C4 menjadi #8FA6FF agar teks/tautan/indikator tetap AA di atas permukaan gelap; accent #F0FFFA dipertahankan persis di kedua tema.

## Perilaku yang diimplementasikan

- **Keyboard**: semua aksi terjangkau Tab dengan urutan visual; skip link "Lewati ke konten"; tabs berpindah dengan panah kiri/kanan; command palette Ctrl+K dengan panah + Enter; Esc menutup modal/drawer/sheet/menu/command palette.
- **Fokus terlihat**: cincin 3px `--color-focus-ring` offset 2px pada `:focus-visible` di semua elemen interaktif.
- **Dialog**: `role="dialog"` + `aria-modal`, label dari judul, focus trap (Tab berputar di dalam), fokus awal masuk dialog, fokus kembali ke pemicu saat ditutup (dites otomatis).
- **Formulir**: label terlihat untuk setiap kolom, helper text, error spesifik dengan `role="alert"` + `aria-invalid`, validasi nyata pada demo.
- **Pengumuman status**: toast pada region `aria-live="polite"`; alert error `role="alert"`; progress `role="progressbar"` dengan `aria-valuenow`; tabel sortable `aria-sort`.
- **Status tidak hanya warna**: sukses/peringatan/error selalu ikon Phosphor + teks; indikator online/sibuk/offline disertai kata.
- **Target sentuh**: kontrol utama minimal 44×44px (tombol standar 44px, icon button 44px, nav item 44px, bottom nav 52px). Pengecualian sadar: tombol kecil 36px untuk toolbar padat desktop, hari kalender ±40px.
- **Gerak**: `prefers-reduced-motion` mematikan translasi, shimmer skeleton, dan mempercepat transisi menjadi nyaris instan; konten tetap terbaca penuh.
- **Semantik**: landmark `aside/nav/header/main`, heading berurutan, `aria-current` pada navigasi aktif, `aria-pressed`/`aria-selected`/`aria-expanded` pada kontrol toggle/tab/menu, alt text logo.
- **Tema**: switcher Light/Dark/System persisten `localStorage`, diterapkan sebelum render pertama (tanpa flash), mengikuti perubahan `prefers-color-scheme` saat mode System.

## Belum terverifikasi

- Uji screen reader nyata (NVDA/JAWS/VoiceOver/TalkBack) belum dilakukan; yang dites adalah DOM/ARIA dan keyboard lewat headless Chromium.
- Uji sentuh di perangkat fisik belum dilakukan (emulasi lebar saja).
- Kontras dihitung untuk pasangan token utama di atas; kombinasi turunan lain (mis. teks redam di atas surface-muted) belum dihitung satu per satu.
