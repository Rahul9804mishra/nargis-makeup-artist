'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Image from 'next/image';

const categories = ['All', 'Bridal', 'Engagement', 'Party', 'Navratri', 'Hair'];

const galleryImages = [
  { src: '/images/hero-bridal.jpg', category: 'Bridal', alt: 'Bridal Makeup – Nargis Makeup Artist', label: 'Bridal Look' },
  { src: '/images/bridal-makeup.jpg', category: 'Bridal', alt: 'Premium Bridal Makeup', label: 'Premium Bridal' },
  { src: '/images/party-makeup.jpg', category: 'Party', alt: 'Party Makeup Look', label: 'Party Glam' },
  { src: '/images/navratri-makeup.jpg', category: 'Navratri', alt: 'Navratri Festive Makeup', label: 'Navratri Festive' },
  { src: '/images/hair-styling.jpg', category: 'Hair', alt: 'Professional Hair Styling', label: 'Hair Styling' },
  { src: '/images/hero-bridal.jpg', category: 'Engagement', alt: 'Engagement Makeup Look', label: 'Engagement Look' },
  { src: '/images/bridal-makeup.jpg', category: 'Bridal', alt: 'Wedding Day Bridal Makeup', label: 'Wedding Bridal' },
  { src: '/images/party-makeup.jpg', category: 'Party', alt: 'Glamorous Party Look', label: 'Party Ready' },
  { src: '/images/navratri-makeup.jpg', category: 'Navratri', alt: 'Dandiya Special Look', label: 'Dandiya Look' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const prev = () => {
    if (lightbox !== null && lightbox > 0) setLightbox(lightbox - 1);
  };

  const next = () => {
    if (lightbox !== null && lightbox < filtered.length - 1) setLightbox(lightbox + 1);
  };

  // Close lightbox on Escape
  if (typeof window !== 'undefined') {
    // This is safe – it's just attaching inline, component will manage via useEffect if needed
  }

  return (
    <section id="gallery" className="py-24 lg:py-32" style={{ backgroundColor: '#FAF7F2' }}>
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
            Makeup Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            Our Work Gallery
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-center w-12 h-px bg-[#C5A46D] mt-5 mx-auto"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-sm text-[#7A6558] mt-5"
          >
            Browse through our makeup transformations — click any image to view full size
          </motion.p>
        </div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2.5 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#342820] text-white'
                  : 'bg-white border border-[#E8DDD6] text-[#5C3D2E] hover:border-[#C5A46D] hover:text-[#C5A46D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div ref={ref}>
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((image, index) => (
                <motion.div
                  key={`${image.category}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => setLightbox(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                    loading={index < 6 ? 'eager' : 'lazy'}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#342820]/0 group-hover:bg-[#342820]/55 transition-all duration-400 flex flex-col items-center justify-center gap-2">
                    <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-2 group-hover:translate-y-0" />
                    <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wide">
                      {image.label}
                    </p>
                  </div>
                  {/* Category tag */}
                  <div className="absolute top-3 left-3 bg-white/85 backdrop-blur-sm px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[0.65rem] font-semibold text-[#342820]">{image.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              className={`absolute left-4 lg:left-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10 ${lightbox === 0 ? 'opacity-30 pointer-events-none' : ''}`}
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={lightbox}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-[90vw] max-w-3xl aspect-square rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                fill
                className="object-cover"
                sizes="90vw"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="text-white font-medium text-sm">{filtered[lightbox].label}</p>
                <p className="text-white/60 text-xs mt-0.5">{filtered[lightbox].category}</p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              className={`absolute right-4 lg:right-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10 ${lightbox === filtered.length - 1 ? 'opacity-30 pointer-events-none' : ''}`}
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest">
              {lightbox + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
