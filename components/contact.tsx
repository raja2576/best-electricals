'use client';

import { MapPin, Phone, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Contact() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visit us or reach out for any inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            {/* LOCATION CARD */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Our Location</h3>
                    <p className="text-muted-foreground text-sm">
                      RS Complex, Beside Minakshi Cinema Hall
                      <br />
                      Ratu Road, Ranchi, Jharkhand 834001
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* PHONE CARD */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Phone</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="tel:9304086993" className="text-primary hover:underline">
                        9304086993
                      </a>
                      <br />
                      <a href="tel:9771163926" className="text-primary hover:underline">
                        9771163926
                      </a>
                    </p>
                    <p className="text-muted-foreground text-xs mt-2">
                      Available for emergencies
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* BUSINESS HOURS CARD */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      Monday - Saturday: 10:00 AM - 7:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA BUTTON */}
            <Button asChild className="w-full">
              <Link href="/contact">View Full Contact Details</Link>
            </Button>
          </div>

          {/* GOOGLE MAP – USING YOUR EXACT PLACE COORDINATES & NAME */}
          <div className="h-[500px] rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?ll=23.3788029,85.311331&q=BEST+ELECTRICALS+(CRI+Authorised+Service+Center)&z=18&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
