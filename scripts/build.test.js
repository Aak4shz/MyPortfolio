import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-build-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'assets'));
  cpSync(new URL('./build.js', import.meta.url), join(root, 'scripts', 'build.js'));
  writeFileSync(join(root, 'index.html'), '<head><title>Portfolio</title></head><script>const ready = true;</script>');
  writeFileSync(join(root, '404.html'), '<a href="/">Home</a>');
  writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  writeFileSync(join(root, '.nojekyll'), '');
  writeFileSync(join(root, 'README.md'), 'Private notes');
  return root;
}

function build(root, siteUrl = '') {
  return spawnSync(process.execPath, ['scripts/build.js', 'build'], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, SITE_URL: siteUrl },
  });
}

test('uses the deployment base for the 404 page and discovery files', (t) => {
  const root = fixture(t);
  const dist = join(root, 'dist');
  const result = build(root, 'https://example.com/portfolio');
  assert.equal(result.status, 0, result.stderr);
  assert.match(readFileSync(join(dist, 'index.html'), 'utf8'), /rel="canonical" href="https:\/\/example\.com\/portfolio\/"/);
  assert.match(readFileSync(join(dist, '404.html'), 'utf8'), /href="\/portfolio\/"/);
  assert.match(readFileSync(join(dist, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/example\.com\/portfolio\/<\/loc>/);
  assert.doesNotMatch(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Sitemap:/);
  assert.equal(existsSync(join(dist, 'README.md')), false);
  assert.equal(existsSync(join(dist, '.nojekyll')), true);

  assert.equal(build(root, 'https://example.com').status, 0);
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/example\.com\/sitemap\.xml/);
  assert.equal(build(root).status, 0);
  assert.equal(existsSync(join(dist, 'sitemap.xml')), false);
  assert.doesNotMatch(readFileSync(join(dist, 'index.html'), 'utf8'), /rel="canonical"/);
  assert.match(readFileSync(join(dist, '404.html'), 'utf8'), /href="\/"/);
});

test('rejects a malformed inline script before publishing', (t) => {
  const root = fixture(t);
  writeFileSync(join(root, 'index.html'), '<script>const fail = ;</script>');
  const result = build(root);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /index\.html[\s\S]*SyntaxError/);
  assert.equal(existsSync(join(root, 'dist')), false);
});
