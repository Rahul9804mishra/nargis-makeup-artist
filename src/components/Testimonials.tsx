'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Happy Bridal Client',
    service: 'Bridal Makeup',
    text: 'Nargis did an amazing job with my bridal makeup. I felt so confident and beautiful on my wedding day. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Party Makeup Client',
    service: 'Party Makeup',
    text: 'Beautiful makeup, professional service and very comfortable experience. Will definitely book again!',
    rating: 5,
  },
  {
    name: 'Engagement Client',
    service: 'Engagement Makeup',
    text: 'The engagement makeup was exactly what I wanted. Nargis understood my requirements perfectly.',
    rating: 5,
  },
  {
    name: 'Navratri Client',
    service: 'Navratri Makeup',
    text: 'Got my Navratri makeup done and it was stunning! Received so many compliments. Thank you Nargis!',
    rating: 5,
  },
  {
    name: 'Home Service Client',
    service: 'Home Service',
    text: 'Very convenient home service. Professional setup and great makeup. Saved so much time!',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const next = useCallback(() => setCurrent((p) => (p + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="label-gold mb-3"
          >
            Client Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            What Clients Say
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-center w-12 h-px bg-[#C5A46D] mt-5 mx-auto"
          />
        </div>

        {/* Testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-[#FAF7F2] rounded-2xl p-8 lg:p-12 border border-[#E8DDD6] text-center"
              >
                {/* Decorative quote */}
                <div className="font-serif text-[6rem] leading-none text-[#C5A46D]/20 mb-2 select-none">"</div>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6 -mt-8">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C5A46D] text-[#C5A46D]" />
                  ))}
                </div>

                {/* Text */}
                <p className="font-serif text-[1.2rem] lg:text-[1.4rem] text-[#342820] leading-relaxed italic mb-8">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                {/* Divider */}
                <div className="w-8 h-px bg-[#C5A46D] mx-auto mb-6" />

                {/* Client info */}
                <p className="font-semibold text-[#342820] text-sm">{testimonials[current].name}</p>
                <p className="text-xs text-[#C5A46D] tracking-wide uppercase mt-1">{testimonials[current].service}</p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              className="absolute -left-5 lg:-left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#E8DDD6] flex items-center justify-center text-[#342820] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-all shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="absolute -right-5 lg:-right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#E8DDD6] flex items-center justify-center text-[#342820] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-all shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'bg-[#C5A46D] w-6 h-2' : 'bg-[#E8DDD6] w-2 h-2 hover:bg-[#C5A46D]/50'
                }`}
              />
            ))}
          </div>

          {/* Google Reviews link */}
          <div className="text-center mt-10">
            <a
              href="https://www.google.com/search?q=Nargis+Makeup+Artist+Lucknow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#7A6558] hover:text-[#C5A46D] transition-colors border-b border-[#E8DDD6] hover:border-[#C5A46D] pb-0.5"
            >
              View all reviews on Google
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
