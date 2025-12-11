'use server';

import { z } from 'zod';
import { sendJobApplicationEmail } from '@/lib/sendJobApplicationEmail';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const jobApplicationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  fullAddress: z.string().min(5, 'Full address is required'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  qualification: z.string().min(1, 'Qualification is required'),
  age: z.string().min(1, 'Age is required'),
  sex: z.string().min(1, 'Please select a gender'),
  dob: z.string().min(1, 'Date of birth is required'),
  aadhaarNumber: z.string().min(12, 'Aadhaar number must be 12 digits'),
  panNumber: z.string().min(10, 'PAN number is required'),
  jobCategory: z.string().min(1, 'Please select a job category'),
  agreeTerms: z.string().refine((val) => val === 'true', 'You must agree to terms'),
  agreeDisclaimer: z.string().refine((val) => val === 'true', 'You must agree to disclaimer'),
  signature: z.string().min(2, 'Signature is required'),
  signatureDate: z.string().min(1, 'Date is required'),
});

type JobAppData = z.infer<typeof jobApplicationSchema>;

export async function submitJobApplication(prevState: any, formData: FormData) {
  try {
    const photo = (formData.get('photo') as File | null) ?? null;

    // Validate presence of photo
    if (!photo || photo.size === 0) {
      return {
        success: false,
        message: 'Please upload a photo (passport size).',
      };
    }

    // Validate photo size
    if (photo.size > MAX_FILE_SIZE) {
      return {
        success: false,
        message: 'Photo size must be less than 5MB.',
      };
    }

    // Validate photo type
    if (!ACCEPTED_IMAGE_TYPES.includes(photo.type)) {
      return {
        success: false,
        message: 'Photo must be a JPEG, PNG, or WebP image.',
      };
    }

    // Build data object from formData (explicit string conversion)
    const data = {
      name: String(formData.get('name') || ''),
      fullAddress: String(formData.get('fullAddress') || ''),
      phoneNumber: String(formData.get('phoneNumber') || ''),
      qualification: String(formData.get('qualification') || ''),
      age: String(formData.get('age') || ''),
      sex: String(formData.get('sex') || ''),
      dob: String(formData.get('dob') || ''),
      aadhaarNumber: String(formData.get('aadhaarNumber') || ''),
      panNumber: String(formData.get('panNumber') || ''),
      jobCategory: String(formData.get('jobCategory') || ''),
      // Ensure booleans are sent as explicit 'true' / 'false' strings
      agreeTerms: formData.get('agreeTerms') === 'true' ? 'true' : 'false',
      agreeDisclaimer: formData.get('agreeDisclaimer') === 'true' ? 'true' : 'false',
      signature: String(formData.get('signature') || ''),
      signatureDate: String(formData.get('signatureDate') || ''),
    };

    const validated: JobAppData = jobApplicationSchema.parse(data);

    // optional small delay (keeps UX consistent)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Send the job application email (SendGrid wrapper)
    try {
      await sendJobApplicationEmail(validated, photo);
    } catch (sendErr) {
      // Log full error for Netlify function logs (do NOT leak secrets to users)
      console.error('Job application email send error:', sendErr, {
        hasSendgridKey: !!process.env.SENDGRID_API_KEY,
        hasSenderEmail: !!process.env.SENDER_EMAIL,
        toEmail: !!process.env.JOB_APPLICATION_EMAIL_TO,
      });

      return {
        success: false,
        message:
          'We could not send your application by email right now. Please try again or contact us directly via phone.',
      };
    }

    return {
      success: true,
      message:
        'Application submitted successfully! We will review it and get back to you soon.',
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Job application validation errors:', error.flatten());
      return {
        success: false,
        errors: error.flatten().fieldErrors,
        message: 'Please check your form for errors.',
      };
    }

    console.error('Unexpected job application error:', error);
    return {
      success: false,
      message: 'Something went wrong. Please try again.',
    };
  }
}
