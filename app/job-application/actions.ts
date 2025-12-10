'use server';

import { z } from 'zod';
import { sendJobApplicationEmail } from '@/lib/mailer';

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

export async function submitJobApplication(prevState: any, formData: FormData) {
  try {
    const photo = formData.get('photo') as File;

    if (!photo || photo.size === 0) {
      return {
        success: false,
        message: 'Please upload a photo',
      };
    }

    if (photo.size > MAX_FILE_SIZE) {
      return {
        success: false,
        message: 'Photo size must be less than 5MB',
      };
    }

    if (!ACCEPTED_IMAGE_TYPES.includes(photo.type)) {
      return {
        success: false,
        message: 'Photo must be a JPEG, PNG, or WebP image',
      };
    }

    const data = {
      name: formData.get('name') || '',
      fullAddress: formData.get('fullAddress') || '',
      phoneNumber: formData.get('phoneNumber') || '',
      qualification: formData.get('qualification') || '',
      age: formData.get('age') || '',
      sex: formData.get('sex') || '',
      dob: formData.get('dob') || '',
      aadhaarNumber: formData.get('aadhaarNumber') || '',
      panNumber: formData.get('panNumber') || '',
      jobCategory: formData.get('jobCategory') || '',
      agreeTerms: formData.get('agreeTerms') ? 'true' : 'false',
      agreeDisclaimer: formData.get('agreeDisclaimer') ? 'true' : 'false',
      signature: formData.get('signature') || '',
      signatureDate: formData.get('signatureDate') || '',
    };

    const validated = jobApplicationSchema.parse(data);

    // Simulate processing delay (optional)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // 🔥 NEW: Send email with application details
    await sendJobApplicationEmail(validated, photo);

    return {
      success: true,
      message:
        'Application submitted successfully! We will review it and get back to you soon.',
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.flatten().fieldErrors,
        message: 'Please check your form for errors.',
      };
    }
    console.error('Job application submit error:', error);
    return {
      success: false,
      message: 'Something went wrong. Please try again.',
    };
  }
}
