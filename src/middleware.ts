import { defineMiddleware } from 'astro:middleware';
import { logger } from './logger';

const BASELINE_SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ['X-Frame-Options', 'DENY'],
  ['X-Content-Type-Options', 'nosniff'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  [
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  ],
];

const HTML_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: https://tile.openstreetmap.org",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  // 'unsafe-eval' is required by Scittle (/vendor/scittle-0.8.33.js) for the hero Clojure REPL.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "connect-src 'self'",
].join('; ');

const NON_HTML_CONTENT_SECURITY_POLICY =
  "default-src 'none'; frame-ancestors 'none'";

function applySecurityHeaders(headers: Headers, isHtml: boolean): void {
  for (const [name, value] of BASELINE_SECURITY_HEADERS) {
    headers.set(name, value);
  }
  headers.set(
    'Content-Security-Policy',
    isHtml ? HTML_CONTENT_SECURITY_POLICY : NON_HTML_CONTENT_SECURITY_POLICY,
  );
}

/**
 * Attach baseline HTTP security headers to every server-rendered and API
 * response. Prerendered static files served directly by the Node adapter
 * bypass Astro middleware, so the upstream reverse proxy should mirror these
 * headers for static responses.
 */
function withSecurityHeaders(response: Response): Response {
  const contentType = (
    response.headers.get('content-type') ?? ''
  ).toLowerCase();
  const isHtml = contentType.includes('text/html');

  try {
    applySecurityHeaders(response.headers, isHtml);
    return response;
  } catch {
    const headers = new Headers(response.headers);
    applySecurityHeaders(headers, isHtml);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  const path = context.originPathname.replace(/\/$/, '');

  // Paths that should not be logged (static assets, health checks, etc.)
  const shouldNotLog =
    path.startsWith('/_image') ||
    path.startsWith('/_astro') ||
    path.startsWith('/assets') ||
    path.startsWith('/u/') ||
    path === '/health' ||
    path === '/favicon.ico' ||
    path === '/robots.txt' ||
    path === '/sitemap.xml' ||
    path.endsWith('.css') ||
    path.endsWith('.png') ||
    path.endsWith('.jpg') ||
    path.endsWith('.jpeg') ||
    path.endsWith('.gif') ||
    path.endsWith('.svg') ||
    path.endsWith('.ico') ||
    path.endsWith('.webp') ||
    path.endsWith('.woff') ||
    path.endsWith('.woff2') ||
    path.endsWith('.ttf') ||
    path.endsWith('.eot');

  if (shouldNotLog) {
    return withSecurityHeaders(await next());
  }

  const startTime = Date.now();
  const method = context.request.method;
  const userAgent = context.request.headers.get('user-agent') || 'unknown';
  const ip =
    context.request.headers.get('x-forwarded-for') ||
    context.request.headers.get('x-real-ip') ||
    'unknown';

  try {
    const response = await next();
    const duration = Date.now() - startTime;
    const status = response.status;

    // Log successful requests (except filtered paths)
    if (!shouldNotLog) {
      logger.info('Request completed: %O', {
        method,
        url: path,
        status,
        duration: `${duration}ms`,
        ip,
        userAgent: userAgent.substring(0, 100), // Truncate long user agents
      });
    }

    // Log slow requests (>1 second)
    if (duration > 1000 && !shouldNotLog) {
      logger.warn('Slow request detected: %O', {
        method,
        url: path,
        status,
        duration: `${duration}ms`,
        ip,
      });
    }

    // Log client errors (4xx)
    if (status >= 400 && status < 500 && !shouldNotLog) {
      logger.warn('Client error: %O', {
        method,
        url: path,
        status,
        duration: `${duration}ms`,
        ip,
      });
    }

    // Log server errors (5xx)
    if (status >= 500 && !shouldNotLog) {
      logger.error('Server error: %O', {
        method,
        url: path,
        status,
        duration: `${duration}ms`,
        ip,
        userAgent: userAgent.substring(0, 100),
      });
    }

    return withSecurityHeaders(response);
  } catch (error) {
    const duration = Date.now() - startTime;

    // Log exceptions
    logger.error('Request failed with exception: %O', {
      method,
      url: path,
      duration: `${duration}ms`,
      ip,
      userAgent: userAgent.substring(0, 100),
      error: error instanceof Error ? error.message : 'Unknown error',
    });

    throw error;
  }
});
