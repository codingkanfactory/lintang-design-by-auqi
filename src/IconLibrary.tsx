import React, { useMemo, useState } from 'react';
import * as Phosphor from '@phosphor-icons/react';
import { MagnifyingGlass, Question } from '@phosphor-icons/react';
import { buildCatalog, groupOf, GROUP_NAMES } from './iconFilter.js';
import { Button, CopyButton, Field, Pagination, Segmented, Select, Slider, TextInput, useToast, copyText } from './components';

type Weight = 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone';
const WEIGHTS: Weight[] = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'];
const PAGE = 120;

const { catalog, totalExports, aliasExports, deprecatedAliases } = buildCatalog(Phosphor as unknown as Record<string, unknown>);
const enriched = catalog.map((e) => ({ ...e, group: groupOf(e.name) }));

export function IconGlyph({ name, size = 28, weight = 'regular' }: { name: string; size?: number; weight?: Weight }) {
  const Cmp = (Phosphor as unknown as Record<string, React.ComponentType<{ size?: number; weight?: Weight }>>)[name];
  if (!Cmp) return <Question size={size} weight={weight} aria-label={`Ikon ${name} tidak ditemukan`} />;
  return <Cmp size={size} weight={weight} />;
}

export default function IconLibrary() {
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('Semua');
  const [weight, setWeight] = useState<Weight>('regular');
  const [size, setSize] = useState(32);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState('House');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enriched.filter((e) =>
      (group === 'Semua' || e.group === group) &&
      (!q || e.name.toLowerCase().includes(q) || e.aliases.some((a) => a.toLowerCase().includes(q))));
  }, [query, group]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE, safePage * PAGE);
  const sel = enriched.find((e) => e.name === selected);
  const importLine = `import { ${selected} } from "@phosphor-icons/react";`;
  const usageLine = `<${selected} size={${size}} weight="${weight}" />`;

  return (
    <div>
      <div className="grid grid-3" style={{ margin: '18px 0' }}>
        <div className="card"><p className="demo-label">Ikon kanonis terdokumentasi</p><div className="stat-value">{catalog.length.toLocaleString('id-ID')}</div><p className="small">Semua ikon dari paket terpasang, dienumerasi otomatis dari ekspor paket.</p></div>
        <div className="card"><p className="demo-label">Total ekspor paket</p><div className="stat-value">{totalExports.toLocaleString('id-ID')}</div><p className="small">Termasuk {aliasExports.toLocaleString('id-ID')} alias akhiran Icon, {deprecatedAliases.length} alias lama, dan 3 ekspor non-ikon.</p></div>
        <div className="card"><p className="demo-label">Hasil filter saat ini</p><div className="stat-value">{filtered.length.toLocaleString('id-ID')}</div><p className="small">Dirender {PAGE} per halaman agar katalog tetap ringan.</p></div>
      </div>
      <p className="small">Catatan jujur: paket <code>@phosphor-icons/react</code> tidak mengekspor metadata kategori, jadi filter kelompok di bawah dibuat dari pola nama ikon (mis. akhiran <code>Logo</code>, awalan <code>File</code>/<code>Folder</code>), bukan kategori resmi Phosphor. Alias akhiran <code>Icon</code> dan alias lama ditampilkan pada detail ikon dan ikut tercari.</p>

      <div className="demo">
        <div className="grid grid-2">
          <Field label="Cari ikon" htmlFor="icon-search">
            <TextInput id="icon-search" icon={<MagnifyingGlass size={19} />} placeholder="mis. house, arrow, file, logo…"
              value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </Field>
          <Field label="Kelompok nama" htmlFor="icon-group">
            <Select id="icon-group" value={group} onChange={(e) => { setGroup(e.target.value); setPage(1); }}>
              <option>Semua</option>
              {GROUP_NAMES.map((g) => <option key={g}>{g}</option>)}
            </Select>
          </Field>
        </div>
        <div className="row" style={{ marginTop: 16, justifyContent: 'space-between' }}>
          <div>
            <p className="demo-label" style={{ marginBottom: 8 }}>Weight</p>
            <Segmented label="Weight ikon" value={weight} onChange={setWeight}
              options={WEIGHTS.map((w) => ({ id: w, label: w }))} />
          </div>
          <div style={{ minWidth: 220, flex: '0 1 280px' }}>
            <p className="demo-label" style={{ marginBottom: 2 }}>Ukuran preview: {size}px</p>
            <Slider label="Ukuran ikon" value={size} min={16} max={64} onChange={setSize} />
          </div>
        </div>
      </div>

      {sel ? (
        <div className="card" aria-live="polite">
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'flex-end', flexWrap: 'wrap' }}>
              {WEIGHTS.map((w) => (
                <figure key={w} style={{ margin: 0, textAlign: 'center' }}>
                  <IconGlyph name={sel.name} size={size} weight={w} />
                  <figcaption className="small">{w}</figcaption>
                </figure>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <h3 style={{ margin: '0 0 4px' }}>{sel.name}</h3>
              <p className="small">Kelompok: {sel.group}{sel.aliases.length ? ` · Alias: ${sel.aliases.join(', ')}` : ''}</p>
              <div className="row">
                <CopyButton text={importLine} label="Salin import" />
                <CopyButton text={sel.name} label="Salin nama" />
                <CopyButton text={usageLine} label="Salin JSX" />
              </div>
              <pre style={{ fontFamily: 'var(--font-code)', fontSize: 'var(--text-code)', overflowX: 'auto', background: 'var(--color-surface-muted)', padding: '12px 14px', borderRadius: 'var(--radius-md)' }}>{importLine}{'\n'}{usageLine}</pre>
            </div>
          </div>
        </div>
      ) : null}

      <div style={{ marginTop: 20 }}>
        {pageItems.length === 0 ? (
          <div className="empty-state"><Question size={44} /><h3>Tidak ada ikon yang cocok</h3><p>Coba kata kunci lain atau reset filter kelompok.</p>
            <Button variant="secondary" onClick={() => { setQuery(''); setGroup('Semua'); setPage(1); }}>Reset filter</Button></div>
        ) : (
          <div className="icon-grid" role="list" aria-label="Katalog ikon Phosphor">
            {pageItems.map((e) => (
              <button key={e.name} role="listitem" className={`icon-cell${selected === e.name ? ' selected' : ''}`}
                aria-pressed={selected === e.name} title={`${e.name} — klik untuk detail, klik dua kali untuk salin import`}
                onClick={() => setSelected(e.name)}
                onDoubleClick={async () => { const ok = await copyText(`import { ${e.name} } from "@phosphor-icons/react";`); toast(ok ? { kind: 'success', title: `Import ${e.name} tersalin` } : { kind: 'error', title: 'Gagal menyalin' }); }}>
                <IconGlyph name={e.name} size={size} weight={weight} />
                <span>{e.name}</span>
              </button>
            ))}
          </div>
        )}
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
          <p className="small">Halaman {safePage} dari {totalPages} · menampilkan {pageItems.length} dari {filtered.length.toLocaleString('id-ID')} ikon</p>
          <Pagination page={safePage} total={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}
