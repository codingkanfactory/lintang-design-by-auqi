# LINTANG Design System 2.7.6

Hero full screen Originkit hero-90, dashboard landing page, halaman Filosofi Logo, dan dokumentasi component library **LINTANG Design System 2.7.6**. Halaman pertama dibuka hero full screen; saat scroll elemennya bubar lalu bersatu ke section kedua bertombol **Buka Desain** menuju dashboard. Di teks biasa nama brand ditulis LINTANG; di elemen logo, artwork logo pemilik tampil apa adanya. Dibangun dengan Vite + React 18 + TypeScript, ikon **Phosphor eksklusif** (`@phosphor-icons/react`), font Montserrat lokal (`@fontsource/montserrat`, bekerja offline), tema ROUND, primary `#2341C4`, accent `#F0FFFA`, light + dark penuh.

## Menjalankan di Linux Mint

Prasyarat: Node.js 20 atau lebih baru (cek dengan `node -v`) dan npm.

```bash
cd linta-g-design-system-2
npm install
npm run dev
```

Lalu buka **http://127.0.0.1:5173** di browser. Hentikan server dengan **Ctrl+C** di terminal.

Build produksi dan pratinjaunya:

```bash
npm run build
npm run preview
```

`npm run preview` menyajikan hasil build di http://127.0.0.1:4173. Folder `dist/` hasil build adalah situs statis yang bisa di-host di mana pun.

## Skrip lain

```bash
npm run typecheck        # tsc --noEmit
npm run icons:inventory  # bandingkan ekspor paket Phosphor vs katalog aplikasi
npm run contrast         # hitung rasio kontras pasangan token utama (light & dark)
node scripts/smoke.mjs   # smoke test runtime (server preview/dev harus hidup;
                         # BASE_URL=http://127.0.0.1:5173 untuk dev server)
npm run test:motion      # tes morph/hyper frame/parallax/pinned/horizontal/reduced-motion
```

Skrip inventaris ikon memakai sumber katalog yang sama dengan aplikasi (`src/iconFilter.js`), jadi hitungannya selalu konsisten: ikon kanonis terdokumentasi, alias akhiran `Icon`, alias lama terdepresiasi, ekspor non-ikon, serta hilang/duplikat/invalid (target 0/0/0). Paket Phosphor tidak mengekspor metadata kategori, jadi filter kelompok di Icon Library dibuat dari pola nama ikon dan dinyatakan jujur di UI.

Catatan bundle: halaman Icon Library diimpor dinamis (lazy) karena katalog memuat seluruh ikon Phosphor; chunk utamanya tetap ringan dan chunk ikon hanya dimuat saat section itu dibuka. Ukuran terukur ada di `docs/HASIL-TES.md`.

## Struktur proyek

```
index.html                  # judul + skrip anti-flash tema sebelum render
public/
  logo-lintanf-asli.svg     # logo baru asli pemilik (LINTANF.svg), byte identik
  logo-light.svg            # crop viewBox varian kanan (logo hitam) + font tertanam
  plush-logo.png            # artwork logo horizontal untuk tile plush (dari logo-light.svg)
  originkit/hero-90/        # font Michroma + Switzer hero-90 (diunduh lokal, bukan CDN)
  logo-dark.svg             # crop viewBox varian kiri (logo putih di hitam), favicon
src/
  main.tsx                  # entry: font Montserrat lokal + CSS + App
  App.tsx                   # shell: sidebar, topbar, bottom nav, command palette, tema
  sections.tsx              # 30 section dokumentasi + registry SECTIONS
  philosophy.tsx            # halaman khusus Filosofi Logo (mengapa nama LINTANG)
  philosophy.css            # gaya halaman filosofi (hero, anatomi, array, positioning)
  dashboard.tsx             # dashboard landing: hero plush berlogo, KPI, bento, review seluruh elemen
  dashboard.css             # gaya dashboard landing (bento, kartu review, chip melayang)
  intro.tsx                 # pintu masuk: hero full screen hero-90, bubar->bersatu, Buka Desain
  intro.css                 # gaya intro + hamburger morph + drawer morph
  hamburger.tsx             # tombol hamburger bermorph jadi X
  originkit/hero-90.tsx     # entry Originkit hero-90, verbatim, jangan diedit
  originkit/post.css        # CSS section hero-90, verbatim
  originkit/fonts-local.css # @font-face Michroma/Switzer lokal hero-90, verbatim
  originkit/ui/hero-90/     # subkomponen hero-90 verbatim (OnyxRiddle, ScanGridButton, TextColourSweep, fonts, konten contoh)
  originkit/PlushTile.tsx   # komponen Originkit Plush Tile, verbatim, jangan diedit
  originkit/PlushTile.d.ts  # deklarasi tipe luar untuk pemakaian PlushTile
  story.tsx                 # pinned prinsip + horizontal journey (hidup di bawah dashboard)
  motion.tsx                # hook/komponen motion: Reveal, Scramble, Parallax, logo
  motion.css                # lapisan morph menyeluruh + gaya cerita
  notifications.tsx         # sistem notifikasi: pusat lonceng, toast, banner, kartu
  notifications.css         # gaya notifikasi round (panel, badge, toast, banner)
  components.tsx            # component library produksi (button, form, overlay, …)
  IconLibrary.tsx           # katalog ikon penuh (lazy chunk)
  iconFilter.js             # sumber kebenaran katalog ikon (app + skrip inventaris)
  iconFilter.d.ts
  tokens.css                # token semantik light/dark (satu sumber kebenaran)
  app.css                   # gaya shell + komponen, memakai token
scripts/
  icon-inventory.mjs        # inventaris ikon
  contrast.mjs              # rasio kontras token
  smoke.mjs                 # smoke test headless Chromium + screenshot
docs/
  AKSESIBILITAS.md          # target WCAG 2.2 AA + angka kontras
  HASIL-TES.md              # hasil tes yang benar-benar dijalankan
screenshots/                # screenshot hasil smoke test
```

## Pemetaan section dokumentasi

Semua 30 section tersedia sebagai halaman tersendiri (hash routing, mis. `#/buttons`), dikelompokkan di sidebar:

| Kelompok | Section |
|---|---|
| Mulai | Overview (Dashboard), Brand Identity, Filosofi Logo, About, Design Principles |
| Foundations | Foundations, Colors, Typography, Spacing, Border Radius, Elevation, Motion, Iconography, Icon Library |
| Components | Buttons, Forms, Navigation, Cards, Feedback, Overlays, Data Display |
| Patterns | Layout Patterns (calendar/date-range, file manager, code block, copy button, color picker, theme selector, profile menu, notification center, search command) |
| Guidelines | Responsive Guidelines, Accessibility, Dark Mode, Light Mode, Usage Guidelines, Do and Don't, Component Playground, Changelog |

Tidak ada kategori yang digabung atau dihilangkan. Tekan **Ctrl+K** untuk command palette dan melompat ke section mana pun.

## Keputusan terkunci

- Di teks biasa nama brand ditulis **LINTANG** (keputusan pemilik 26 Des 2026 malam, diterapkan di dashboard landing dan judul halaman). Di elemen logo, artwork logo tampil apa adanya tanpa diubah. Konsep asal `LINTA[\\]G` (dua backslash di kurung array) dijelaskan sebagai filosofi di halaman Filosofi Logo dan Brand Identity; konstanta `BRAND` hanya untuk menampilkan konsep itu.
- Logo baru tidak digambar ulang: berkas asli vertikal berisi dua varian berdampingan (kiri putih-di-hitam, kanan hitam); varian light/dark hanya crop `viewBox` per varian (240×1000) plus font Source Sans 3 tertanam agar teks logo tidak terpotong font fallback. Tampilan horizontal adalah rotasi CSS 90°; di sidebar ciut logo tampil vertikal apa adanya.
- Motion menyeluruh (2.1.0): semua elemen bermorph, hyper frame kinetic + parallax, pinned section prinsip, horizontal journey lima langkah. `prefers-reduced-motion` mematikan parallax/pinned/horizontal/kinetic dan menampilkan keadaan akhir vertikal.
- Navbar mobile + About (2.7.0): bottom navigation pill morph — item aktif melebar ikon+label sebaris, item lain ikon saja, pindah item bermorph spring (label menyusut/muncul), nama aksesibel tetap di aria-label, target 52px, safe-area dihormati. Halaman About (section ke-30) hanya berisi nama Muhammad Abdurrahman As-Syauqi, produk LINTANG Design System, dan GitHub codingkanfactory, sesuai koreksi pemilik.
- Audit slop (2.6.0): semua skill desain dipakai memeriksa slop tanpa menghilangkan design system; laporan per skill di `docs/AUDIT-SLOP.md`. Token intro semantik, glass blur dihapus, avatar dari ramp token, teks versi selaras, label mungil naik, input mobile 16px, angka tabular, hover digerbang pointer halus, microcopy dipadatkan. Identitas ROUND/token/Montserrat/Phosphor/alur intro tetap.
- Pintu masuk (2.5.0): section pertama hero full screen Originkit hero-90 ("Vanta Hero", setara `npx originkit@latest add hero-90`; source verbatim di `src/originkit/`, dependensi framer-motion + motion + three, chunk intro lazy 761,75 kB / gzip 213,24 kB). File konten bawaannya memuat teks contoh "Vanta Robotics" ter-bake tanpa props, jadi komposisi LINTANG memakai subkomponen verbatim yang sama (OnyxRiddle kubus BULAT/TAKTIL/HIDUP/ARAH, ScanGridButton, TextColourSweep) lewat props/wrapper dan kelas vt-* dari post.css; Tailwind v4 tidak dipasang karena satu-satunya kelas Tailwind di payload adalah `h-dvh w-full` pada entry yang tidak dirender, seluruh gaya section dari post.css (terbukti screenshot). Font Michroma/Switzer hanya di dalam hero; identitas sistem tetap Montserrat. Scroll membubarkan elemen hero lalu menyatukan elemen section kedua di sekitar tombol Buka Desain; dashboard masuk dengan elemen bubar lalu bersatu. Hamburger bermorph jadi X, panel menu/drawer membesar bermorph dari tombol, item berurutan, Esc/klik luar/fokus kembali.
- Dashboard landing (2.2.0): halaman pertama adalah dashboard dengan hero tile plush berlogo (komponen Originkit Plush Tile dipasang verbatim di `src/originkit/PlushTile.tsx`, artwork-nya logo pemilik `public/plush-logo.png`, lazy chunk, fallback logo statis bila WebGL2 tidak tersedia), kartu KPI, bento ringkasan, review seluruh elemen (12 panel komponen produksi hidup), dan tombol **Review Semua** menuju dokumentasi lengkap. Pinned prinsip dan horizontal journey tetap hidup di bawah dashboard.
- Ikon Phosphor eksklusif; tidak ada Lucide/Material/FontAwesome/emoji sebagai ikon.
- Komponen memakai token semantik dari `src/tokens.css`, bukan hex acak.
- Sistem notifikasi (2.3.0): pusat notifikasi di lonceng topbar (badge belum-dibaca bermorph dibatasi 9+, grup waktu Hari ini/Kemarin/Lebih lama, filter Semua/Belum dibaca, tandai dibaca/hapus/tandai semua, empty state), toast bertumpuk maks 3 empat jenis dengan satu aksi (Urungkan) dan progress berhenti saat hover/fokus, banner inline, notification card — satu anatomi round, state bersama lewat `NotificationProvider`. Risetnya di `docs/RISET.md` bagian 7. Data notifikasi adalah contoh dan ditandai contoh; tidak dikirim ke server.
- Filosofi Logo (2.4.0): halaman khusus mengapa mengambil nama LINTANG — bintang sebagai pemandu arah, standar tertinggi, titik fokus; anatomi konsep asal (escape + kurung array menjembatani seni dan kode); array [ design, sistem, deploy ] (Soft Pastel / Tactile Precision / Adaptive Motion); ruang aman, ukuran minimum, Do & Don't logo visual. Makna resmi dari pemilik (2026-12-15), tidak dikarang ulang. Terjangkau dari sidebar grup Mulai, tombol "Mengapa LINTANG?" di dashboard, dan Brand Identity. Jumlah section 29.
- Data pada demo adalah data contoh realistis dan ditandai sebagai contoh.

## 2.7.1
- Perbaikan sisa samar transisi bubar/bersatu: opacity elemen hero mencapai tepat 0 dan fase yang lewat `visibility: hidden` dua arah (sebelumnya berhenti di 0,18, terlihat transparan di belakang fase bersatu).
- Standar ikon UI Phosphor **bold** (round, sedikit tebal) lewat IconContext; fill status/aktif, duotone ilustrasi fungsional; katalog 1.512 ikon enam weight tetap, default pratinjau bold.
- List skill dan peran: `docs/AUDIT-SLOP.md` bagian 2.7.1.

## 2.7.2
- Navbar mobile: section bukan tujuan langsung menandai induk kelompoknya (Mulai→Beranda, Foundations→Ikon, Components/Patterns→Komponen, Guidelines→Semua) sebagai pill aktif berlabel; morph tetap.
- Changelog mobile seimbang: daftar isi tidak mewarisi padding timeline bersarang; isi lebar penuh tanpa diperkecil, dokumen tidak melebar melewati viewport.
- Bar atas full: topbar `width:100%` full-bleed, padding safe-area.
- Dikerjakan dengan skill graphify (petakan-query-patch) + seluruh skill desain; list dan peran di `docs/AUDIT-SLOP.md` bagian 2.7.2.

## 2.7.3
- Animasi drawer navbar halus: drawer selalu terpasang, buka/tutup murni transition transform + opacity yang bisa diinterupsi di tengah, backdrop fade terpisah, item masuk berurutan cepat (stagger dibatasi), scroll terkunci selama terbuka. Sebelumnya keyframes clip-path lingkaran dianimasikan tiap frame (patah-patah), stagger item >1 detik, tutup langsung hilang.
- Label sidebar desktop memudar (opacity/transform), tidak lagi mount/unmount melompat.
- Band Review Semua lega: padding 38/42px, jarak teks-tombol 36px, mobile tombol turun dengan jarak 22px; teks tombol dark terang di atas pill gelap, kontras AA (sebelumnya #141E5E hampir tak terbaca).
- Skill: graphify, tactile_precision_design, emil_design_eng, improve_animations, motion (dinilai; CSS transition cukup, tanpa dependensi baru), shifty (dinilai; tidak dipaksakan, tween JS tidak perlu), anti_slop, impeccable, better_layout, verify_rendered_deliverables. Peran di `docs/AUDIT-SLOP.md` bagian 2.7.3.

## 2.7.4
- Scrollbar selaras sistem: tipis 8px, round, thumb warna token, track transparan, tanpa tombol panah — sidebar, drawer, panel notifikasi, kode/tabel, dan halaman (Firefox + WebKit).
- Logo sidebar collapsed vertikal 28px utuh terbaca; expanded logo + teks versi tidak terpotong scrollbar.
- Fase bubar tengah punya jangkar visual pill logo + petunjuk, memuncak di tengah lalu hilang di hero/bersatu.
- Skill: graphify, tactile_precision_design, anti_slop, impeccable, emil_design_eng, improve_animations, better_layout, better_colors, verify_rendered_deliverables. Peran di `docs/AUDIT-SLOP.md` bagian 2.7.4.

## 2.7.5
- Ikon center terukur: gap flex ke label tersembunyi di sidebar collapsed dimatikan (sebelumnya ikon -6px, logo -5,5px dari tengah); sekarang selisih <=1px terukur, dicek smoke.
- Skill: graphify, tactile_precision_design, anti_slop, impeccable, better_layout, verify_rendered_deliverables. Peran di `docs/AUDIT-SLOP.md` bagian 2.7.5.
- Galaksi pembuka: Infinity Canvas Originkit verbatim, tile galaksi lokal, drag/zoom, tombol Lanjut ke Desain. (Dihapus di 2.7.6.)

## 2.7.6
- Galaksi pembuka dihapus tuntas atas perintah pemilik ("hapus saja ini"): section Infinity Canvas, overlay "Galaksi desainmu", tile `public/galaxy/`, dan `src/originkit/InfiniteGallery.tsx` dicabut. Alur masuk kembali hero full screen hero-90, scroll bubar, bersatu, tombol Buka Desain, dashboard.
- Perbaikan ikon center 2.7.5 dipertahankan (selisih <=1px terukur).
- Skill: graphify, tactile_precision_design, anti_slop, impeccable, better_layout, verify_rendered_deliverables. Peran di `docs/AUDIT-SLOP.md` bagian 2.7.6.
- Pick warna tema: tombol palet di topbar dan panel di section Colors; preset + pemilih bebas + hex, seluruh token primary mengikuti di light/dark, tersimpan persisten, reset ke #2341C4, warna terang digelapkan agar teks AA.
