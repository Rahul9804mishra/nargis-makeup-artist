'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Bridal Makeup',
    tagline: 'Your perfect wedding look',
    description: 'Complete HD bridal makeup crafted to last all day, designed to complement your outfit, skin tone, and wedding style.',
    image: '/images/bridal-makeup.jpg',
    price: 'Starting ₹5,999',
  },
  {
    title: 'Engagement Makeup',
    tagline: 'Radiant for your big moment',
    description: 'Look stunning at your engagement ceremony with a glowing, photo-ready makeup look tailored just for you.',
    image: '/images/hero-bridal.jpg',
    price: 'Starting ₹3,999',
  },
  {
    title: 'Party Makeup',
    tagline: 'Glamour for every occasion',
    description: 'Bold, beautiful and long-lasting party makeup that keeps you looking flawless from dusk to dawn.',
    image: '/images/party-makeup.jpg',
    price: 'Starting ₹999',
  },
  {
    title: 'Hair Styling',
    tagline: 'Elegant styles for every event',
    description: 'Professional hair styling including curls, braids, updos, and straight styling with premium products.',
    image: '/images/hair-styling.jpg',
    price: 'Starting ₹499',
  },
  {
    title: 'Navratri Makeup',
    tagline: 'Festive looks with tradition',
    description: 'Vibrant, festive makeup looks for Navratri and Dandiya, designed to shine under stage and event lighting.',
    image: '/images/navratri-makeup.jpg',
    price: 'Starting ₹999',
  },
  {
    title: 'Skin Care',
    tagline: 'Glow from within',
    description: 'Premium facial treatments and skin care services to give you a fresh, radiant glow before any event.',
    image: '/images/bridal-makeup.jpg',
    price: 'Starting ₹299',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const handleNav = (href: string) => {
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="label-gold mb-3"
          >
            Signature Services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820] leading-tight"
          >
            Crafted for Every Occasion
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-left w-12 h-px bg-[#C5A46D] mt-5"
          />
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardAnim}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DDD6] bg-white hover:border-[#C5A46D] hover:shadow-xl transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 img-overlay" />
                {/* Price badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-[0.72rem] font-semibold text-[#C5A46D]">{service.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <p className="text-[0.68rem] tracking-widest uppercase text-[#C5A46D] mb-1.5 font-medium">
                  {service.tagline}
                </p>
                <h3 className="font-serif text-[1.2rem] font-semibold text-[#342820] mb-3">{service.title}</h3>
                <p className="text-sm text-[#7A6558] leading-relaxed flex-1">{service.description}</p>
                <button
                  onClick={() => handleNav('#contact')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C5A46D] hover:text-[#A88B54] transition-colors group/link"
                >
                  Enquire Now
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
