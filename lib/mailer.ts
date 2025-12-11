// import nodemailer from 'nodemailer';

// const smtpUser = process.env.SMTP_USER!;
// const smtpPass = process.env.SMTP_PASS!;
// const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
// const smtpPort = Number(process.env.SMTP_PORT || 587);

// export const mailer = nodemailer.createTransport({
//   host: smtpHost,
//   port: smtpPort,
//   secure: smtpPort === 465, // true for 465, false for 587
//   auth: {
//     user: smtpUser,
//     pass: smtpPass,
//   },
// });

// type JobApplicationData = {
//   name: string;
//   fullAddress: string;
//   phoneNumber: string;
//   qualification: string;
//   age: string;
//   sex: string;
//   dob: string;
//   aadhaarNumber: string;
//   panNumber: string;
//   jobCategory: string;
//   agreeTerms: string;
//   agreeDisclaimer: string;
//   signature: string;
//   signatureDate: string;
// };

// export async function sendJobApplicationEmail(
//   data: JobApplicationData,
//   photo?: File | null
// ) {
//   const toEmail = process.env.JOB_APPLICATION_EMAIL_TO || smtpUser;

//   const textBody = `
// New job application received:

// Name: ${data.name}
// Full Address: ${data.fullAddress}
// Phone: ${data.phoneNumber}
// Qualification: ${data.qualification}
// Age: ${data.age}
// Sex: ${data.sex}
// DOB: ${data.dob}
// Aadhaar: ${data.aadhaarNumber}
// PAN: ${data.panNumber}
// Job Category: ${data.jobCategory}

// Agreed Terms: ${data.agreeTerms}
// Agreed Disclaimer: ${data.agreeDisclaimer}

// Signature: ${data.signature}
// Signature Date: ${data.signatureDate}
//   `.trim();

//   const htmlBody = `
//     <h2>New Job Application Received</h2>
//     <p><strong>Name:</strong> ${data.name}</p>
//     <p><strong>Full Address:</strong> ${data.fullAddress}</p>
//     <p><strong>Phone:</strong> ${data.phoneNumber}</p>
//     <p><strong>Qualification:</strong> ${data.qualification}</p>
//     <p><strong>Age:</strong> ${data.age}</p>
//     <p><strong>Sex:</strong> ${data.sex}</p>
//     <p><strong>DOB:</strong> ${data.dob}</p>
//     <p><strong>Aadhaar:</strong> ${data.aadhaarNumber}</p>
//     <p><strong>PAN:</strong> ${data.panNumber}</p>
//     <p><strong>Job Category:</strong> ${data.jobCategory}</p>
//     <p><strong>Agreed Terms:</strong> ${data.agreeTerms}</p>
//     <p><strong>Agreed Disclaimer:</strong> ${data.agreeDisclaimer}</p>
//     <p><strong>Signature:</strong> ${data.signature}</p>
//     <p><strong>Signature Date:</strong> ${data.signatureDate}</p>
//   `;

//   // Optional: attach the photo if provided
//   let attachments: any[] = [];
//   if (photo && photo.size > 0) {
//     const arrayBuffer = await photo.arrayBuffer();
//     const buffer = Buffer.from(arrayBuffer);

//     attachments.push({
//       filename: (photo as any).name || 'photo.jpg',
//       content: buffer,
//       contentType: photo.type,
//     });
//   }

//   await mailer.sendMail({
//     from: `"Best Electricals" <${smtpUser}>`,
//     to: toEmail,
//     subject: `New Job Application - ${data.name}`,
//     text: textBody,
//     html: htmlBody,
//     attachments,
//   });
// }


// lib/mailer.ts (server-side)
// import { Resend } from 'resend';

// const FALLBACK_KEY = 're_gKvWiEi7_7YNorn3p2soyhx8y4X3kM9a4'; // remove after you set env var
// const RESEND_API_KEY = process.env.RESEND_API_KEY || FALLBACK_KEY;
// const FROM = process.env.SENDER_EMAIL || 'Best Electricals <onboarding@resend.dev>';
// const DEFAULT_TO = process.env.SERVICE_REQUEST_EMAIL_TO || process.env.JOB_APPLICATION_EMAIL_TO || undefined;

// if (!RESEND_API_KEY) {
//   console.warn('RESEND_API_KEY is not configured — email sending will fail.');
// }

// const resend = new Resend(RESEND_API_KEY);

// /**
//  * attachments: Array<{ filename:string, content: Buffer, type?:string }>
//  */
// export async function sendEmail({
//   to = DEFAULT_TO,
//   subject,
//   html,
//   text,
//   attachments = [],
// }: {
//   to?: string;
//   subject: string;
//   html?: string;
//   text?: string;
//   attachments?: { filename: string; content: Buffer; type?: string }[];
// }) {
//   if (!RESEND_API_KEY) throw new Error('Missing RESEND_API_KEY');
//   if (!FROM) throw new Error('Missing SENDER_EMAIL');
//   if (!to) throw new Error('Missing recipient (to)');

//   const payload: any = {
//     from: FROM,
//     to,
//     subject,
//     html: html || text || '',
//   };

//   if (attachments && attachments.length > 0) {
//     payload.attachments = attachments.map((a) => ({
//       filename: a.filename,
//       type: a.type || undefined,
//       // Resend expects base64 string content
//       content: a.content.toString('base64'),
//     }));
//   }

//   return await resend.emails.send(payload);
// }


// lib/mailer.ts — Resend REST wrapper (server-only)
import { Buffer } from 'buffer';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM = process.env.SENDER_EMAIL; // e.g. "Best Electricals <no-reply@yourdomain.com>"
const DEFAULT_TO = process.env.SERVICE_REQUEST_EMAIL_TO || process.env.JOB_APPLICATION_EMAIL_TO;

if (!RESEND_API_KEY) console.warn('RESEND_API_KEY not set');
if (!FROM) console.warn('SENDER_EMAIL not set');

type Attachment = { filename: string; content: Buffer; type?: string };

export async function sendEmail({
  to = DEFAULT_TO,
  subject,
  html,
  text,
  attachments = [],
}: {
  to?: string;
  subject: string;
  html?: string;
  text?: string;
  attachments?: Attachment[];
}) {
  if (!RESEND_API_KEY) throw new Error('Missing RESEND_API_KEY');
  if (!FROM) throw new Error('Missing SENDER_EMAIL');
  if (!to) throw new Error('Missing recipient (to)');

  const payload: any = {
    from: FROM,
    to,
    subject,
    html: html || text || '',
  };

  if (attachments.length) {
    payload.attachments = attachments.map((a) => ({
      filename: a.filename,
      type: a.type || undefined,
      content: a.content.toString('base64'),
    }));
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const bodyText = await res.text().catch(() => '');
    throw new Error(`Resend API error ${res.status} ${res.statusText} - ${bodyText}`);
  }

  return res.json();
}
