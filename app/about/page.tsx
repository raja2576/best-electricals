'use client';

import { motion } from 'framer-motion';
import { Award, Users, Wrench, Target, Heart, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Award,
    title: 'Quality Excellence',
    description: 'We maintain the highest standards in every repair and service we provide.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We build lasting relationships with our clients.',
  },
  {
    icon: Wrench,
    title: 'Expert Technicians',
    description: 'Our team consists of highly skilled and experienced electrical professionals.',
  },
  {
    icon: Target,
    title: 'Timely Service',
    description: 'We understand the importance of quick turnaround without compromising quality.',
  },
  {
    icon: Heart,
    title: 'Honest Pricing',
    description: 'Transparent pricing with no hidden costs. You get what you pay for.',
  },
  {
    icon: Shield,
    title: 'Reliable Support',
    description: 'Post-service support and warranty on all repairs. We stand behind our work.',
  },
];

export default function AboutPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Your trusted partner for electrical solutions in Ranchi
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  BEST ELECTRICALS has been serving the Ranchi community with professional electrical repair and maintenance services. Our service center is an authorized service center known for quality work and honest service.
                </p>
                <p>
                  We specialize in the repair and maintenance of electric motors, water pumps, submersible motors, and all types of electrical equipment. Our team of skilled technicians brings years of combined experience to every job, ensuring your equipment is in the best hands.
                </p>
                <p>
                  At BEST ELECTRICALS, we believe in building long-term relationships with our customers through reliable service, fair pricing, and quality workmanship. When you choose us, you're choosing a partner committed to keeping your electrical systems running smoothly.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional electrical repair and maintenance services that exceed customer expectations, combining technical expertise with honest business practices to become the most trusted service center in the region.
              </p>
            </motion.div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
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
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose BEST ELECTRICALS?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-5xl font-bold text-primary mb-2">10+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-accent mb-2">1000+</div>
                <p className="text-muted-foreground">Satisfied Customers</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">100%</div>
                <p className="text-muted-foreground">Quality Guarantee</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
