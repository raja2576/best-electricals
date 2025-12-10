'use client';

import { motion } from 'framer-motion';
import { Trophy, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { AnimatedCounter } from './animated-counter';

export function ExperienceShowcase() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-background via-secondary/40 to-background">
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-[-10%] h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="absolute -bottom-40 right-[-10%] h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 space-y-12">
        {/* Top heading + tagline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-background/80 border border-emerald-500/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 blink-dot" />
            Most Trusted in Ranchi
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Why People <span className="text-accent">Love Best Electricals</span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground">
            Real experience, real reviews, real trust. From homes to businesses, Ranchi
            chooses us when it truly matters.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* 3000+ repairs */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl border border-white/5 bg-background/80 p-6 shadow-lg backdrop-blur-xl"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-500/15 blur-2xl" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/80 shadow-md shadow-emerald-500/40">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Repair Experience</p>
                <p className="text-2xl md:text-3xl font-extrabold">
                  3000<span className="align-top text-lg">+</span>
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Motors, pumps, submersibles – we&apos;ve handled thousands of real-world
              breakdowns with successful fixes.
            </p>
          </motion.div>

          {/* Google Maps trust box */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl border border-white/5 bg-background/80 p-6 shadow-lg backdrop-blur-xl"
          >
            <div className="absolute -left-10 -bottom-10 h-28 w-28 rounded-full bg-sky-500/15 blur-2xl" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/80 shadow-md shadow-sky-500/40">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Loved on Google Maps</p>
                <p className="text-xl md:text-2xl font-bold">
                  Trusted the most in Ranchi
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Customers repeatedly choose &ldquo;Best Electricals&rdquo; when they search
              for reliable motor & pump service in Ranchi.
            </p>
          </motion.div>

          {/* Awards box */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl border border-white/5 bg-background/80 p-6 shadow-lg backdrop-blur-xl"
          >
            <div className="absolute right-[-12%] top-[-12%] h-24 w-24 rounded-full bg-amber-500/20 blur-2xl" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/90 shadow-md shadow-amber-500/50">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Awards & Recognition</p>
                <p className="text-xl md:text-2xl font-bold">
                  Best Service Centre
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Awarded as a leading service centre multiple times – thanks to consistent
              quality & quick response.
            </p>
          </motion.div>
        </motion.div>
{/* Hinglish CTA strip – cleaner & more premium */}
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.15 }}
  className="relative overflow-hidden rounded-3xl border border-border bg-card/90 px-6 py-8 md:px-10 md:py-10 shadow-lg backdrop-blur"
>
  {/* subtle glow */}
  <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.20),_transparent_70%)]" />

  <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
    {/* Left text */}
    <div className="space-y-3">
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
        <span className="h-2 w-2 rounded-full bg-emerald-400 blink-dot" />
        Trusted by thousands in Ranchi
      </div>

      <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-snug">
        Motor service krwana hai?{' '}
        <span className="text-accent font-extrabold">
          Best Electricals hai na! 🔧⚡
        </span>
      </h3>

      <p className="text-sm md:text-base text-muted-foreground max-w-xl">
        Pump atak gaya ho, motor garam ho rahi ho, ya baar-baar trip ho raha ho –
        ek hi naam yaad rakhna hai. Fast diagnosis, honest advice, aur
        long-lasting repair.
      </p>
    </div>

    {/* Right compact stats column */}
  <div className="grid grid-cols-1 gap-3 min-w-[230px]">

{/* Total Experience */}
<div className="rounded-2xl border border-border bg-background/80 px-4 py-3 shadow-sm">
  <p className="text-xs text-muted-foreground mb-1">Total experience</p>
  <p className="text-xl font-extrabold flex items-baseline gap-1">
    <AnimatedCounter from={0} to={3000} duration={15} />
    <span className="text-sm align-top">+ jobs</span>
  </p>
  <p className="text-[11px] text-muted-foreground">
    Motors, pumps &amp; submersibles repaired.
  </p>
</div>



  {/* Google Maps Trust */}
  <div className="rounded-2xl border border-border bg-background/80 px-4 py-3 shadow-sm flex items-center justify-between gap-3">
    <div>
      <p className="text-xs text-muted-foreground mb-1">People&apos;s choice</p>
      <p className="text-sm font-semibold">Most trusted on Google Maps</p>
      <p className="text-[11px] text-muted-foreground">Top-rated in Ranchi area.</p>
    </div>
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-0.5 text-amber-400 text-lg leading-none">
        <span>★★★★★</span>
      </div>
      <span className="text-[11px] text-muted-foreground">customer love</span>
    </div>
  </div>

  {/* Award Block */}
  <div className="rounded-2xl border border-border bg-background/80 px-4 py-3 shadow-sm flex items-center gap-3">
    
   
    <div className="space-y-0.5">
      <p className="text-xs font-semibold text-foreground">
        Best Service Centre
      </p>
      <p className="text-[11px] text-muted-foreground">
        Consistently recognised for reliable repairs.
      </p>
    </div>
  </div>

</div>

  </div>
</motion.div>

      </div>
    </section>
  );
}
