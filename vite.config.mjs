import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const src = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// Placeholders must not reach production: master is deployed by Cloudflare Pages on push
const warnPlaceholders = {
  name: 'warn-placeholders',
  apply: 'build',
  transformIndexHtml(html, { filename }) {
    const found = html.match(/\[TBD[^\]]*\]|calendly\.com\/TBD/g);
    if (found) {
      console.warn(`\nWARNING: ${found.length} placeholder(s) left in ${filename.split(/[\\/]/).pop()}: ${[...new Set(found)].join(', ')}\n`);
    }
  },
};

export default defineConfig({
  root: 'src',
  appType: 'mpa', // unknown paths get 404 in dev, like on Cloudflare Pages
  plugins: [tailwindcss(), warnPlaceholders],
  server: { port: 1234, strictPort: true },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: { main: src('index.html'), notFound: src('404.html') },
    },
  },
});
