'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle } from 'lucide-react';

const beautyServices = [
  { name: 'Facial', price: '₹299 से', popular: false },
  { name: 'Wax (Full/Hand)', price: '₹199 से', popular: false },
  { name: 'Eyebrow Threading', price: '₹30', popular: true },
  { name: 'Upper Lip Threading', price: '₹20', popular: false },
  { name: 'Forehead Threading', price: '₹20', popular: false },
  { name: 'Hair Cut', price: '₹149 से', popular: false },
  { name: 'Hair Trimming', price: '₹99 से', popular: false },
];

export default function BeautyCare() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 lg:py-28" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-5xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="label-gold mb-3"
          >
            Everyday Beauty
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            Beauty Care Services
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-center w-12 h-px bg-[#C5A46D] mt-5 mx-auto"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-sm text-[#7A6558] mt-5"
          >
            Professional care for your everyday beauty needs
          </motion.p>
        </div>

        {/* Service list */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {beautyServices.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className={`relative flex items-center justify-between bg-white rounded-xl px-6 py-4 border transition-all duration-300 hover:shadow-md ${
                service.popular
                  ? 'border-[#C5A46D] shadow-sm'
                  : 'border-[#E8DDD6] hover:border-[#C5A46D]'
              }`}
            >
              {service.popular && (
                <span className="absolute -top-2.5 -right-2 bg-[#C5A46D] text-white text-[0.6rem] px-2.5 py-0.5 rounded-full font-semibold tracking-wide">
                  Popular
                </span>
              )}
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#C5A46D] flex-shrink-0" />
                <span className="text-sm font-medium text-[#342820]">{service.name}</span>
              </div>
              <span className="font-bold text-[#C5A46D] text-sm">{service.price}</span>
            </motion.div>
          ))}
        </div>

        {/* Footer note + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-xs text-[#7A6558] mb-6">* Prices may vary depending on requirements</p>
          <a
            href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20enquire%20about%20beauty%20care%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
          >
            <MessageCircle className="w-4 h-4" />
            Book Beauty Service
          </a>
        </motion.div>
      </div>
    </section>
  );
}
