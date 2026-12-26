// Membandingkan ekspor @phosphor-icons/react terpasang dengan katalog aplikasi.
// Katalog aplikasi dan skrip ini memakai sumber yang sama: src/iconFilter.js.
import * as Phosphor from '@phosphor-icons/react';
import { buildCatalog, NON_ICON_EXPORTS } from '../src/iconFilter.js';

const { catalog, totalExports, aliasExports, deprecatedAliases } = buildCatalog(Phosphor);
const names = Object.keys(Phosphor);
const documented = new Set(catalog.map((e) => e.name));
const aliasNames = new Set(catalog.flatMap((e) => e.aliases));

// Ikon kanonis yang tersedia di paket tetapi tidak terdokumentasi
const availableCanonical = names.filter((n) => !NON_ICON_EXPORTS.includes(n) && !n.endsWith('Icon'));
const missing = availableCanonical.filter((n) => !documented.has(n));
// Duplikat nama di katalog
const seen = new Set(); const duplicates = [];
for (const e of catalog) { if (seen.has(e.name)) duplicates.push(e.name); seen.add(e.name); }
// Nama invalid (bukan PascalCase) atau komponen tidak bisa dirender
const invalid = catalog.filter((e) => !/^[A-Z][A-Za-z0-9]*$/.test(e.name) || typeof Phosphor[e.name] !== 'object').map((e) => e.name);
// Ekspor yang tidak terjelaskan oleh katalog/alias/non-ikon
const unexplained = names.filter((n) => !documented.has(n) && !aliasNames.has(n) && !NON_ICON_EXPORTS.includes(n));

console.log('=== Inventaris ikon Phosphor ===');
console.log(`Total ekspor paket           : ${totalExports}`);
console.log(`Ekspor non-ikon              : ${NON_ICON_EXPORTS.length} (${NON_ICON_EXPORTS.join(', ')})`);
console.log(`Alias akhiran Icon           : ${aliasExports} (objek sama dengan ikon kanonisnya)`);
console.log(`Alias lama terdepresiasi     : ${deprecatedAliases.length} (${deprecatedAliases.join(', ')})`);
console.log(`Ikon kanonis tersedia        : ${availableCanonical.length}`);
console.log(`Ikon terdokumentasi (katalog): ${catalog.length}`);
console.log(`Hilang                       : ${missing.length}${missing.length ? ' -> ' + missing.join(', ') : ''}`);
console.log(`Duplikat                     : ${duplicates.length}${duplicates.length ? ' -> ' + duplicates.join(', ') : ''}`);
console.log(`Nama invalid                 : ${invalid.length}${invalid.length ? ' -> ' + invalid.join(', ') : ''}`);
console.log(`Ekspor tak terjelaskan       : ${unexplained.length}${unexplained.length ? ' -> ' + unexplained.join(', ') : ''}`);
const ok = missing.length === 0 && duplicates.length === 0 && invalid.length === 0 && unexplained.length === 0;
console.log(ok ? 'HASIL: LULUS (0 hilang / 0 duplikat / 0 invalid)' : 'HASIL: GAGAL');
process.exit(ok ? 0 : 1);
