import { defineMiddleware } from 'astro:middleware';
import { logger } from './logger';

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
    return next();
  }

  const startTime = Date.now();
  const method = context.request.method;
  const userAgent = context.request.headers.get('user-agent') || 'unknown';
  const truncatedUserAgent = userAgent.substring(0, 100);
  const ip =
    context.request.headers.get('x-forwarded-for') ||
    context.request.headers.get('x-real-ip') ||
    'unknown';

  try {
    const response = await next();
    const duration = Date.now() - startTime;
    const status = response.status;
    const slow = duration > 1000;
    const logContext = {
      method,
      url: path,
      status,
      duration: `${duration}ms`,
      ip,
      userAgent: truncatedUserAgent,
    };

    if (status >= 500) {
      logger.error({ ...logContext, slow }, 'Server error');
    } else if (status >= 400) {
      logger.warn({ ...logContext, slow }, 'Client error');
    } else if (slow) {
      logger.warn({ ...logContext, slow }, 'Slow request detected');
    } else {
      logger.info(logContext, 'Request completed');
    }

    return response;
  } catch (error) {
    const duration = Date.now() - startTime;

    logger.error(
      {
        method,
        url: path,
        duration: `${duration}ms`,
        ip,
        userAgent: truncatedUserAgent,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      'Request failed with exception',
    );

    throw error;
  }
});
