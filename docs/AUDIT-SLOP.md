# Audit Slop — LINTANG Design System 2.5.0 → perbaikan 2.6.0

Perintah Muhammad (1 Januari 2027): pakai semua skill, periksa slop-nya,
desain ulang jika perlu, tanpa menghilangkan design system.

Skill yang dibaca dan dipakai: tactile_precision_design (utama),
anti_slop (gerbang PASS/FAIL), impeccable (critique/audit/polish),
emil_design_eng + improve_animations (motion), better_typography,
better_colors, better_layout, better_microcopy, frontend_design_aesthetics,
humanizer, verify_rendered_deliverables, plus vercel_web_design_guidelines
(audit kode) dan motion (library; hanya dinilai, tidak ditambah).
affectui dinilai tidak relevan: ini bukan antarmuka AI-chat dan React-nya
18, bukan 19 — memaksakannya justru slop.

Hierarki: identitas terkunci Muhammad menang atas semua skill. ROUND,
Montserrat, primary #2341C4, accent #F0FFFA, Phosphor round 1.512 ikon,
teks LINTANG, logo apa adanya, PlushTile + hero-90 verbatim, alur hero
full screen → bubar → bersatu → Buka Desain → dashboard, hamburger morph,
29 section, notifikasi, filosofi logo: tidak dihilangkan, tidak ditimpa.

Metode: build produksi dijalankan, permukaan penting di-screenshot dan
dilihat (hero, gate Buka Desain, Cards dark, Feedback, Icon Library,
Forms mobile, plus screenshot 42–47 yang sudah ada), kode CSS/TSX
diperiksa terukur (hex lepas, radius lepas, ukuran font, durasi, hover).

## Temuan per skill dan keputusannya

### anti_slop (gerbang)
- PASS hard gate: tidak ada metrik karangan (angka contoh ditandai
  contoh), kontrol hidup, kontras AA terukur, overflow nol, keyboard
  dan fokus terlihat, reduced-motion ada.
- FAIL purpose gate: glassmorphism `backdrop-filter: blur` di tiga
  tempat intro.css tanpa alasan tertulis; latar chip cukup permukaan
  solid token. → DIPERBAIKI: blur dihapus, latar solid.
- FAIL quality lock: warna hex lepas di intro.css (#141e5e, #0b1026,
  #e9e9e6, rgba teal) dan radius lepas (48/40/28/16px) di luar token.
  → DIPERBAIKI: token intro semantik di tokens.css, radius dari skala.
- FAIL quality lock: teks versi basi tidak konsisten — banner
  "Versi 2.4.0 tersedia", notifikasi "Versi 2.4.0 siap ditinjau",
  info card dan alert "versi 2.0", story "Versi 2.0", footer 2.5.
  Pembaca tidak tahu versi yang sedang dibuka. → DIPERBAIKI ke 2.6.0
  (changelog lama tetap sebagai sejarah).
- PASS dengan alasan identitas: pill, radius besar, badge kapsul,
  sparkle di badge dashboard, gradien radial hero, morph radius —
  pilihan brief/identitas ROUND Muhammad, bukan bawaan generik.

### impeccable (critique/audit/polish)
- P2 hierarki: grid Cards seragam dengan ruang kosong besar di tiap
  kartu; kartu direntangkan sama tinggi padahal isinya pendek.
  → DIPERBAIKI: grid align start, kartu setinggi isinya.
- P2 theming: avatar inisial memakai warna hash di luar palet
  (magenta untuk MA) — satu-satunya warna jenuh asing di layar.
  → DIPERBAIKI: avatar dari ramp primary/accent token.
- P3 integritas: media card hanya blok warna datar + ikon gambar
  generik. → DIPERBAIKI: memakai artwork plush-logo yang sudah ada.
- P3 performa: hover menganimasikan border-radius di hampir semua
  komponen (paint), tanpa gating hover. Morph radius adalah bahasa
  identitas Muhammad, jadi tidak dihapus; yang diperbaiki gating-nya
  (emil) dan radius hover tidak lagi berubah di kartu/demo besar
  yang tidak interaktif.
- Ditolak: mengurangi morph/parallax/pinned/horizontal atas nama
  "quieter" — itu perintah eksplisit Muhammad, bukan slop.

### emil_design_eng + improve_animations
- FAIL: hover transform tanpa `@media (hover:hover) and
  (pointer:fine)`; sentuh memicu hover palsu. → DIPERBAIKI: semua
  hover gerak digerbang media itu.
- FAIL ringan: animasi bob/bounce tak berujung pada petunjuk scroll
  (1,6s infinite) terus bergerak walau pengguna sudah membaca.
  → DIPERBAIKI: berhenti sesudah beberapa putaran (animation-iteration
  terbatas) dan mati di reduced-motion.
- PASS: tidak ada transition:all, tidak ada scale(0), easing masuk
  ease-out/spring token, durasi UI 140–340ms, toast transition,
  stagger ada, press feedback ada.
- Ditolak: batas 300ms untuk bubar→bersatu dan pinned — itu adegan
  scroll yang diperintah Muhammad, dinilai sebagai penjelasan,
  bukan transisi UI harian.

### better_typography
- FAIL: label bottom-nav 10px, badge 10px, nama ikon 11px di bawah
  lantai caption 12px. → DIPERBAIKI: naik ke 11–12px.
- FAIL: input 15px di mobile memicu zoom iOS. → DIPERBAIKI: 16px
  di viewport kecil.
- FAIL: angka statistik/KPI berubah tanpa tabular-nums, lebarnya
  bergeser saat count-up. → DIPERBAIKI.
- FAIL ringan: heading tanpa text-wrap balance, lead tanpa pretty.
  → DIPERBAIKI.
- PASS: skala semantik satu keluarga Montserrat, line-height tanpa
  satuan, overline letter-spacing wajar.
- Ditolak: mengganti Montserrat atau font hero Michroma/Switzer —
  lane terkunci dan bagian komponen verbatim.

### better_colors
- FAIL: hex lepas intro (lihat anti_slop) dan avatar hash.
  → DIPERBAIKI ke token semantik.
- PASS: ramp primary/status, token semantik per peran, dark bukan
  sekadar dibalik, pasangan AA terukur 38 pasang.
- Ditolak: menggeser primary #2341C4 atau accent #F0FFFA demi
  "lebih segar" — identitas terkunci.

### better_layout
- FAIL ringan: kartu grid direntangkan (lihat impeccable) dan
  topbar mobile sempit dengan banyak kontrol sejajar.
  → Kartu diperbaiki; topbar mobile: label tema disembunyikan di
  layar sangat kecil agar lonceng/avatar tidak terhimpit.
- PASS: grouping dengan ruang, satu aksi utama per view (Buka
  Desain, Review Semua), min-width:0 di anak teks, overflow nol
  320–1920.
- Ditolak: mengubah urutan DOM/visual alur intro — urutan itu
  cerita yang diperintah Muhammad.

### better_microcopy + humanizer
- FAIL: teks versi basi (di atas) membuat pembaca salah prediksi.
- FAIL ringan bunyi AI: "komponen produksi yang benar-benar
  bekerja", "Feedback hidup, bukan gambar", pengulangan kata
  "hidup" dan em dash beruntun di dashboard. → DIPERBAIKI: kalimat
  dipadatkan, kata kerja konkret, fakta dipertahankan.
- PASS: tombol menyebut aksi (Buka Desain, Review Semua, Tandai
  semua dibaca, Urungkan), empty/error menyebut langkah berikutnya,
  contoh ditandai contoh.
- Ditolak: mengubah positioning "Satu array terpadu. Tanpa
  terjemahan ulang. Dari sketsa pastel hingga produksi." — kalimat
  Muhammad sendiri, dilindungi humanizer sebagai kutipan.

### frontend_design_aesthetics
- PASS arah: subjeknya jelas (design system ROUND), satu elemen
  diingat (kubus hero-90 + bubar-bersatu), sisanya disiplin.
- FAIL ringan: eyebrow overline kapital di setiap section adalah
  klise default; di sini ia label kelompok dokumentasi yang
  konsisten, jadi dipertahankan dengan alasan, bukan dihapus.
- Ditolak: arah visual baru (palet/font/layout lain) — brief sudah
  mengunci arah.

### vercel_web_design_guidelines (kode)
- PASS: tombol ikon bernama, label form, fokus :focus-visible,
  alt/aria logo, live region toast.
- PASS: field nama/email/kata sandi sudah punya autocomplete yang
  benar (name/email/new-password).
- Tidak terverifikasi dari kode: rasa gerak dan gestur sentuh
  perangkat nyata.

### verify_rendered_deliverables
- Inventaris yang wajib selamat dicek ulang sesudah patch:
  29 section, 1.512 ikon, hero/bubar/bersatu/Buka Desain,
  hamburger morph, notifikasi, filosofi, PlushTile, logo.
- Screenshot sebelum/sesudah permukaan yang diubah dilihat sendiri;
  ZIP dibuktikan dari folder berspasi.

## Yang sengaja tidak diubah
Identitas ROUND, token warna, Montserrat, Phosphor round, logo,
PlushTile dan hero-90 verbatim, alur intro, morph sebagai bahasa
gerak, pinned/horizontal, jumlah section dan ikon, positioning.
Menghapusnya atas nama anti-slop justru menghilangkan design system
yang Muhammad perintahkan untuk dipertahankan.


## Navbar mobile pill morph + About (2.7.0, 1 Januari 2027)

Perintah Muhammad: navbar mobile "[ikon label samping Home] [ikon] [ikon]
[ikon], jadi dia morph, gunakan seluruh skill", lalu halaman About yang
dikoreksi menjadi hanya nama, produk, dan GitHub.

Keputusan per skill:
- tactile_precision_design: dock navigasi memang dispesifikasikan sebagai
  kapsul aktif yang bermorph dari ikon saja menjadi pill ikon+label;
  geometri full-round, spring token proyek, target 52px.
- anti_slop: PASS — tidak ada kontrol mati (Semua membuka drawer, label
  tersembunyi tetap bernama aksesibel), tanpa overflow 320px (label
  terpanjang Playground muat terukur), kontras token AA, fokus terlihat.
- impeccable: hierarki satu pill primary, sisanya tenang; tidak ada
  dekorasi baru; keadaan aktif terbaca tanpa membaca label.
- emil_design_eng + improve_animations: tujuan motion = penanda state +
  konsistensi ruang; transition (bisa diinterupsi/dibalik di tengah),
  bukan keyframes; durasi token emphasized 480ms untuk morph kompleks
  sesuai band tactile; hover digerbang pointer halus; press scale .96;
  reduced-motion keadaan akhir langsung, label aktif tetap tampil.
  Pengecualian terdokumentasi: flex-grow/max-width dianimasikan karena
  morph lebar pill adalah inti polanya; hanya 5 item, terukur tanpa
  overflow/lompatan.
- better_typography: label token label-s 12px bobot 800, satu baris,
  tidak terpotong di 320px (diukur scrollWidth label).
- better_colors: hanya token primary/surface/foreground; aktif primary
  dengan foreground-nya, tidak aktif foreground-secondary di surface
  elevated, pasangan yang sama sudah lulus kontras AA.
- better_layout: satu baris, urutan visual = DOM, safe-area bawah,
  padding konten 110px agar bar tidak menutupi isi, item ikon 44px.
- better_microcopy + humanizer: label kata benda singkat yang sudah ada
  (Beranda, Ikon, Komponen, Playground, Semua) dipertahankan, tidak
  dipadatkan menjadi singkatan membingungkan; About hanya nama, produk,
  GitHub tanpa pengisi.
- frontend_design_aesthetics: satu elemen diingat (pill morph), sisanya
  disiplin; arah visual tidak diganti.
- vercel_web_design_guidelines: tombol asli bernama aksesibel,
  aria-current, aria-expanded pada Semua, fokus :focus-visible,
  tautan GitHub target _blank rel noreferrer.
- verify_rendered_deliverables: screenshot sebelum (51), sesudah (52),
  About desktop/mobile (53/54), 320px label terpanjang (55), dark (56)
  dibuka dan dilihat; ZIP dibuktikan dari folder berspasi.

## 2.7.1 — Sisa samar transisi + ikon Phosphor bold (2 Januari 2027)

Bukti pemilik: screenshot HP fase bersatu, elemen hero lama terlihat
transparan miring di belakang ("...phor · Montserrat", "...nuka yang").
Reproduksi terukur 375px + 320px: semua `.scatter-el` opacity **0,18**
di fase bersatu. Akar: override CSS `opacity: calc(1 - 0.82 * var(--scatter))`
tidak pernah mencapai 0, dan tidak ada `visibility: hidden` sesudah fase
lewat. Gate juga beropacity minimum 0,45 saat hero.

Perbaikan: opacity hero `calc(1 - var(--scatter) * var(--scatter))`
(mencapai tepat 0), fase lewat dimatikan `visibility: hidden` +
`pointer-events: none` dua arah (`data-herogone`/`data-gategone` dari
intro.tsx), gate-center opacity kuadrat unite (0 sebelum bersatu),
kurva scatter/unite/gatevis dirapikan. Terukur sesudah: bersatu semua
elemen hero opacity 0 + hidden; scroll naik gate opacity 0 + hidden.

Standar ikon baru: **bold** sebagai default UI (round, sedikit tebal)
lewat `IconContext.Provider` di main.tsx; fill status/aktif, duotone
ilustrasi fungsional tile besar; chip gate + menu intro duotone→bold;
katalog 1.512 ikon enam weight tetap, default pratinjau bold.

Skill yang dipakai dan perannya:
- tactile_precision_design: sistem utama; morph bubar/bersatu dipertahankan,
  keadaan akhir harus bersih, ikon tebal selaras geometri ROUND.
- anti_slop: gerbang PASS/FAIL — sisa samar = kegagalan kualitas;
  tidak ada dekorasi baru; kontras AA tetap.
- impeccable: critique/polish — satu fase satu panggung, tidak ada
  elemen hantu bersaing dengan hierarki bersatu.
- emil_design_eng + improve_animations: kurva opacity kuadrat agar
  elemen terbaca selama bubar lalu keluar bersih; visibility sebagai
  penanda state akhir; reduced-motion keadaan akhir langsung.
- better_typography: label chip/tombol tidak berubah; ikon bold
  menyeimbangkan bobot Montserrat 700–800 di sampingnya.
- better_colors: tidak ada warna baru; token stage yang sama.
- better_layout: tidak ada perubahan layout; overflow nol dijaga tes.
- better_microcopy + humanizer: teks versi/notifikasi 2.7.1 konkret,
  tanpa pengisi; dokumentasi Iconography ditulis ulang jujur.
- frontend_design_aesthetics: kebersihan panggung sebagai kualitas
  visual; arah ROUND tidak diganti.
- vercel_web_design_guidelines: visibility hidden mengeluarkan elemen
  lewat dari tab order dan aksesibilitas; pointer-events none.
- verify_rendered_deliverables: reproduksi screenshot pemilik di
  375/320px, screenshot sesudah 57–59 dibuka-dilihat, ZIP folder berspasi.

## 2.7.2 — Navbar induk aktif + changelog seimbang + bar atas full (2 Januari 2027)

Bukti pemilik: dua screenshot HP (Changelog, Data Display). Reproduksi
375px + 320px: tidak ada `.bottom-nav button.active` di kedua section;
isi changelog hanya 265px di 375px (210px di 320px) dan dokumen
melebar 390px. Akar: (1) aktif hanya bila route persis tujuan bottom-nav;
(2) daftar isi changelog mewarisi padding `.timeline li` bersarang +
padding bawaan `ul`, bullet terakhir kena `.timeline li:last-child`;
(3) dokumen yang melebar membuat bar atas terasa tidak full saat
diperkecil. Perbaikan: peta induk per kelompok, kelas
`.changelog-items` reset, topbar `width:100%` + safe-area. Sesudah:
isi 319px di 375px, dokumen = viewport di 375/320, induk Semua
(Changelog) dan Komponen (Data Display) aktif berlabel.

Graphify: peta 33 file sumber/29 edge; query App.tsx + sections.tsx;
yang dibaca/diubah hanya App.tsx, sections.tsx, app.css (+ permukaan
versi dashboard/intro/story/notifications dan skrip tes), bukan 33 file.

Skill yang dipakai dan perannya:
- graphify: petakan-query-patch hemat token, titik ubah terkecil.
- tactile_precision_design: pill morph dipertahankan, keadaan aktif
  selalu terbaca, geometri ROUND tidak berubah.
- anti_slop: gerbang PASS/FAIL — navbar mati dan teks terjepit = gagal.
- impeccable: critique/polish hierarki changelog dan bar atas.
- emil_design_eng + improve_animations: morph induk memakai transisi
  yang sama, bisa diinterupsi, reduced-motion keadaan akhir langsung.
- better_typography: ukuran teks changelog tidak dikecilkan; lebar
  baris diperbaiki, bukan font-nya.
- better_colors: tanpa warna baru, token primary yang sama.
- better_layout: urutan visual = DOM, safe-area, overflow nol 320px.
- better_microcopy + humanizer: label induk memakai kata yang sudah ada
  (Beranda/Ikon/Komponen/Semua), entri changelog konkret tanpa pengisi.
- frontend_design_aesthetics: keseimbangan panggung mobile.
- vercel_web_design_guidelines: aria-current hanya route persis,
  aria-expanded Semua tetap jujur, fokus terlihat.
- verify_rendered_deliverables: reproduksi screenshot pemilik,
  screenshot sesudah dibuka-dilihat, ZIP folder berspasi.

## 2.7.3 — Animasi drawer navbar halus + band Review Semua (2 Januari 2027)
Keluhan pemilik (screenshot drawer dark + band dark): membuka navbar patah-patah tanpa animasi yang memberi impresi bagus; band "Sudah lihat ringkasnya?" berdempetan dan teks tombol dark hampir tak terbaca.
Akar terukur: drawer keyframes `morph-drawer-in` menganimasikan clip-path circle(0%→150%) + border-radius 999px + scale tiap frame (paint mahal di permukaan setinggi layar + shadow), item stagger 120ms + 35ms×indeks (item terakhir >1 detik, item pertama opacity 0 selama 120ms), tutup = unmount seketika tanpa animasi keluar (terukur: drawer hilang pada frame pertama sesudah klik tutup). Band: padding 30/34 gap 22, tombol dark teks #141E5E di atas pill surface gelap.
Perbaikan: drawer selalu terpasang, transition transform translateX(-104%)→0 + opacity 0,44s spring ringan, backdrop ::before fade, item stagger dibatasi min(indeks,7)×24ms mulai 50ms, visibility/pointer-events digerbang, scroll lock, interupsi berbalik dari posisi tengah. Label sidebar + teks logo memudar, bukan display/mount jump. Band padding 38/42 gap 36 (mobile 28/24 gap 22, tombol lebar penuh), teks tombol dark var(--color-foreground) di atas pill gelap.
Skill + peran: graphify (peta 33 file/29 edge, patch App/intro.css/app.css/dashboard.css saja), tactile_precision_design (morph ROUND dipertahankan), emil_design_eng (drawer sesekali = animasi standar, ease-out/spring, exit sehalus enter), improve_animations (mode performance+interrupt), motion (dinilai, CSS transition cukup), shifty (dinilai, tidak dipaksakan), anti_slop (gerbang PASS/FAIL), impeccable (critique impresi buka navbar + band), better_layout (jarak napas band, urutan DOM), verify_rendered_deliverables (ukur frame rAF, screenshot tengah animasi + dark, ZIP folder berspasi).

## 2.7.4 — Scrollbar selaras + logo sidebar utuh + jangkar bubar (2 Januari 2027)
Keluhan pemilik dari situs live Vercel + screenshot sidebar dark: scrollbar tebal mencolok, logo collapsed serpihan, teks versi terpotong, fase bubar kosong.
Perbaikan: scrollbar 8px round thumb token (color-mix foreground-muted 42%, hover 68%), track transparan, tombol panah dimatikan, Firefox scrollbar-width/color — sidebar, drawer, panel notifikasi, kode/tabel, halaman. Logo collapsed vertikal 28×117 (akar: height img dipaksa 22–30px di app.css), expanded 92px + teks 12px berakhir 23px sebelum tepi. Jangkar bubar pill logo+petunjuk opacity scatter×(1-unite), hilang di hero/bersatu, reduced-motion disembunyikan.
Skill + peran: graphify (peta 33 file/29 edge, patch app.css/motion.css/intro saja), tactile_precision_design (ROUND/token identitas menang), anti_slop (gerbang PASS/FAIL), impeccable (critique permukaan live), emil_design_eng + improve_animations (jangkar mengikuti scroll, tanpa animasi baru yang menunggu), better_layout (ruang logo/teks sidebar), better_colors (thumb dari token, light/dark), verify_rendered_deliverables (screenshot light/dark + ukuran terukur, ZIP folder berspasi).

## 2.7.5 — Ikon center terukur (2 Januari 2027)
Keluhan pemilik (screenshot sidebar collapsed dark): ikon tidak center, minta perbaikan penuh untuk rilis sekarang.
Akar terukur: `.nav-item` gap 12px ke span label tersembunyi (max-width:0, opacity:0) tetap dihitung flex, ikon pusat 31,5 vs tombol 37,5 = -6px; logo gap 10px ke teks tersembunyi, pusat 32,5 vs kolom 38 = -5,5px. Tile KPI dan tombol ikon topbar sudah 0px, tidak diubah.
Perbaikan: collapsed gap:0 pada nav-item dan side-logo; sesudah ikon 37,5=tombol 37,5 (0px), logo 37,5 vs kolom 38 (0,5px, border/scrollbar). Cek smoke baru sidebar + bottom nav <=1px.
Skill + peran: graphify (peta 33 file/29 edge, patch app.css saja + permukaan versi), tactile_precision_design (ROUND/identitas), anti_slop (gerbang), impeccable (critique screenshot), better_layout (pusat geometris), verify_rendered_deliverables (ukur px + screenshot).
Galaksi pembuka 2.7.5: Infinity Canvas Originkit verbatim via props (tile lokal public/galaxy, bukan imagedelivery default), overlay tombol lanjut agar wheel/touch canvas tidak mengunci alur; reduced-motion canvas tenang pointer-events none.

## 2.7.6 — Galaksi pembuka dihapus (2 Januari 2027)
Perintah pemilik "hapus saja ini" sesudah melihat tile galaksi menutupi tombol Lanjut ke Desain. Penghapusan tuntas: section + overlay + tile + komponen InfiniteGallery (graphify query: hanya intro.tsx mengimpornya, tidak dipakai di tempat lain), CSS galaksi, dokumentasi UI galaksi; riwayat changelog 2.7.5 tetap dicatat jujur sebagai dihapus di 2.7.6. Alur masuk kembali hero full screen bubar-bersatu Buka Desain; ikon center dipertahankan.
Skill + peran: graphify (query importers sebelum hapus, patch titik), tactile_precision_design (identitas/alur terkunci), anti_slop (gerbang: tidak ada sisa permukaan), impeccable (critique screenshot pemilik), better_layout (hero pertama tanpa penghalang), verify_rendered_deliverables (screenshot hero desktop+mobile, tes penuh, ZIP folder berspasi).
Pick warna 2.7.6: token --user-primary satu jalur, turunan color-mix di tokens.css light/dark, readablePrimary menggelapkan sampai AA, status semantik tidak berubah, logo apa adanya. Skill: better_colors (turunan/kontras), better_microcopy (penjelasan penyesuaian), sisanya sama.
