// // lib/sendJobApplicationEmail.ts
// import { sendEmail } from '@/lib/mailer';

// export type JobApplicationData = {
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
//   agreeTerms: string; // 'true' | 'false'
//   agreeDisclaimer: string; // 'true' | 'false'
//   signature: string;
//   signatureDate: string;
// };

// export async function sendJobApplicationEmail(data: JobApplicationData, photo?: File | null) {
//   const toEmail = process.env.JOB_APPLICATION_EMAIL_TO || process.env.SENDER_EMAIL;
//   if (!toEmail) {
//     throw new Error('Recipient (JOB_APPLICATION_EMAIL_TO) not configured in environment');
//   }

//   const subject = `New Job Application - ${data.name}`;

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
// `.trim();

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

//   const attachments: { filename: string; content: Buffer; type?: string }[] = [];

//   if (photo && (photo as any).size > 0) {
//     const arrayBuffer = await (photo as any).arrayBuffer();
//     const buffer = Buffer.from(arrayBuffer);
//     attachments.push({
//       filename: (photo as any).name || 'photo.jpg',
//       content: buffer,
//       type: (photo as any).type || 'image/jpeg',
//     });
//   }

//   // call generic mailer
//   await sendEmail({
//     to: toEmail,
//     subject,
//     text: textBody,
//     html: htmlBody,
//     attachments,
//   });
// }

// lib/sendJobApplicationEmail.ts
import { sendEmail } from '@/lib/mailer';

export type JobApplicationData = {
  name: string;
  fullAddress: string;
  phoneNumber: string;
  qualification: string;
  age: string;
  sex: string;
  dob: string;
  aadhaarNumber: string;
  panNumber: string;
  jobCategory: string;
  agreeTerms: string; // 'true' | 'false'
  agreeDisclaimer: string; // 'true' | 'false'
  signature: string;
  signatureDate: string;
};

export async function sendJobApplicationEmail(data: JobApplicationData, photo?: File | null) {
  const toEmail = process.env.JOB_APPLICATION_EMAIL_TO || process.env.SERVICE_REQUEST_EMAIL_TO;
  if (!toEmail) throw new Error('Recipient (JOB_APPLICATION_EMAIL_TO) not configured');

  const subject = `Job Application — ${data.name}`;

  const html = `
    <h2>New Job Application</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Phone:</strong> ${data.phoneNumber}</p>
    <p><strong>Address:</strong> ${data.fullAddress}</p>
    <p><strong>Qualification:</strong> ${data.qualification}</p>
    <p><strong>Age:</strong> ${data.age}</p>
    <p><strong>Sex:</strong> ${data.sex}</p>
    <p><strong>DOB:</strong> ${data.dob}</p>
    <p><strong>Aadhaar:</strong> ${data.aadhaarNumber}</p>
    <p><strong>PAN:</strong> ${data.panNumber}</p>
    <p><strong>Job Category:</strong> ${data.jobCategory}</p>
    <p><strong>Agreed Terms:</strong> ${data.agreeTerms}</p>
    <p><strong>Agreed Disclaimer:</strong> ${data.agreeDisclaimer}</p>
    <p><strong>Signature:</strong> ${data.signature}</p>
    <p><strong>Signature Date:</strong> ${data.signatureDate}</p>
  `;

  const attachments: { filename: string; content: Buffer; type?: string }[] = [];

  if (photo && (photo as any).size > 0) {
    const arrayBuffer = await (photo as any).arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    attachments.push({
      filename: (photo as any).name || 'photo.jpg',
      content: buffer,
      type: (photo as any).type || 'image/jpeg',
    });
  }

  await sendEmail({
    to: toEmail,
    subject,
    html,
    attachments,
  });
}
