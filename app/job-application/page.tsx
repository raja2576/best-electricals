'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Upload, Loader2, AlertCircle } from 'lucide-react';
import { submitJobApplication } from './actions';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  fullAddress: z.string().min(5, 'Full address is required'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  qualification: z.string().min(1, 'Qualification is required'),
  age: z.string().min(1, 'Age is required'),
  sex: z.enum(['Male', 'Female', 'Other']),
  dob: z.string().min(1, 'Date of birth is required'),
  aadhaarNumber: z.string().min(12, 'Aadhaar number must be 12 digits'),
  panNumber: z.string().min(10, 'PAN number is required').regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format'),
  jobCategory: z.enum(['Helper', 'Winder', 'Complaint', 'FieldMechanic', 'AllRounder']),
  photo: z.any().refine((file) => file && file.size > 0, 'Photo is required'),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the employment terms',
  }),
  agreeDisclaimer: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the disclaimer',
  }),
  signature: z.string().min(2, 'Signature is required'),
  signatureDate: z.string().min(1, 'Date is required'),
});

type FormType = z.infer<typeof formSchema>;

export default function JobApplicationPage() {
  const [isPending, setIsPending] = React.useState(false);
  const [state, setState] = React.useState<{ success?: boolean; message?: string }>({});
  const [photoName, setPhotoName] = React.useState<string>('');
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const alertRef = React.useRef<HTMLDivElement | null>(null);

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      fullAddress: '',
      phoneNumber: '',
      qualification: '',
      age: '',
      sex: 'Male',
      dob: '',
      aadhaarNumber: '',
      panNumber: '',
      jobCategory: 'Helper',
      photo: undefined as any,
      agreeTerms: false,
      agreeDisclaimer: false,
      signature: '',
      signatureDate: '',
    },
  });

  React.useEffect(() => {
    if (state.message && alertRef.current) {
      alertRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      alertRef.current.focus();
    }
  }, [state.message]);

  const onSubmit = async (values: FormType) => {
    setIsPending(true);
    setState({});

    try {
      const formData = new FormData();
      formData.append('name', String(values.name));
      formData.append('fullAddress', String(values.fullAddress));
      formData.append('phoneNumber', String(values.phoneNumber));
      formData.append('qualification', String(values.qualification));
      formData.append('age', String(values.age));
      formData.append('sex', String(values.sex));
      formData.append('dob', String(values.dob));
      formData.append('aadhaarNumber', String(values.aadhaarNumber));
      formData.append('panNumber', String(values.panNumber));
      formData.append('jobCategory', String(values.jobCategory));
      formData.append('signature', String(values.signature));
      formData.append('signatureDate', String(values.signatureDate));
      formData.append('agreeTerms', values.agreeTerms ? 'true' : 'false');
      formData.append('agreeDisclaimer', values.agreeDisclaimer ? 'true' : 'false');

      const photoFile = (values as any).photo as File | undefined;
      if (photoFile && photoFile instanceof File) {
        formData.append('photo', photoFile);
      }

      const result = await submitJobApplication(null, formData);
      setState(result as any);

      if (result.success) {
        form.reset();
        setPhotoName('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('Submit error (client):', err);
      setState({ success: false, message: 'Unexpected error. Please try again.' });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card>
          <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold mb-2">BEST ELECTRICALS</h1>
              <p className="text-sm text-muted-foreground">9304086993 | 9771163926</p>
              <p className="text-sm text-muted-foreground">RS Complex, Beside Minakshi Cinema Hall, Ratu Road, Ranchi</p>
            </div>
            <CardTitle className="text-2xl">Job Application Form</CardTitle>
            <CardDescription>
              Please fill out all fields carefully. This form is used for employment screening.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            {/* ALERT — updated styling: bold blue text for success */}
            <div ref={alertRef} tabIndex={-1} aria-live="polite" aria-atomic="true" className="mb-6">
              {state.message && (
                <Alert className={`mb-6 ${state.success ? 'border-green-500 bg-green-50' : 'border-destructive bg-red-50'}`}>
                  {state.success ? (
                    <CheckCircle2 className="h-5 w-5 text-blue-700" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}

                  {/* Success message: bold blue text; Error message: default destructive */}
                  <AlertDescription className={`ml-3 ${state.success ? 'font-extrabold text-blue-700' : 'ml-3'}`}>
                    {state.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* (form content unchanged) */}
                {/* Applicant Details Section */}
                <div className="border rounded-lg p-6 bg-secondary/50">
                  <h3 className="text-xl font-semibold mb-6">Applicant Details</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fullAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Address</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Complete residential address" rows={2} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+91" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="qualification"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Qualification</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 10th, 12th, ITI, Diploma" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Age" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="sex"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sex</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dob"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth (DOB)</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="aadhaarNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Aadhaar Number</FormLabel>
                          <FormControl>
                            <Input placeholder="12-digit Aadhaar number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="panNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>PAN Number</FormLabel>
                          <FormControl>
                            <Input placeholder="PAN number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Job Category Section */}
                <div className="border rounded-lg p-6 bg-secondary/50">
                  <h3 className="text-xl font-semibold mb-6">Position Applied For</h3>
                  <FormField
                    control={form.control}
                    name="jobCategory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select position" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Helper">Helper</SelectItem>
                            <SelectItem value="Winder">Winder</SelectItem>
                            <SelectItem value="Complaint">Complaint</SelectItem>
                            <SelectItem value="FieldMechanic">Field Mechanic</SelectItem>
                            <SelectItem value="AllRounder">All Rounder</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Employment Terms */}
                <div className="border rounded-lg p-6 bg-blue-50 dark:bg-blue-950/30">
                  <h3 className="text-xl font-semibold mb-6">Employment Terms (Please Read Carefully)</h3>
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium">Salary Range</span>
                      <span>₹8,000 - ₹10,000 per month</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Work Time</span>
                      <span>10:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Paid Leaves</span>
                      <span>No paid leaves (Not Paid If Absent for that day)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Increment Rate</span>
                      <span>5% per year</span>
                    </div>
                  </div>

                  <FormField
                    control={form.control}
                    name="agreeTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel className="font-normal">
                          I agree to the above employment terms and conditions
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                  {form.formState.errors.agreeTerms && (
                    <p className="text-sm text-destructive mt-2">{(form.formState.errors.agreeTerms as any).message}</p>
                  )}
                </div>

                {/* Photo Upload */}
                <div className="border rounded-lg p-6 bg-secondary/50">
                  <h3 className="text-xl font-semibold mb-6">Photo</h3>
                  <FormField
                    control={form.control}
                    name="photo"
                    render={({ field: { onChange, ref } }) => (
                      <FormItem>
                        <FormLabel>Paste Photo (Passport Size)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-4">
                            <input
                              ref={(el) => {
                                fileInputRef.current = el;
                                if (typeof ref === 'function') ref(el);
                                else if (ref && 'current' in ref) (ref as any).current = el;
                              }}
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  onChange(file);
                                  setPhotoName(file.name);
                                } else {
                                  onChange(undefined);
                                  setPhotoName('');
                                }
                              }}
                            />
                            {photoName && (
                              <span className="text-sm text-green-600">{photoName}</span>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Disclaimer */}
                <div className="border rounded-lg p-6 bg-red-50 dark:bg-red-950/20">
                  <h3 className="text-xl font-semibold mb-4">Disclaimer</h3>
                  <p className="text-sm mb-4 leading-relaxed">
                    I, the applicant, understand and agree that if I am found to have stolen anything or if evidence
                    of theft is discovered, my employment will be terminated immediately.
                  </p>

                  <FormField
                    control={form.control}
                    name="agreeDisclaimer"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel className="font-normal">
                          I have read and understood the disclaimer
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                  {form.formState.errors.agreeDisclaimer && (
                    <p className="text-sm text-destructive mt-2">{(form.formState.errors.agreeDisclaimer as any).message}</p>
                  )}
                </div>

                {/* Declaration */}
                <div className="border rounded-lg p-6 bg-secondary/50">
                  <h3 className="text-xl font-semibold mb-6">Applicant Declaration and Signature</h3>
                  <p className="text-sm mb-6 leading-relaxed">
                    I hereby declare that the information provided above is true and correct to the best of my
                    knowledge. I have read and understood the terms of employment and the disclaimer.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="signature"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Applicant Signature</FormLabel>
                          <FormControl>
                            <Input placeholder="Sign here with your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="signatureDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Submit Application
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
