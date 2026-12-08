// Builds the self-contained web version (app + its server routes running in the browser) into dist-web/.
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

const shim = (f: string) => path.resolve(__dirname, 'web/shims', f);
export default defineConfig({
  root: __dirname,
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, '.') },
      { find: /^express$/, replacement: shim('express.ts') },
      { find: /^better-sqlite3$/, replacement: shim('better-sqlite3.ts') },
      { find: /^(node:)?crypto$/, replacement: shim('crypto.ts') },
      { find: /^(node:)?(fs|http)$/, replacement: shim('empty.ts') },
      { find: /^(node:)?path$/, replacement: 'path-browserify' },
      { find: /^multer$/, replacement: shim('multer.ts') },
      { find: /^exceljs$/, replacement: shim('exceljs.ts') },
      { find: /^(unpdf|vite)$/, replacement: shim('empty.ts') },
      { find: /^dotenv\/config$/, replacement: shim('empty.ts') },
    ],
  },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: path.resolve(__dirname, 'dist-web'),
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 8000,
    // One stylesheet (index.css) for the whole site; code is split so big parts (worksheets) load only when opened.
    cssCodeSplit: false,
    rollupOptions: { input: path.resolve(__dirname, 'web/index.html'), output: { entryFileNames: 'app.js', chunkFileNames: 'chunks/[name]-[hash].js', assetFileNames: (info) => { const n = info.names?.[0] ?? info.name ?? ''; return /\.woff2?$/.test(n) ? 'fonts/[name][extname]' : n === 'style.css' ? 'index.css' : '[name][extname]'; } } },
  },
});
