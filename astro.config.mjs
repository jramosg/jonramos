// @ts-check
import fs from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

const HTML_CACHE_CONTROL = 'public, max-age=300, stale-while-revalidate=86400';
const SITEMAP_CACHE_CONTROL = 'public, max-age=86400';

/** @returns {import('astro').AstroIntegration} */
function staticCacheHeaders() {
  /** @type {URL | undefined} */
  let serverDir;
  return {
    name: 'static-cache-headers',
    hooks: {
      'astro:config:done': ({ config }) => {
        serverDir = config.build.server;
      },
      'astro:build:done': async ({ dir, pages }) => {
        if (!serverDir) return;

        /** @type {Record<string, string>} */
        const cacheControlByPath = {};

        try {
          await fs.access(new URL('sitemap.xml', dir));
          cacheControlByPath['/sitemap.xml'] = SITEMAP_CACHE_CONTROL;
        } catch {
          // sitemap.xml not generated
        }

        for (const page of pages) {
          const clean = `/${page.pathname.replace(/^\/+|\/+$/g, '')}`;
          cacheControlByPath[clean] = HTML_CACHE_CONTROL;
          if (clean !== '/') {
            cacheControlByPath[`${clean}/`] = HTML_CACHE_CONTROL;
          }
        }

        const entryUrl = new URL('entry.mjs', serverDir);
        const astroEntryUrl = new URL('astro-entry.mjs', serverDir);
        await fs.rename(entryUrl, astroEntryUrl);

        const wrapper = `import http from 'node:http';

const CACHE_CONTROL_BY_PATH = ${JSON.stringify(cacheControlByPath, null, 2)};

const autostart = process.env.ASTRO_NODE_AUTOSTART !== 'disabled';
process.env.ASTRO_NODE_AUTOSTART = 'disabled';

const { handler: astroHandler, options } = await import('./astro-entry.mjs');

function applyStaticCacheHeader(req, res) {
  if ((req.method !== 'GET' && req.method !== 'HEAD') || !req.url) return;
  const qIndex = req.url.indexOf('?');
  const hIndex = req.url.indexOf('#');
  let end = req.url.length;
  if (qIndex >= 0 && qIndex < end) end = qIndex;
  if (hIndex >= 0 && hIndex < end) end = hIndex;
  const pathname = req.url.slice(0, end);
  const cacheControl = CACHE_CONTROL_BY_PATH[pathname];
  if (cacheControl) {
    res.setHeader('Cache-Control', cacheControl);
  }
}

export const handler = (req, res) => {
  applyStaticCacheHeader(req, res);
  return astroHandler(req, res);
};

export { options };

export function startServer() {
  const port = process.env.PORT ? Number(process.env.PORT) : (options.port ?? 4321);
  const host =
    process.env.HOST ??
    (typeof options.host === 'boolean'
      ? options.host
        ? '0.0.0.0'
        : 'localhost'
      : (options.host ?? 'localhost'));
  const server = http.createServer(handler);
  server.listen(port, host, () => {
    if (process.env.ASTRO_NODE_LOGGING !== 'disabled') {
      console.log(\`Server listening on http://\${host}:\${port}\`);
    }
  });
  return { server };
}

if (autostart) {
  startServer();
}
`;

        await fs.writeFile(entryUrl, wrapper, 'utf-8');
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://jonramos.dev',
  // Astro 7 defaults to 'jsx', which strips whitespace between inline
  // elements and runs words together; keep the Astro 6 behavior.
  compressHTML: true,
  // The whole stylesheet is ~14 KiB; inlining it saves two
  // render-blocking requests on first paint.
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [staticCacheHeaders()],
  adapter: node({
    mode: 'standalone',
  }),
});
