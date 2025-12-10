import nodemailer from 'nodemailer';

const smtpUser = process.env.SMTP_USER!;
const smtpPass = process.env.SMTP_PASS!;
const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
const smtpPort = Number(process.env.SMTP_PORT || 587);

export const mailer = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465, // true for 465, false for 587
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});

type JobApplicationData = {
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
  agreeTerms: string;
  agreeDisclaimer: string;
  signature: string;
  signatureDate: string;
};

export async function sendJobApplicationEmail(
  data: JobApplicationData,
  photo?: File | null
) {
  const toEmail = process.env.JOB_APPLICATION_EMAIL_TO || smtpUser;

  const textBody = `
New job application received:

Name: ${data.name}
Full Address: ${data.fullAddress}
Phone: ${data.phoneNumber}
Qualification: ${data.qualification}
Age: ${data.age}
Sex: ${data.sex}
DOB: ${data.dob}
Aadhaar: ${data.aadhaarNumber}
PAN: ${data.panNumber}
Job Category: ${data.jobCategory}

Agreed Terms: ${data.agreeTerms}
Agreed Disclaimer: ${data.agreeDisclaimer}

Signature: ${data.signature}
Signature Date: ${data.signatureDate}
  `.trim();

  const htmlBody = `
    <h2>New Job Application Received</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Full Address:</strong> ${data.fullAddress}</p>
    <p><strong>Phone:</strong> ${data.phoneNumber}</p>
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

  // Optional: attach the photo if provided
  let attachments: any[] = [];
  if (photo && photo.size > 0) {
    const arrayBuffer = await photo.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    attachments.push({
      filename: (photo as any).name || 'photo.jpg',
      content: buffer,
      contentType: photo.type,
    });
  }

  await mailer.sendMail({
    from: `"Best Electricals" <${smtpUser}>`,
    to: toEmail,
    subject: `New Job Application - ${data.name}`,
    text: textBody,
    html: htmlBody,
    attachments,
  });
}
