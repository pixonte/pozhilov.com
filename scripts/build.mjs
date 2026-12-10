// Production build: copy src/ to dist/ as is, then compile Tailwind into dist/css/site.css.
import { execSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync } from 'node:fs';

const tailwindFiles = /[\\/]css[\\/](input|site)\.css$/;

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true, filter: (path) => !tailwindFiles.test(path) });
execSync('tailwindcss -i src/css/input.css -o dist/css/site.css --minify', { stdio: 'inherit' });

// Placeholders must not reach production: master is deployed by Cloudflare Pages on push
const placeholders = readFileSync('dist/index.html', 'utf8').match(/\[TBD[^\]]*\]|calendly\.com\/TBD/g) || [];
if (placeholders.length) {
  console.warn(`\nWARNING: ${placeholders.length} placeholder(s) left in index.html: ${[...new Set(placeholders)].join(', ')}\n`);
}
