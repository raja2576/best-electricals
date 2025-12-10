'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const contactDetails = {
    phone1: '9304086993',
    phone2: '9771163926',
    alternatePhone: '097711 63926',
    address: 'RS Complex, Beside Minakshi Cinema Hall, Ratu Road, Ranchi',
    fullAddress:
      'Best Electricals, RS Complex, Rani Sati Lane, Ratu Rd, Beside Minakshi Cinema Hall, Ranchi, Jharkhand 834001',
    area: 'Ranchi',
    hours: 'Opens 10 AM (Closed on Sundays)',
  };

  const googlePlaceUrl =
    'https://www.google.com/maps/place/BEST+ELECTRICALS+(CRI+Authorised+Service+Center)/@23.3788029,85.3090779,18z/data=!4m10!1m2!2m1!1sBEST+ELECTRICALS+RS+Complex+Ratu+Road+Ranchi+Jharkhand+834001!3m6!1s0x39f4e0e19c710eaf:0x863f96deec2d27f6!8m2!3d23.3788029!4d85.311331!15sCj1CRVNUIEVMRUNUUklDQUxTIFJTIENvbXBsZXggUmF0dSBSb2FkIFJhbmNoaSBKaGFya2hhbmQgODM0MDAxWj8iPWJlc3QgZWxlY3RyaWNhbHMgcnMgY29tcGxleCByYXR1IHJvYWQgcmFuY2hpIGpoYXJraGFuZCA4MzQwMDGSAQ1wdW1wX3N1cHBsaWVy4AEA!16s%2Fg%2F11btvg9gnc?hl=en-US';

  return (
    <div className="min-h-screen">
      {/* Page Title Section */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Visit our service center or reach out to us for all your electrical repair
              needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Details Cards */}
            <div className="space-y-6">
              {/* Location Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Our Location</h3>

                        <p className="text-muted-foreground leading-relaxed">
                          {contactDetails.address}
                        </p>

                        <p className="text-muted-foreground text-sm mt-2">
                          {contactDetails.fullAddress}
                        </p>

                        <p className="text-muted-foreground text-sm mt-2">
                          <strong>Area Served:</strong> {contactDetails.area}
                        </p>

                        <Button
                          size="sm"
                          variant="outline"
                          className="mt-4"
                          onClick={() => window.open(googlePlaceUrl, '_blank')}
                        >
                          <Navigation className="h-4 w-4 mr-2" />
                          Get Directions
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Phone</h3>

                        <p className="text-muted-foreground mb-2">
                          <strong>Primary:</strong>{' '}
                          <a
                            href={`tel:${contactDetails.phone1}`}
                            className="text-primary hover:underline"
                          >
                            {contactDetails.phone1}
                          </a>
                        </p>

                        <p className="text-muted-foreground mb-2">
                          <strong>Secondary:</strong>{' '}
                          <a
                            href={`tel:${contactDetails.phone2}`}
                            className="text-primary hover:underline"
                          >
                            {contactDetails.phone2}
                          </a>
                        </p>

                        <p className="text-muted-foreground">
                          <strong>Alternate:</strong>{' '}
                          <a
                            href={`tel:${contactDetails.alternatePhone}`}
                            className="text-primary hover:underline"
                          >
                            {contactDetails.alternatePhone}
                          </a>
                        </p>

                        <p className="text-sm text-muted-foreground mt-2">
                          Available for emergency service calls
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Business Hours</h3>

                        <p className="text-muted-foreground mb-2">
                          <strong>Work Hours:</strong> 10:00 AM – 7:00 PM
                        </p>

                        <p className="text-muted-foreground">
                          <strong>Schedule:</strong> {contactDetails.hours}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Google Map – using your exact coordinates and place name */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-[600px] rounded-lg overflow-hidden shadow-xl"
            >
              <iframe
                src="https://www.google.com/maps?ll=23.3788029,85.311331&q=BEST+ELECTRICALS+(CRI+Authorised+Service+Center)&z=18&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose BEST ELECTRICALS?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">Professional</div>
                <p className="text-muted-foreground">
                  Expert technicians with years of experience
                </p>
              </div>

              <div>
                <div className="text-4xl font-bold text-primary mb-2">Reliable</div>
                <p className="text-muted-foreground">
                  Fast service with quality guaranteed
                </p>
              </div>

              <div>
                <div className="text-4xl font-bold text-primary mb-2">Honest</div>
                <p className="text-muted-foreground">Fair pricing with no hidden costs</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
