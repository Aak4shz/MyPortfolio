#!/usr/bin/env node
import { cpSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const siteUrl = process.env.SITE_URL?.trim() ? new URL(process.env.SITE_URL) : null;

if (siteUrl) {
  if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be an HTTP(S) URL without credentials, a query, or a fragment');
  }
  siteUrl.pathname = `${siteUrl.pathname.replace(/\/+$/, '')}/`;
}

const basePath = siteUrl?.pathname ?? '/';

function escapeMarkup(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function build() {
  const pages = ['index.html', '404.html'].map((name) => {
    const html = readFileSync(join(root, name), 'utf8');
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
      if (/\bsrc\s*=/i.test(match[1])) continue;
      const lineOffset = html.slice(0, match.index).split('\n').length - 1;
      new Script(match[2], { filename: name, lineOffset });
    }
    return [name, html];
  });
  const robots = readFileSync(join(root, 'robots.txt'), 'utf8').trimEnd();

  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist);
  for (const [name, html] of pages) {
    let content = html;
    if (name === '404.html') {
      content = html.replace('href="/"', () => `href="${escapeMarkup(basePath)}"`);
    } else if (siteUrl) {
      const canonical = escapeMarkup(siteUrl.href);
      content = html.replace('</head>', () => `  <link rel="canonical" href="${canonical}">\n  <meta property="og:url" content="${canonical}">\n</head>`);
    }
    writeFileSync(join(dist, name), content);
  }
  cpSync(join(root, 'assets'), join(dist, 'assets'), { recursive: true });
  cpSync(join(root, '.nojekyll'), join(dist, '.nojekyll'));

  const sitemap = siteUrl && basePath === '/' ? `\nSitemap: ${new URL('sitemap.xml', siteUrl).href}\n` : '';
  writeFileSync(join(dist, 'robots.txt'), `${robots}\n${sitemap}`);
  if (siteUrl) {
    writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeMarkup(siteUrl.href)}</loc></url>\n</urlset>\n`);
  }
  console.log('Built static portfolio in dist/');
}

function serve() {
  build();
  const contentType = {
    '.css': 'text/css; charset=utf-8',
    '.gif': 'image/gif',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.js': 'text/javascript; charset=utf-8',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain; charset=utf-8',
    '.webp': 'image/webp',
    '.xml': 'application/xml; charset=utf-8',
  };
  const port = Number(process.env.PORT ?? 3000);
  const server = createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    try {
      const { pathname, search } = new URL(req.url, 'http://localhost');
      if (basePath !== '/' && pathname === basePath.slice(0, -1)) {
        res.writeHead(308, { Location: `${basePath}${search}` }).end();
        return;
      }
      if (pathname.startsWith(basePath)) {
        const requested = decodeURIComponent(pathname.slice(basePath.length)) || 'index.html';
        const candidate = resolve(dist, requested);
        if (candidate.startsWith(`${dist}${sep}`)) {
          const file = realpathSync(candidate);
          if (file.startsWith(`${dist}${sep}`)) {
            const contents = readFileSync(file);
            res.writeHead(200, { 'Content-Type': contentType[extname(file)] ?? 'application/octet-stream' });
            res.end(contents);
            return;
          }
        }
      }
    } catch (error) {
      if (error instanceof URIError || ['ERR_INVALID_URL', 'ERR_INVALID_ARG_VALUE'].includes(error.code)) {
        res.writeHead(400).end();
        return;
      }
      if (!['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) {
        console.error(error);
        res.writeHead(500).end();
        return;
      }
    }

    res.writeHead(404, { 'Content-Type': contentType['.html'] });
    res.end(readFileSync(join(dist, '404.html')));
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Preview: http://127.0.0.1:${server.address().port}${basePath}`);
  });
}

const command = process.argv[2] ?? 'serve';
if (command === 'build') build();
else if (command === 'serve') serve();
else {
  console.error('Usage: node scripts/build.js [serve|build]');
  process.exitCode = 1;
}
