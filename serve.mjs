/* ===========================================================================
   serve.mjs — a static server with SPA fallback. Zero dependencies.

       node serve.mjs            → http://127.0.0.1:5731
       node serve.mjs 8080       → a different port

   Why this exists: the site uses real paths (/offices, /practices/arbitration)
   rather than hash fragments. A hash never reaches the server, but a path does
   — so a refresh on /offices is a real GET for a file that does not exist.
   Any static host will 404 unless it is told to serve index.html for unknown
   paths. `python -m http.server` cannot do that, which is why this file is
   here rather than a one-line instruction.

   The same rule on common hosts:
     Netlify      /*  /index.html  200          (in _redirects)
     Vercel       { "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
     Apache       FallbackResource /index.html
     nginx        try_files $uri $uri/ /index.html;
     GitHub Pages copy index.html to 404.html
   =========================================================================== */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.argv[2]) || 5731;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.vcf': 'text/vcard; charset=utf-8',
};

/** Resolve a URL path to a file inside ROOT, or null if it escapes or is absent. */
async function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0]))
    .replace(/^(\.\.[/\\])+/, '');
  const full = join(ROOT, clean);
  if (!full.startsWith(ROOT)) return null;           // directory traversal
  try {
    const info = await stat(full);
    if (info.isDirectory()) return resolve(join(clean, 'index.html'));
    return full;
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  const file = await resolve(req.url === '/' ? '/index.html' : req.url);

  /* A request with a file extension that does not exist is a genuine 404 —
     a missing stylesheet must not be answered with a page of HTML, or the
     browser reports a baffling MIME type error instead of the real problem. */
  const looksLikeAsset = extname(req.url.split('?')[0]) !== '';

  if (!file && looksLikeAsset) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  const target = file || join(ROOT, 'index.html');   // SPA fallback
  try {
    const body = await readFile(target);
    res.writeHead(file ? 200 : 200, {
      'content-type': TYPES[extname(target)] || 'application/octet-stream',
      'cache-control': 'no-cache',
    });
    res.end(body);
  } catch (err) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(`500 ${err.message}`);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Meridian Legal — http://127.0.0.1:${PORT}`);
  console.log('Serving with SPA fallback: unknown paths return index.html.');
});
