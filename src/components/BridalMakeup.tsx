'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Crown, Star, Heart, Sparkles, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const bridalLooks = [
  {
    icon: Crown,
    name: 'Bridal Makeup',
    price: '₹5,999 से',
    description: 'Complete bridal makeup for your dream wedding day',
    features: ['HD Makeup', 'Hair Styling', 'Draping Assistance'],
  },
  {
    icon: Sparkles,
    name: 'Engagement Makeup',
    price: '₹3,999 से',
    description: 'Look stunning and radiant at your engagement ceremony',
    features: ['Premium Makeup', 'Hair Styling', 'Touch-ups'],
  },
  {
    icon: Star,
    name: 'Reception Makeup',
    price: '₹4,999 से',
    description: 'Glamorous look designed to shine at your reception',
    features: ['HD Makeup', 'Elegant Hair', 'Long-lasting'],
  },
  {
    icon: Heart,
    name: 'Haldi Makeup',
    price: '₹2,999 से',
    description: 'Natural, radiant look for your haldi ceremony',
    features: ['Natural Glow', 'Simple Styling', 'Waterproof'],
  },
];

const highlights = [
  'Professional HD Makeup',
  'Complimentary Hair Styling',
  'Premium Quality Products',
  'Trial Session Available',
  'Personalised Bridal Look',
  'Home Service Available',
];

export default function BridalMakeup() {
  const [leftRef, leftInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [gridRef, gridInView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const handleNav = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="bridal" className="py-24 lg:py-32" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Top – editorial layout */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20">

          {/* Image */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -40 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative h-[480px] lg:h-[580px] rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-bridal.jpg"
                alt="Bridal Makeup by Nargis – Lucknow"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#342820]/50 via-transparent to-transparent" />

              {/* Overlay badge */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-5 py-2.5 rounded-full border border-[#E8DDD6]">
                <p className="text-xs font-semibold text-[#342820] tracking-wide">Premium Bridal Services</p>
              </div>
            </div>

            {/* Decorative frames */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-[#C5A46D] rounded-tr-xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-[#C5A46D] rounded-bl-xl" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <p className="label-gold mb-4">Bridal Makeup</p>
            <h2 className="font-serif text-[2.4rem] lg:text-[3rem] font-bold text-[#342820] leading-tight mb-3">
              Your Most Memorable Look
            </h2>
            <div className="w-12 h-px bg-[#C5A46D] mb-6" />
            <p className="text-[#5C3D2E] text-[0.97rem] leading-relaxed mb-8">
              Your wedding day deserves a look that you will cherish forever. Nargis brings together 
              expert technique, premium products, and genuine care to create a bridal look that 
              perfectly reflects you — elegant, radiant, and unforgettable.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#C5A46D] flex-shrink-0" />
                  <span className="text-sm text-[#5C3D2E]">{h}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleNav}
              className="btn-gold px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Book Bridal Consultation
            </button>
          </motion.div>
        </div>

        {/* Bottom – bridal package cards */}
        <div ref={gridRef}>
          <div className="text-center mb-10">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={gridInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="label-gold mb-2"
            >
              Bridal Occasions
            </motion.p>
            <motion.h3
              initial={{ opacity: 0, y: 18 }}
              animate={gridInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-[1.9rem] font-bold text-[#342820]"
            >
              Every Ceremony, Perfectly Styled
            </motion.h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bridalLooks.map((look, i) => {
              const Icon = look.icon;
              return (
                <motion.div
                  key={look.name}
                  initial={{ opacity: 0, y: 28 }}
                  animate={gridInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-luxury rounded-2xl p-6 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EBD9D5] flex items-center justify-center mb-4 group-hover:bg-[#C5A46D] transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#C5A46D] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-serif text-[1.05rem] font-semibold text-[#342820] mb-1">{look.name}</h4>
                  <p className="text-xs text-[#7A6558] mb-3 leading-relaxed">{look.description}</p>
                  <p className="text-[1.2rem] font-bold text-[#C5A46D] mb-4">{look.price}</p>
                  <ul className="space-y-1.5 mb-5">
                    {look.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-[#7A6558]">
                        <div className="w-1 h-1 rounded-full bg-[#C5A46D]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={handleNav}
                    className="btn-outline w-full py-2 rounded-full text-xs font-medium"
                  >
                    Book Now
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
