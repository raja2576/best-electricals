'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

type AnimatedCounterProps = {
  from?: number;
  to?: number;
  duration?: number; // in seconds
};

export function AnimatedCounter({
  from = 0,
  to = 3000,
  duration = 15,
}: AnimatedCounterProps) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    let animationFrameId: number;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const elapsed = (timestamp - startTime) / 1000; // ms → seconds
      const progress = Math.min(elapsed / duration, 1); // 0 → 1

      const currentValue = from + (to - from) * progress;
      count.set(currentValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [from, to, duration, count]);

  return <motion.span>{rounded}</motion.span>;
}
