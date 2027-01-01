import React from 'react';
import {
  ArrowRight, BracketsCurly, CheckCircle, Code, Compass, Crosshair, Medal, PaintBrush,
  Palette, Rocket, SlidersHorizontal, Sparkle, Star, Wind, XCircle,
} from '@phosphor-icons/react';
import { Badge, Button, DualTheme, Guide } from './components';
import { BrandLogo, MorphWord, Parallax, Reveal, Scramble } from './motion';

/* Halaman khusus Filosofi Logo (2.4.0).
   Makna resmi dari Muhammad (2026-12-15): nama dibaca fonetik "LINTANG" =
   bintang, pemandu arah, standar tertinggi, titik fokus; [\\] adalah
   escape/syntax + kurung array yang menjembatani seni dan kode;
   array [ design, sistem, deploy ]. Aturan teks (2026-12-26): teks biasa
   ditulis LINTANG; elemen logo memakai artwork logo apa adanya. */

const CONCEPT = 'LINTA[\\\\]G'; // tampil: LINTA[\\]G (dua backslash)
const ESCAPE = '[\\\\]'; // tampil: [\\]

function MeaningDiagram({ kind }: { kind: 'arah' | 'standar' | 'fokus' }) {
  if (kind === 'arah') {
    return (
      <div className="philo-diagram" aria-hidden>
        <svg viewBox="0 0 220 110" className="philo-svg">
          <path d="M14 92 C 70 92, 84 40, 138 34" fill="none" stroke="var(--color-border-strong)"
            strokeWidth="2.5" strokeDasharray="1 9" strokeLinecap="round" />
          <circle cx="14" cy="92" r="5" fill="var(--color-foreground-muted)" />
          <circle cx="70" cy="72" r="4" fill="var(--color-foreground-muted)" />
          <circle cx="104" cy="46" r="4" fill="var(--color-foreground-muted)" />
        </svg>
        <span className="philo-diagram-star"><Star size={30} weight="fill" /></span>
        <span className="philo-diagram-caption">Banyak pilihan, satu arah yang jelas</span>
      </div>
    );
  }
  if (kind === 'standar') {
    return (
      <div className="philo-diagram" aria-hidden>
        <div className="philo-podium">
          <span style={{ height: 34 }} /><span style={{ height: 56 }} />
          <span className="top" style={{ height: 84 }}><Star size={26} weight="fill" /></span>
          <span style={{ height: 46 }} />
        </div>
        <span className="philo-diagram-caption">Titik acuan kualitas tertinggi</span>
      </div>
    );
  }
  return (
    <div className="philo-diagram" aria-hidden>
      <div className="philo-rings">
        <span className="ring r3" /><span className="ring r2" /><span className="ring r1" />
        <span className="philo-rings-star"><Star size={28} weight="fill" /></span>
      </div>
      <span className="philo-diagram-caption">Satu titik terang pengumpul perhatian</span>
    </div>
  );
}

const MEANINGS = [
  {
    kind: 'arah' as const, icon: <Compass size={24} weight="duotone" />, title: 'Pemandu arah',
    body: 'Bintang adalah penunjuk arah tertua: di tengah banyak pilihan, ia memberi arah yang jelas. LINTANG memandu keputusan desain dan kode agar tidak tersesat di tengah opsi yang tak berujung.',
  },
  {
    kind: 'standar' as const, icon: <Medal size={24} weight="duotone" />, title: 'Standar tertinggi',
    body: 'Lintang juga berarti titik tertinggi yang dicapai. Nama ini adalah janji kualitas: setiap token, komponen, dan animasi diukur terhadap standar tertinggi, bukan sekadar "cukup bagus".',
  },
  {
    kind: 'fokus' as const, icon: <Crosshair size={24} weight="duotone" />, title: 'Titik fokus',
    body: 'Satu titik terang di langit mengumpulkan seluruh perhatian. Begitu pula antarmukanya: satu aksi utama yang jelas, hierarki yang tegas, tidak ada elemen yang berebut sorotan.',
  },
];

const ARRAY_ITEMS = [
  {
    index: 'index[0]', name: 'design', sub: 'Soft Pastel', icon: <Palette size={26} weight="duotone" />,
    body: 'UI yang lembut, ramah, dan emosional. Warna pastel dan geometri bulat membuat antarmuka terasa manusiawi sejak pandangan pertama.',
    target: 'colors', targetLabel: 'Lihat token warna',
  },
  {
    index: 'index[1]', name: 'sistem', sub: 'Tactile Precision', icon: <SlidersHorizontal size={26} weight="duotone" />,
    body: 'Token dan komponen yang terukur dengan umpan balik nyata saat ditekan, digeser, dan dibuka. Konsisten saat diskalakan dari satu tombol sampai satu produk.',
    target: 'buttons', targetLabel: 'Lihat komponen',
  },
  {
    index: 'index[2]', name: 'deploy', sub: 'Adaptive Motion', icon: <Rocket size={26} weight="duotone" />,
    body: 'Motion yang hidup dan adaptif, siap rilis ke produksi tanpa gesekan. Animasi menjelaskan perubahan, bukan menghias tanpa tujuan.',
    target: 'motion', targetLabel: 'Lihat motion',
  },
];

function DoDontTile({ ok, title, className, note }: { ok: boolean; title: string; className?: string; note: string }) {
  return (
    <article className={`philo-dd ${ok ? 'ok' : 'bad'}`}>
      <header>
        <Badge tone={ok ? 'success' : 'error'}>
          {ok ? <CheckCircle size={15} weight="fill" aria-hidden /> : <XCircle size={15} weight="fill" aria-hidden />}
          {ok ? 'Benar' : 'Salah'}
        </Badge>
        <strong>{title}</strong>
      </header>
      <div className="philo-dd-stage">
        <BrandLogo className={className} label={ok ? 'Contoh logo yang benar' : `Contoh logo yang salah: ${title}`} />
      </div>
      <p className="small">{note}</p>
    </article>
  );
}

export function LogoPhilosophy({ nav }: { nav: (id: string) => void }) {
  return (
    <div className="philosophy" data-testid="filosofi-page">
      {/* ---------- PEMBUKA ---------- */}
      <section className="philo-hero" aria-label="Filosofi logo LINTANG">
        <Parallax speed={0.14} className="philo-glyph-wrap"><span className="philo-glyph" aria-hidden>{ESCAPE}</span></Parallax>
        <Parallax speed={-0.08} className="philo-glyph-wrap two"><span className="philo-glyph two" aria-hidden><Star size={120} weight="fill" /></span></Parallax>
        <div className="philo-hero-text">
          <Badge tone="accent"><Sparkle size={14} weight="fill" aria-hidden /> Filosofi Logo</Badge>
          <p className="overline" style={{ marginTop: 18 }}>
            <Scramble text="Mengapa mengambil nama LINTANG?" speed={8} />
          </p>
          <h1>Mengapa namanya LINTANG?</h1>
          <p className="lead">
            Karena lintang adalah bintang: <MorphWord words={['pemandu arah.', 'standar tertinggi.', 'titik fokus.']} className="morph-word" />
          </p>
          <p>
            Nama ini dibaca fonetik <strong>LINTANG</strong> — bintang yang memandu arah, menandai
            standar tertinggi, dan menjadi satu titik fokus. Di dalam konsep namanya tersimpan kurung
            array <code>{ESCAPE}</code>: escape dan syntax pemrograman yang menjembatani estetika
            visual dengan presisi rekayasa, antara desainer dan developer.
          </p>
          <div className="row" style={{ marginTop: 20 }}>
            <Button icon={<ArrowRight size={18} weight="bold" />} onClick={() => nav('brand')}>Brand Identity</Button>
            <Button variant="outline" onClick={() => nav('foundations')}>Review Semua</Button>
          </div>
        </div>
        <div className="philo-hero-logo">
          <BrandLogo className="big" label="Logo LINTANG" />
          <span className="philo-hero-chip"><Star size={15} weight="fill" aria-hidden /> Artwork logo apa adanya</span>
        </div>
      </section>

      <DualTheme label="Logo resmi LINTANG">
        <BrandLogo style={{ width: 'min(340px, 100%)' }} label="Logo LINTANG" />
        <p className="small" style={{ marginTop: 12 }}>
          Berkas logo pemilik (LINTANF.svg) dipakai apa adanya dan disusun horizontal.
          Varian light/dark hanya crop viewBox per varian; bentuk tidak digambar ulang dan tidak diubah.
        </p>
      </DualTheme>

      {/* ---------- MENGAPA LINTANG ---------- */}
      <Reveal>
        <p className="overline" style={{ marginTop: 36 }}>Mengapa LINTANG</p>
        <h2 style={{ marginTop: 0 }}>Tiga makna satu bintang</h2>
        <p className="lead">Satu kata, tiga janji. Ketiganya menjadi cara sistem ini mengambil keputusan setiap hari.</p>
      </Reveal>
      <div className="grid grid-3">
        {MEANINGS.map((m, i) => (
          <Reveal key={m.title} delay={i * 90}>
            <article className="card philo-meaning">
              <MeaningDiagram kind={m.kind} />
              <div className="philo-meaning-head">
                <span className="icon-tile" aria-hidden>{m.icon}</span>
                <h3>{m.title}</h3>
              </div>
              <p>{m.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* ---------- ANATOMI ---------- */}
      <Reveal>
        <p className="overline" style={{ marginTop: 40 }}>Anatomi nama &amp; logo</p>
        <h2 style={{ marginTop: 0 }}>Bedah konsepnya: {CONCEPT}</h2>
        <p className="lead">
          Konsep asal nama ini adalah {CONCEPT}: dua backslash di dalam kurung siku. Bunyinya tetap
          LINTANG, tetapi tulisannya menyimpan kode di dalam nama.
        </p>
      </Reveal>

      <div className="philo-anatomy" role="img"
        aria-label={`Anatomi konsep nama ${CONCEPT}: LINTA, lalu kurung array berisi dua backslash, lalu G`}>
        <div className="philo-part">
          <span className="philo-part-glyph">LINTA</span>
          <span className="philo-part-label"><PaintBrush size={16} weight="duotone" aria-hidden /> Sisi seni — nama bintang, rasa, estetika</span>
        </div>
        <span className="philo-part-plus" aria-hidden>+</span>
        <div className="philo-part core">
          <span className="philo-part-glyph">{ESCAPE}</span>
          <span className="philo-part-label"><BracketsCurly size={16} weight="duotone" aria-hidden /> Escape &amp; kurung array — syntax pemrograman</span>
        </div>
        <span className="philo-part-plus" aria-hidden>+</span>
        <div className="philo-part">
          <span className="philo-part-glyph">G</span>
          <span className="philo-part-label"><Code size={16} weight="duotone" aria-hidden /> Penutup — jembatan desainer ↔ developer</span>
        </div>
      </div>
      <p>
        Kurung siku adalah kurung <em>array</em>: wadah berisi elemen-elemen yang terindeks dan terurut.
        Dua backslash di dalamnya adalah <em>escape</em> — tanda bahwa yang di dalam kurung adalah kode,
        bukan teks biasa. Gabungannya adalah jembatan: estetika visual (seni dan design) di satu sisi,
        presisi rekayasa (kode) di sisi lain, dan LINTANG berdiri tepat di tengahnya agar desainer dan
        developer berbicara dalam satu bahasa yang sama.
      </p>

      <div className="grid grid-2">
        <article className="card">
          <h3 style={{ marginTop: 0 }}>Teks biasa vs logo</h3>
          <ul>
            <li>Di teks biasa, nama ditulis <strong>LINTANG</strong> — judul, paragraf, label, dan percakapan.</li>
            <li>Di elemen logo, artwork logo tampil <strong>apa adanya</strong> dan tidak diubah bentuknya.</li>
            <li>Konsep {CONCEPT} adalah asal-usul dan filosofinya; ia dijelaskan di halaman ini, bukan dipaksakan ke setiap kalimat.</li>
          </ul>
        </article>
        <article className="card">
          <h3 style={{ marginTop: 0 }}>Susunan &amp; varian</h3>
          <ul>
            <li>Susunan utama <strong>horizontal</strong>, dibaca kiri ke kanan.</li>
            <li>Varian light untuk permukaan terang, varian dark untuk permukaan gelap — pilih yang kontrasnya lulus.</li>
            <li>Di ruang sempit seperti sidebar ciut, logo boleh tampil vertikal apa adanya sesuai berkas aslinya.</li>
          </ul>
        </article>
      </div>

      {/* Ruang aman + ukuran minimum */}
      <h3>Ruang aman &amp; ukuran minimum</h3>
      <div className="philo-clearspace" role="img"
        aria-label="Diagram ruang aman logo: jarak kosong minimal setinggi huruf L di semua sisi logo">
        <span className="philo-clear-label top">Ruang aman ≥ tinggi huruf L</span>
        <span className="philo-clear-label bottom">Tidak ada teks, ikon, atau tepi yang masuk ke area ini</span>
        <div className="philo-clear-inner">
          <BrandLogo label="Logo LINTANG dengan ruang aman" />
        </div>
      </div>
      <div className="philo-sizes">
        {[176, 128, 96].map((w) => (
          <figure key={w} className="philo-size">
            <BrandLogo style={{ width: w }} label={`Logo LINTANG lebar ${w} piksel`} />
            <figcaption className="small">
              {w}px{w === 96 ? <> · <Badge tone="warning">minimum digital</Badge></> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="small">
        Panduan sistem ini: di layar, jangan tampilkan logo lebih kecil dari 96px lebar agar hurufnya
        tetap terbaca; di bawah itu gunakan teks LINTANG saja.
      </p>

      {/* Do & Don't */}
      <h3>Do &amp; Don’t logo</h3>
      <p className="small" style={{ marginBottom: 14 }}>
        Contoh salah di bawah dibuat dari salinan tampilan untuk edukasi — berkas logo aslinya tidak pernah diubah.
      </p>
      <div className="grid grid-2">
        <DoDontTile ok title="Pakai apa adanya" note="Proporsi, warna, dan susunan horizontal sesuai berkas asli, di atas permukaan yang kontras." />
        <DoDontTile ok={false} title="Jangan regangkan" className="philo-wrong-stretch" note="Meregangkan atau memampatkan logo merusak proporsi hurufnya. Skalakan selalu sebanding." />
        <DoDontTile ok={false} title="Jangan ganti warna sembarangan" className="philo-wrong-color" note="Warna logo mengikuti varian light/dark resmi, bukan warna acak mengikuti selera sesaat." />
        <DoDontTile ok={false} title="Jangan tambah efek / gambar ulang" className="philo-wrong-effect" note="Tanpa bayangan, glow, kemiringan, atau menggambar ulang hurufnya. Logo adalah artwork final." />
      </div>

      {/* ---------- ARRAY ---------- */}
      <Reveal>
        <p className="overline" style={{ marginTop: 40 }}>Array-nya</p>
        <h2 style={{ marginTop: 0 }}>[ design, sistem, deploy ]</h2>
        <p className="lead">
          Kurung array pada nama bukan hiasan: isinya tiga elemen terindeks yang merangkum seluruh
          perjalanan produk, dari sketsa sampai rilis.
        </p>
      </Reveal>
      <div className="grid grid-3">
        {ARRAY_ITEMS.map((a, i) => (
          <Reveal key={a.index} delay={i * 90}>
            <article className="card philo-array">
              <div className="philo-array-head">
                <span className="icon-tile" aria-hidden>{a.icon}</span>
                <code className="philo-index">{a.index}</code>
              </div>
              <h3>{a.name} <span className="philo-array-sub">· {a.sub}</span></h3>
              <p>{a.body}</p>
              <Button variant="ghost" size="sm" icon={<ArrowRight size={16} weight="bold" />}
                onClick={() => nav(a.target)} aria-label={`${a.targetLabel} (${a.name})`}>{a.targetLabel}</Button>
            </article>
          </Reveal>
        ))}
      </div>

      {/* ---------- POSITIONING ---------- */}
      <Reveal>
        <section className="philo-positioning" aria-label="Positioning LINTANG">
          <span className="philo-positioning-star" aria-hidden><Star size={34} weight="fill" /></span>
          <p className="philo-positioning-text">
            Satu array terpadu. Tanpa terjemahan ulang.
            <span>Dari sketsa pastel hingga produksi.</span>
          </p>
          <p className="small philo-positioning-note">
            Design, sistem, dan deploy berada dalam satu array yang sama — tidak ada yang diterjemahkan
            ulang di tengah jalan, tidak ada yang hilang antara sketsa dan rilis.
          </p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 20 }}>
            <Button size="lg" icon={<ArrowRight size={19} weight="bold" />} onClick={() => nav('foundations')}
              data-testid="filosofi-review-semua">Review Semua</Button>
            <Button size="lg" variant="outline" onClick={() => nav('brand')}>Buka Brand Identity</Button>
            <Button size="lg" variant="ghost" onClick={() => nav('about')} data-testid="filosofi-ke-about">About pembuatnya</Button>
          </div>
        </section>
      </Reveal>

      <Guide
        use="Pakai halaman ini untuk menjelaskan nama dan logo ke anggota tim atau klien: mulai dari bintang, lalu array, lalu aturan teks LINTANG dan logo apa adanya."
        a11y="Logo selalu punya label aria; makna tidak disampaikan hanya lewat warna (ikon, teks, dan label Benar/Salah); reduced-motion menampilkan keadaan akhir tanpa scramble dan parallax."
        responsive="Diagram anatomi dan kartu makna menumpuk vertikal di layar kecil; logo menyusut sebanding dan tidak pernah menimbulkan overflow horizontal."
      />
      <p className="small" style={{ marginTop: 16 }}>
        <Wind size={15} aria-hidden /> Motion di halaman ini memakai bahasa sistem yang sama: hyper-frame,
        morph, parallax glyph, dan reveal — semuanya berhenti di keadaan akhir saat reduced-motion aktif.
      </p>
    </div>
  );
}
