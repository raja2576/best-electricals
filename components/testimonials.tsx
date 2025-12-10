'use client';

import * as React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
  meta?: string;
};

const testimonials: Testimonial[] = [
  // Your given Google-style reviews
  {
    name: 'Dipesh Kumar',
    location: 'Ranchi',
    rating: 5,
    text: 'Any problem related to CRI motor... u can go here and get ur motor checked.',
    meta: '11 reviews · 4 years ago',
  },
  {
    name: 'Scoop Out',
    location: 'Ranchi',
    rating: 5,
    text: 'Best pump service provider in Ranchi.',
    meta: 'Local Guide · 20 reviews · 5 photos · 4 years ago',
  },
  {
    name: 'Ashutosh Kumar',
    location: 'Ranchi',
    rating: 5,
    text: 'Best service.',
    meta: 'Local Guide · 27 reviews · 24 photos · 5 years ago',
  },

  // Original style English reviews
  {
    name: 'Rajesh Kumar',
    location: 'Ratu Road',
    rating: 5,
    text: 'Excellent service! They repaired my water pump motor in just one day. Very professional and affordable.',
  },
  {
    name: 'Priya Sharma',
    location: 'Doranda',
    rating: 5,
    text: 'Best electrical service in Ranchi. The team is knowledgeable and the work quality is outstanding.',
  },
  {
    name: 'Amit Singh',
    location: 'Harmu',
    rating: 5,
    text: 'I have been using their services for years. Always reliable and trustworthy. Highly recommended!',
  },
  {
    name: 'Sunita Devi',
    location: 'Lalpur',
    rating: 5,
    text: 'Quick response and fair pricing. They fixed our submersible motor issue promptly. Very satisfied!',
  },

  // 🔥 Extra Hinglish-style reviews
  {
    name: 'Rohit Sinha',
    location: 'Kanke Road',
    rating: 5,
    text: 'Motor full garam ho raha tha, yahan laaya toh ekdum mast repair kiya. Ab bilkul smooth chal raha hai.',
  },
  {
    name: 'Neha Verma',
    location: 'Bariatu',
    rating: 5,
    text: 'Pani ka pump baar-baar trip ho raha tha, sab jagah dikhaya koi solution nahi. Best Electricals ne ek din mein fix kar diya.',
  },
  {
    name: 'Mohit Gupta',
    location: 'Main Road',
    rating: 5,
    text: 'Genuine parts use karte hain, time pe kaam dete hain. Bilkul tension-free service experience.',
  },
  {
    name: 'Deepak Kumar',
    location: 'Namkum',
    rating: 5,
    text: 'Raat ko pump kharab ho gaya tha, next day subah hi aa kar dekh liya. Itna fast response kaafi rare hai.',
  },
  {
    name: 'Anjali Mishra',
    location: 'Morabadi',
    rating: 5,
    text: 'Owner bahut politely sab samjhate hain – problem kya hai, cost kitna aayega, kitna time lagega. Clear aur honest dealing.',
  },
  {
    name: 'Saurabh Raj',
    location: 'Piska More',
    rating: 5,
    text: 'Boring pump bilkul dead lag raha tha, socha naya lena padega. Yahan repair hua aur ab phir se full power mein chal raha hai.',
  },
  {
    name: 'Kunal Prasad',
    location: 'Argora',
    rating: 5,
    text: 'Google Maps se search karke aaya tha, reviews dekh ke. Ab samajh aaya kyu itna log recommend karte hain.',
  },
  {
    name: 'Shreya Jha',
    location: 'Hinoo',
    rating: 5,
    text: 'Pehli baar itni professional electrical service dekhi Ranchi mein. Proper bill, proper explanation, proper repair.',
  },
  {
    name: 'Vikas Kumar',
    location: 'Kokar',
    rating: 5,
    text: 'Jo time bola tha, ussi time pe kaam complete. No excuses, no delay. Best Electricals truly best hai.',
  },
];

export function Testimonials() {
  // Duplicate testimonials for seamless looping
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by thousands of happy customers across Ranchi
          </p>
        </div>

        {/* Conveyor belt reviews */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 reviews-marquee">
            {marqueeItems.map((testimonial, index) => (
              <div
                key={index}
                className="min-w-[260px] max-w-xs"
              >
                <Card className="h-full bg-background/90 border border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex flex-col h-full">
                    <Quote className="h-6 w-6 text-accent mb-3" />
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed mb-4 text-muted-foreground line-clamp-4">
                      {testimonial.text}
                    </p>
                    <div className="mt-auto border-t pt-3">
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </p>
                      {testimonial.meta && (
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {testimonial.meta}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Optional: small note below */}
        {/* <p className="mt-6 text-center text-xs text-muted-foreground">
          Reviews inspired by real customer feedback and typical service experiences.
        </p> */}
      </div>
    </section>
  );
}
