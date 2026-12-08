import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  message?: string;
  botcheck?: boolean;
}

type VercelRequest = IncomingMessage & {
  method?: string;
  body?: unknown;
};

type VercelResponse = ServerResponse & {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function readJsonBody(req: VercelRequest): Promise<ContactPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as ContactPayload;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as ContactPayload;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? (JSON.parse(raw) as ContactPayload) : {};
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed' });
    return;
  }

  const smtpUser =
    process.env.ZOHO_SMTP_USER?.trim() || 'letsbuild@editolabs.co.in';
  const smtpPass = process.env.ZOHO_SMTP_PASS?.trim();
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'letsbuild@editolabs.co.in';

  if (!smtpPass) {
    res.status(501).json({
      success: false,
      configured: false,
      message: 'Zoho SMTP is not configured.',
    });
    return;
  }

  let body: ContactPayload;
  try {
    body = await readJsonBody(req);
  } catch {
    res.status(400).json({ success: false, message: 'Invalid JSON payload' });
    return;
  }

  if (body.botcheck) {
    res.status(200).json({ success: true });
    return;
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const company = (body.company || '').trim();
  const projectType = (body.projectType || 'Project').trim();
  const budget = (body.budget || 'Not specified').trim();
  const message = (body.message || '').trim();

  if (!name || !email || !company || !message) {
    res.status(400).json({
      success: false,
      message: 'Name, work email, company, and project brief are required.',
    });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.in',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `New ${projectType} Inquiry — ${company} (${name})`;
  const textBody = [
    `Name: ${name}`,
    `Work Email: ${email}`,
    `Company: ${company}`,
    `Project Type: ${projectType}`,
    `Estimated Budget (INR): ${budget}`,
    '',
    'Project Brief:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;line-height:1.6;color:#111;">
      <h2 style="margin:0 0 12px;">New Project Inquiry</h2>
      <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:4px 0;"><strong>Work Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:4px 0;"><strong>Company:</strong> ${escapeHtml(company)}</p>
      <p style="margin:4px 0;"><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
      <p style="margin:4px 0;"><strong>Estimated Budget (INR):</strong> ${escapeHtml(budget)}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
      <p style="margin:4px 0;"><strong>Project Brief:</strong></p>
      <p style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `EditoLabs Website <${smtpUser}>`,
      to: recipient,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    res.status(200).json({ success: true, provider: 'zoho-smtp' });
  } catch (err) {
    console.error('Zoho SMTP send failed:', err);
    res.status(502).json({
      success: false,
      message: 'Failed to send inquiry via Zoho SMTP.',
    });
  }
}
