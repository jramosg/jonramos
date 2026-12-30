import {
  defineAction,
  ActionError,
  type ActionAPIContext,
} from 'astro:actions';
import { z } from 'astro/zod';
import { sendContactEmail } from '@/service/emailService';

const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 5;
const MAX_ENTRIES = 2000;

const hits = new Map<string, number[]>();

function isPrivateOrLoopback(ip: string): boolean {
  const normalized = ip.replace(/^::ffff:/, '');
  return (
    normalized === '::1' ||
    normalized === '127.0.0.1' ||
    normalized.startsWith('127.') ||
    normalized.startsWith('10.') ||
    normalized.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(normalized)
  );
}

function clientIp(context: ActionAPIContext): string {
  let directIp = '';
  try {
    directIp = context.clientAddress?.trim() ?? '';
  } catch {
    directIp = '';
  }

  if (!directIp || isPrivateOrLoopback(directIp)) {
    const realIp = context.request.headers.get('x-real-ip')?.trim();
    if (realIp) return realIp;

    const forwarded = context.request.headers.get('x-forwarded-for');
    if (forwarded) {
      const first = forwarded.split(',')[0]?.trim();
      if (first) return first;
    }
  }

  return directIp || 'unknown';
}

function allowed(ip: string, now: number): boolean {
  if (hits.size >= MAX_ENTRIES && !hits.has(ip)) {
    for (const [key, timestamps] of hits) {
      const active = timestamps.filter((t) => now - t < WINDOW_MS);
      if (active.length === 0) {
        hits.delete(key);
      } else {
        hits.set(key, active);
      }
    }
    if (hits.size >= MAX_ENTRIES) {
      hits.clear();
    }
  }

  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= PER_IP) {
    hits.set(ip, recent);
    return false;
  }
  hits.set(ip, [...recent, now]);
  return true;
}

export const server = {
  submitContact: defineAction({
    accept: 'form',
    input: z.object({
      name: z
        .string()
        .trim()
        .min(1, 'Name is required')
        .max(100, 'Name must be at most 100 characters')
        .refine(
          (value) => !/[\r\n]/.test(value),
          'Name cannot contain line breaks',
        ),
      email: z
        .string()
        .trim()
        .max(254, 'Email must be at most 254 characters')
        .pipe(z.email('Invalid email')),
      message: z
        .string()
        .trim()
        .min(1, 'Message is required')
        .max(5000, 'Message must be at most 5000 characters'),
      language: z.enum(['es', 'eu', 'en']).default('en'),
    }),
    handler: async (input, context) => {
      if (!allowed(clientIp(context), Date.now())) {
        throw new ActionError({
          code: 'TOO_MANY_REQUESTS',
          message: 'Too many requests. Please try again later.',
        });
      }

      const emailResult = await sendContactEmail(input);

      if (!emailResult.success) {
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Error sending email. Please try again.',
        });
      }

      return {
        success: true,
        message: 'Message sent successfully',
      };
    },
  }),
};
