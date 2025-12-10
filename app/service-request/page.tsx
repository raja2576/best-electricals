'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { submitServiceRequest } from './actions';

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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Alert, AlertDescription } from '@/components/ui/alert';

import {
  Wrench,
  Phone,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Upload,
  Mic,
  ShieldCheck,
  Loader2,
} from 'lucide-react';

const formSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  alternatePhone: z.string().optional(),
  fullAddress: z.string().min(5, 'Full address is required'),
  equipmentType: z.string().min(1, 'Please select equipment type'),
  brandModel: z.string().optional(),
  issueCategory: z.string().min(1, 'Please select an issue type'),
  issueDescription: z.string().min(5, 'Please describe the issue in detail'),
  preferredVisitDate: z.string().optional(),
  preferredTimeSlot: z.string().optional(),
  isUrgent: z.boolean().optional(),
  isUnderWarranty: z.boolean().optional(),
  warrantyProofType: z.string().optional(),
  purchaseDate: z.string().optional(),
  photo: z.any().optional(),
  audioNote: z.any().optional(),
});

export default function ServiceRequestPage() {
  const [state, setState] = React.useState<{ success: boolean; message: string }>({
    success: false,
    message: '',
  });
  const [isPending, setIsPending] = React.useState(false);

  const [photoName, setPhotoName] = React.useState<string>('');
  const [audioName, setAudioName] = React.useState<string>('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: '',
      phoneNumber: '',
      alternatePhone: '',
      fullAddress: '',
      equipmentType: '',
      brandModel: '',
      issueCategory: '',
      issueDescription: '',
      preferredVisitDate: '',
      preferredTimeSlot: '',
      isUrgent: false,
      isUnderWarranty: false,
      warrantyProofType: '',
      purchaseDate: '',
    },
  });

  const watchIsUnderWarranty = form.watch('isUnderWarranty');

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsPending(true);
    setState({ success: false, message: '' });

    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (key === 'photo' || key === 'audioNote') return;
      if (value !== undefined && value !== null) {
        if (typeof value === 'boolean') {
          formData.append(key, value ? 'true' : 'false');
        } else {
          formData.append(key, String(value));
        }
      }
    });

    if (values.photo && values.photo instanceof File) {
      formData.append('photo', values.photo);
    }
    if (values.audioNote && values.audioNote instanceof File) {
      formData.append('audioNote', values.audioNote);
    }

    const result = await submitServiceRequest(null, formData);
    setState(result);
    setIsPending(false);

    if (result.success) {
      form.reset();
      setPhotoName('');
      setAudioName('');
    }
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-background to-secondary/40">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Best Electricals · Service Request
                </p>
                <CardTitle className="text-2xl md:text-3xl mt-1 flex items-center gap-2">
                  <Wrench className="h-6 w-6 text-primary" />
                  Book a Service Visit
                </CardTitle>
                <CardDescription className="mt-2">
                  Motors, pumps, submersibles — tell us the issue, we&apos;ll handle the rest.
                </CardDescription>
              </div>
              <div className="hidden md:flex flex-col items-end text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  <span>9304086993 / 9771163926</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="h-4 w-4" />
                  <span>RS Complex, Ratu Road, Ranchi</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6 pb-8">
            {state.message && (
              <Alert
                className={`mb-6 ${
                  state.success
                    ? 'border-green-500/70 bg-green-50 dark:bg-green-950/20'
                    : 'border-destructive/70 bg-red-50 dark:bg-red-950/20'
                }`}
              >
                {state.success ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-destructive" />
                )}
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Basic Info */}
                <div className="border rounded-lg p-6 bg-secondary/40">
                  <h3 className="text-lg font-semibold mb-4">Your Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="customerName"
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
                      name="alternatePhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Alternate Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="Alternate contact" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fullAddress"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Full Address</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="House no, street, landmark, area, city"
                              rows={2}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Equipment, Issue & Warranty */}
                <div className="border rounded-lg p-6 bg-secondary/40">
                  <h3 className="text-lg font-semibold mb-4">Equipment, Issue & Warranty</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="equipmentType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Equipment Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select equipment" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Water Pump">Water Pump</SelectItem>
                              <SelectItem value="Submersible Motor">Submersible Motor</SelectItem>
                              <SelectItem value="Monoblock Motor">Monoblock Motor</SelectItem>
                              <SelectItem value="Motor Rewinding">Motor Rewinding</SelectItem>
                              <SelectItem value="Electrical Wiring">Electrical Wiring</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="brandModel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Brand / Model (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., CRI 1HP, Kirloskar, etc." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="issueCategory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Issue Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select issue" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Not starting">Motor not starting</SelectItem>
                              <SelectItem value="Low pressure">Low water pressure</SelectItem>
                              <SelectItem value="Noise vibration">Noise / Vibration</SelectItem>
                              <SelectItem value="Overheating">Overheating / Smell</SelectItem>
                              <SelectItem value="Tripping MCB">MCB / Fuse tripping</SelectItem>
                              <SelectItem value="Leakage">Water leakage issue</SelectItem>
                              <SelectItem value="Other">Other / Not sure</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preferredVisitDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Visit Date (Optional)</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preferredTimeSlot"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Time Slot (Optional)</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Any time" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Morning">Morning (10 AM – 1 PM)</SelectItem>
                              <SelectItem value="Afternoon">Afternoon (1 PM – 4 PM)</SelectItem>
                              <SelectItem value="Evening">Evening (4 PM – 7 PM)</SelectItem>
                              <SelectItem value="Any">Any time</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Urgent */}
                    <FormField
                      control={form.control}
                      name="isUrgent"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2 flex flex-row items-start space-x-3 space-y-0 mt-2">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-normal">
                            This is urgent (no water / critical issue)
                          </FormLabel>
                        </FormItem>
                      )}
                    />

                    {/* Warranty block */}
                    <div className="md:col-span-2 border rounded-lg p-4 bg-background/70 flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">
                          Warranty Information (helps us guide you better)
                        </span>
                      </div>

                      <FormField
                        control={form.control}
                        name="isUnderWarranty"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Motor / pump is still under company warranty
                            </FormLabel>
                          </FormItem>
                        )}
                      />

                      {watchIsUnderWarranty && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          <FormField
                            control={form.control}
                            name="warrantyProofType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Warranty Proof</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select proof type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Bill">Bill / Invoice</SelectItem>
                                    <SelectItem value="WarrantyCard">Warranty Card</SelectItem>
                                    <SelectItem value="Online">
                                      Online Purchase (Amazon, Flipkart, etc.)
                                    </SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="purchaseDate"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Approx. Purchase Date</FormLabel>
                                <FormControl>
                                  <Input type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}

                      <p className="text-xs text-muted-foreground">
                        If it&apos;s under warranty, we can tell you if work will be chargeable or
                        covered as per company policy.
                      </p>
                    </div>

                    <FormField
                      control={form.control}
                      name="issueDescription"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Describe the Issue</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe what is happening. Example: Pump runs but no water comes, noise from motor, smells burnt, etc."
                              rows={4}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            The more details you share, the faster we can diagnose the problem.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Attachments */}
                <div className="border rounded-lg p-6 bg-secondary/40">
                  <h3 className="text-lg font-semibold mb-4">Add Photo / Audio (Optional)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    You can upload a photo of the setup or record an audio note explaining the
                    problem. This helps us come prepared.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Photo */}
                    <FormField
                      control={form.control}
                      name="photo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Photo (Pump / Wiring / Setup)</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-3">
                              <Input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                name={field.name}
                                ref={field.ref}
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    field.onChange(file);
                                    setPhotoName(file.name);
                                  } else {
                                    field.onChange(undefined);
                                    setPhotoName('');
                                  }
                                }}
                              />
                              {photoName && (
                                <span className="text-xs text-green-600">{photoName}</span>
                              )}
                            </div>
                          </FormControl>
                          <FormDescription>Optional – Max 5MB</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Audio */}
                    <FormField
                      control={form.control}
                      name="audioNote"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Audio Note (Explain the Issue)</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-3">
                              <Input
                                type="file"
                                accept="audio/*"
                                name={field.name}
                                ref={field.ref}
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    field.onChange(file);
                                    setAudioName(file.name);
                                  } else {
                                    field.onChange(undefined);
                                    setAudioName('');
                                  }
                                }}
                              />
                              <Mic className="h-4 w-4 text-muted-foreground" />
                              {audioName && (
                                <span className="text-xs text-green-600">{audioName}</span>
                              )}
                            </div>
                          </FormControl>
                          <FormDescription>Optional – Max 10MB</FormDescription>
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
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Submit Service Request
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
