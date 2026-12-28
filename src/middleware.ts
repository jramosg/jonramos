import { isIP } from 'node:net';
import { defineMiddleware } from 'astro:middleware';
import type { APIContext } from 'astro';
import { logger } from './logger';

const MAX_URL_LENGTH = 200;
const MAX_IP_LENGTH = 45;
const MAX_USER_AGENT_LENGTH = 100;
const MAX_ERROR_LENGTH = 200;

function parseTrustedProxyHops(raw: string | undefined): number {
  if (!raw) return 0;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'true') return 1;
  if (/^\d+$/.test(normalized)) {
    return Number.parseInt(normalized, 10);
  }
  return 0;
}

function getValidatedClientAddress(context: APIContext): string {
  try {
    const addr = context.clientAddress?.trim();
    if (addr && isIP(addr) !== 0) {
      return addr.slice(0, MAX_IP_LENGTH);
    }
  } catch {
    // clientAddress is unavailable on prerendered routes
  }
  return 'unknown';
}

function resolveClientIp(context: APIContext): string {
  const trustedHops = parseTrustedProxyHops(process.env.TRUST_PROXY);
  if (trustedHops > 0) {
    const forwardedFor = context.request.headers.get('x-forwarded-for');
    if (forwardedFor) {
      const hops = forwardedFor
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
      if (hops.length >= trustedHops) {
        const candidate = hops[hops.length - trustedHops];
        if (candidate && isIP(candidate) !== 0) {
          return candidate.slice(0, MAX_IP_LENGTH);
        }
      }
    }
  }
  return getValidatedClientAddress(context);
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

  if (shouldNotLog || context.locals.requestLogged) {
    return next();
  }

  context.locals.requestLogged = true;

  const startTime = Date.now();
  const method = context.request.method;
  const url = path.slice(0, MAX_URL_LENGTH);
  const ip = resolveClientIp(context);
  const userAgent = (
    context.request.headers.get('user-agent') || 'unknown'
  ).slice(0, MAX_USER_AGENT_LENGTH);

  try {
    const response = await next();
    const duration = Date.now() - startTime;
    const status = response.status;

    logger.info(
      {
        method,
        url,
        status,
        duration: `${duration}ms`,
        ip,
        userAgent,
      },
      'Request completed',
    );

    // Log slow requests (>1 second)
    if (duration > 1000) {
      logger.warn(
        {
          method,
          url,
          status,
          duration: `${duration}ms`,
          ip,
        },
        'Slow request detected',
      );
    }

    // Log client errors (4xx)
    if (status >= 400 && status < 500) {
      logger.warn(
        {
          method,
          url,
          status,
          duration: `${duration}ms`,
          ip,
        },
        'Client error',
      );
    }

    // Log server errors (5xx)
    if (status >= 500) {
      logger.error(
        {
          method,
          url,
          status,
          duration: `${duration}ms`,
          ip,
          userAgent,
        },
        'Server error',
      );
    }

    return response;
  } catch (error) {
    const duration = Date.now() - startTime;

    // Log exceptions
    logger.error(
      {
        method,
        url,
        duration: `${duration}ms`,
        ip,
        userAgent,
        error:
          error instanceof Error
            ? error.message.slice(0, MAX_ERROR_LENGTH)
            : 'Unknown error',
      },
      'Request failed with exception',
    );

    throw error;
  }
});
