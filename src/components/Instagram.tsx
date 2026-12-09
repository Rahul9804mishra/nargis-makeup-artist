'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Camera, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const instagramImages = [
  { src: '/images/hero-bridal.jpg', alt: 'Bridal makeup look by Nargis' },
  { src: '/images/bridal-makeup.jpg', alt: 'Wedding bridal makeup' },
  { src: '/images/party-makeup.jpg', alt: 'Party makeup look' },
  { src: '/images/navratri-makeup.jpg', alt: 'Navratri festive makeup' },
  { src: '/images/hair-styling.jpg', alt: 'Professional hair styling' },
  { src: '/images/bridal-makeup.jpg', alt: 'Reception bridal look' },
];

export default function InstagramSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12" ref={ref}>
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="label-gold mb-3"
            >
              Instagram
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820] leading-tight"
            >
              Follow Our Latest Work
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={inView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="origin-left w-12 h-px bg-[#C5A46D] mt-5"
            />
          </div>

          <motion.a
            href="https://instagram.com/nargiskhan4544"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 btn-gold px-6 py-3 rounded-full text-sm font-medium flex-shrink-0"
          >
            <Camera className="w-4 h-4" />
            @nargiskhan4544
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramImages.map((img, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/nargiskhan4544"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="relative aspect-square rounded-xl overflow-hidden group block"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#342820]/0 group-hover:bg-[#342820]/60 transition-all duration-400 flex items-center justify-center">
                <Camera className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-[#7A6558] mb-4">Stay updated with our latest makeup looks and beauty tips</p>
          <a
            href="https://instagram.com/nargiskhan4544"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C5A46D] hover:text-[#A88B54] transition-colors border-b border-[#C5A46D]/30 hover:border-[#C5A46D] pb-0.5"
          >
            View full Instagram profile
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
