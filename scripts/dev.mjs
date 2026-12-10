// Dev: Tailwind in watch mode (src/css/site.css) + a static server for src/ on http://localhost:1234
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { tailwind } from './tailwind.mjs';

const root = resolve('src');
const port = Number(process.env.PORT) || 1234;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
};

const watcher = tailwind(['-i', 'src/css/input.css', '-o', 'src/css/site.css', '--watch=always']);
watcher.on('exit', (code) => process.exit(code ?? 0));

// Ctrl-C: stop the watcher too, then exit
process.on('SIGINT', () => {
  watcher.kill();
  process.exit(0);
});

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = join(root, path);
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch {
    // Like Cloudflare Pages: unknown paths get 404.html with status 404
    const page = await readFile(join(root, '404.html')).catch(() => 'Not found');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
  }
}).listen(port, 'localhost', () => console.log(`Dev server: http://localhost:${port}`));
