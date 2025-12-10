'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function Gallery() {
  const plugin = React.useRef(
    Autoplay({
      delay: 2000,               // 🔥 auto-slide every 2 seconds
      stopOnInteraction: false,  // keeps sliding even after clicks
      playOnInit: true           // 🔥 ensures autoplay starts automatically
    })
  );

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Workshop</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            State-of-the-art facilities and expert technicians
          </p>
        </div>

        <Carousel
          plugins={[plugin.current as any]}
          className="w-full max-w-5xl mx-auto"
          onMouseEnter={() => plugin.current.stop()}   // pause on hover
          onMouseLeave={() => plugin.current.play()}   // resume on leave
        >
          <CarouselContent>
            {placeholderImages.gallery2.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>
    </section>
  );
}
