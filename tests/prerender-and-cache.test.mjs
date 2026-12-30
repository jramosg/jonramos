import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const CLIENT_DIR = path.join(ROOT_DIR, 'dist', 'client');
const SERVER_ENTRY = path.join(ROOT_DIR, 'dist', 'server', 'entry.mjs');

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(baseUrl) {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`${baseUrl}/health`);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`Server at ${baseUrl} did not become ready in time`);
}

describe('prerendered static routes and cache headers', () => {
  let serverProc;
  let baseUrl;

  before(async () => {
    assert.ok(
      fs.existsSync(SERVER_ENTRY),
      'dist/server/entry.mjs must exist (run pnpm run build first)',
    );
    const port = await getFreePort();
    baseUrl = `http://127.0.0.1:${port}`;
    serverProc = spawn(process.execPath, [SERVER_ENTRY], {
      cwd: ROOT_DIR,
      env: {
        ...process.env,
        HOST: '127.0.0.1',
        PORT: String(port),
        ASTRO_NODE_LOGGING: 'disabled',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    await waitForServer(baseUrl);
  });

  after(() => {
    if (serverProc && !serverProc.killed) {
      serverProc.kill('SIGTERM');
    }
  });

  it('emits prerendered HTML files and sitemap.xml under dist/client/', () => {
    const expectedFiles = [
      'en/index.html',
      'es/index.html',
      'eu/index.html',
      'es/paginas-web-gipuzkoa/index.html',
      'en/web-design-gipuzkoa/index.html',
      'eu/web-orriak-gipuzkoa/index.html',
      'sitemap.xml',
    ];

    for (const relPath of expectedFiles) {
      const fullPath = path.join(CLIENT_DIR, relPath);
      assert.ok(
        fs.existsSync(fullPath),
        `Expected prerendered file to exist: dist/client/${relPath}`,
      );
    }
  });

  it('serves prerendered HTML pages with HTTP 200 and explicit Cache-Control', async () => {
    const htmlRoutes = [
      '/en',
      '/es',
      '/eu',
      '/es/paginas-web-gipuzkoa',
      '/en/web-design-gipuzkoa',
      '/eu/web-orriak-gipuzkoa',
    ];

    for (const route of htmlRoutes) {
      const res = await fetch(`${baseUrl}${route}`, { redirect: 'manual' });
      assert.equal(res.status, 200, `${route} should return 200`);
      const cacheControl = res.headers.get('cache-control');
      assert.ok(cacheControl, `${route} should include Cache-Control`);
      assert.notEqual(
        cacheControl,
        'public, max-age=0',
        `${route} should not fall back to max-age=0`,
      );
      assert.equal(
        cacheControl,
        'public, max-age=300, stale-while-revalidate=86400',
      );
    }
  });

  it('serves prerendered /sitemap.xml with HTTP 200 and 24h Cache-Control', async () => {
    const res = await fetch(`${baseUrl}/sitemap.xml`, { redirect: 'manual' });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'public, max-age=86400');
    const body = await res.text();
    assert.ok(body.includes('<urlset'));
    assert.ok(body.includes('https://jonramos.dev/es/paginas-web-gipuzkoa'));
  });

  it('returns HTTP 301 for all six wrong-locale Gipuzkoa slug combinations', async () => {
    const redirects = [
      ['/en/paginas-web-gipuzkoa', '/en/web-design-gipuzkoa'],
      ['/eu/paginas-web-gipuzkoa', '/eu/web-orriak-gipuzkoa'],
      ['/es/web-design-gipuzkoa', '/es/paginas-web-gipuzkoa'],
      ['/eu/web-design-gipuzkoa', '/eu/web-orriak-gipuzkoa'],
      ['/en/web-orriak-gipuzkoa', '/en/web-design-gipuzkoa'],
      ['/es/web-orriak-gipuzkoa', '/es/paginas-web-gipuzkoa'],
    ];

    for (const [from, expectedLocation] of redirects) {
      const res = await fetch(`${baseUrl}${from}`, { redirect: 'manual' });
      assert.equal(res.status, 301, `${from} should return 301`);
      assert.equal(
        res.headers.get('location'),
        expectedLocation,
        `${from} should redirect to ${expectedLocation}`,
      );
    }
  });

  it('negotiates Accept-Language on GET / and serves the matching localized homepage', async () => {
    const cases = [
      ['es', 'es'],
      ['eu', 'eu'],
      ['en', 'en'],
      ['fr', 'en'],
    ];

    for (const [acceptLang, expectedLang] of cases) {
      const res = await fetch(`${baseUrl}/`, {
        headers: { 'Accept-Language': acceptLang },
        redirect: 'manual',
      });
      assert.equal(
        res.status,
        200,
        `GET / with Accept-Language: ${acceptLang} should return 200`,
      );
      const html = await res.text();
      assert.ok(
        html.includes(`<html lang="${expectedLang}">`),
        `Expected <html lang="${expectedLang}"> for Accept-Language: ${acceptLang}`,
      );
      assert.equal(res.headers.get('vary'), 'Accept-Language');
    }
  });

  it('returns HTTP 404 for unknown top-level paths', async () => {
    const res = await fetch(`${baseUrl}/foo`, { redirect: 'manual' });
    assert.equal(res.status, 404);
  });
});
