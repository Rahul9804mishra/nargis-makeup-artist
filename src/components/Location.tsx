'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Navigation, MessageCircle } from 'lucide-react';

export default function Location() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="location" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="label-gold mb-3"
          >
            Find Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            Visit Our Studio
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-center w-12 h-px bg-[#C5A46D] mt-5 mx-auto"
          />
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative h-[400px] lg:h-[480px] rounded-2xl overflow-hidden border border-[#E8DDD6] shadow-sm"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8956786532895!2d80.94164631504276!3d26.866847283138826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd3b3b3b3b3b%3A0x3b3b3b3b3b3b3b3b!2sRaja%20Ji%20Puram%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nargis Makeup Artist – Studio Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* Address card */}
            <div className="bg-[#342820] rounded-2xl p-7 text-white">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#C5A46D] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest mb-2">Our Address</p>
                  <p className="font-serif text-[1.2rem] font-semibold mb-3">Nargis Makeup Artist</p>
                  <div className="text-sm text-white/75 leading-relaxed space-y-0.5">
                    <p>E Block Market</p>
                    <p>Raja Ji Puram Market</p>
                    <p>Shop No. 209</p>
                    <p>Lucknow, Uttar Pradesh, India</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Raja+Ji+Puram+Market+Lucknow+E+Block"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#C5A46D] text-white py-2.5 rounded-full text-xs font-medium hover:bg-[#D4B896] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href="tel:8303407836"
                  className="flex items-center justify-center gap-1.5 bg-white/15 text-white py-2.5 rounded-full text-xs font-medium hover:bg-white/25 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Phone */}
            <a
              href="tel:8303407836"
              className="flex items-center gap-4 bg-white rounded-2xl border border-[#E8DDD6] p-5 hover:border-[#C5A46D] hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EBD9D5] flex items-center justify-center group-hover:bg-[#C5A46D] transition-colors duration-300">
                <Phone className="w-5 h-5 text-[#C5A46D] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs text-[#7A6558] mb-0.5">Phone & WhatsApp</p>
                <p className="font-semibold text-[#342820] text-[1rem]">8303407836</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20book%20an%20appointment.%20Please%20share%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 text-white py-3.5 rounded-2xl text-sm font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book via WhatsApp
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/nargiskhan4544"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl border border-[#E8DDD6] p-5 hover:border-[#C5A46D] hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#7A6558] mb-0.5">Instagram</p>
                <p className="font-semibold text-[#342820]">@nargiskhan4544</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
