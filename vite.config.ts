import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // decodeURIComponent wajib: .pathname mempertahankan %20 untuk spasi,
      // sehingga folder proyek bernama mis. "linta-g-design-system-2 (3)"
      // gagal dibuka esbuild saat dep-scan (ENOENT ...%20(3)...).
      'originkit/PlushTile': decodeURIComponent(new URL('./src/originkit/PlushTile.tsx', import.meta.url).pathname),
      '@/components/originkit': decodeURIComponent(new URL('./src/originkit', import.meta.url).pathname),
    },
  },
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
});
