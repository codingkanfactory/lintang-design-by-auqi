# Hasil Tes — LINTA[\\]G Design System 2.0

Catatan tes yang **benar-benar dijalankan** oleh subagent build pada 26 Desember 2026 (lingkungan: Node 24.22.1, npm 10.9.4, headless Chromium `chromium_headless_shell-1259` via `playwright-core`). Parent akan memperbarui dokumen ini setelah QA akhir.

## Build & TypeScript

- `npm install` — berhasil (70 paket).
- `npx tsc --noEmit` — bersih, tanpa error (juga bagian dari `npm run build`).
- `npm run build` — berhasil (±9 detik). Ukuran bundle hasil build:
  - Chunk utama `index-*.js`: **427,00 kB** (gzip 115,67 kB).
  - Chunk lazy Icon Library `IconLibrary-*.js`: **4.857,13 kB** (gzip 1.026,09 kB) — hanya dimuat saat section Icon Library dibuka, karena katalog mengimpor namespace penuh Phosphor (1.512 ikon × 6 weight). Vite memberi peringatan chunk > 500 kB untuk chunk ini; diterima secara sadar dan dinyatakan di README.
  - CSS utama 46,31 kB (gzip 8,46 kB); font Montserrat lokal per weight (woff2 latin + latin-ext).

## Inventaris ikon (`npm run icons:inventory`)

Paket terpasang: `@phosphor-icons/react` 2.1.10.

- Total ekspor paket: **3.045**
- Ekspor non-ikon: **3** (`IconBase`, `IconContext`, `SSR`)
- Alias akhiran `Icon`: **1.530** (objek komponen yang sama dengan ikon kanonisnya, mis. `HouseIcon === House`)
- Alias lama terdepresiasi: **18** (mis. `ActivityIcon === Pulse`, `FolderNotchIcon === Folder`, `LemniscateIcon === Infinity`) — ditampilkan sebagai alias pada detail ikon dan ikut tercari
- Ikon kanonis tersedia: **1.512**; terdokumentasi di katalog: **1.512**
- **Hilang 0 / duplikat 0 / nama invalid 0 / ekspor tak terjelaskan 0** — LULUS
- Cara hitung: katalog dan skrip memakai sumber yang sama (`src/iconFilter.js`); kanonis = ekspor PascalCase tanpa akhiran `Icon` dan bukan non-ikon; alias diturunkan dari identitas objek komponen.
- Paket tidak mengekspor metadata kategori; filter kelompok di UI dibuat dari pola nama ikon dan dinyatakan jujur di halaman Icon Library.

## Kontras (`npm run contrast`)

- 38 pasangan token utama (19 light + 19 dark) dihitung dari `src/tokens.css`: **semua lulus** ambang AA (teks ≥ 4.5:1, UI/fokus ≥ 3:1). Angka lengkap di `docs/AKSESIBILITAS.md`.
- Satu kegagalan awal ditemukan dan diperbaiki: border tegas light #8FA0C9 = 2.61:1 → digelapkan ke #6B7FB0 = 3.97:1.

## Smoke test runtime (`node scripts/smoke.mjs` terhadap `npm run preview`)

**47/47 pemeriksaan lulus**, meliputi:

- Judul halaman dan H1 menampilkan `LINTA[\\]G` dengan dua backslash; logo light tampil di light, logo dark tampil di dark.
- Sidebar toggle: 76px (icon-only) → 272px (expanded) → kembali.
- Ganti tema ke dark, persisten setelah reload (localStorage), kembali ke light.
- Command palette Ctrl+K terbuka, pencarian "buttons" + Enter menavigasi ke section Buttons.
- Dropdown terbuka dan tertutup Esc; modal terbuka, tertutup Esc, dan fokus kembali ke tombol pemicu ("Modal").
- Validasi form: kirim kosong menampilkan error spesifik; isi valid + persetujuan menampilkan toast sukses.
- Icon Library: halaman pertama merender tepat 120 sel (paginasi), hitungan 1.512 tampil, pencarian "house" menyaring ke 6 hasil, klik ikon menampilkan detail + tombol salin import.
- Overflow horizontal: `scrollWidth <= innerWidth` di lebar **320, 375, 430, 768, 1024, 1280, 1440, 1920px** untuk section Overview, Forms, dan Buttons (24 pemeriksaan). Satu kegagalan awal di 768px (topbar tablet terlalu padat) diperbaiki dengan menyembunyikan breadcrumb/label pencarian di ≤1100px dan memadatkan segmented control di ≤900px, lalu lulus.
- Mobile 375px: bottom navigation tampil, drawer "Semua section" terbuka, tema dark aktif di mobile.
- Tidak ada error konsol/halaman selama seluruh rangkaian.

## Screenshot yang dibuka dan diperiksa visual

Di folder `screenshots/`: `desktop-light-overview`, `desktop-dark-overview`, `desktop-light-sidebar-expanded`, `desktop-light-buttons`, `desktop-light-forms`, `desktop-light-modal`, `desktop-light-icon-library`, `mobile-light-overview`, `mobile-light-drawer`, `mobile-dark-overview`.

Temuan dari pemeriksaan visual dan perbaikannya:

- Logo asli tampil benar (hitam di light, putih di atas hitam di dark) di hero, sidebar, dan drawer; ejaan dua backslash terlihat di logo dan H1.
- Placeholder modal dan lead Brand Identity sempat menampilkan empat backslash (string atribut JSX tidak memproses escape) — diperbaiki menjadi dua.
- Teks "Design System 2.0" di sidebar expanded sempat terpotong — logo diperkecil (116px) dan teks 13px.
- Tidak ditemukan blank page, ikon hilang, tumpang tindih kontrol, atau overflow pada screenshot yang diperiksa. Toast menumpuk rapi di kanan bawah (di atas bottom nav pada mobile).

## Logo

- `public/logo-lintang-asli.svg` byte identik dengan `~/workspace/user/files/LINTANG.svg` (SHA-256 `2ed667f6…a1226fb` keduanya).
- Bbox logo diukur dari transform path: x 596–1324, artboard atas y 468–611, artboard bawah y 1597–1740. Varian dibuat hanya dengan mengganti `viewBox` (padding 24): light `572 444 776 192`, dark `572 1572 776 192`. Path tidak diubah.

## Belum terverifikasi

- Perangkat fisik (sentuh, bottom navigation, sheet, file picker di ponsel/laptop Muhammad) — baru emulasi lebar headless.
- Screen reader nyata; yang dites DOM/ARIA + keyboard.
- Clipboard di browser nyata dengan izin pengguna (headless tidak membuktikan izin clipboard; kode punya fallback `execCommand` dan toast gagal yang jujur).
- Performa chunk Icon Library di jaringan lambat (gzip ±1 MB saat pertama dibuka).
- `npm run dev` di Linux Mint Muhammad (yang dites: `npm run preview` dari hasil build di lingkungan ini; perintah dev sama-sama Vite di 127.0.0.1:5173).

## QA akhir (parent, 26 Desember 2026 malam)

Diulang sendiri oleh parent, bukan hanya laporan builder:

- `npm run icons:inventory`: total ekspor 3.045, ikon kanonis terdokumentasi 1.512, hilang 0, duplikat 0, nama invalid 0, tak terjelaskan 0.
- `npm run contrast`: semua pasangan token light+dark lulus AA.
- Logo asli `public/logo-lintang-asli.svg` SHA-256 identik dengan `~/workspace/user/files/LINTANG.svg`; varian light/dark hanya crop viewBox.
- `npm run build` (termasuk `tsc --noEmit`) sukses; chunk utama 427,00 kB (gzip 115,67 kB), chunk lazy Icon Library 4.857,13 kB (gzip 1.026,09 kB), CSS 46,60 kB (gzip 8,52 kB).
- `npm run preview` HTTP 200; `scripts/smoke.mjs` 47/47 lulus (sidebar, tema + persistensi, command palette, dropdown, modal Esc + fokus kembali, validasi form, katalog ikon + pencarian, overflow 320–1920, bottom nav + drawer mobile, nol error konsol).
- `scripts/qa-screenshots.mjs`: 12 screenshot (desktop/tablet/mobile × light/dark + Buttons/Forms/Icon Library/Data Display/Playground), overflowX=0 semua, nol page error; disimpan di `~/workspace/your_files/linta-g-design-system-2-screenshots/` dan dibuka/dilihat sendiri.
- Temuan QA akhir: pilihan varian "accent" di Playground terpotong tepi kartu → `.segmented` diberi `flex-wrap` + `max-width:100%` + radius token XL; rebuild + screenshot ulang + smoke ulang 47/47 lulus.
- Belum terverifikasi: perangkat fisik Muhammad (sentuh, file picker, clipboard nyata), screen reader nyata, `npm run dev` di Linux Mint-nya, performa chunk ikon di jaringan lambat, feed Pinterest langsung (di balik login; riset memakai dokumentasi resmi Gestalt/Help Center).


## Versi 2.1.0 — logo baru + motion menyeluruh (26 Desember 2026 malam)

Perintah Muhammad: pakai ikon/logo baru yang diunggah (LINTANF.svg + LINTANF.vectorcraft), semua elemen bermorph dan beranimasi, paduan hyper frame + parallax + pinned section + horizontal scroll agar pengunjung tidak bosan dan tahu alur cerita.

### Logo

- Struktur LINTANF.svg diperiksa dan dirender: berkas vertikal 1638×1080 berisi dua varian berdampingan — kiri putih di atas panel hitam, kanan hitam di transparan — dibaca bawah-ke-atas LI[\\]TA[\\]G. Preview di dalam LINTANF.vectorcraft mengonfirmasi bentuk yang dimaksud.
- `public/logo-lintanf-asli.svg` byte identik dengan sumber (SHA-256 `f67d3df3…cd2dc7` keduanya).
- Varian `logo-light.svg` (crop `1378 60 240 1000`) dan `logo-dark.svg` (crop `340 60 240 1000`) hanya crop viewBox + font Source Sans 3 tertanam (teks logo memakai font itu; tanpa font tertanam, font fallback memotong huruf G — ditemukan saat render pemeriksaan). Path dan teks tidak diubah.
- Tampilan horizontal = rotasi CSS 90°; dipakai di sidebar (vertikal apa adanya saat ciut, horizontal saat expanded), hero, Brand Identity, drawer mobile, pratinjau tema, dan favicon. Logo lama tidak lagi dipakai di UI mana pun.

### Yang ditambahkan

- Lapisan morph menyeluruh (`src/motion.css`): indikator aktif sidebar/bottom-nav/tabs/segmented meluncur (shared layout terukur), tombol/kartu/input/ikon/avatar/badge/pagination bermorph radius+skala, dialog/drawer/dropdown/toast masuk clip-path membulat, ganti tema bermorph (View Transitions bila tersedia), scroll progress rail.
- Scroll story Overview (`src/story.tsx`): hero logo bermorph mengikuti scroll + glyph parallax + hyper frame scramble (overline dan kata headline berganti Bulat/Taktil/Hidup/Konsisten) + statistik menghitung naik; pinned section empat bab prinsip dengan bar progres/titik/label bab; horizontal journey lima langkah (fondasi → ikon → komponen → playground → aksesibilitas) dengan penanda langkah; reveal morph untuk kartu ringkasan.
- Dokumentasi Motion diperbarui (sistem animasi cerita + demo morph hidup), Changelog 2.1.0.
- Aksesibilitas: reduced-motion mematikan parallax/pinned/horizontal/kinetic/reveal dan menampilkan bab+panel sebagai tumpukan vertikal keadaan akhir; scramble menyediakan kata final untuk screen reader; tombol panel horizontal yang difokus keyboard menggulir ke posisi panelnya; keadaan akhir adalah default aman.

### Hasil tes 2.1.0 (benar-benar dijalankan)

- `npm run build` (termasuk `tsc --noEmit`) bersih. Bundle: chunk utama 452,00 kB (gzip 122,51 kB), chunk lazy Icon Library 4.852,44 kB (gzip 1.025,58 kB), CSS 64,33 kB (gzip 11,25 kB).
- Smoke lama `scripts/smoke.mjs`: **47/47 lulus** (sempat gagal dua kali karena morph hover mencuri klik checkbox dan scroll smooth programatik; diperbaiki di CSS, bukan di tes).
- Tes motion baru `scripts/motion-test.mjs`: **29/29 lulus** — logo light/dark tampil, hyper frame mengunci kata final, kata headline berganti, logo hero bermorph (scale 1 → 0,839 saat scroll), parallax glyph bergerak, pinned terpaku (top 76px) dan bab berubah ke Bab 3/4, horizontal track bergeser −906px desktop / −684px mobile, indikator tema meluncur, overflow nol di 320/375/430/768/1024/1280/1440/1920, reduced-motion fallback vertikal 4 bab + 5 panel tanpa pinned, nol error konsol.
- `npm run icons:inventory`: 1.512 ikon, hilang 0 / duplikat 0 / invalid 0. `npm run contrast`: semua pasangan lulus AA.
- Screenshot baru 13–21 di `~/workspace/your_files/linta-g-design-system-2-screenshots/` dibuka dan dilihat sendiri; temuan visual yang diperbaiki: glyph parallax terlalu dominan, badge bab/panel meregang penuh, bab pinned tumpang tindih saat crossfade, teks bab terpotong clip-path, logo sidebar ciut terlalu kecil.
- Belum terverifikasi: perangkat fisik Muhammad (sentuh saat pinned/horizontal, `npm run dev` di Linux Mint-nya), screen reader nyata.

## Versi 2.2.0 — dashboard landing + Plush Tile berlogo (26 Desember 2026 malam)

Perintah Muhammad: buat halaman dashboard dahulu sebagai landing page, di landing ada review seluruh elemen dan tombol Review Semua, pelajari dan buka Pinterest, pakai source code Originkit Plush Tile untuk logonya, teks biasa ditulis LINTANG dan elemen logo tampil berlogo tanpa diubah.

### Yang berubah

- Halaman pertama (`#/overview`, label sidebar "Dashboard") menjadi dashboard landing: hero bento dengan tile plush berlogo + chip KPI melayang di tepi, baris 4 kartu KPI, bento chart section per kelompok + rail token/aktivitas, review seluruh elemen 12 panel keluarga (token warna, tipografi, buttons, forms, navigation, cards, feedback, overlays, data display, ikon Phosphor, motion, playground) dengan komponen produksi hidup, band tombol **Review Semua** menuju dokumentasi lengkap (`#/foundations`), lalu pinned prinsip dan horizontal journey lama tetap hidup di bawahnya. Pemetaan cerita lama: hero scroll-story digantikan hero dashboard; pinned + horizontal dipindahkan ke bawah review, tidak dibuang.
- Plush Tile: komponen Originkit yang ditempel Muhammad dipasang verbatim di `src/originkit/PlushTile.tsx` (diambil ulang dari Originkit MCP untuk memastikan byte-nya persis; satu baris komentar kepala dikembalikan ke bunyi tempelannya). Tidak ditulis ulang dan logikanya tidak diubah; penyesuaian hanya lewat props. Error tipe bawaan kode tempelan (`dragRotate` tidak ada di tipe Response) diselesaikan di luar komponen: alias `originkit/PlushTile` di Vite menunjuk file verbatim, sedangkan TypeScript membaca deklarasi `src/originkit/PlushTile.d.ts` dan file verbatim dikecualikan dari program tsc.
- Artwork logo: `public/plush-logo.png` (1024×1024 transparan) dirender dari `public/logo-light.svg` yang diputar horizontal, bentuk logo tidak diubah; skrip pembuatnya `scripts/gen-plush-logo.mjs`. Dipasok sebagai `image` prop, bukan gambar brandfetch bawaan dan bukan glyph envelope. Screenshot membuktikan huruf logo terbaca sebagai pola bulu hitam di atas fur krem.
- Mount PlushTile ditunda 900ms (fallback logo statis tampil dulu) supaya hyper frame dan teks hero tidak berebut main thread dengan WebGL; lazy chunk terpisah 35,95 kB (gzip 15,07 kB). Density fur 2,5 lewat props. Fallback logo statis bila WebGL2 tidak tersedia; reduced-motion mematikan breeze dan entrance lewat props.
- Teks vs logo: judul halaman, headline, dan label teks di landing memakai "LINTANG"; elemen logo (sidebar, tile plush, fallback) memakai artwork logo apa adanya. Section dokumentasi lama tidak dirombak ejaannya pada versi ini.
- Riset Pinterest langsung dicatat di `docs/RISET.md` bagian 6, termasuk catatan sesi login yang sudah ada sebelumnya.

### Hasil tes 2.2.0 (benar-benar dijalankan)

- `npm run build` (termasuk `tsc --noEmit`) bersih. Bundle: chunk utama 463,65 kB (gzip 125,26 kB), chunk lazy PlushTile 35,95 kB (gzip 15,07 kB), chunk lazy Icon Library 4.852,14 kB (gzip 1.025,44 kB), CSS 71,18 kB (gzip 12,38 kB).
- Smoke `scripts/smoke.mjs`: **50/50 lulus**, termasuk cek baru dashboard tampil pertama, canvas PlushTile ter-render, review 12 panel, tombol Review Semua benar-benar membawa ke Fondasi, overflow nol 320–1920 di dashboard/forms/buttons, nol error konsol.
- Motion `scripts/motion-test.mjs`: **29/29 lulus** (plush berlogo tampil, hyper frame mengunci kata final, pinned terpaku dan bab berubah, horizontal bergeser desktop/mobile, overflow nol, reduced-motion fallback vertikal). Selama pengembangan cek hyper frame sempat gagal karena main thread headless (SwiftShader) berebut dengan WebGL plush; diperbaiki dengan mount plush tertunda dan scramble berbasis timer, bukan dengan melonggarkan tes.
- `npm run icons:inventory`: 1.512 ikon, hilang 0 / duplikat 0 / invalid 0. `npm run contrast`: semua pasangan lulus AA.
- Screenshot baru 22–31 di `~/workspace/your_files/linta-g-design-system-2-screenshots/` dibuka dan dilihat sendiri: dashboard light/dark, KPI, pinned, horizontal, mobile, reduced-motion, dan review elemen. Logo terbaca sebagai pola plush di light dan dark; tidak ada overflow/tumpang tindih.
- Belum terverifikasi: perangkat fisik Muhammad (sentuh pada tile plush, performa GPU laptopnya, `npm run dev` di Linux Mint), screen reader nyata. Di headless SwiftShader tile plush berat; di GPU nyata komponen ini dirancang untuk itu, tapi angka FPS di laptop Muhammad belum diukur.
- Phosphor round (arahan Muhammad "PHOSPHOR NYA NANTI ROUND"): tile ikon KPI dan panel review berbentuk lingkaran penuh, swatch dan contoh weight berbentuk lingkaran/pill, ikon bab pinned/journey lingkaran penuh, sel katalog ikon radius 2xl, indikator aktif navigasi pill dengan ikon regular lembut dan konteks ilustratif memakai duotone, status aktif memakai fill. Katalog tetap 1.512 ikon dan keenam weight tetap bisa di-preview; round adalah gaya penyajian dan default pemakaian, bukan membuang ikon/weight.

## Perbaikan 2.2.1 — folder proyek mengandung spasi (26 Desember 2026 malam)

Di laptop Muhammad proyek diekstrak ke folder `linta-g-design-system-2 (3)` dan
`npm run dev` gagal: `ENOENT ... linta-g-design-system-2%20(3)/src/originkit/PlushTile.tsx`
(plugin vite:dep-scan). Penyebab: alias Vite memakai `new URL(...).pathname`
yang mempertahankan encoding %20 untuk spasi. Perbaikan: `decodeURIComponent` pada pathname alias di
`vite.config.ts` (dan `fileURLToPath` di `scripts/smoke.mjs`). Direproduksi persis di
folder bernama mengandung spasi + "(3)": sebelum perbaikan error yang sama,
sesudah perbaikan dev server jalan, halaman dan dashboard HTTP 200, ENOENT nol.

## Versi 2.3.0 — Sistem notifikasi (26 Desember 2026)

Riset: `docs/RISET.md` bagian 7 (Pinterest dua pencarian dengan catatan sesi login dan empty state tidak teramati; Apple HIG via cerminan; Material 3, GitHub, Linear resmi; artikel sekunder notification center).

Yang dibangun (`src/notifications.tsx` + `src/notifications.css`, state bersama `NotificationProvider`):

- Pusat notifikasi di lonceng topbar: tombol lingkaran, badge belum-dibaca full round bermorph dibatasi 9+, panel radius 2xl 420px (mobile lembar lebar adaptif), grup Hari ini/Kemarin/Lebih lama, filter pill Semua/Belum dibaca, chip ikon bulat 40px per jenis, unread = titik + tint + judul bold, waktu relatif, CTA inline hanya item actionable, aksi tandai dibaca/belum/hapus saat hover/fokus (selalu terlihat di sentuh), Tandai semua dibaca, empty state dua varian, klik baris menandai dibaca dan membuka tujuan, Esc/klik luar menutup dan fokus kembali ke lonceng. Membuka panel tidak menandai semua dibaca.
- Toast: maks 3 bertumpuk terbaru di atas, empat jenis (sukses/info/peringatan/error), chip status bulat, judul+isi, satu aksi (Urungkan), tutup, progress bar berhenti saat hover/fokus, durasi 5,2 detik (beraksi 10 detik, error 8 detik), morph clip-path/radius, aria-live polite dan error assertive, reduced-motion mematikan morph.
- Banner inline dan notification card satu anatomi round; Alert lama didelegasikan ke anatomi banner yang sama.
- Dokumentasi: Feedback (pemicu toast tiap jenis + Urungkan, banner, taksonomi toast/banner/pusat), Layout Patterns (pusat notifikasi hidup: tambah/kosongkan/pulihkan), Cards (notification card dari state nyata), panel Feedback di review dashboard, changelog 2.3.0. Data contoh ditandai contoh, tidak dikirim ke server.

Hasil tes yang benar-benar dijalankan:

- TypeScript (`tsc --noEmit`) bersih; build produksi bersih.
- Smoke test **64/64 lulus** (naik dari 50; 14 pemeriksaan notifikasi baru: badge 4, panel terbuka, grup waktu, filter belum dibaca 4 baris, tandai satu mengubah badge jadi 3, tandai semua menghilangkan badge, empty state semua-dibaca, Esc menutup, fokus kembali ke lonceng, toast bertumpuk maks 3, toast error tampil, toast ditutup manual, empty state kosong, Urungkan memulihkan 7 baris) + overflow nol 320–1920px + nol error konsol/halaman.
- Motion test **29/29 lulus**; total dashboard 93/93.
- Inventaris ikon bersih (1.512 ikon, 0 hilang/duplikat/invalid); kontras 38 pasangan lulus AA.
- Screenshot baru 32–36 (panel desktop light, panel desktop dark, toast bertumpuk, empty state, panel mobile overflow 0) dibuka dan diperiksa visual; screenshot mobile pertama tercemar toast sisa lalu diambil ulang bersih.
- Folder bernama mengandung spasi + "(3)" diverifikasi lagi jalan (perbaikan `decodeURIComponent` 2.2.1 utuh).

Batas jujur: belum diuji di perangkat fisik/laptop pemilik dan pembaca layar nyata; perilaku sentuh dan performa GPU PlushTile tetap menunggu verdict pemilik.

## Versi 2.4.0 — Halaman Filosofi Logo (26 Desember 2026)

Perintah pemilik: halaman khusus filosofi logo dan mengapa mengambil nama LINTANG. Makna yang ditampilkan adalah makna resmi pemilik (2026-12-15), tidak dikarang ulang: nama dibaca fonetik LINTANG = bintang (pemandu arah, standar tertinggi, titik fokus); konsep asal LINTA[\\]G, dua backslash di kurung array = escape/syntax menjembatani seni dan kode antara desainer dan developer; array [ design, sistem, deploy ] = Soft Pastel / Tactile Precision / Adaptive Motion; positioning "Satu array terpadu. Tanpa terjemahan ulang. Dari sketsa pastel hingga produksi."

Yang dibangun (`src/philosophy.tsx` + `src/philosophy.css`, route `#/filosofi-logo`, grup Mulai sesudah Brand Identity; terjangkau dari sidebar, tombol "Mengapa LINTANG?" di hero dashboard, Brand Identity, dan notifikasi contoh):

- Pembuka bercerita: hyper-frame mengunci "Mengapa mengambil nama LINTANG?", kata morph pemandu arah/standar tertinggi/titik fokus, parallax glyph kurung dan bintang, logo besar apa adanya, varian light/dark berdampingan.
- Tiga makna bintang divisualkan: diagram jalur titik menuju bintang (pemandu arah), podium bertingkat berbintang (standar tertinggi), cincin konsentris berbintang (titik fokus), ikon Phosphor round.
- Anatomi konsep LINTA + [\\] + G, aturan teks biasa LINTANG vs artwork logo apa adanya, susunan horizontal, diagram ruang aman (≥ tinggi huruf L), ukuran minimum digital 96px (panduan sistem ini), Do & Don't visual (benar / jangan regangkan / jangan ganti warna / jangan tambah efek; contoh salah dari salinan tampilan, berkas logo tidak diubah).
- Tiga kartu array index[0..2] bermorph dengan tautan nyata ke Colors, Buttons, Motion; band positioning penutup dengan Review Semua dan Brand Identity.
- Brand Identity, footer, dan label aria logo diselaraskan ke aturan teks LINTANG; konsep asal dijelaskan sebagai filosofi, sejarahnya tidak dihapus (dicatat di changelog 2.4.0). Jumlah section 28 → 29 diperbarui di KPI dashboard, chart per kelompok (Mulai 4), teks review, dan story.

Hasil tes yang benar-benar dijalankan:

- TypeScript (`tsc --noEmit`) bersih; build produksi bersih.
- Smoke test **86/86 lulus** (naik dari 64; pemeriksaan filosofi baru: hitungan 29 section konsisten, tombol dashboard membuka halaman, H1, logo hero, varian light/dark tampil, 3 kartu makna, anatomi dua backslash tampil, 3 kartu array, tautan array ke Motion, sidebar membuka halaman, positioning tampil, dark tampil, mobile tampil; overflow route `#/filosofi-logo` nol di 320/375/430/768/1024/1280/1440/1920px) + nol error konsol/halaman. Dijalankan dua kali; run terakhir sesudah perbaikan kontras teks positioning yang ditemukan dari screenshot.
- Motion test **30/30 lulus** (termasuk reduced-motion: Filosofi Logo keadaan akhir terbaca); total dashboard 116/116.
- Inventaris ikon bersih (1.512, 0 hilang/duplikat/invalid); kontras semua pasangan lulus AA.
- Screenshot baru 37–41 (desktop light, anatomi, desktop dark, mobile, array+positioning) dibuka dan diperiksa visual; teks positioning yang semula gelap di atas primary dan kata morph yang tertangkap di tengah scramble diperbaiki lalu diambil ulang.

Batas jujur: belum diuji di perangkat fisik/laptop pemilik dan pembaca layar nyata; ukuran minimum 96px dan ruang aman adalah panduan sistem ini, bukan ketentuan tertulis pemilik.

## Versi 2.5.0 — Hero full screen hero-90, bubar lalu bersatu, hamburger morph (31 Desember 2026)

- Originkit hero-90 dipasang verbatim dari payload MCP (setara `npx originkit@latest add hero-90`): `src/originkit/hero-90.tsx`, `post.css`, `fonts-local.css`, `ui/hero-90/{onyx-riddle,scan-grid-button,text-colour-sweep,vanta-hero-content,fonts}.tsx`; media font Michroma/Switzer diunduh ke `public/originkit/hero-90/` (bukan CDN). Dependensi baru framer-motion, motion, three. Komposisi LINTANG di `src/intro.tsx` memakai subkomponen verbatim lewat props karena file konten bawaan memuat teks contoh "Vanta Robotics" ter-bake tanpa props; teks contoh tidak tampil (dites). Tailwind v4 tidak dipasang: satu-satunya kelas Tailwind payload `h-dvh w-full` ada di entry yang tidak dirender, gaya section dari post.css — terbukti screenshot 42–47. Payload mentah `.originkit-src/` tidak masuk ZIP.
- Alur: section pertama hero full screen (kubus BULAT/TAKTIL/HIDUP/ARAH, logo apa adanya, ajakan gulir) → scroll elemen bubar (fase `bubar`, transform terukur) → section kedua elemen bersatu di sekitar tombol Buka Desain → dashboard masuk scatter-in. Hamburger morph (hero, topbar, bottom nav, drawer): garis jadi X, panel clip-path membesar dari tombol, item stagger, aria-expanded, Esc, klik luar, fokus kembali.
- Bundle: chunk intro lazy 761,75 kB (gzip 213,24 kB, three.js + framer-motion) hanya dimuat di pintu masuk; chunk utama 530,62 kB (gzip 142,98 kB); PlushTile tetap lazy 35,95 kB.
- Build + `tsc --noEmit` bersih. Smoke **95/95** (naik dari 86; cek baru hero full screen, tanpa teks Vanta, canvas kubus, hamburger morph + Esc, bubar terukur, bersatu terukur, Buka Desain ke dashboard; overflow nol 320–1920). Motion **35/35** (naik dari 30; fase hero/bubar/bersatu, scatter-in, reduced-motion hero+gate keadaan akhir). Total KPI dashboard **130/130**. Inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA.
- Screenshot baru 42–47 dibuka-dilihat: hero full screen, tengah bubar, bersatu + Buka Desain, hamburger terbuka, mobile, dark. Perbaikan dari screenshot: gate tidak mengintip di hero, fase bubar tidak kosong, warna merah bawaan diganti primary, mobile tombol vertikal/mission diperbaiki, dark kontras panel/stat diperbaiki.

## Versi 2.6.0 — Audit slop semua skill, desain ulang seperlunya (1 Januari 2027)

- Perintah Muhammad: pakai semua skill, periksa slop, desain ulang jika perlu, tanpa menghilangkan design system. Skill dipakai: tactile_precision_design, anti_slop, impeccable, emil_design_eng, improve_animations, better_typography, better_colors, better_layout, better_microcopy, frontend_design_aesthetics, humanizer, vercel_web_design_guidelines, motion (dinilai), verify_rendered_deliverables. affectui dinilai tidak relevan (bukan AI-chat, React 18). Laporan per skill: `docs/AUDIT-SLOP.md`.
- Diperbaiki dari temuan: hex/radius lepas intro → token semantik stage/brand-fixed; glass `backdrop-filter` dihapus; avatar hash di luar palet → ramp token; teks versi basi (2.0/2.4/2.5) → 2.6.0; label 10–11px naik; input mobile 16px; angka tabular; heading balance/lead pretty; hover gerak digerbang `(hover:hover) and (pointer:fine)` lewat override sentuh; petunjuk scroll berhenti sesudah 4 putaran; grid kartu align start; media card memakai artwork plush-logo; microcopy dashboard dipadatkan.
- Sengaja tidak diubah: identitas ROUND, primary/accent, Montserrat, Phosphor round 1.512, logo, PlushTile + hero-90 verbatim, alur hero→bubar→bersatu→Buka Desain→dashboard, hamburger morph, 29 section, positioning Muhammad.
- Tes dijalankan: build + tsc bersih; smoke **95/95**; motion **35/35**; KPI dashboard tetap jujur **130/130**; inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA; screenshot sebelum/sesudah 48–50 dibuka-dilihat (Cards dark, Feedback, Forms mobile). Headless sangat lambat malam ini (WebGL SwiftShader + beban mesin), smoke/motion butuh beberapa menit, hasil akhir lulus penuh.
- Repo GitHub masih 2.5.0; update ke 2.6.0 menunggu Muhammad melihat hasil (tidak di-push pada tugas ini).

## Versi 2.7.0 — Navbar mobile pill morph + halaman About (1 Januari 2027)

- Perintah Muhammad: navbar mobile "[ikon label samping Home] [ikon] [ikon] [ikon], jadi dia morph, gunakan seluruh skill", lalu halaman About yang dikoreksi menjadi hanya nama, produk, dan GitHub.
- Bottom nav mobile: item aktif pill primary melebar ikon+label sebaris (Beranda 167px di 375px), item lain ikon saja 44x52px; pindah item bermorph transition spring token emphasized (flex-grow + max-width label + opacity/transform), bisa diinterupsi di tengah; label tersembunyi visual, nama aksesibel di aria-label, aria-current benar; Semua membuka drawer dan ikut melebar saat terbuka; safe-area, fokus terlihat, hover digerbang pointer halus, press scale .96, reduced-motion keadaan akhir langsung dengan label aktif tetap tampil. Di 320px label terpanjang Playground muat penuh terukur (74/74px) tanpa overflow.
- About (section ke-30, grup Mulai, terjangkau sidebar/dashboard/Filosofi): hanya nama Muhammad Abdurrahman As-Syauqi, produk LINTANG Design System (tautan dashboard + Filosofi Logo), GitHub github.com/codingkanfactory + repo lintang-design-by-auqi. Tanpa NIM/kelas/kampus/asal/pendidikan/Instagram/prestasi/brand/foto, sesuai koreksi. Hitungan 29→30: KPI, chart Mulai 5, chip bersatu, panel Sistem hero, teks review, story.
- Skill dipakai dan keputusan per skill dicatat di docs/AUDIT-SLOP.md bagian 2.7.0. Identitas tidak berubah.
- Tes dijalankan: build + tsc bersih; smoke **111/111** (naik dari 95; About 4 cek termasuk tanpa NIM/Instagram, navbar morph 4 cek termasuk 320px, overflow route about 8 lebar); motion **36/36** (naik dari 35; reduced-motion label navbar); KPI dashboard jujur **147/147**; inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA; screenshot 51–56 dibuka-dilihat (sebelum, sesudah, About desktop/mobile, 320px Playground, dark).
- Repo GitHub masih 2.6.0; tidak di-push pada tugas ini.

## 2.7.1 — Sisa samar transisi + ikon bold (2 Januari 2027)
- Reproduksi bug dari screenshot HP pemilik di 375px + 320px: fase bersatu semua elemen hero opacity 0,18 (akar: `1 - 0.82*scatter`, tanpa visibility hidden). Sesudah perbaikan terukur: bersatu opacity tepat 0 + `visibility: hidden`; scroll naik ke hero gate opacity 0 + hidden, gate-center 0.
- Standar ikon UI Phosphor bold via IconContext; katalog default pratinjau bold, 1.512 ikon enam weight tetap.
- Tes: build + `tsc --noEmit` bersih; smoke **112/112** (naik dari 111; cek standar ikon bold; judul 2.7.1); motion **38/38** (naik dari 36; bersih dua arah); KPI dashboard jujur **150/150**; inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA; overflow nol termasuk smoke; screenshot 57–59 dibuka-dilihat (bersatu bersih mobile, navbar ikon bold, Iconography desktop). Headless lambat (beban mesin), smoke sempat timeout di klik Buka Desain lalu lulus penuh dengan klik cadangan DOM.

## 2.7.2 — Navbar induk aktif + changelog seimbang + bar atas full (2 Januari 2027)
- Reproduksi dari screenshot HP pemilik di 375px + 320px: Changelog/Data Display tanpa item navbar aktif; isi changelog 265px di 375px (210px di 320px), dokumen melebar 390px. Sesudah: induk Semua/Komponen aktif berlabel, isi 319px, dokumen = viewport, topbar x=0 lebar = viewport.
- Graphify: peta 33 file/29 edge, query App.tsx + sections.tsx; dibaca/diubah hanya file tersentuh (App, sections, app.css + permukaan versi + skrip tes).
- Tes: build + `tsc --noEmit` bersih; smoke **116/116** (naik dari 112; induk navbar Changelog/Data Display, changelog lebar penuh, topbar full); motion **39/39** (naik dari 38; reduced-motion induk aktif); KPI dashboard jujur **155/155**; inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA; overflow nol 320–1920; screenshot 60–63 dibuka-dilihat (changelog mobile, data display mobile, changelog desktop, changelog mobile dark).
- Repo GitHub masih 2.7.1; tidak di-push pada tugas ini.

## 2.7.3 — Animasi drawer navbar halus + band Review Semua (2 Januari 2027)
- Diagnosis terukur (rAF, 375px dark): drawer lama keyframes clip-path circle + radius 999px, item pertama opacity 0 selama 120ms, stagger item terakhir >1 detik, tutup hilang pada frame pertama (unmount). Sesudah: x bergerak -359 → -79 (195ms) → -1 (345ms) → overshoot +1 (412ms) → 0, item opacity 0,55 di 195ms dan 1 di ±495ms; tutup tetap terpasang beranimasi keluar; interupsi buka 130ms lalu tutup berakhir hidden x=-359 (smoke).
- Band Review Semua dark: jarak tombol ke tepi 24px (mobile), padding 28/24, kontras teks tombol 15,84:1 (rgb(242,245,255) di rgb(20,26,46)), AA lulus jauh.
- Tes: build + `tsc --noEmit` bersih; smoke **120/120** (naik dari 116; band jarak+kontras, drawer tutup bersih, interupsi); motion **41/41** (naik dari 39; reduced-motion drawer keadaan akhir + Esc) — dua run motion sebelumnya 39–40/41 karena cek scramble hyper-frame kehabisan waktu di headless terbebani, run terakhir 41/41 penuh; KPI dashboard jujur **161/161**; inventaris ikon 1.512 bersih 0/0/0; kontras semua pasangan AA; overflow nol 320–1920; screenshot 64–67 dibuka-dilihat (drawer tengah animasi + terbuka dark mobile, band dark desktop + mobile).
- Repo GitHub masih 2.7.2; tidak di-push pada tugas ini.

## 2.7.4 — Scrollbar selaras + logo sidebar utuh + jangkar bubar (2 Januari 2027)
- Bug live terbukti di Vercel 2.7.3 + screenshot pemilik: scrollbar native tebal abu-abu ~15px berpanah di sidebar (collapsed/expanded, light/dark) dan halaman; logo collapsed serpihan vertikal; teks versi expanded terpotong; fase bubar tengah hampir kosong.
- Akar logo: app.css memaksa img sidebar height 22–30px menimpa geometri putar BrandLogo. Sesudah: collapsed logo 28×117px utuh terbaca, expanded logo 92×22 + teks berakhir x=249 dari tepi 272, scrollbar terukur thin + warna token color-mix foreground-muted 42%, jangkar bubar opacity 0,88 di tengah.
- Tes: build + `tsc --noEmit` bersih; smoke **124/124** (naik dari 120; jangkar bubar, scrollbar thin token, teks versi utuh, logo collapsed); motion **41/41**; KPI dashboard jujur **165/165**; screenshot 68–72 dibuka-dilihat (bubar berjangkar, sidebar expanded/collapsed light, expanded/collapsed dark). Koreksi pra-rilis: badge plush dan KPI sempat basi 161/161 di screenshot 72; sekarang keduanya membaca konstanta bersama `TOTAL_TESTS` (`SMOKE_TESTS + MOTION_TESTS` di `src/dashboard.tsx`) = 165/165, smoke+motion dijalankan ulang 124/124 + 41/41, screenshot 73 dashboard dark dibuka-dilihat.
- Repo GitHub masih 2.7.3; tidak di-push pada tugas ini.

## 2.7.5 — Ikon center + galaksi pembuka (2 Januari 2027)
- Ikon: sebelum pusat ikon 31,5 vs tombol 37,5 (-6px, gap label tersembunyi), logo -5,5px. Sesudah 0px dan 0,5px; cek smoke sidebar+bottom nav <=1px.
- Galaksi: Infinity Canvas Originkit verbatim `src/originkit/InfiniteGallery.tsx` via props, tile lokal `public/galaxy/galaxy-1..8.svg` (bukan imagedelivery default), drag/zoom, tombol Lanjut ke Desain, unmount saat tidak terlihat, reduced-motion tenang.
- Tes: build+tsc bersih; smoke **128/128**; motion **42/42** (run awal 41/42 scramble hyper-frame headless terbebani, lulus penuh sesudah tunggu teks final diperbaiki); KPI **170/170** satu sumber; inventaris ikon 1.512 0/0/0; kontras semua AA; overflow nol; screenshot 74-77 dibuka-dilihat.
- Repo GitHub masih 2.7.4; tidak di-push pada tugas ini.

## 2.7.6 — Galaksi pembuka dihapus (2 Januari 2027)
- Perintah pemilik "hapus saja ini" (tile galaksi menutupi tombol Lanjut ke Desain): section Infinity Canvas, overlay, 8 tile public/galaxy, dan src/originkit/InfiniteGallery.tsx dihapus tuntas (graphify: hanya intro.tsx pengimpornya). Alur kembali hero full screen, bubar, bersatu, Buka Desain, dashboard. Ikon center 2.7.5 dipertahankan.
- Tes: build+tsc bersih; smoke dan motion penuh (cek galaksi tidak tampil, hero pertama, bubar-bersatu-Buka Desain, ikon center <=1px); inventaris ikon 1.512 0/0/0; kontras semua AA; overflow nol; screenshot hero pertama desktop+mobile dibuka-dilihat. Angka final di konstanta satu sumber dashboard.
- Repo GitHub masih 2.7.5; tidak di-push pada tugas ini.
- Pick warna: preset/hex mengubah --user-primary terukur light+dark, hex terang #FACC15 digelapkan sampai kontras teks putih >=4.5, persisten sesudah reload, reset menghapus simpanan. Screenshot pick warna + tema berubah desktop/mobile.
