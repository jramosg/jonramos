import { Resend } from 'resend';
import { render, toPlainText } from 'react-email';
import type { Langs } from '@/i18n/ui';
import { logger } from '@/logger';

export async function sendContactEmail(data: {
  name: string;
  email: string;
  message: string;
  language: Langs;
}) {
  const resend = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

  if (!resend) {
    logger.error('Resend API key missing, simulating email send');
    return { success: false, error: 'Resend API key missing' };
  }

  try {
    const ContactEmail = (await import('@mail/emails/ContactEmail')).default;
    const emailHtml = await render(<ContactEmail {...data} />);
    const plainText = toPlainText(emailHtml);

    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.CONTACT_EMAIL || 'jon@example.com', // Replace with actual destination
      subject: `New Contact Message from ${data.name}`,
      replyTo: data.email,
      html: emailHtml,
      text: plainText,
    });

    if (result.error) {
      logger.error(
        {
          resendErrorName: result.error.name,
          resendErrorMessage: result.error.message,
        },
        'Resend API error while sending contact email',
      );
      return {
        success: false,
        error: result.error.message,
      };
    }

    return { success: true, data: result.data };
  } catch (error) {
    logger.error({ err: error }, 'Error sending contact email');
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
