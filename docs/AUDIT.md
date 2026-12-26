# Audit Design Lama — LINTA[\\]G Design System 2.0

Tanggal audit: 26 Desember 2026. Auditor: subagent audit+riset (baca file saja, tidak menjalankan aplikasi, tidak mengubah file lama).

## 1. Ruang lingkup dan metode

File yang benar-benar diperiksa:

| Sumber | Cara memeriksa | Catatan |
| --- | --- | --- |
| `~/workspace/projects/linta-g-design-system-fullstack/` | Baca `package.json`, `README.md`, `src/app/layout.tsx`, `src/app/page.tsx` (521 baris), `src/app/globals.css` (218 baris), `src/components/Logo.tsx`, `src/lib/seed-data.ts`, `prisma/schema.prisma`, daftar file `src/app/api/` | Next.js 15.5, React 19.1, Prisma 6.19 + SQLite, Zod, `lucide-react` 0.469, Fontsource variable (Hanken Grotesk, JetBrains Mono, Montserrat) |
| `~/workspace/your_files/linta-g-design-system-terpadu.html` | Grep/ekstraksi terprogram: token, hex, radius, font, media query, aria, struktur heading/komponen. Tidak dibaca mentah seluruhnya | 1.533.256 byte, 2.590 baris, symlink ke `../goals/linta-g-design-system-terpadu/files/` |
| `~/workspace/user/files/DESIGN.md` | Baca penuh | Ternyata sistem desain **video belajar coding** (Baloo 2 + JetBrains Mono), bukan design system web LINTA[\\]G |
| `~/workspace/user/files/design.md` | Baca penuh | Ternyata dokumen desain **video dry run TP02** (Nunito + JetBrains Mono), bukan design system web |
| `~/workspace/user/files/LINTANG.svg` | Baca struktur XML/grep | Lihat bagian 3 |

Konteks terkunci untuk 2.0 (dari brief, bukan dari file lama): ejaan brand **LINTA[\\]G** dengan dua backslash, tema **ROUND / soft geometry**, **Montserrat**, primary **#2341C4**, accent **#F0FFFA**.

Lane design lama lain yang dicatat sebagai konteks terpisah dan **tidak dicampur**: Stage 2 teal (#005461 / #018790), DNA v2.6 teal/cobalt, Soft Pastel Terpadu, Framer Beautiful Times terracotta. Versi full-stack yang diaudit ternyata memakai lane terracotta; versi Terpadu memakai lane Soft Pastel. Keduanya bukan identitas terkunci 2.0.

Batasan: audit ini berbasis kode dan grep. Render visual di browser, perilaku di perangkat nyata, hasil build, dan isi database lokal **belum terverifikasi**. Angka kontras dihitung dari nilai hex di file dengan rumus WCAG relative luminance.

## 2. Ringkasan jumlah temuan per severity

Total **45 temuan**.

| Severity | Jumlah |
| --- | --- |
| Critical | 3 |
| High | 16 |
| Medium | 21 |
| Low | 5 |

Tiga temuan Critical: katalog komponen hanya daftar nama tanpa komponen nyata yang bisa dipakai (C1), indikator fokus keyboard dihilangkan tanpa pengganti (A2), dan API tulis/baca tanpa autentikasi (F1, kritis bila diekspos publik; README memang menyatakan lokal).

## 3. Logo lama `LINTANG.svg`

Struktur terverifikasi dari file:

- `viewBox="0 0 1920 2208"`, `width/height 100%`, ekspor Affinity (`affinity:id`, namespace affinity).
- Artboard atas: `<rect id="Artboard1" x="0" y="0" width="1920" height="1079" style="fill:none"/>` dengan path huruf hitam (fill bawaan, tanpa fill eksplisit) — varian light.
- Artboard bawah: `<rect id="Artboard2" x="0" y="1129" width="1920" height="1079"/>` (rect hitam) dengan path `fill:white` — varian dark.
- Total 18 elemen `<path>`, huruf adalah vector path (bukan teks hidup), jadi bentuk tidak bergantung font.
- Jarak antar-artboard: artboard atas berakhir di y=1079, artboard bawah mulai y=1129 (celah 50 unit).

Cara memisahkan varian light/dark **tanpa mengubah bentuk**:

1. Varian light: pakai file yang sama dengan `viewBox="0 0 1920 1079"` (crop artboard atas).
2. Varian dark: pakai file yang sama dengan `viewBox="0 0 1920 1129 1920 1079"` — koreksi format: `viewBox="0 1129 1920 1079"` (crop artboard bawah termasuk rect hitamnya).
3. Jangan menggambar ulang, jangan menormalisasi ejaan, jangan mengubah path. Crop viewBox hanya mengubah jendela pandang.
4. Untuk pemakaian di atas permukaan berwarna (primary #2341C4), rect hitam bawaan varian dark akan ikut terbawa; bila latar harus transparan, itu keputusan baru yang perlu persetujuan Muhammad, bukan diam-diam dihapus.
5. Catatan: logo di full-stack lama (`src/components/Logo.tsx`) adalah susunan horizontal LI + mark + TA + mark + G dari desain logo lain (LINTANF.svg menurut komentar kodenya), bukan `LINTANG.svg` ini. Dua aset logo berbeda; 2.0 harus memilih satu sumber kebenaran dan tidak mencampurnya.

## 4. Tabel temuan per kategori

Singkatan lokasi: FS = `linta-g-design-system-fullstack/`, TP = `linta-g-design-system-terpadu.html`.

### 4.1 Visual consistency

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| V1 | FS `src/app/globals.css` (`--radius:0px`, `--radius-pill:999px`), `src/lib/seed-data.ts` (token Radius "0px · Sudut siku") | Semua kartu/panel siku 0px; hanya tombol/chip/switch/rail yang pill | Bertabrakan langsung dengan tema ROUND/soft geometry 2.0; bahasa bentuk tidak punya skala radius menengah | High | Skala radius bertingkat (mis. 12/16/24/32/pill) sebagai token semantik per peran permukaan |
| V2 | FS `globals.css` `:root`, `seed-data.ts` | Palet paper #F5F2ED, ink #1A1A1A, terracotta #D97757, sand #C9B89B, slate #6B7280 | Lane Framer Beautiful Times, bukan primary #2341C4 / accent #F0FFFA terkunci; tidak ada token semantik (nama token = nama warna) | High | Token primitif → semantik (surface, text, action, border, focus, status) di atas palet terkunci |
| V3 | FS `src/app/page.tsx` (`colorBlocks`, gradien strip/karya/orang) | Hex ditulis ulang hardcode di JSX, terpisah dari token CSS/DB | Mengubah token di editor §11 tidak mengubah mosaik/gradien; dua sumber kebenaran | Medium | Semua warna contoh membaca token yang sama; tidak ada hex lepas di komponen |
| V4 | TP (grep variabel CSS) | `--color-primary` didefinisikan ulang 3 kali (#6D94C5, #6061B6, #7AAACE), begitu pula accent/hover/text; 393 kemunculan hex | Beberapa palet Soft Pastel hidup dalam satu file dan saling menimpa tergantung urutan; sulit tahu nilai aktif | High | Satu set token aktif per tema; varian palet lain diarsipkan di luar file produksi |
| V5 | `~/workspace/user/files/DESIGN.md`, `design.md` | Keduanya dokumen sistem video (Baloo 2/Nunito), namanya generik dan mudah tertukar dengan design system web | Risiko lane tercampur: token video bisa terbawa ke web dan sebaliknya | Medium | Beri nama/penanda lane eksplisit di dokumen 2.0; catat kedua file ini sebagai lane video, bukan acuan web |

### 4.2 Layout

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| L1 | FS `src/app/page.tsx` (521 baris, §00–§12), `src/app/` hanya satu `page.tsx` | Seluruh design system satu halaman scroll panjang, tanpa route per komponen/fondasi | Tidak bisa deep-link ke komponen, tidak bisa dicari per halaman, semua bab dimuat sekaligus | High | Route per fondasi/komponen/pola dengan sidebar dan pencarian |
| L2 | FS `globals.css` (`.hero{min-height:100svh}`, `.rail-wrap{height:220vh}` + sticky), `page.tsx` handler scroll | Hero bermorph skala/opacity dan rel horizontal digerakkan scroll vertikal sejauh 220vh | Scroll terasa dibajak; konten §04 sulit dilewati cepat; rawan pusing | Medium | Gerak scroll hanya sebagai aksen pendek, sediakan cara lompat; hormati reduced-motion juga di JS |
| L3 | FS `globals.css` (`.header` fixed, `.rail` fixed bottom, `footer{padding-bottom:150px}`, `main{padding-bottom:120px}`) | Header dan rail bawah melayang permanen; ruang bawah ditambal padding besar | Chrome ganda memakan viewport, terutama mobile; tambalan padding rapuh | Medium | Satu chrome utama; rail indeks hanya di halaman dokumentasi panjang, dengan safe-area |

### 4.3 Components

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| C1 | FS `seed-data.ts` (53 entri `SEED_COMPONENTS`), `page.tsx` §06 katalog | Katalog hanya nama + kategori + label gerak; tidak ada preview komponen, props, varian, state, atau kode pakai | Ini daftar isi, bukan component library; pengguna tidak bisa memakai/menyalin komponen apa pun | Critical | Setiap komponen: preview hidup, varian, state, props, contoh kode, panduan do/don't |
| C2 | FS `src/components/` hanya `Logo.tsx`; sisanya JSX inline + class global di `globals.css` | Tidak ada komponen Button/Input/Card/Modal yang terisolasi dan bisa diimpor | Tidak reusable, tidak bisa diuji per komponen, perubahan satu tempat menyentuh CSS global | High | Komponen React terpisah per berkas dengan API props yang jelas |
| C3 | FS `seed-data.ts` vs `page.tsx` | Modal, Drawer, Tabel Data, Skeleton, Empty State, Tooltip, Accordion, Tab, Select, Checkbox, Radio hanya ada sebagai nama di katalog; tidak ada implementasinya di halaman | Klaim kelengkapan sistem tidak terbukti; pola penting (modal/tabel/empty) belum pernah dirancang | High | Bangun dan dokumentasikan pola-pola itu secara nyata di 2.0 |
| C4 | FS `globals.css` (`.field input`, `.comp input`, `.search`), `page.tsx` §06/§11/§12 | Input bergaris bawah saja, tanpa help text, tanpa state error/sukses/disabled yang terlihat; placeholder jadi penjelas utama | Affordance lemah, validasi tidak terlihat, placeholder hilang saat mengetik | Medium | Input berpermukaan rounded dengan label tetap, help text, dan state lengkap |
| C5 | FS `page.tsx` §07 flip (`div role="button" tabIndex={0}` tanpa handler keyboard), §08 switch/chip tanpa `aria-pressed`/`role="switch"` | Kontrol kustom tidak mengumumkan state dan flip tidak bisa dioperasikan keyboard (Enter/Space tidak ditangani) | Pengguna keyboard/screen reader tidak tahu state dan tidak bisa memicu flip | High | Pakai elemen semantik/ARIA pattern yang benar (button, switch, aria-pressed) |

### 4.4 Navigation

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| N1 | FS `page.tsx` header (4 tautan: Warna, Katalog, Logo, Token), `globals.css` `@media(max-width:900px){.nav{display:none}}` | 9 dari 13 bab tidak ada di header; di mobile nav hilang total tanpa menu pengganti | Navigasi utama tidak lengkap dan lenyap di layar kecil | High | Sidebar/topbar lengkap + menu mobile yang nyata |
| N2 | FS `globals.css` `.rail .tick{width:3px}`, `page.tsx` rail bawah | Indeks bab berupa garis 3px tanpa label terlihat; di mobile ticks disembunyikan | Target klik sangat kecil, makna hanya dari aria-label | Medium | Indeks berlabel teks dengan target sentuh layak |
| N3 | FS `page.tsx` header/rail | Tidak ada pencarian global, breadcrumb, atau penanda bab aktif di header (hanya pill di rail bawah) | Di dokumen besar pengguna mudah tersesat | Medium | Pencarian komponen/token + penanda posisi yang jelas |

### 4.5 Icons

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| I1 | FS `package.json` (`lucide-react`), `page.tsx` impor 17 ikon, showcase §05 hanya 9 ikon, teks "Ikon Lucide · stroke 1.75px" | Satu gaya stroke saja; showcase tidak menunjukkan skala ukuran, state aktif, atau aturan pakai | Tidak ada sistem ikon (ukuran/weight/state) yang terdokumentasi; brief 2.0 mengarah ke Phosphor | Medium | Adopsi Phosphor dengan aturan weight per peran (lihat RISET.md), dokumentasikan ukuran dan state |
| I2 | FS `page.tsx` (ikon di tombol/teks) | Ikon dekoratif tidak diberi `aria-hidden` eksplisit di JSX; bergantung perilaku bawaan library | Berisiko dibacakan screen reader sebagai elemen tak bernama (belum terverifikasi di render) | Low | Ikon dekoratif selalu `aria-hidden`, ikon bermakna selalu berlabel |
| I3 | TP (grep: 24 `<svg` inline, 4 penyebutan Lucide) | Ikon tertanam sebagai SVG inline tersebar di file 1,5 MB | Tidak ada katalog ikon, sulit konsisten dan sulit diganti | Medium | Satu library ikon, satu cara impor, katalog terdokumentasi |

### 4.6 Typography

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| T1 | FS `layout.tsx` (3 font variable), `globals.css` body Hanken Grotesk, Montserrat hanya logo/wordmark/loupe | Tiga keluarga font; teks utama bukan Montserrat | Bertabrakan dengan keputusan Montserrat 2.0; beban font lebih besar | High | Montserrat sebagai keluarga utama; mono hanya untuk data/kode bila perlu |
| T2 | FS `globals.css` `.mono{font-size:11px;letter-spacing:.14em;text-transform:uppercase}` dipakai untuk hampir semua label | Label kecil huruf kapital renggang di mana-mana | Keterbacaan rendah untuk teks fungsional (bukan sekadar dekorasi) | Medium | Label fungsional minimal 12–13px, kapital hanya untuk eyebrow pendek |
| T3 | FS `page.tsx` §03 tabel tipe vs `globals.css` `h2{clamp(38px,6vw,76px)}` | Tabel mengklaim H2 30/1.1, tetapi CSS nyata 38–76px; Wordmark 232 vs clamp maks 232 cocok sebagian | Dokumentasi tipografi tidak sama dengan implementasi | Medium | Skala tipe tunggal dari token; halaman spesimen membaca token yang sama |
| T4 | `DESIGN.md` (Baloo 2), `design.md` (Nunito) | Lane video memakai keluarga lain lagi | Bukan masalah di lane-nya, tetapi menambah kebingungan lintas proyek | Low | Catat sebagai lane terpisah; jangan impor ke web |

### 4.7 Accessibility

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| A1 | FS `globals.css`/`seed-data.ts` warna | Kontras terhitung: terracotta #D97757 di paper #F5F2ED = 2,80:1; putih di terracotta = 3,12:1; slate #6B7280 di paper = 4,33:1; sand di paper = 1,74:1 | Teks aksen/label dan teks di tombol aksen gagal WCAG AA 4,5:1 untuk teks kecil | High | Pasangan teks/latar wajib lolos AA; aksen terang hanya untuk elemen besar/dekoratif |
| A2 | FS `globals.css`: `outline:none` pada range, `.search input`, `.comp input`, `.token-row input`, `.field input/textarea`; tidak ada `:focus-visible` di seluruh file | Fokus keyboard tidak terlihat pada kontrol-kontrol itu (hanya perubahan warna border bawah pada sebagian) | Pengguna keyboard kehilangan posisi fokus | Critical | Ring fokus terlihat konsisten (mis. 2–3px) pada semua elemen interaktif |
| A3 | FS `globals.css` `.strip:hover{flex:2.6}`, `.flip:hover`, `.loupe-wrap{cursor:none}` + `onMouseMove` | Informasi/efek hanya lewat hover dan mouse; loupe menyembunyikan kursor | Sentuh dan keyboard tidak mendapat pengalaman setara; kursor hilang membingungkan | High | Setiap hover punya padanan fokus/ketuk; jangan sembunyikan kursor |
| A4 | FS `globals.css` `.rail .tick` lebar 3px, `.switch` 56×30px, tombol favorit ikon 20px tanpa padding | Target sentuh jauh di bawah 44px | Sulit diketuk akurat, terutama rail indeks | High | Target minimal 44×44px (area ketuk boleh lebih besar dari visual) |
| A5 | FS `page.tsx` hero wordmark berupa `div`, tidak ada `h1` di halaman; `h2` per bab | Hierarki heading mulai dari h2 tanpa h1 | Struktur dokumen untuk screen reader/SEO tidak lengkap | Medium | Satu h1 bermakna, urutan heading berjenjang |
| A6 | FS `globals.css` `@media(prefers-reduced-motion:reduce)` ada, tetapi `page.tsx` animasi spring rAF, marquee CSS, dan morph scroll JS tidak memeriksa preferensi itu | Reduced-motion hanya mematikan transisi CSS; gerak JS tetap berjalan | Pengguna sensitif gerak tetap terpapar animasi kontinu | Medium | Gerbang reduced-motion di JS juga; matikan marquee/spring kontinu |

Catatan positif yang terverifikasi: `lang="id"` di `layout.tsx`, banyak `aria-label` pada tombol ikon/favorit/switch, label terhubung `htmlFor` pada formulir kontak, toast `role="status"`, dan blok `prefers-reduced-motion` di CSS. Di TP ditemukan 42 `aria-label` dan 10 aturan `:focus` (isi persisnya belum terverifikasi satu-satu).

### 4.8 Responsive

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| R1 | FS `globals.css` hanya satu breakpoint `@media(max-width:900px)` | Grid 3 kolom langsung jadi 1 kolom; tidak ada perilaku tablet | Lompatan layout kasar, kartu terlalu lebar di tablet | Medium | Breakpoint bertahap dengan kolom adaptif |
| R2 | FS `globals.css` `.grid-demo` 12 kolom, `.pattern` 16×8, `.stage` posisi absolut persen, `.mosaic` label absolut | Demo grid/pola/busur tidak menyederhanakan diri di layar sempit | Elemen kecil berdesakan, label berpotensi tumpang tindih (belum terverifikasi visual) | Medium | Varian mobile untuk demo padat, atau batasi demo di lebar cukup |
| R3 | FS `globals.css` `.search{min-width:220px}`, `.rail{max-width:calc(100vw - 24px)}` | Baris alat katalog bisa sempit; rail bawah tetap melayang di mobile | Potensi desakan kontrol di layar 320–360px (belum terverifikasi visual) | Low | Uji 320px; alat katalog menumpuk rapi |

### 4.9 Dark mode

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| D1 | FS `globals.css` tidak ada `prefers-color-scheme`, tidak ada toggle tema; hanya panel `.flip-front`/`.loupe-wrap` berwarna night | Tidak ada dark mode; panel gelap adalah dekorasi, bukan tema | Sistem tidak bisa dipakai di permukaan gelap secara konsisten | High | Tema light/dark dari token semantik yang sama + toggle + hormati preferensi sistem |
| D2 | TP grep: `.dark` 9 kali dan `prefers-color-scheme` 1 kali, konteksnya runtime Tailwind | Belum terbukti ada tema gelap yang berfungsi untuk pengguna | Klaim dark mode tidak bisa diverifikasi dari grep | Medium | Buktikan dengan toggle dan token dark nyata, atau jangan klaim |
| D3 | FS `globals.css` latar `#fff` hardcode (`.search`, `.construct`), teks `#fff` di beberapa tempat | Warna permukaan tidak lewat token | Dark mode kelak harus memburu hex lepas satu-satu | Medium | Semua permukaan/teks lewat token semantik |

### 4.10 Performance

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| P1 | FS `page.tsx` `"use client"` untuk seluruh halaman; handler scroll memanggil `setProgress`/`setChapter` dalam rAF | Seluruh 13 bab adalah satu komponen klien; scroll memicu render ulang React terus-menerus | Bundle dan kerja render besar untuk halaman dokumentasi | High | Pisah route, komponen server untuk konten statis, state scroll lokal/ref |
| P2 | FS `page.tsx` spring `requestAnimationFrame` tanpa henti + `setInterval` 1600ms; `.pattern` 128 node; dua `backdrop-filter:blur` fixed | Animasi berjalan walau di luar layar; blur fixed mahal di GPU lemah | Baterai dan frame rate boros | Medium | Hentikan animasi di luar viewport; batasi blur |
| P3 | TP 1.533.256 byte, 3 elemen `<script>`, indikasi runtime Tailwind di dalam file | Satu file HTML sangat besar dengan runtime di dalamnya | Parse/eksekusi awal berat, sulit di-cache sebagian, sulit dirawat | High | Build terpisah dengan aset ter-cache; jangan kirim runtime compiler ke pengguna |
| P4 | FS `layout.tsx` memuat 3 keluarga font variable | Tiga font untuk satu halaman | Beban unduh dan risiko layout shift | Low | Satu keluarga utama + subset; `font-display` terukur |

### 4.11 Functionality

| ID | Lokasi file | Perilaku saat ini | Masalah | Severity | Usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| F1 | FS `src/app/api/` (tokens, presets, components, messages, state, export); grep tidak menemukan auth/session/password di API; README menyatakan lokal tanpa login | Siapa pun yang bisa menjangkau server bisa mengubah token/preset/favorit dan membaca daftar pesan (`GET /api/messages`) | Kritis bila diekspos ke jaringan publik; aman hanya selama benar-benar lokal | Critical | Autentikasi/otorisasi sebelum ekspos; pisahkan endpoint baca publik dan tulis admin |
| F2 | FS `page.tsx` `saveToken` dipanggil pada setiap `onChange` input warna | Menggeser pemilih warna menembak banyak PATCH berurutan; tidak ada debounce, rollback, atau toast error bila gagal | Beban server, race condition nilai akhir, kegagalan diam-diam | High | Debounce + status simpan + rollback + pesan error |
| F3 | FS `page.tsx` katalog dan §11 | Filter tanpa hasil menampilkan grid kosong tanpa pesan; token kosong hanya teks perintah `db:setup`; fetch gagal hanya toast | Empty/error state tidak dirancang | Medium | Empty state berilustrasi/ikon + aksi pemulihan; error state dengan coba lagi |
| F4 | FS `page.tsx` input catatan katalog | Catatan hanya tersimpan saat Enter; tidak ada petunjuk visual selain placeholder, blur tidak menyimpan | Pengguna mudah kehilangan catatan | Medium | Simpan saat blur/Enter dengan indikator tersimpan |
| F5 | FS `page.tsx` salin hex (`navigator.clipboard?.writeText` tanpa penanganan gagal), formulir kontak validasi generik | Kegagalan clipboard/validasi tidak dijelaskan per field | Umpan balik menyesatkan (toast "tersalin" walau mungkin gagal) | Low | Tangani promise clipboard; error per field |
| F6 | FS `page.tsx` editor token §11 vs hex hardcode (V3) dan preset yang hanya mengubah `--dur` | "Token hidup" tidak sepenuhnya hidup: sebagian tampilan tidak ikut berubah | Janji sistem tidak terbukti penuh | Medium | Semua permukaan membaca token; preset mengubah easing/durasi secara nyata |

## 5. Yang berharga dan dipertahankan dari identitas lama

1. **Ejaan dan makna brand LINTA[\\]G** — dua backslash, dibaca Lintang, bintang pemandu; kurung/backslash sebagai jembatan seni–kode; frasa "[ design, sistem, deploy ]" dan "Satu array terpadu. Tanpa terjemahan ulang." (FS `page.tsx` hero dan §12).
2. **Logo sebagai vector path** dan gagasan mark yang bisa disusun horizontal (FS `Logo.tsx`), serta varian light/dark `LINTANG.svg` yang bisa dipisah lewat crop viewBox tanpa mengubah bentuk.
3. **Prinsip gerak menjelaskan**: panah dulu, tujuan disorot, elemen bergerak, mendarat; tidak ada teleport (FS §01). Ini identitas gerak yang kuat dan selaras soft geometry.
4. **Token hidup dan ekspor**: gagasan mengubah token lalu seluruh halaman bermorph dan bisa diekspor CSS/JSON (FS §11, `/api/export`) — dipertahankan, diperbaiki cakupannya (F6).
5. **Katalog yang bisa dicari/disaring/difavoritkan/diberi catatan** (FS §06) sebagai pola interaksi dokumentasi.
6. **Anggaran peran warna** (proporsi tanah/tinta/aksen di FS §02): gagasan aksen langka supaya bermakna, walau paletnya diganti.
7. **Kebiasaan aksesibilitas awal**: `lang="id"`, aria-label, label formulir terhubung, toast `role="status"`, blok reduced-motion — dipertahankan dan dilengkapi.
8. **Radius konsentris dan pill** dari TP (grep: `--radius-module:26px`, `--radius-pill:9999px`, judul "Radius konsentris") sebagai benih bahasa ROUND.
9. **Struktur bab bernomor §00–§12** sebagai cara bercerita sistem, walau implementasinya pindah ke route terpisah.
10. **Bahasa Indonesia** sebagai bahasa antarmuka dan dokumentasi.

## 6. Yang dibuang beserta alasannya

| Dibuang | Alasan |
| --- | --- |
| Palet terracotta/paper/sand (FS) sebagai identitas utama | Lane Framer Beautiful Times; bertabrakan dengan primary #2341C4 / accent #F0FFFA terkunci |
| Radius 0px "sudut siku" (FS) | Bertabrakan dengan tema ROUND/soft geometry |
| Hanken Grotesk sebagai font teks utama (FS) | Keputusan terkunci Montserrat; tiga font sekaligus boros |
| Lucide sebagai sistem ikon utama | Brief 2.0 mengarah ke Phosphor (6 weight untuk state); satu library saja agar konsisten |
| Satu halaman scroll 13 bab tanpa route (FS) | Tidak bisa deep-link, berat, navigasi tidak lengkap |
| Katalog nama-saja 53 komponen (FS seed) | Mengklaim komponen yang tidak ada; diganti komponen nyata yang terdokumentasi |
| File HTML tunggal 1,5 MB dengan runtime di dalam (TP) | Berat, palet saling menimpa, sulit dirawat dan di-cache |
| Palet Soft Pastel berlapis dalam satu file (TP) | Lane lama; nilai aktif ambigu |
| Hover-only dan loupe `cursor:none` (FS) | Tidak setara untuk sentuh/keyboard |
| Rail indeks garis 3px (FS) | Target sentuh tidak layak, makna tidak terlihat |
| API tulis tanpa autentikasi untuk pemakaian publik (FS) | Risiko keamanan; hanya layak lokal |
| Token video Baloo 2/Nunito untuk web (`DESIGN.md`, `design.md`) | Lane video terpisah, bukan acuan web |

## 7. Belum terverifikasi

- Render visual kedua versi (desktop/mobile, 320px, tablet) — audit berbasis kode/grep.
- Perilaku dark mode TP, isi persis 10 aturan `:focus` TP, dan apakah runtime Tailwind TP benar-benar mengompilasi di browser pengguna.
- Hasil build, ukuran bundle, dan performa runtime FS (tidak menjalankan aplikasi sesuai batas tugas).
- Isi database lokal dan apakah data seed sama dengan yang tampil.
- Apakah ikon Lucide dekoratif benar-benar dibacakan screen reader (I2).
- Kesesuaian `public/logo-linta-g.svg` FS dengan `LINTANG.svg`/`LINTANF.svg` secara visual.
