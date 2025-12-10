'use client';

import { motion } from 'framer-motion';
import { Wrench, Zap, Droplets, Settings } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const services = [
  {
    icon: Wrench,
    title: 'Motor Repairs',
    description:
      'Expert repair and maintenance of electric motors of all types and sizes. Fast turnaround with quality guaranteed.',
    highlight: 'Single & three-phase motors',
    dotColor: 'bg-emerald-400',
  },
  {
    icon: Droplets,
    title: 'Water Pump Service',
    description:
      'Complete servicing and repair of water pumps and submersible motors. We keep your water flowing smoothly and reliably.',
    highlight: 'Boring, submersible & booster pumps',
    dotColor: 'bg-sky-400',
  },
  {
    icon: Zap,
    title: 'Power & Wiring Health Check',
    description:
      'Thorough inspection of wiring, earthing, and load. Prevent short circuits, overloads, and unexpected breakdowns.',
    highlight: 'Safety-first diagnostics',
    dotColor: 'bg-amber-400',
  },
  {
    icon: Settings,
    title: 'Spare Parts Supply',
    description:
      'Wide range of genuine spare parts and components kept in stock for quick replacement and minimal downtime.',
    highlight: 'Genuine & reliable parts',
    dotColor: 'bg-violet-400',
  },
];

export function Services() {
  return (
    <section className="relative py-20 overflow-hidden bg-secondary/40">
      {/* Soft gradient + glow background */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-accent/40 to-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-tr from-primary/40 to-accent/20 blur-3xl" />
      </div>

      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08)_0,_transparent_60%)]" />

      <div className="relative container mx-auto px-4">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/40 bg-background/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-md"
          >
            {/* Blinking green light before text */}
            <span className="h-2.5 w-2.5 rounded-full bg-green-500 blink-dot shadow-[0_0_8px_2px_rgba(34,197,94,0.8)]" />
            Trusted Electrical Solutions
          </motion.span>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Our <span className="text-accent">Services</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From minor issues to major breakdowns, we handle all your electrical and motor
            service needs under one roof.
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-2 h-1 w-24 origin-center rounded-full bg-gradient-to-r from-accent via-primary to-accent"
          />
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
              className="group h-full"
            >
              <Card className="h-full border border-white/5 bg-background/80 backdrop-blur-xl shadow-lg shadow-black/10 transition-all duration-300 group-hover:border-accent/60 group-hover:shadow-2xl group-hover:shadow-accent/20">
                <CardHeader className="space-y-4">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                    className="relative inline-flex"
                  >
                    {/* Glowing ring behind icon */}
                    <div className="absolute inset-0 rounded-xl bg-accent/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md shadow-accent/40 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                  </motion.div>

                  <CardTitle className="text-xl font-semibold">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>

                  {service.highlight && (
                    <div className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      <span
                        className={`mr-1.5 h-1.5 w-1.5 rounded-full blink-dot ${service.dotColor}`}
                      />
                      {service.highlight}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
