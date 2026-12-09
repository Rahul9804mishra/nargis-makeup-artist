'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Star, MessageCircle } from 'lucide-react';

const packages = [
  {
    name: 'Navratri Special',
    subtitle: 'Festive Combo',
    price: '₹699',
    popular: false,
    features: ['Facial', 'Wax', 'Hair Cut', 'Eyebrow Threading', 'Upper Lip', 'Forehead'],
    cta: 'Book Navratri Package',
  },
  {
    name: 'Full Beauty',
    subtitle: 'Complete Care',
    price: '₹999',
    popular: true,
    features: ['Facial', 'Wax', 'Threading', 'Hair Cut', 'Trimming', 'Upper Lip Threading', 'Forehead Threading'],
    cta: 'Book This Package',
  },
  {
    name: 'Dandiya Special',
    subtitle: 'Party Combo',
    price: '₹1,499',
    popular: false,
    features: ['Party Makeup', 'Hairstyle', 'Festive Look', 'Premium Products'],
    cta: 'Book Dandiya Package',
  },
];

const additionalServices = [
  { name: 'Hair Styling (Curls / Straight)', price: '₹499 से' },
  { name: 'Hair Colour (Basic)', price: '₹799 से' },
  { name: 'Hair Spa (Basic)', price: '₹599 से' },
  { name: 'Manicure', price: '₹299 से' },
  { name: 'Pedicure', price: '₹399 से' },
];

export default function Packages() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const whatsappMessage = (pkg: string) =>
    encodeURIComponent(
      `Hello Nargis Makeup Artist, I am interested in the ${pkg}. Please share details and availability.`
    );

  return (
    <section id="packages" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="label-gold mb-3"
          >
            Special Packages
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            Curated Combo Packages
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="origin-center w-12 h-px bg-[#C5A46D] mt-5 mx-auto"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-sm text-[#7A6558] mt-5 leading-relaxed"
          >
            Save more with our thoughtfully curated beauty combos
          </motion.p>
        </div>

        {/* Package cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16 items-start">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                pkg.popular
                  ? 'bg-[#342820] text-white shadow-2xl ring-2 ring-[#C5A46D] scale-[1.03]'
                  : 'bg-white border border-[#E8DDD6] hover:border-[#C5A46D] hover:shadow-lg transition-all duration-300'
              }`}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#C5A46D] text-white px-5 py-1.5 rounded-full text-xs font-semibold">
                  <Star className="w-3 h-3 fill-white" />
                  Most Popular
                </div>
              )}

              {/* Package name */}
              <p className={`text-[0.68rem] tracking-widest uppercase font-medium mb-1 ${pkg.popular ? 'text-[#C5A46D]' : 'text-[#C5A46D]'}`}>
                {pkg.subtitle}
              </p>
              <h3 className={`font-serif text-[1.5rem] font-bold mb-5 ${pkg.popular ? 'text-white' : 'text-[#342820]'}`}>
                {pkg.name}
              </h3>

              {/* Price */}
              <div className="mb-7">
                <span className={`font-serif text-[2.6rem] font-bold ${pkg.popular ? 'text-[#C5A46D]' : 'text-[#342820]'}`}>
                  {pkg.price}
                </span>
                <span className={`text-sm ml-1 ${pkg.popular ? 'text-white/60' : 'text-[#7A6558]'}`}>/- only</span>
              </div>

              {/* Divider */}
              <div className={`h-px w-full mb-6 ${pkg.popular ? 'bg-white/15' : 'bg-[#E8DDD6]'}`} />

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${pkg.popular ? 'text-[#C5A46D]' : 'text-[#C5A46D]'}`} />
                    <span className={`text-sm ${pkg.popular ? 'text-white/85' : 'text-[#5C3D2E]'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/918303407836?text=${whatsappMessage(pkg.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-[#C5A46D] text-white hover:bg-[#D4B896]'
                    : 'border border-[#C5A46D] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Additional services */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-serif text-[1.4rem] font-semibold text-[#342820] mb-6 text-center">
              Additional Services
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {additionalServices.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                  className="flex items-center justify-between bg-[#FAF7F2] border border-[#E8DDD6] rounded-xl px-5 py-3.5 hover:border-[#C5A46D] transition-colors"
                >
                  <span className="text-sm text-[#5C3D2E] font-medium">{s.name}</span>
                  <span className="text-sm font-bold text-[#C5A46D]">{s.price}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-xs text-[#7A6558] text-center mt-5">
              * Prices may vary depending on service requirements. Contact for exact pricing.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
