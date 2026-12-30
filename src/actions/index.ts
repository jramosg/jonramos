import { defineAction, ActionError } from 'astro:actions';
import type { ActionAPIContext } from 'astro:actions';
import { z } from 'astro/zod';
import { sendContactEmail } from '@/service/emailService';
import { logger } from '@/logger';
import { checkContactRateLimit } from '@/utils/contactRateLimit';

function getClientIp(context: ActionAPIContext): string {
  const forwarded = context.request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  try {
    return context.clientAddress || 'unknown';
  } catch {
    return 'unknown';
  }
}

export const server = {
  submitContact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().trim().min(1, 'Name is required'),
      email: z.string().trim().pipe(z.email('Invalid email')),
      message: z.string().trim().min(1, 'Message is required'),
      language: z.enum(['es', 'eu', 'en']).default('en'),
      website: z
        .string()
        .nullish()
        .transform((value) => value ?? ''),
    }),
    handler: async (input, context) => {
      const ip = getClientIp(context);

      if (input.website.trim().length > 0) {
        logger.warn({ ip }, 'Honeypot triggered on contact form submission');
        return {
          success: true,
          message: 'Message sent successfully',
        };
      }

      if (!checkContactRateLimit(ip)) {
        logger.warn({ ip }, 'Rate limit exceeded on contact form submission');
        throw new ActionError({
          code: 'TOO_MANY_REQUESTS',
          message: 'Too many requests. Please try again later.',
        });
      }

      const emailResult = await sendContactEmail({
        name: input.name,
        email: input.email,
        message: input.message,
        language: input.language,
      });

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
