import { NextResponse } from 'next/server';
import {
  buildCustomerConfirmationEmail,
  buildInternalNotificationEmail,
  type ContactFormPayload,
  validateContactFormPayload,
} from '@/lib/contact-email';
import {
  checkContactRateLimit,
  getClientAddress,
  isHoneypotTriggered,
  isSubmissionTooFast,
} from '@/lib/contact-anti-spam';

const RESEND_API_URL = 'https://api.resend.com/emails';

async function sendResendEmail(payload: {
  from: string;
  html: string;
  replyTo?: string;
  subject: string;
  text: string;
  to: string | string[];
}) {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    throw new Error('Missing RESEND_API_KEY');
  }

  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: payload.from,
      html: payload.html,
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      to: payload.to,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Resend email failed: ${response.status} ${errorBody}`);
  }

  return response.json();
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactFormPayload;
    const clientAddress = getClientAddress(request);

    if (isHoneypotTriggered(payload.website)) {
      return NextResponse.json({
        message:
          'Your case has been submitted successfully. We will review and follow up within 1-2 business days.',
        ok: true,
      });
    }

    if (isSubmissionTooFast(payload.startedAt)) {
      return NextResponse.json(
        {
          message:
            'Please wait a moment and submit the form again so we can confirm it was completed by a real user.',
        },
        { status: 429 }
      );
    }

    const rateLimit = checkContactRateLimit(clientAddress);

    if (rateLimit.limited) {
      return NextResponse.json(
        {
          message: rateLimit.message,
        },
        { status: 429 }
      );
    }

    const validation = validateContactFormPayload(payload);

    if (!validation.isValid) {
      return NextResponse.json(
        {
          errors: validation.errors,
          message: 'Please correct the highlighted fields and try again.',
        },
        { status: 400 }
      );
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'info@shieldifyip.com';
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      'Shieldify IP <onboarding@resend.dev>';
    const autoReplyFromEmail =
      process.env.RESEND_AUTOREPLY_FROM_EMAIL || fromEmail;

    const internalEmail = buildInternalNotificationEmail(payload);
    const customerEmail = buildCustomerConfirmationEmail(payload);

    await sendResendEmail({
      from: fromEmail,
      html: internalEmail.html,
      replyTo: payload.email,
      subject: internalEmail.subject,
      text: internalEmail.text,
      to: contactEmail,
    });

    let autoReplySent = true;

    try {
      await sendResendEmail({
        from: autoReplyFromEmail,
        html: customerEmail.html,
        replyTo: contactEmail,
        subject: customerEmail.subject,
        text: customerEmail.text,
        to: payload.email,
      });
    } catch (error) {
      autoReplySent = false;
      console.error('Customer confirmation email failed:', error);
    }

    return NextResponse.json({
      autoReplySent,
      message: autoReplySent
        ? 'Your case has been submitted successfully. We will review and follow up within 1-2 business days.'
        : 'Your case has been submitted successfully. We received it, but the confirmation email could not be sent automatically.',
      ok: true,
    });
  } catch (error) {
    console.error('Contact form API error:', error);

    return NextResponse.json(
      {
        message:
          'There was an error submitting your case. Please try again or contact us directly at info@shieldifyip.com',
      },
      { status: 500 }
    );
  }
}
