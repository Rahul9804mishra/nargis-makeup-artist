'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Home, Clock, Shield, CheckCircle, MessageCircle } from 'lucide-react';

const services = [
  'Makeup', 'Party Makeup', 'Bridal Makeup', 'Engagement Makeup',
  'Facial', 'Waxing', 'Threading', 'Hair Cut',
  'Hair Styling', 'All Beauty Services',
];

const highlights = [
  { icon: Clock, label: 'Flexible Timing' },
  { icon: Shield, label: 'Hygiene First' },
  { icon: Home, label: 'Your Comfort' },
];

export default function HomeService() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left – content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#EBD9D5] text-[#342820] px-4 py-2 rounded-full text-xs font-medium mb-6">
              <Home className="w-3.5 h-3.5 text-[#C5A46D]" />
              Home Service Available
            </div>

            <p className="label-gold mb-3">At Your Doorstep</p>
            <h2 className="font-serif text-[2.4rem] lg:text-[3rem] font-bold text-[#342820] leading-tight mb-3">
              Beauty Without Stepping Out
            </h2>
            <div className="w-12 h-px bg-[#C5A46D] mb-6" />
            <p className="text-[#5C3D2E] text-[0.97rem] leading-relaxed mb-8">
              All professional beauty and makeup services delivered at the comfort of your home. 
              Enjoy salon-quality treatments without the commute, with the same premium products 
              and hygiene standards.
            </p>

            {/* Services list */}
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 mb-8">
              {services.map((service, i) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.04 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4 text-[#C5A46D] flex-shrink-0" />
                  <span className="text-sm text-[#5C3D2E]">{service}</span>
                </motion.div>
              ))}
            </div>

            {/* Pricing strip */}
            <div className="bg-[#342820] rounded-2xl p-5 mb-8">
              <p className="text-xs text-white/50 uppercase tracking-widest mb-1">Starting From</p>
              <p className="font-serif text-[2rem] font-bold text-[#C5A46D]">₹499/-</p>
            </div>

            {/* Highlights */}
            <div className="flex gap-4 mb-8">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <div key={h.label} className="flex flex-col items-center text-center flex-1 bg-[#FAF7F2] rounded-xl p-4 border border-[#E8DDD6]">
                    <Icon className="w-5 h-5 text-[#C5A46D] mb-2" />
                    <p className="text-[0.72rem] font-medium text-[#5C3D2E]">{h.label}</p>
                  </div>
                );
              })}
            </div>

            <a
              href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20book%20a%20home%20beauty%20service.%20Please%20share%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              Book Home Service
            </a>
          </motion.div>

          {/* Right – visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="bg-[#FAF7F2] rounded-2xl border border-[#E8DDD6] p-10 flex flex-col gap-6">
              {/* Visual representation since no home-service image */}
              <div className="text-center py-8">
                <div className="w-24 h-24 rounded-full bg-[#EBD9D5] flex items-center justify-center mx-auto mb-6">
                  <Home className="w-12 h-12 text-[#C5A46D]" />
                </div>
                <h3 className="font-serif text-[1.8rem] font-bold text-[#342820] mb-3">Home Service</h3>
                <p className="text-sm text-[#7A6558] mb-6 max-w-sm mx-auto">
                  Professional beauty services delivered at your home across Lucknow, with the same premium quality as our studio.
                </p>
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-5 py-2.5 rounded-full text-sm font-medium border border-green-200">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available Now
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'All Areas of Lucknow', sub: 'Service coverage' },
                  { label: 'Flexible Timing', sub: 'Your schedule' },
                  { label: 'Same Products', sub: 'As studio service' },
                  { label: 'Professional Setup', sub: 'Hygiene guaranteed' },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-xl p-4 border border-[#E8DDD6] text-center">
                    <p className="text-xs font-semibold text-[#342820] mb-0.5">{item.label}</p>
                    <p className="text-[0.68rem] text-[#7A6558]">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative frames */}
            <div className="absolute -top-4 -right-4 w-16 h-16 border-t-2 border-r-2 border-[#C5A46D] rounded-tr-xl" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-2 border-l-2 border-[#C5A46D] rounded-bl-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
