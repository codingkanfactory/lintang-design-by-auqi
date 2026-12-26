# Riset Referensi — LINTA[\\]G Design System 2.0

Tanggal riset: 26 Desember 2026. Metode: `browser.search` dan `browser.open` (fetch teks saja; tidak ada live browser, tidak ada klaim mengunjungi situs interaktif). Semua URL di bawah disalin persis dari hasil tool. Prinsip diambil, identitas/aset brand lain tidak disalin.

Konteks terkunci LINTA[\\]G 2.0: ejaan **LINTA[\\]G** (dua backslash), tema **ROUND / soft geometry**, **Montserrat**, primary **#2341C4**, accent **#F0FFFA**. Sebagai catatan hitung: #2341C4 di atas putih = 8,00:1 dan #F0FFFA di atas #2341C4 = 7,77:1, keduanya lolos WCAG AA bahkan AAA untuk teks kecil; accent #F0FFFA sangat terang sehingga hanya layak sebagai permukaan/tint/teks di atas primary, bukan teks di atas putih.

## 1. Status akses sumber

| Sumber | Status fetch teks |
| --- | --- |
| Pinterest (feed pinterest.com) | **Tidak terverifikasi langsung.** Pencarian tidak mengembalikan URL feed yang bisa di-fetch, dan feed Pinterest umumnya di balik login. Saya tidak mengklaim melihat feed-nya. Sebagai gantinya dipakai sumber resmi Pinterest yang bisa diakses: dokumentasi Gestalt dan Help Center. |
| Gestalt (Pinterest design system) | Berhasil: halaman Modal dan UI Elements terbaca |
| Pinterest Help Center | Berhasil lewat hasil pencarian resmi |
| Linear | Berhasil: artikel resmi refresh desain terbaca penuh |
| Vercel / Geist | Berhasil sebagian: blog resmi Vercel terbaca; detail token Geist berasal dari analisis pihak ketiga karena dokumentasi komponen Geist tidak diterbitkan sebagai library publik |
| Stripe | Berhasil: dokumentasi resmi Dashboard dan UI components terbaca; sistem internal Dashboard tidak diterbitkan publik |
| Apple HIG | Berhasil: halaman Dark Mode resmi terbaca penuh; Accessibility/Color lewat hasil pencarian resmi |
| Carbon (IBM) | Berhasil: halaman Color resmi terbaca penuh |
| Storybook | Berhasil: dokumentasi Autodocs resmi terbaca |
| Phosphor Icons | `https://phosphoricons.com/` ter-fetch (HTTP 200) tetapi **tidak ada teks yang bisa diekstrak** (halaman aplikasi JS). Dokumentasi resmi paket React di GitHub berhasil terbaca penuh dan menjadi acuan utama |

## 2. Referensi per sumber

### 2.1 Pinterest — Gestalt dan pola produk

Sumber:

- https://gestalt.pinterest.systems/v1/web/modal/
- https://gestalt.pinterest.systems/v1/foundations/content_standards/ui_elements/
- https://help.pinterest.com/en-gb/article/your-pinterest-home-screen
- https://help.pinterest.com/en/guide/all-about-pinterest
- Analisis pihak ketiga (bukan resmi, dipakai hanya untuk angka radius/komposisi dan ditandai sebagai pihak ketiga): https://www.getmd.design/voltagent/preview/pinterest.html dan https://brands.nickharty.com/pinterest

Yang efektif:

- Komposisi visual-first: konten (pin) adalah pahlawan, chrome UI mundur; kartu rounded besar (analisis pihak ketiga menyebut radius 16px untuk tile, 32px untuk kartu besar/modal, pill untuk search/chip/avatar; gutter masonry rapat sekitar 8px).
- Hierarki kartu: gambar mendominasi, teks minimal di grid, aksi utama (Save) muncul sebagai pill di atas gambar saat hover/fokus.
- Navigasi: pencarian pill besar di atas sebagai pintu utama, tab Home/Today/All/Board, rel ikon kiri di desktop (pins/boards, messages, updates, create), tab bawah di mobile (Help Center resmi).
- Modal Gestalt: dipakai hanya untuk informasi singkat (1–2 field), konfirmasi memakai ModalAlert, tidak ditumpuk di atas modal lain, label aksesibilitas wajib (`accessibilityModalLabel`), ukuran sm 540 / md 720 / lg 900px, footer berisi aksi primer + sekunder saja.
- Empty state/education: Gestalt menempatkan empty state text sebagai salah satu opsi edukasi fitur bersama tooltip, flyout, modal, banner — dipilih sesuai bobot interupsi.
- Tabel: Gestalt punya komponen Table terstruktur (status "partially ready" di dokumentasi lama), tetapi produk Pinterest sendiri jarang menampilkan tabel padat; tabel bukan pola unggulannya.
- Toast/konfirmasi: toast selalu dipakai untuk mengonfirmasi aksi berhasil.

Prinsip UX: kurangi teks, besarkan target visual, satu aksi primer yang jelas per permukaan, interupsi (modal) hanya bila respons benar-benar dibutuhkan.

Diadaptasi ke LINTA[\\]G:

- Bahasa ROUND: kartu radius besar bertingkat (16/24/32), chip/search/button pill, permukaan tenang agar konten komponen yang menonjol.
- Galeri komponen bergaya papan referensi: kartu preview besar, label singkat, aksi salin/lihat muncul saat hover **dan** fokus keyboard.
- Aturan modal Gestalt: 1–2 field, tidak bertumpuk, label aksesibilitas wajib, footer primer+sekunder, di mobile menjadi sheet penuh.
- Toast konfirmasi untuk aksi simpan/salin, empty state sebagai edukasi ringan bukan jalan buntu.

Tidak disalin: warna merah Pinterest, logo, nama Pin/Board sebagai istilah produk, font Pin Sans, aset/ilustrasi Gestalt, dan pola hover-only tanpa padanan fokus.

### 2.2 Linear

Sumber:

- https://linear.app/now/behind-the-latest-design-refresh
- Analisis pendukung: https://fllstack.ru/blog/linear-design-dense-interfaces

Yang efektif:

- Prinsip resmi "Don't compete for attention you haven't earned": sidebar navigasi diredupkan, tab dibuat kompak rounded, ikon dikurangi dan dikecilkan, latar warna ikon tim dihapus.
- Prinsip "Structure should be felt not seen": border/separator dikurangi, kontrasnya dilembutkan, ujungnya di-rounded.
- Tema dihasilkan dari sedikit masukan (base, accent, contrast) dalam ruang warna LCH menurut analisis pendukung, menggantikan puluhan variabel manual; parameter contrast memungkinkan tema kontras tinggi.
- Refresh dikerjakan bertahap di balik feature flag dengan dev toolbar untuk membandingkan lama/baru, dan token disinkronkan antara kode dan Figma sebagai JSON.

Prinsip UX: kepadatan informasi dipertahankan dengan menurunkan bobot visual chrome, bukan dengan menambah dekorasi.

Diadaptasi ke LINTA[\\]G:

- Sidebar dokumentasi yang tenang (permukaan sedikit lebih redup dari konten), item aktif ditandai pill primary lembut, bukan blok warna keras di mana-mana.
- Border hairline lembut + radius; pemisahan terutama oleh ruang dan langkah permukaan.
- Token tema diturunkan sistematis dari primary #2341C4 dan accent #F0FFFA dengan tangga lightness terukur, termasuk varian kontras tinggi.
- Ikon hemat: ikon hanya bila membantu pengenalan, ukuran konsisten.

Tidak disalin: palet gelap khas Linear, ungu aksennya, istilah issue/project, dan kepadatan ekstrem ala alat kerja harian (dokumentasi LINTA[\\]G harus lebih lapang).

### 2.3 Vercel — Geist

Sumber:

- https://vercel.com/blog/ai-powered-prototyping-with-design-systems
- https://vercel.com/blog/teaching-agents-product-design-at-vercel
- https://community.vercel.com/t/vercel-geist-design-system/2313
- Analisis pihak ketiga untuk detail token: https://brands.nickharty.com/vercel

Yang efektif:

- Geist diposisikan sebagai fondasi (token, pola, struktur) lalu komponen dibangun di atasnya dan dibagikan lintas tim/platform (blog resmi).
- Panduan produk diperlakukan seperti kode: keputusan diterima disimpan di repo, linter menegakkan aturan, ada loop review yang menghasilkan pembaruan guideline (blog resmi "Teaching agents product design").
- Menurut analisis pihak ketiga: skala warna 100–1000 dengan nilai light/dark terpisah, warna status hemat (biru tautan/fokus, hijau ready, kuning building, merah error), mono untuk data teknis, angka tabular.
- Komponen Geist tidak diterbitkan sebagai library publik (komunitas resmi Vercel menyarankan shadcn/ui sebagai alternatif terbuka).

Prinsip UX: netral mendominasi, warna hanya untuk status dan aksi; tipografi memikul hierarki.

Diadaptasi ke LINTA[\\]G:

- Tangga token warna bernomor untuk primary/neutral dengan pasangan light/dark eksplisit.
- Warna semantik status yang hemat dan konsisten; mono/tabular hanya untuk token, kode, dan angka.
- Governance ala repo: keputusan desain dicatat, aturan bisa dilint (mis. larangan hex lepas), guideline diperbarui dari review.

Tidak disalin: hitam-putih monokrom Geist, font Geist, logo segitiga, dan gaya hairline kotak (bertabrakan dengan ROUND).

### 2.4 Stripe

Sumber:

- https://docs.stripe.com/dashboard/basics
- https://docs.stripe.com/stripe-apps/components?locale=en-GB
- https://docs.stripe.com/stripe-apps/components/table?app-sdk-version=9
- Analisis pendukung: https://identityforge.io/learn/stripe-design-system

Yang efektif:

- Dashboard: sidebar berkelompok (navigasi utama, Shortcuts berisi halaman terpin/terakhir, Products, settings terpisah Personal/Account/Product), pencarian transaksi, pintasan keyboard (`?` menampilkan daftar).
- Home sebagai ringkasan yang bisa disesuaikan widgetnya dan menonjolkan hal yang butuh tindakan (dispute, verifikasi).
- Toolkit UI resmi untuk aplikasi di dalam Dashboard mengorganisasi komponen ke Views, Layout, Navigation, Content, Forms, Charts; DataTable punya sorting/filtering/pagination; Table untuk baris-kolom sederhana; PropertyList untuk pasangan kunci-nilai.
- Sistem internal Dashboard tidak diterbitkan; yang publik adalah toolkit integrasi dan Appearance API (analisis pendukung).

Prinsip UX: dashboard adalah alat kerja — ringkasan yang menuntut tindakan di depan, daftar padat yang bisa disaring, settings terkelompok jelas.

Diadaptasi ke LINTA[\\]G:

- Pola dashboard dokumentasi/admin: sidebar berkelompok, ringkasan status sistem (jumlah komponen, token, cakupan dokumentasi), tabel komponen/token dengan cari-saring-urut.
- Settings terkelompok (Tampilan, Token, Akses, Ekspor) meniru kejelasan pengelompokan, bukan tampilannya.
- PropertyList untuk detail token/komponen (nama, nilai, peran, status).

Tidak disalin: identitas visual Stripe, istilah pembayaran, dan asumsi data finansial; LINTA[\\]G bukan produk pembayaran.

### 2.5 Apple Human Interface Guidelines

Sumber:

- https://developer.apple.com/design/human-interface-guidelines/dark-mode
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/color

Yang efektif:

- Dark Mode bukan inversi: latar lebih redup, foreground lebih terang, kontras perseptual lebih besar; ada permukaan base vs elevated untuk kedalaman saat modal/popover di atas konten.
- Warna semantik yang beradaptasi otomatis; warna kustom wajib punya varian terang/gelap; hindari hex hardcode yang tidak beradaptasi.
- Kontras minimum 4,5:1, usahakan 7:1 untuk teks kecil; uji light/dark, Increase Contrast, Reduce Transparency.
- Hormati preferensi sistem (Auto appearance bisa berganti saat aplikasi berjalan); hindari pengaturan penampilan khusus aplikasi yang membingungkan.
- Aksesibilitas: teks bisa diperbesar minimal 200%, informasi tidak hanya lewat warna, target sentuh besar (hasil pencarian resmi menyebut 44×44pt sebagai patokan umum HIG).

Prinsip UX: sistem yang beradaptasi dengan konteks pengguna, bukan memaksa satu penampilan.

Diadaptasi ke LINTA[\\]G:

- Token semantik light/dark berpasangan sejak awal; permukaan elevated untuk modal/sheet/menu di kedua tema.
- Toggle tema mengikuti pola sistem: Terang / Gelap / Sistem, tersimpan, tanpa kedip saat muat.
- Gerbang kontras AA (target 7:1 untuk teks kecil bila memungkinkan; primary #2341C4 sudah 8,00:1 di putih).
- Target sentuh minimal 44px, teks tetap terbaca saat diperbesar 200%.

Tidak disalin: SF Pro/SF Symbols, material Liquid Glass sebagai identitas, dan konvensi khusus platform Apple.

### 2.6 Carbon Design System (IBM)

Sumber:

- https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
- https://www.carbondesignsystem.com/building-blocks/foundations/themes/overview

Yang efektif:

- Token adalah peran + nilai: nama dan peran token sama di semua tema, hanya nilainya berubah ($text-secondary memetakan ke abu berbeda per tema).
- Model layering: tema terang bergantian White/Gray 10 per lapisan; tema gelap makin terang per lapisan; inline theming untuk seksi bertema beda (mis. header gelap di halaman terang).
- Sepuluh grup token inti: Background, Layer, Field, Border, Text, Link, Icon, Support, Focus, Skeleton; token komponen hanya untuk komponennya sendiri.
- State interaksi bertoken: hover, active, selected, focus, disabled dengan logika langkah warna yang konsisten; fokus 2px dan wajib 3:1; disabled sengaja diredupkan abu.
- Kontras WCAG dibangun ke dalam palet: teks kecil 4,5:1, teks besar/grafik 3:1.

Prinsip UX: konsistensi skala besar dicapai dengan menamai peran, bukan menghafal hex.

Diadaptasi ke LINTA[\\]G:

- Arsitektur token semantik per grup (background, surface/layer, field, border, text, link, icon, support/status, focus, skeleton) dengan nama stabil lintas tema.
- Layering ROUND: permukaan bertumpuk dibedakan langkah warna + radius konsentris (radius dalam = radius luar − padding).
- Token state lengkap untuk setiap kontrol; ring fokus primary yang lolos 3:1 di kedua tema.
- Inline theming untuk panel pratinjau dark di halaman light dan sebaliknya — penting untuk dokumentasi design system.

Tidak disalin: palet IBM, IBM Plex, sudut siku khas Carbon, dan kepadatan enterprise-nya.

### 2.7 Storybook

Sumber:

- https://storybook.js.org/docs/writing-docs/autodocs

Yang efektif:

- Story adalah contoh komponen dalam satu state yang dirender terisolasi; args/argTypes menjadi kontrol interaktif; Autodocs menghasilkan halaman dokumentasi dari metadata story (judul, deskripsi, story utama, tabel kontrol/props, daftar story lain).
- MDX + Doc Blocks untuk dokumentasi panjang di samping dokumentasi otomatis; daftar isi bisa diaktifkan.
- Subkomponen didokumentasikan bersama komponen induknya.

Prinsip UX (untuk pengguna design system): dokumentasi adalah artefak hidup yang bisa dimainkan, bukan tangkapan layar yang cepat basi.

Diadaptasi ke LINTA[\\]G:

- Setiap komponen punya playground: pratinjau hidup, kontrol varian/state/ukuran, tabel props, contoh kode yang bisa disalin, dan daftar state (default, hover, fokus, aktif, disabled, loading, error, kosong).
- Dokumentasi fondasi (warna, tipe, radius, gerak) memakai pola yang sama: contoh hidup + token + aturan.
- Bila Storybook tidak dipasang, pola halamannya tetap ditiru di aplikasi dokumentasi sendiri; keputusan alat terpisah dari pola.

Tidak disalin: merek Storybook dan asumsi bahwa semua tim wajib memakai alat yang sama.

### 2.8 Phosphor Icons

Sumber:

- https://github.com/phosphor-icons/react (dokumentasi resmi paket `@phosphor-icons/react`, terbaca penuh)
- https://phosphoricons.com/ (ter-fetch HTTP 200, teks tidak terekstrak; katalog visual belum terverifikasi lewat fetch)
- Jumlah ikon dari sumber sekunder: https://iconyapp.com/icon-libraries/phosphor menyebut 1.512 ikon pada `@phosphor-icons/react` 2.1.10; README resmi menyebut paket mengekspor 9.000+ modul (konsisten dengan ±1.500 ikon × 6 weight). Angka persis harus diverifikasi saat instalasi versi yang dipilih.

Fakta resmi dari README:

- Instalasi: `npm i @phosphor-icons/react`. Paket lama `phosphor-react` digantikan paket scoped ini; jangan pasang keduanya.
- Enam weight: `thin`, `light`, `regular`, `bold`, `fill`, `duotone`, dipilih lewat prop `weight`. Weight bisa menandai state, mis. bintang `regular` = kosong, `fill` = terisi.
- Props: `color` (termasuk `currentColor`), `size`, `weight`, `mirrored`, `alt`; komponen menerima props SVG biasa.
- Tree-shaking: hanya ikon yang diimpor yang masuk bundle. Namun mengimpor dari modul utama bisa membuat bundler mentranspilasi 9.000+ modul saat development; solusinya impor per berkas (`@phosphor-icons/react/dist/csr/NamaIkon`) atau `optimizePackageImports` di Next.js 13+.
- React Server Components/SSR: impor dari `@phosphor-icons/react/ssr`; varian ini tidak memakai Context sehingga tidak mewarisi `IconContext`.
- `IconContext.Provider` menetapkan gaya bawaan (color/size/weight) untuk wilayah pohon tertentu.
- Ikon kustom: grid 256×256, path saja, tanpa fill/stroke bawaan, sediakan peta enam weight lewat `IconBase`.
- Lisensi MIT.

Diadaptasi ke LINTA[\\]G:

- Satu library ikon: Phosphor. Aturan weight per peran, misalnya `regular` untuk UI umum, `bold` untuk aksi/penekanan kecil, `fill` untuk state aktif/terpilih, `duotone` hemat untuk ilustrasi empty state/fitur, `light/thin` hanya ukuran besar dekoratif.
- Ukuran baku 16/20/24/32 dengan target sentuh tombol ikon 44px; warna lewat token (`currentColor`).
- Di Next.js aktifkan `optimizePackageImports: ["@phosphor-icons/react"]`; komponen server memakai jalur `/ssr`.
- `IconContext` per wilayah (sidebar, toolbar, kartu) agar konsisten tanpa mengulang props.
- Ikon dekoratif `aria-hidden`; tombol ikon selalu berlabel; jangan mengimpor `* as Icon` (mematikan tree-shaking).

Tidak disalin: tidak ada; Phosphor adalah library berlisensi MIT yang memang untuk dipakai. Yang dijaga adalah aturan pakainya agar tidak jadi campuran weight acak.

### 2.9 Praktik design system modern (token, dokumentasi, governance)

Sumber:

- https://aidtoolstack.com/blog/building-design-system
- https://federicocalo.dev/en/blog/interazione-uomo-macchina-03-design-system-token-componenti-governance
- https://ux.detroit3d.com/design-systems/building-a-design-system.html

Yang efektif:

- Tiga tingkat token: primitif (nilai mentah), semantik (peran; satu-satunya yang dirujuk komponen), komponen (opsional, hanya bila benar-benar menyimpang). Dark mode adalah pemetaan semantik kedua, komponen tidak berubah.
- Format token DTCG (Design Tokens Community Group) 2025.10: `$value`, `$type`, `$description`, alias kurung kurawal, `$deprecated`; ini Final Community Group Report, bukan Standar W3C. Token diedit sebagai sumber, keluaran CSS/JS adalah hasil build yang tidak diedit tangan.
- Governance: proses kontribusi dan persetujuan yang jelas, semantic versioning (ganti nama token = breaking change), deprecation dengan pengganti dan horizon penghapusan, changelog dan panduan migrasi.
- Dokumentasi komponen: contoh hidup, props, state, aksesibilitas, do/don't; playground untuk mencoba varian.

Diadaptasi ke LINTA[\\]G: lihat pemetaan lengkap di bagian 4.

Tidak disalin: tidak ada identitas; ini praktik umum.

## 3. Papan referensi tekstual untuk LINTA[\\]G 2.0

Pola berikut adalah sintesis adaptasi, bukan salinan satu produk.

### Navigasi

- Desktop: sidebar kiri tenang (logo LINTA[\\]G, pencarian pill, grup Fondasi/Komponen/Pola/Token, item aktif pill accent lembut dengan teks primary), topbar tipis berisi breadcrumb, toggle tema Terang/Gelap/Sistem, dan aksi ekspor.
- Mobile: topbar + menu sheet; tab bawah hanya bila aplikasi produk, bukan dokumentasi.
- Pencarian global membuka palette (cari komponen/token/pola) dengan navigasi keyboard penuh.
- Chrome diredupkan (Linear), konten yang memimpin; border hairline lembut, radius besar pada wadah.

### Kartu rounded

- Radius bertingkat: kartu kecil 16, kartu konten 24, panel/modal 32, chip/button/search pill.
- Radius konsentris untuk elemen bersarang; permukaan flat dengan langkah warna, bayangan hanya untuk elemen melayang.
- Kartu komponen: pratinjau besar di atas permukaan accent sangat lembut, judul Montserrat semibold, label kategori kecil, aksi salin kode/lihat detail muncul saat hover dan fokus.
- Galeri boleh masonry untuk papan referensi visual, tetapi katalog komponen memakai grid teratur agar mudah dipindai.

### Dashboard

- Ringkasan di depan: kesehatan sistem (cakupan dokumentasi, komponen stabil/eksperimental, token berubah), hal yang butuh tindakan, lalu daftar.
- Widget ringkasan rounded besar dengan angka tabular; status memakai warna semantik + label teks, tidak hanya warna.
- Sidebar berkelompok dan settings terpisah dari navigasi utama.

### Button

- Hierarki: primer (latar primary #2341C4, teks #F0FFFA/putih), sekunder (permukaan lembut, teks primary), tersier/ghost (teks saja), destruktif (merah semantik), ikon-saja (lingkaran/pill, label aksesibilitas wajib).
- Bentuk pill, tinggi baku 40/48, target sentuh minimal 44, satu aksi primer per permukaan/modal.
- State lengkap: hover, fokus ring terlihat, aktif, disabled, loading (spinner + label tetap terbaca).

### Input

- Label tetap di atas, permukaan field rounded 16, border token field, help text, error text dengan ikon dan warna semantik.
- Fokus: border primary + ring lembut; jangan outline hilang.
- Search berbentuk pill dengan ikon Phosphor `MagnifyingGlass` dan tombol bersihkan.
- Select/combobox, checkbox, radio, switch, slider mengikuti token state yang sama; switch mengumumkan state.

### Modal

- Hanya untuk 1–2 field/konfirmasi; tidak bertumpuk; label aksesibilitas wajib; judul jelas, footer primer+sekunder (destruktif terpisah).
- Radius 32, permukaan elevated, scrim; di mobile menjadi bottom sheet dengan grabber.
- Fokus terperangkap di dalam, Esc menutup (kecuali proses kritis), fokus kembali ke pemicu.

### Settings

- Terkelompok: Tampilan (tema, kepadatan), Token (editor, preset, ekspor/impor), Akses (siapa boleh mengubah), Tentang (versi, changelog).
- Perubahan token menampilkan pratinjau langsung + status tersimpan/gagal + urungkan.
- Pengaturan berbahaya (reset token, hapus) memakai modal konfirmasi destruktif.

### Empty state

- Ikon Phosphor duotone besar atau ilustrasi sederhana, judul singkat, penjelasan satu kalimat, satu aksi pemulihan (mis. "Bersihkan saringan", "Buat komponen pertama").
- Varian ukuran: di dalam kartu/tabel, panel, dan halaman penuh.
- Empty state hasil pencarian berbeda dari empty state data kosong; keduanya tidak pernah berupa ruang kosong tanpa kata.

### Tabel

- Untuk data padat: header lengket, urut/saring/cari, pagination atau virtualisasi, kolom angka rata kanan tabular, baris hover lembut, status berupa badge pill + teks.
- Di mobile: tabel berubah menjadi daftar kartu atau gulir horizontal dengan kolom pertama lengket; jangan memampatkan sampai tak terbaca.
- PropertyList kunci-nilai untuk detail satu entitas, bukan tabel penuh.

### Permukaan light/dark

- Light: latar terang netral, kartu putih/permukaan langkah pertama, teks gelap, primary #2341C4 untuk aksi, accent #F0FFFA sebagai tint permukaan lembut.
- Dark: latar gelap tidak hitam pekat mutlak, lapisan makin terang per tingkat, foreground lebih terang, primary disesuaikan agar tetap lolos kontras di latar gelap (varian terang dari #2341C4 perlu dihitung dan diuji, bukan ditebak).
- Modal/menu/sheet memakai permukaan elevated di kedua tema; panel pratinjau boleh inline-theming berlawanan untuk menunjukkan kedua tema berdampingan.
- Logo: varian light/dark dari crop viewBox `LINTANG.svg` (lihat AUDIT.md bagian 3), tidak digambar ulang.

## 4. Apa saja yang harus ada dalam design system — dipetakan ke rencana LINTA[\\]G 2.0

| Area | Harus ada (hasil riset) | Pemetaan LINTA[\\]G 2.0 |
| --- | --- | --- |
| Prinsip | Prinsip tertulis yang bisa memutuskan sengketa desain | ROUND/soft geometry, gerak menjelaskan (panah sebelum bergerak), aksen langka, chrome mundur |
| Token primitif | Palet, skala ruang, radius, tipe, gerak, bayangan | Tangga primary dari #2341C4, accent #F0FFFA, neutral; radius 12/16/24/32/pill; Montserrat; spacing kelipatan 4 |
| Token semantik | Peran: background, surface/layer, field, border, text, link, icon, status, focus, skeleton; pasangan light/dark | Nama stabil lintas tema; komponen hanya merujuk semantik |
| Token komponen | Hanya bila menyimpang dari semantik | Mis. button-primary, card-surface; dijaga tetap sedikit |
| Format & build token | Sumber token satu, keluaran CSS/JSON hasil build, ekspor | Editor token hidup + ekspor CSS/JSON; pertimbangkan format DTCG `$value/$type` |
| Fondasi | Warna, tipografi, ikon, ruang/grid, radius/bentuk, elevasi, gerak, logo | Halaman fondasi per topik dengan contoh hidup dan aturan |
| Ikon | Satu library, aturan ukuran/weight/state, katalog | Phosphor, weight per peran, `optimizePackageImports`, jalur SSR |
| Komponen inti | Button, input, select, checkbox, radio, switch, slider, card, badge, avatar, tabs, accordion, tooltip, toast, modal, drawer/sheet, menu, pagination, table, empty state, skeleton, alert/banner | Dibangun nyata satu-satu dengan state lengkap, bukan daftar nama |
| Pola | Navigasi, dashboard, settings, formulir, pencarian/saringan, konfirmasi destruktif, onboarding/education | Papan referensi bagian 3 sebagai acuan |
| Dokumentasi komponen | Pratinjau hidup, playground kontrol, props, contoh kode, do/don't, aksesibilitas, status kematangan | Pola Storybook Autodocs, di aplikasi sendiri atau Storybook |
| Aksesibilitas | WCAG AA, fokus terlihat, target 44px, keyboard penuh, reduced-motion, kontras teruji light/dark, tidak hanya warna | Gerbang kontras token + checklist per komponen |
| Responsive | Breakpoint bertahap, perilaku mobile per pola (sheet, tab, kartu) | Uji 320px sampai desktop lebar |
| Tema | Light/dark/sistem, inline theming untuk pratinjau | Token semantik berpasangan, toggle tanpa kedip |
| Governance | Versi semantik, changelog, deprecation dengan pengganti, proses kontribusi/persetujuan, status komponen | Versi design system dicatat; ganti nama token = breaking |
| Kualitas | Uji visual, uji interaksi, uji aksesibilitas otomatis + manual, lint aturan (hex lepas, ikon campuran) | Checklist rilis per komponen |
| Keamanan data | Endpoint tulis berotorisasi, validasi, status simpan yang jujur | Perbaikan temuan F1/F2 di AUDIT.md |

## 5. Belum terverifikasi

- Feed dan interaksi Pinterest yang sebenarnya (di balik login; hanya Gestalt + Help Center resmi yang terbaca).
- Katalog visual phosphoricons.com (fetch tanpa teks terekstrak) dan jumlah ikon persis pada versi yang akan dipasang.
- Detail token Geist dan sistem internal Stripe (tidak diterbitkan publik; angka berasal dari analisis pihak ketiga).
- Varian dark dari primary #2341C4 yang lolos kontras — perlu dihitung dan diuji saat pembangunan, bukan ditebak di dokumen ini.

## 6. Riset Pinterest langsung — dashboard landing (26 Desember 2026 malam, versi 2.2.0)

Tiga pencarian dibuka langsung di id.pinterest.com lewat browser task: "dashboard ui design rounded cards", "saas dashboard landing page", dan "design system landing page ui". Pin benar-benar terlihat, grid penuh dan bisa scroll, tanpa dinding/modal login. Catatan jujur: profil browser ternyata sudah punya sesi Pinterest login yang sudah ada sebelumnya (avatar/board/notifikasi tampil), jadi ini tidak membuktikan halaman yang sama bisa diakses tanpa login. Tidak ada kredensial yang dimasukkan dan tidak ada pin yang disimpan, disukai, atau diubah. Pencarian teks terpisah juga membuka halaman ide Pinterest "Dashboard design" (https://www.pinterest.com/ideas/dashboard-design/927396702897/); yang terbaca di sana hanya teks kategori terkait dari crawl lama, jadi pola visual di bawah berasal dari grid pin yang terlihat langsung, bukan dari halaman teks itu.

### Pola yang diadaptasi (prinsip saja)

- Shell dashboard: icon rail ramping dengan item aktif filled rounded, atau sidebar berlabel dengan micro-label section dan pill aktif; topbar minimal berisi sapaan/judul, search pill, icon button lingkaran, CTA pill primer, avatar lingkaran; pemisahan dari canvas tinted di belakang kartu putih, bukan divider keras.
- Hierarki kartu bento asimetris: baris KPI 3–4 kartu kecil, satu kartu chart lebar sekitar 2/3, rail kanan sempit. Anatomi KPI: label kecil muted, angka besar bold tabular, chip delta pastel pill, ikon dalam tile tinted rounded. Hierarki dari ukuran dan posisi, bukan warna; satu kartu hero beraksen, sisanya putih.
- Radius bersarang: shell terbesar, kartu 16–24px, elemen dalam 12–16px, chip/tombol/avatar full round; radius dalam selalu lebih kecil dari wadahnya. Shadow sangat lembut atau border hairline + beda tint canvas vs kartu. Chart mengikuti geometri yang sama: bar ujung full round.
- Tipografi sans geometris/humanis, heading bold rapat, micro-label uppercase letter-spacing, kepadatan "airy but full": padding kartu lega, gutter 16–24px, whitespace di antara grup.
- Warna: satu aksen jenuh + tint pastelnya dipakai ulang untuk icon tile, chip, dan seri chart; warna jenuh hanya untuk aksi primer, kartu hero, dan data kunci.
- Tabel sebagai baris kartu: avatar+nama kiri, status pill pastel, angka rata kanan, divider hairline, hover tint lembut.
- Landing yang memamerkan banyak elemen tanpa penuh: hero dengan badge pill, headline besar, CTA pill berpasangan; chip KPI melayang hanya di tepi visual hero, tidak menutupi headline; di bawahnya bento feature dengan radius/padding sama dan alignment ketat.
- Pin spesimen design system: swatch warna sebagai tile rounded, spesimen "Aa", baris varian button/input/chip/toggle dikelompokkan per keluarga di panel tinted, satu panel per keluarga. Pola terakhir ini persis dipakai untuk bagian "Review seluruh elemen" di dashboard landing 2.2.0.

### Yang tidak disalin

Glassmorphism di atas foto/gradient ramai (kontras runtuh), kepadatan showcase dengan tipe mungil sekitar 10px, rainbow pastel di semua kartu, neon-on-black untuk layar padat data, dashboard miring 3D sebagai satu-satunya bukti produk, radius maksimum di mana-mana, batas hanya shadow tanpa hairline/tint, chart tanpa label/satuan, metrik atau avatar palsu, dan kombinasi palet+layout pin tertentu (identitas brand/template).

## 7. Desain notifikasi (26 Desember 2026, versi 2.3.0)

Permintaan Muhammad: "kamu pelajari notif yang bagus design nya". Riset dilakukan sebelum membangun; yang diambil adalah prinsipnya, bukan identitas/aset/copy brand mana pun.

### 7.1 Pinterest (browser task terpisah)

Dua pencarian di `id.pinterest.com`: **"notification ui design dashboard"** dan **"toast notification ui design"**. Pin terlihat penuh. Catatan akses: sesi browser sudah login sebelumnya (bukan bukti akses tanpa login), dan tidak ada pin yang disimpan/diubah. **Empty state sejati tidak terlihat jelas di pin**, jadi pola empty state di bawah tidak diklaim berasal dari sesi ini. Muhammad juga membuka sendiri pin berjudul "Stress-testing new toasts" (https://id.pinterest.com/pin/1033646551998945510/); isinya tidak terverifikasi oleh kami dan tidak disalin — judulnya hanya sinyal bahwa toast sedang diperhatikan, sehingga toast dibuat kuat dan terdokumentasi baik.

Pola berulang yang teramati:

- **Bell + panel dominan**: lonceng sering dalam tombol lingkaran/pill; panel melayang 360–420px, radius 16–24px, shadow lembut difus, scroll internal, header sticky berisi judul + jumlah belum dibaca + "Mark all as read", footer "View All".
- **Badge & unread**: badge angka kecil tumpang tindih kanan atas lonceng; belum dibaca = titik berwarna di tepi baris + latar baris sedikit tinted + judul lebih bold; terbaca kehilangan titik/tint. Sebagian memakai chip pill hitungan per grup ("2 new").
- **Pengelompokan**: waktu (Today/Yesterday/Earlier, waktu relatif) dan/atau jenis (Mentions/Comments/System); pola kuat melipat item prioritas rendah jadi satu baris grup ("3 system updates").
- **Anatomi baris**: avatar bulat atau chip ikon pastel bulat (lingkaran tinted + glyph jenuh) di kiri; judul/aktor bold, body muted terpotong ±2 baris, timestamp kecil muted; thumbnail opsional kanan; divider hairline atau whitespace, bukan baris terkotak.
- **Aksi cepat**: tombol inline hanya bila aksi dibutuhkan (Accept/Decline, Reply); selain itu hover/overflow (mark read, archive, delete, snooze); aksi massal di header; destruktif hampir tidak pernah inline.
- **Toast/snackbar**: kartu melayang bertumpuk (kanan bawah/atas desktop, pill hampir full-width mobile), ikon-dalam-lingkaran, judul bold + body 1–2 baris, tutup ×, satu aksi teks (Undo/View/Retry); dua sistem warna (kartu putih + chip berwarna, atau kartu pastel tinted penuh); sebagian ada progress bar auto-dismiss.
- **Banner**: strip tinted full-width, ikon + pesan satu baris + dismiss. Taksonomi dari pin perbandingan: Toast = sementara di pojok, Snackbar = sementara di bawah dengan aksi, Banner = persisten wajib dismiss.
- **Mobile**: kartu rounded bertumpuk; versi in-app jadi bottom sheet/list full-screen dengan baris sentuh besar.
- **Hierarki & status**: judul semibold ±14–15px, body muted ±13px, waktu ±11–12px; hijau sukses, merah/pink error, amber peringatan, biru info, ungu mention/system; radius generous, shadow lembut, border hairline/tidak ada.

### 7.2 Sumber resmi dan prinsip UX (riset web sendiri)

| Sumber | URL | Tingkat akses | Prinsip yang diambil |
|---|---|---|---|
| Apple HIG — Notifications | https://appguidelines.com/human-interface-guidelines/version/37/notifications/ | Teks cerminan HIG lewat hasil pencarian, bukan halaman resmi langsung | Ringkas dan informatif; jangan kirim notifikasi berulang untuk hal sama; beri aksi sederhana; error yang butuh perhatian memakai alert, bukan notifikasi; saat app di foreground tampilkan tanpa mengganggu (badge/sisipan halus); hindari konten sensitif; judul pendek + body kalimat lengkap singkat |
| Material Design 3 — Snackbar accessibility | https://m3.material.io/components/snackbar/accessibility | Dokumentasi resmi | Umumkan tanpa mengganggu dan tanpa memindahkan fokus; toast beraksi jangan hilang cepat; tanpa aksi 4–10 detik lazim; di web, info penting jangan hanya di snackbar yang hilang sendiri — sediakan inline/persisten; Esc menutup saat fokus; live region polite sebagai bawaan |
| GitHub Docs — Notifications inbox | https://docs.github.com/en/enterprise-server@3.12/account-and-profile/managing-subscriptions-and-notifications-on-github/viewing-and-triaging-notifications/managing-notifications-from-your-inbox | Dokumentasi resmi | Inbox persisten untuk triase; filter semua/belum dibaca; status triase dibedakan (read ≠ done); label alasan kenapa notifikasi diterima |
| Linear Docs — Inbox | https://linear.app/docs/inbox | Dokumentasi resmi | Tab prioritas memisahkan yang butuh perhatian; aksi snooze, mark read/unread, mark all read; triase keyboard-first |
| Notification center UX (sekunder) | https://justfigma.com/designing-a-notification-inbox-in-figma/ · https://dpopstudio.co/blog/how-to-design-a-notification-center · https://www.courier.com/blog/in-app-notification-center-design · https://www.saasui.design/blog/saas-notification-center-ux-patterns | Artikel sekunder | Inbox persisten vs toast sesaat; baris menjawab apa + kapan + penanda belum dibaca bukan warna saja + tujuan + aksi; header cukup judul + hitungan + satu aksi massal; kelompokkan waktu ATAU jenis, bukan keduanya di panel pendek; bedakan empty state dari "all caught up"; tandai semua dibaca eksplisit, bukan otomatis saat panel dibuka; badge menghitung belum dibaca, dibatasi (9+), hilang di nol; bundel/lipat event berisik agar pusat notifikasi bukan firehose |

### 7.3 Yang diadaptasi ke sistem ROUND ini

- **Roundness sebagai tanda tangan**: tombol lonceng lingkaran penuh, badge full round yang bermorph saat angka berubah, chip ikon pastel bulat 40px dengan glyph Phosphor fill jenuh, tab filter pill, tombol aksi pill, panel radius 2xl, toast radius xl dengan progress bar.
- **Model dua lapis + banner**: panel lonceng untuk riwayat persisten, toast hanya umpan balik seketika (maks 3, terbaru di atas, satu aksi seperti Urungkan), banner hanya kondisi persisten wajib-aksi. Error tetap bisa ditemukan di panel setelah toast hilang.
- **Unread tiga sinyal bersama**: titik + tint + judul bold, bukan warna saja; label jenis notifikasi ditulis teks untuk pembaca layar.
- **Grup waktu dulu** (Hari ini / Kemarin / Lebih lama) dengan hitungan per grup; filter Semua / Belum dibaca sebagai pill; waktu relatif ("12 menit lalu", "Kemarin").
- **Spesifikasi baris**: chip 40px, judul/body/waktu berjenjang, body terpotong 2 baris, titik belum-dibaca di kanan, aksi tandai/hapus muncul saat hover/fokus (selalu terlihat di layar sentuh), CTA inline hanya untuk item actionable.
- **Spesifikasi toast**: kartu putih/elevated, chip status bulat, judul + body, satu aksi, tutup, progress bar yang berhenti saat hover/fokus; durasi 5,2 detik (beraksi 10 detik, error 8 detik); aria-live polite, error assertive.
- **State yang kurang ditampilkan pin dilengkapi sendiri**: empty state tenang ("Semua sudah dibaca" vs "Tidak ada notifikasi"), bukan halaman kosong menyedihkan.

### 7.4 Yang sengaja tidak disalin

- Identitas, logo, palet persis, ilustrasi, dan copy pin/brand mana pun.
- Teks body mungil 10–11px dan abu kontras rendah di atas tint.
- Status hanya lewat warna; badge merah untuk hitungan non-urgent yang menciptakan urgensi palsu (badge memakai primary sistem, urgensi dibaca dari isi panel).
- Ikon delete/archive permanen di semua baris dan banyak tombol bersaing per baris.
- Panel bubble over-rounded radius raksasa pada baris padat, shadow berat, glassmorphism, gradient.
- Toast error yang hilang sendiri tanpa persistensi di panel lonceng.
