// 'use server';



// import { z } from 'zod';
// import { mailer } from '@/lib/mailer';

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
// const MAX_AUDIO_SIZE = 10 * 1024 * 1024; // 10MB

// const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
// const ACCEPTED_AUDIO_TYPES = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/webm', 'audio/ogg'];

// const serviceRequestSchema = z.object({
//   customerName: z.string().min(2, 'Name must be at least 2 characters'),
//   phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
//   alternatePhone: z.string().optional(),
//   fullAddress: z.string().min(5, 'Full address is required'),
//   equipmentType: z.string().min(1, 'Please select equipment type'),
//   brandModel: z.string().optional(),
//   issueCategory: z.string().min(1, 'Please select an issue category'),
//   issueDescription: z.string().min(5, 'Please describe the issue'),
//   preferredVisitDate: z.string().optional(),
//   preferredTimeSlot: z.string().optional(),
//   isUrgent: z.string().optional(),          // 'true' | 'false'
//   isUnderWarranty: z.string().optional(),   // 'true' | 'false'
//   warrantyProofType: z.string().optional(), // Bill / WarrantyCard / Online / Other
//   purchaseDate: z.string().optional(),
// });

// export async function submitServiceRequest(prevState: any, formData: FormData) {
//   try {
//     const photo = formData.get('photo') as File | null;
//     const audioNote = formData.get('audioNote') as File | null;

//     // Optional photo checks
//     if (photo && photo.size > 0) {
//       if (photo.size > MAX_IMAGE_SIZE) {
//         return {
//           success: false,
//           message: 'Photo size must be less than 5MB',
//         };
//       }
//       if (!ACCEPTED_IMAGE_TYPES.includes(photo.type)) {
//         return {
//           success: false,
//           message: 'Photo must be a JPEG, PNG, or WebP image',
//         };
//       }
//     }

//     // Optional audio checks
//     if (audioNote && audioNote.size > 0) {
//       if (audioNote.size > MAX_AUDIO_SIZE) {
//         return {
//           success: false,
//           message: 'Audio note must be less than 10MB',
//         };
//       }
//       if (!ACCEPTED_AUDIO_TYPES.includes(audioNote.type)) {
//         return {
//           success: false,
//           message: 'Audio must be MP3, WAV, WEBM, or OGG format',
//         };
//       }
//     }

// const isUrgentRaw = formData.get('isUrgent');
// const isUnderWarrantyRaw = formData.get('isUnderWarranty');

//     const data = {
//       customerName: (formData.get('customerName') || '').toString(),
//       phoneNumber: (formData.get('phoneNumber') || '').toString(),
//       alternatePhone: (formData.get('alternatePhone') || '').toString(),
//       fullAddress: (formData.get('fullAddress') || '').toString(),
//       equipmentType: (formData.get('equipmentType') || '').toString(),
//       brandModel: (formData.get('brandModel') || '').toString(),
//       issueCategory: (formData.get('issueCategory') || '').toString(),
//       issueDescription: (formData.get('issueDescription') || '').toString(),
//       preferredVisitDate: (formData.get('preferredVisitDate') || '').toString(),
//       preferredTimeSlot: (formData.get('preferredTimeSlot') || '').toString(),
//   isUrgent: isUrgentRaw === 'true' ? 'true' : 'false',
//   isUnderWarranty: isUnderWarrantyRaw === 'true' ? 'true' : 'false',
//   warrantyProofType: (formData.get('warrantyProofType') || '').toString(),
//   purchaseDate: (formData.get('purchaseDate') || '').toString(),
//     };

//     const validated = serviceRequestSchema.parse(data);

//     const toEmail = process.env.JOB_APPLICATION_EMAIL_TO || process.env.SMTP_USER!;
//     const subject = `New Service Request - ${validated.customerName}`;

//     const textBody = `
// New service request received:

// Name: ${validated.customerName}
// Phone: ${validated.phoneNumber}
// Alternate Phone: ${validated.alternatePhone || '-'}

// Address: ${validated.fullAddress}

// Equipment Type: ${validated.equipmentType}
// Brand / Model: ${validated.brandModel || '-'}

// Issue Category: ${validated.issueCategory}
// Issue Description:
// ${validated.issueDescription}

// Preferred Visit Date: ${validated.preferredVisitDate || '-'}
// Preferred Time Slot: ${validated.preferredTimeSlot || '-'}

// Urgent: ${validated.isUrgent === 'true' ? 'Yes' : 'No'}

// Under Warranty: ${validated.isUnderWarranty === 'true' ? 'Yes' : 'No'}
// Warranty Proof: ${validated.warrantyProofType || '-'}
// Purchase Date: ${validated.purchaseDate || '-'}
//     `.trim();

//     const htmlBody = `
//       <h2>New Service Request</h2>
//       <p><strong>Name:</strong> ${validated.customerName}</p>
//       <p><strong>Phone:</strong> ${validated.phoneNumber}</p>
//       <p><strong>Alternate Phone:</strong> ${validated.alternatePhone || '-'}</p>
//       <p><strong>Address:</strong> ${validated.fullAddress}</p>
//       <hr />
//       <p><strong>Equipment Type:</strong> ${validated.equipmentType}</p>
//       <p><strong>Brand / Model:</strong> ${validated.brandModel || '-'}</p>
//       <p><strong>Issue Category:</strong> ${validated.issueCategory}</p>
//       <p><strong>Issue Description:</strong></p>
//       <p>${validated.issueDescription.replace(/\n/g, '<br/>')}</p>
//       <hr />
//       <p><strong>Preferred Visit Date:</strong> ${validated.preferredVisitDate || '-'}</p>
//       <p><strong>Preferred Time Slot:</strong> ${validated.preferredTimeSlot || '-'}</p>
//       <p><strong>Urgent:</strong> ${validated.isUrgent === 'true' ? 'Yes' : 'No'}</p>
//       <hr />
//       <p><strong>Under Warranty:</strong> ${validated.isUnderWarranty === 'true' ? 'Yes' : 'No'}</p>
//       <p><strong>Warranty Proof:</strong> ${validated.warrantyProofType || '-'}</p>
//       <p><strong>Purchase Date:</strong> ${validated.purchaseDate || '-'}</p>
//     `;

//     const attachments: any[] = [];

//     if (photo && photo.size > 0) {
//       const buffer = Buffer.from(await photo.arrayBuffer());
//       attachments.push({
//         filename: (photo as any).name || 'issue-photo.jpg',
//         content: buffer,
//         contentType: photo.type,
//       });
//     }

//     if (audioNote && audioNote.size > 0) {
//       const buffer = Buffer.from(await audioNote.arrayBuffer());
//       attachments.push({
//         filename: (audioNote as any).name || 'issue-audio.webm',
//         content: buffer,
//         contentType: audioNote.type,
//       });
//     }

//     await mailer.sendMail({
//       from: `"Best Electricals Service" <${process.env.SMTP_USER}>`,
//       to: toEmail,
//       subject,
//       text: textBody,
//       html: htmlBody,
//       attachments,
//     });

//     return {
//       success: true,
//       message:
//         'Service request submitted successfully! We will contact you soon to confirm the visit.',
//     };
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return {
//         success: false,
//         message: 'Please check your form details.',
//       };
//     }
//     console.error('Service request error:', error);
//     return {
//       success: false,
//       message: 'Something went wrong. Please try again.',
//     };
//   }
// }

'use server';

import { z } from 'zod';
import { sendEmail } from '@/lib/mailer';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_AUDIO_SIZE = 10 * 1024 * 1024; // 10MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ACCEPTED_AUDIO_TYPES = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/webm', 'audio/ogg'];

const serviceRequestSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  alternatePhone: z.string().optional(),
  fullAddress: z.string().min(5, 'Full address is required'),
  equipmentType: z.string().min(1, 'Please select equipment type'),
  brandModel: z.string().optional(),
  issueCategory: z.string().min(1, 'Please select an issue category'),
  issueDescription: z.string().min(5, 'Please describe the issue'),
  preferredVisitDate: z.string().optional(),
  preferredTimeSlot: z.string().optional(),
  isUrgent: z.string().optional(),          // 'true' | 'false'
  isUnderWarranty: z.string().optional(),   // 'true' | 'false'
  warrantyProofType: z.string().optional(), // Bill / WarrantyCard / Online / Other
  purchaseDate: z.string().optional(),
});

export async function submitServiceRequest(prevState: any, formData: FormData) {
  try {
    const photo = formData.get('photo') as File | null;
    const audioNote = formData.get('audioNote') as File | null;

    // Optional photo checks
    if (photo && photo.size > 0) {
      if (photo.size > MAX_IMAGE_SIZE) {
        return { success: false, message: 'Photo size must be less than 5MB' };
      }
      if (!ACCEPTED_IMAGE_TYPES.includes(photo.type)) {
        return { success: false, message: 'Photo must be a JPEG, PNG, or WebP image' };
      }
    }

    // Optional audio checks
    if (audioNote && audioNote.size > 0) {
      if (audioNote.size > MAX_AUDIO_SIZE) {
        return { success: false, message: 'Audio note must be less than 10MB' };
      }
      if (!ACCEPTED_AUDIO_TYPES.includes(audioNote.type)) {
        return { success: false, message: 'Audio must be MP3, WAV, WEBM, or OGG format' };
      }
    }

    const isUrgentRaw = formData.get('isUrgent');
    const isUnderWarrantyRaw = formData.get('isUnderWarranty');

    const data = {
      customerName: (formData.get('customerName') || '').toString(),
      phoneNumber: (formData.get('phoneNumber') || '').toString(),
      alternatePhone: (formData.get('alternatePhone') || '').toString(),
      fullAddress: (formData.get('fullAddress') || '').toString(),
      equipmentType: (formData.get('equipmentType') || '').toString(),
      brandModel: (formData.get('brandModel') || '').toString(),
      issueCategory: (formData.get('issueCategory') || '').toString(),
      issueDescription: (formData.get('issueDescription') || '').toString(),
      preferredVisitDate: (formData.get('preferredVisitDate') || '').toString(),
      preferredTimeSlot: (formData.get('preferredTimeSlot') || '').toString(),
      isUrgent: isUrgentRaw === 'true' ? 'true' : 'false',
      isUnderWarranty: isUnderWarrantyRaw === 'true' ? 'true' : 'false',
      warrantyProofType: (formData.get('warrantyProofType') || '').toString(),
      purchaseDate: (formData.get('purchaseDate') || '').toString(),
    };

    const validated = serviceRequestSchema.parse(data);

    const toEmail = process.env.SERVICE_REQUEST_EMAIL_TO || process.env.JOB_APPLICATION_EMAIL_TO || process.env.SENDER_EMAIL;
    if (!toEmail) {
      console.error('No recipient configured for service requests. Check SERVICE_REQUEST_EMAIL_TO / JOB_APPLICATION_EMAIL_TO / SENDER_EMAIL env vars.');
      return { success: false, message: 'Service temporarily unavailable. Please contact us by phone.' };
    }

    const subject = `New Service Request - ${validated.customerName}`;

    const textBody = `
New service request received:

Name: ${validated.customerName}
Phone: ${validated.phoneNumber}
Alternate Phone: ${validated.alternatePhone || '-'}

Address: ${validated.fullAddress}

Equipment Type: ${validated.equipmentType}
Brand / Model: ${validated.brandModel || '-'}

Issue Category: ${validated.issueCategory}
Issue Description:
${validated.issueDescription}

Preferred Visit Date: ${validated.preferredVisitDate || '-'}
Preferred Time Slot: ${validated.preferredTimeSlot || '-'}

Urgent: ${validated.isUrgent === 'true' ? 'Yes' : 'No'}

Under Warranty: ${validated.isUnderWarranty === 'true' ? 'Yes' : 'No'}
Warranty Proof: ${validated.warrantyProofType || '-'}
Purchase Date: ${validated.purchaseDate || '-'}
    `.trim();

    const htmlBody = `
      <h2>New Service Request</h2>
      <p><strong>Name:</strong> ${validated.customerName}</p>
      <p><strong>Phone:</strong> ${validated.phoneNumber}</p>
      <p><strong>Alternate Phone:</strong> ${validated.alternatePhone || '-'}</p>
      <p><strong>Address:</strong> ${validated.fullAddress}</p>
      <hr />
      <p><strong>Equipment Type:</strong> ${validated.equipmentType}</p>
      <p><strong>Brand / Model:</strong> ${validated.brandModel || '-'}</p>
      <p><strong>Issue Category:</strong> ${validated.issueCategory}</p>
      <p><strong>Issue Description:</strong></p>
      <p>${validated.issueDescription.replace(/\n/g, '<br/>')}</p>
      <hr />
      <p><strong>Preferred Visit Date:</strong> ${validated.preferredVisitDate || '-'}</p>
      <p><strong>Preferred Time Slot:</strong> ${validated.preferredTimeSlot || '-'}</p>
      <p><strong>Urgent:</strong> ${validated.isUrgent === 'true' ? 'Yes' : 'No'}</p>
      <hr />
      <p><strong>Under Warranty:</strong> ${validated.isUnderWarranty === 'true' ? 'Yes' : 'No'}</p>
      <p><strong>Warranty Proof:</strong> ${validated.warrantyProofType || '-'}</p>
      <p><strong>Purchase Date:</strong> ${validated.purchaseDate || '-'}</p>
    `;

    const attachments: { filename: string; content: Buffer; type?: string }[] = [];

    if (photo && photo.size > 0) {
      const buffer = Buffer.from(await photo.arrayBuffer());
      attachments.push({
        filename: (photo as any).name || 'issue-photo.jpg',
        content: buffer,
        type: photo.type,
      });
    }

    if (audioNote && audioNote.size > 0) {
      const buffer = Buffer.from(await audioNote.arrayBuffer());
      attachments.push({
        filename: (audioNote as any).name || 'issue-audio.webm',
        content: buffer,
        type: audioNote.type,
      });
    }

    try {
      await sendEmail({
        to: toEmail,
        subject,
        html: htmlBody,
        text: textBody,
        attachments,
      });
    } catch (err) {
      console.error('Service request email send error:', err, {
        hasResendKey: !!process.env.RESEND_API_KEY,
        toEmail,
      });
      return {
        success: false,
        message: 'We could not send your request right now. Please call or WhatsApp us.',
      };
    }

    return {
      success: true,
      message: 'Service request submitted successfully! We will contact you soon to confirm the visit.',
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Service request validation error:', error.flatten());
      return { success: false, message: 'Please check your form details.' };
    }
    console.error('Service request error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}

