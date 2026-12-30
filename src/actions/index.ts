import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro/zod';
import { INQUIRY_TYPES, SOURCE_PAGES } from '@/data/contact';
import { sendContactEmail } from '@/service/emailService';

export const server = {
  submitContact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().min(1, 'Name is required'),
      email: z.email('Invalid email'),
      message: z.string().min(1, 'Message is required'),
      language: z.enum(['es', 'eu', 'en']).default('en'),
      inquiryType: z.enum(INQUIRY_TYPES).default('general'),
      sourcePage: z.enum(SOURCE_PAGES).default('unknown'),
    }),
    handler: async (input) => {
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
