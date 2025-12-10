'use client';

import { motion } from 'framer-motion';
import { Package, Zap, Droplets, Wind, Gauge } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const spareParts = [
  {
    category: 'Motor Parts',
    icon: Zap,
    items: [
      'Winding wire (various gauges)',
      'Motor terminals',
      'Bearings and bushings',
      'Capacitors',
      'Motor shaft couplings',
      'Motor rewinding services',
    ],
  },
  {
    category: 'Pump Components',
    icon: Droplets,
    items: [
      'Pump impellers',
      'Pump seals and gaskets',
      'Check valves',
      'Delivery pipes',
      'Submersible motor components',
      'Strainers and filters',
    ],
  },
  {
    category: 'Electrical Parts',
    icon: Gauge,
    items: [
      'Switches and circuit breakers',
      'Control relays',
      'Contactors',
      'Electrical wire and cables',
      'Terminal boxes',
      'Cable glands and fittings',
    ],
  },
  {
    category: 'Fasteners & Hardware',
    icon: Package,
    items: [
      'Bolts, nuts, and washers',
      'Allen keys and spanners',
      'Grease and lubricants',
      'Insulating tapes',
      'Heat shrink tubes',
      'Electrical connectors',
    ],
  },
];

const services = [
  {
    title: 'Motor Rewinding',
    description: 'Professional motor rewinding with quality assurance',
  },
  {
    title: 'Parts Supply',
    description: 'Genuine spare parts available in stock',
  },
  {
    title: 'Consultation',
    description: 'Expert advice on equipment selection',
  },
  {
    title: 'Same Day Service',
    description: 'Quick delivery for urgent requirements',
  },
];

export default function SparePartsPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Spare Parts & Components</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Complete range of genuine spare parts and components for motors, pumps, and electrical equipment
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Available Parts</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We stock a wide variety of spare parts for all types of electrical equipment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {spareParts.map((part, index) => (
              <motion.div
                key={part.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                      <part.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{part.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {part.items.map((item) => (
                        <li key={item} className="text-sm text-muted-foreground flex items-start">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 mt-1.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Additional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond spare parts, we offer specialized services to keep your equipment running
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glassmorphism-card h-full hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Need Something Specific?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              If you don't see what you're looking for, contact us directly. We can source most parts and provide expert recommendations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/service-request">Request Service</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Shop Location & Hours</h3>
            <p className="text-muted-foreground mb-4">
              RS Complex, Beside Minakshi Cinema Hall, Ratu Road, Ranchi, Jharkhand 834001
            </p>
            <p className="text-muted-foreground mb-2">
              <strong>Hours:</strong> 10:00 AM - 7:00 PM (Monday - Saturday)
            </p>
            <p className="text-muted-foreground">
              <strong>Phone:</strong> <a href="tel:9304086993" className="text-primary hover:underline">9304086993</a> | <a href="tel:9771163926" className="text-primary hover:underline">9771163926</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
