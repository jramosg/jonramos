import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro/zod';
import { sendContactEmail } from '@/service/emailService';

export const server = {
  submitContact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().min(1, 'Name is required'),
      email: z.email('Invalid email'),
      message: z.string().min(1, 'Message is required'),
      language: z.enum(['es', 'eu', 'en']).default('en'),
      consent: z.enum(['on', 'true'], {
        error: 'Privacy policy consent is required',
      }),
    }),
    handler: async ({ name, email, message, language }) => {
      const emailResult = await sendContactEmail({
        name,
        email,
        message,
        language,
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
