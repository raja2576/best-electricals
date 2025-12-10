'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { placeholderImages } from '@/lib/placeholder-images';

// Create a single slides array from hero + gallery
const slides = [
  placeholderImages.hero,
  ...(placeholderImages.gallery ?? []),
];

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-change slide every 5 seconds
  useEffect(() => {
    if (slides.length <= 1) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // 5000ms = 5 seconds

    return () => clearInterval(id);
  }, []);

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Background slideshow with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-full"
      >
        <motion.div
          key={currentSlide.url}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${currentSlide.url})`,
          }}
          aria-label={currentSlide.alt}
          role="img"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-4 h-full flex items-center"
      >
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Expert Electrical
            <br />
            <span className="text-accent">Repairs &amp; Service</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed"
          >
            Trusted service for water pumps, submersible motors, and all
            electrical equipment. Quality repairs and spare parts backed by
            years of experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" asChild className="group">
              <Link href="/service-request">
                Request Service
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Small dots indicator for slides */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 right-6 z-10 flex gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.url ?? idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 w-2 rounded-full border border-white/60 transition-all ${
                idx === activeIndex ? 'w-4 bg-white' : 'bg-white/30'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
