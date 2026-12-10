// Production build: copy src/ to dist/ as is, then compile Tailwind into dist/css/site.css.
import { cpSync, readFileSync, rmSync } from 'node:fs';
import { tailwind } from './tailwind.mjs';

const tailwindFiles = /[\\/]css[\\/](input|site)\.css$/;

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true, filter: (path) => !tailwindFiles.test(path) });

const code = await new Promise((done) => {
  tailwind(['-i', 'src/css/input.css', '-o', 'dist/css/site.css', '--minify']).on('exit', done);
});
if (code !== 0) process.exit(code ?? 1);

// Placeholders must not reach production: master is deployed by Cloudflare Pages on push
const placeholders = readFileSync('dist/index.html', 'utf8').match(/\[TBD[^\]]*\]|calendly\.com\/TBD/g) || [];
if (placeholders.length) {
  console.warn(`\nWARNING: ${placeholders.length} placeholder(s) left in index.html: ${[...new Set(placeholders)].join(', ')}\n`);
}
