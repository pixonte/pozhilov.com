// Production build: copy src/ to dist/ as is, then compile Tailwind into dist/css/site.css.
import { execSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

const tailwindFiles = /[\\/]css[\\/](input|site)\.css$/;

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true, filter: (path) => !tailwindFiles.test(path) });
execSync('tailwindcss -i src/css/input.css -o dist/css/site.css --minify', { stdio: 'inherit' });
