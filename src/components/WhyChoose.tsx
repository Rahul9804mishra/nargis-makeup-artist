'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Shield, Heart, Sparkles, Home, Star } from 'lucide-react';
import Image from 'next/image';

const pillars = [
  {
    icon: Award,
    title: 'Professional Excellence',
    description: 'Trained and experienced artist delivering consistently polished results for every occasion.',
  },
  {
    icon: Shield,
    title: 'Hygiene & Safety',
    description: 'Sanitised tools and premium products used for every client, every time.',
  },
  {
    icon: Heart,
    title: 'Personalised Approach',
    description: 'Every look is designed around your face, style, and event — never a one-size-fits-all.',
  },
  {
    icon: Sparkles,
    title: 'Premium Products',
    description: 'Only trusted, high-quality makeup brands to ensure a flawless, long-lasting finish.',
  },
  {
    icon: Home,
    title: 'Home Service',
    description: 'Professional salon-quality beauty services delivered at the comfort of your home.',
  },
  {
    icon: Star,
    title: 'Bridal Expertise',
    description: 'Specialised in bridal, engagement, and reception looks for every skin tone and style.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function WhyChoose() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [imgRef, imgInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 lg:py-32" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Top – About Nargis */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Image side */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -40 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[520px] lg:h-[620px] rounded-2xl overflow-hidden">
              <Image
                src="/images/bridal-makeup.jpg"
                alt="Nargis Makeup Artist – Professional Bridal Makeup"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Subtle bottom fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#342820]/40 via-transparent to-transparent" />
            </div>

            {/* Decorative gold corner frames */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[#C5A46D] rounded-tl-xl" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-[#C5A46D] rounded-br-xl" />

            {/* Experience badge */}
            <div className="absolute bottom-8 -right-5 bg-white rounded-2xl px-6 py-4 shadow-xl border border-[#E8DDD6]">
              <p className="font-serif text-3xl font-bold text-[#342820]">5+</p>
              <p className="text-xs text-[#7A6558] tracking-wide mt-0.5">Years of Experience</p>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="label-gold mb-4">About Nargis</p>
            <h2 className="font-serif text-[2.4rem] lg:text-[3rem] font-bold text-[#342820] leading-tight mb-6">
              A Makeup Artist Who Understands Your Story
            </h2>
            <div className="w-12 h-px bg-[#C5A46D] mb-6" />
            <p className="text-[#5C3D2E] leading-relaxed mb-5 text-[0.97rem]">
              Nargis is a professional makeup artist based in Lucknow, dedicated to creating 
              beautiful, personalised looks for every occasion. With a deep passion for beauty 
              and years of hands-on experience, she has helped hundreds of brides and clients 
              look and feel their best.
            </p>
            <p className="text-[#5C3D2E] leading-relaxed mb-8 text-[0.97rem]">
              Her philosophy is simple: every face is unique, and every look should reflect 
              the individual's personality, skin tone, and event. She works with premium 
              products and maintains the highest standards of hygiene and professionalism 
              in every session.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['Bridal Specialist', 'HD Makeup', 'Home Service', 'Premium Products'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-xs font-medium border border-[#C5A46D] text-[#C5A46D] tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Book a Consultation
            </a>
          </motion.div>
        </div>

        {/* Bottom – Why Choose Grid */}
        <div ref={ref}>
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="label-gold mb-3"
            >
              Why Choose Nargis
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
            >
              Beauty You Can Trust
            </motion.h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={item}
                  className="card-luxury rounded-2xl p-7 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EBD9D5] flex items-center justify-center mb-5 group-hover:bg-[#C5A46D] transition-colors duration-300">
                    <Icon className="w-6 h-6 text-[#C5A46D] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-[1.1rem] font-semibold text-[#342820] mb-2">{pillar.title}</h3>
                  <p className="text-sm text-[#7A6558] leading-relaxed">{pillar.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
