import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { SectionDivider } from '@/components/section-divider';
import { Gallery } from '@/components/gallery';
import { Testimonials } from '@/components/testimonials';
import { Contact } from '@/components/contact';
import { ExperienceShowcase } from '@/components/ExperienceShowcase';
export default function Home() {
  return (
    <main>
      <Hero />
      <SectionDivider />
      <Services />
      <ExperienceShowcase />
      <Gallery />
      <SectionDivider />
      <Testimonials />
      <Contact />
    </main>
  );
}
