'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, MessageCircle } from 'lucide-react';
import Image from 'next/image';

const navratriServices = [
  { name: 'Dandiya Makeup', price: '₹999 से', description: 'Traditional festive look' },
  { name: 'Navratri Party Makeup', price: '₹1,199 से', description: 'Glamorous party-ready look' },
  { name: 'Party Makeup + Hairstyle', price: '₹1,499', description: 'Complete makeover package' },
  { name: 'HD Party Makeup', price: '₹1,999', description: 'High-definition perfection' },
];

export default function NavratriSpecial() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/navratri-makeup.jpg"
          alt="Navratri Makeup – Nargis Makeup Artist"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#342820]/85" />
      </div>

      {/* Decorative border lines */}
      <div className="absolute top-6 left-6 right-6 bottom-6 border border-[#C5A46D]/25 rounded-none pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#C5A46D] text-white text-[0.68rem] tracking-widest uppercase px-5 py-1.5 rounded-full mb-5 font-medium"
          >
            Navratri Special
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.4rem] lg:text-[3.2rem] font-bold text-white leading-tight"
          >
            Dandiya &amp; Navratri Makeup
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#D4B896] mt-4 text-[0.97rem]"
          >
            Look beautiful. Feel confident. Celebrate in style.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {navratriServices.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl p-6 hover:bg-white/14 hover:border-[#C5A46D]/50 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#C5A46D]/20 flex items-center justify-center mb-4 group-hover:bg-[#C5A46D] transition-colors duration-300">
                <Sparkles className="w-5 h-5 text-[#C5A46D] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-[1.05rem] font-semibold text-white mb-1">{service.name}</h3>
              <p className="text-[0.8rem] text-white/60 mb-4">{service.description}</p>
              <p className="font-serif text-[1.5rem] font-bold text-[#C5A46D] mb-5">{service.price}</p>
              <a
                href={`https://wa.me/918303407836?text=${encodeURIComponent(`Hello Nargis, I am interested in ${service.name} (${service.price}). Please share availability.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full text-xs font-medium bg-[#C5A46D] text-white hover:bg-white hover:text-[#342820] transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Book Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20book%20a%20Navratri%20makeup%20look.%20Please%20share%20your%20availability."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C5A46D] text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-white hover:text-[#342820] transition-all duration-300 shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            Book Your Festive Look on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
