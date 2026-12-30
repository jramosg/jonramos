import { Resend } from 'resend';
import { render, toPlainText } from 'react-email';
import type { InquiryType, SourcePage } from '@/data/contact';
import type { Langs } from '@/i18n/ui';
import { logger } from '@/logger';

export async function sendContactEmail(data: {
  name: string;
  email: string;
  message: string;
  language: Langs;
  inquiryType: InquiryType;
  sourcePage: SourcePage;
}) {
  const resend = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

  if (!resend) {
    logger.error('Resend API key missing, simulating email send');
    return { success: false, error: 'Resend API key missing' };
  }

  try {
    const { default: ContactEmail, formatContactEmailSubject } =
      await import('@mail/emails/ContactEmail');
    const emailHtml = await render(<ContactEmail {...data} />);
    const plainText = toPlainText(emailHtml);
    const subject = formatContactEmailSubject({
      language: data.language,
      inquiryType: data.inquiryType,
      sourcePage: data.sourcePage,
      name: data.name,
    });

    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.CONTACT_EMAIL || 'jon@example.com', // Replace with actual destination
      subject,
      replyTo: data.email,
      html: emailHtml,
      text: plainText,
    });

    return { success: true, data: result };
  } catch (error) {
    logger.error('Error sending contact email: ' + error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
