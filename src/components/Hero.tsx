'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#FAF7F2' }}
    >
      {/* Full-bleed background image – right half */}
      <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 h-full w-full lg:w-[58%]">
          <Image
            src="/images/hero-bridal.jpg"
            alt="Nargis Makeup Artist – Bridal Makeup Lucknow"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-top"
          />
          {/* gradient fade to ivory */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/60 to-transparent lg:from-[#FAF7F2] lg:via-[#FAF7F2]/30 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2]/80 via-transparent to-transparent" />
        </div>
      </div>

      {/* Decorative gold line – top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C5A46D]/30 z-10" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full pt-28 pb-20 lg:py-0 min-h-screen flex items-center">
        <div className="max-w-[600px]">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="label-gold mb-5"
          >
            Premium Beauty Services · Lucknow
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-[3.2rem] sm:text-[4rem] lg:text-[5rem] leading-[1.08] font-bold text-[#342820] mb-2"
          >
            Where Beauty
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-serif text-[3.2rem] sm:text-[4rem] lg:text-[5rem] leading-[1.08] font-bold italic text-[#C5A46D] mb-6"
          >
            Meets Elegance
          </motion.h1>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="origin-left w-16 h-px bg-[#C5A46D] mb-6"
          />

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-[1.05rem] text-[#5C3D2E] leading-relaxed mb-8 max-w-[480px]"
          >
            Professional bridal makeup, engagement looks, and beauty transformations
            crafted with precision and care. Serving brides and clients across Lucknow
            with premium products and a personalised touch.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-8 mb-10"
          >
            {[
              { value: '5+', label: 'Years Experience' },
              { value: '500+', label: 'Happy Brides' },
              { value: '1000+', label: 'Looks Created' },
            ].map((stat) => (
              <div key={stat.label} className="text-left">
                <p className="font-serif text-2xl font-bold text-[#342820]">{stat.value}</p>
                <p className="text-xs text-[#7A6558] tracking-wide mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => handleNav('#contact')}
              className="btn-gold flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('#services')}
              className="btn-outline flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Explore Services
            </button>
          </motion.div>

          {/* WhatsApp link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-6"
          >
            <a
              href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20enquire%20about%20bridal%20makeup.%20Please%20share%20your%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#5C3D2E] hover:text-[#C5A46D] transition-colors font-medium"
            >
              <MessageCircle className="w-4 h-4 text-green-600" />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C5A46D]/20 z-10" />
    </section>
  );
}
