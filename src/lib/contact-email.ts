export type ContactFormPayload = {
  fullName: string;
  company: string;
  email: string;
  role: string;
  country: string;
  platform: string;
  platformUrls: string;
  rightsType: string;
  brandName: string;
  registrationNumber: string;
  issueDescription: string;
  evidenceUrls: string;
  previousReport: string;
  followUpMethod: string;
  source: string;
  consent: boolean;
  startedAt?: number;
  website?: string;
};

type ContactFormValidationResult = {
  errors: Record<string, string>;
  isValid: boolean;
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatOptional(value: string) {
  return value.trim() ? escapeHtml(value.trim()) : 'Not provided';
}

function formatMultiline(value: string) {
  return formatOptional(value).replaceAll('\n', '<br />');
}

export function validateContactFormPayload(
  payload: ContactFormPayload
): ContactFormValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.fullName.trim()) errors.fullName = 'Full name is required';
  if (!payload.company.trim()) errors.company = 'Organization is required';
  if (!payload.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!payload.platform.trim()) errors.platform = 'Platform selection is required';
  if (!payload.rightsType.trim()) errors.rightsType = 'Rights type is required';
  if (!payload.platformUrls.trim()) errors.platformUrls = 'Platform URL is required';
  if (!payload.issueDescription.trim()) {
    errors.issueDescription = 'Issue description is required';
  }
  if (!payload.consent) {
    errors.consent = 'You must confirm the accuracy of the information';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function buildInternalNotificationEmail(payload: ContactFormPayload) {
  const subject = `New Shieldify IP case submission: ${payload.company} / ${payload.platform}`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h1 style="margin: 0 0 16px; font-size: 24px;">New case submission received</h1>
      <p style="margin: 0 0 20px;">A new case intake was submitted through the Shieldify IP contact form.</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tbody>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Primary contact</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.fullName)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Email</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.email)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Organization</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.company)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Role</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.role)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Country / Region</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.country)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Platform</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.platform)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Rights type</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.rightsType)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Platform URLs</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatMultiline(payload.platformUrls)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Brand / asset name</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.brandName)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Registration reference</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.registrationNumber)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Issue description</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatMultiline(payload.issueDescription)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Evidence URLs</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatMultiline(payload.evidenceUrls)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Previous report</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.previousReport)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Follow-up method</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.followUpMethod)}</td></tr>
          <tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: 700;">Source</td><td style="padding: 10px; border: 1px solid #cbd5e1;">${formatOptional(payload.source)}</td></tr>
        </tbody>
      </table>
    </div>
  `;

  const text = [
    'New case submission received',
    '',
    `Primary contact: ${payload.fullName || 'Not provided'}`,
    `Email: ${payload.email || 'Not provided'}`,
    `Organization: ${payload.company || 'Not provided'}`,
    `Role: ${payload.role || 'Not provided'}`,
    `Country / Region: ${payload.country || 'Not provided'}`,
    `Platform: ${payload.platform || 'Not provided'}`,
    `Rights type: ${payload.rightsType || 'Not provided'}`,
    `Platform URLs: ${payload.platformUrls || 'Not provided'}`,
    `Brand / asset name: ${payload.brandName || 'Not provided'}`,
    `Registration reference: ${payload.registrationNumber || 'Not provided'}`,
    `Issue description: ${payload.issueDescription || 'Not provided'}`,
    `Evidence URLs: ${payload.evidenceUrls || 'Not provided'}`,
    `Previous report: ${payload.previousReport || 'Not provided'}`,
    `Follow-up method: ${payload.followUpMethod || 'Not provided'}`,
    `Source: ${payload.source || 'Not provided'}`,
  ].join('\n');

  return { html, subject, text };
}

export function buildCustomerConfirmationEmail(payload: ContactFormPayload) {
  const subject = 'We received your Shieldify IP submission';

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h1 style="margin: 0 0 16px; font-size: 24px;">Submission received</h1>
      <p style="margin: 0 0 16px;">
        Hello ${escapeHtml(payload.fullName.trim() || 'there')},
      </p>
      <p style="margin: 0 0 16px;">
        Thank you for submitting your case to Shieldify IP. Our team has received your intake and will review the details provided.
      </p>
      <div style="margin: 20px 0; padding: 16px; border: 1px solid #cbd5e1; border-radius: 12px; background: #f8fafc;">
        <p style="margin: 0 0 8px; font-weight: 700;">Submission summary</p>
        <p style="margin: 0;">Organization: ${formatOptional(payload.company)}</p>
        <p style="margin: 0;">Platform: ${formatOptional(payload.platform)}</p>
        <p style="margin: 0;">Rights type: ${formatOptional(payload.rightsType)}</p>
      </div>
      <p style="margin: 0 0 16px;">
        If additional documentation or clarification is needed, we will follow up directly. Our standard initial review window is 1-2 business days.
      </p>
      <p style="margin: 0 0 16px;">
        If you need to add more information before we reply, contact us at <a href="mailto:info@shieldifyip.com">info@shieldifyip.com</a>.
      </p>
      <p style="margin: 0;">Shieldify IP</p>
    </div>
  `;

  const text = [
    `Hello ${payload.fullName.trim() || 'there'},`,
    '',
    'Thank you for submitting your case to Shieldify IP. Our team has received your intake and will review the details provided.',
    '',
    'Submission summary:',
    `Organization: ${payload.company || 'Not provided'}`,
    `Platform: ${payload.platform || 'Not provided'}`,
    `Rights type: ${payload.rightsType || 'Not provided'}`,
    '',
    'If additional documentation or clarification is needed, we will follow up directly. Our standard initial review window is 1-2 business days.',
    '',
    'If you need to add more information before we reply, contact us at info@shieldifyip.com.',
    '',
    'Shieldify IP',
  ].join('\n');

  return { html, subject, text };
}
