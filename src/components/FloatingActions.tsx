'use client';

import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Calendar, ChevronUp } from 'lucide-react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappMsg = encodeURIComponent(
    'Hello Nargis Makeup Artist! 🌸 I would like to book an appointment. Please share your availability.'
  );

  return (
    <>
      {/* ── Desktop: WhatsApp FAB (bottom-right) ── */}
      <a
        href={`https://wa.me/918303407836?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden md:flex fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-green-500 items-center justify-center text-white shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300 group"
      >
        <MessageCircle className="w-6 h-6" />
        {/* Tooltip */}
        <span className="absolute right-16 bg-[#342820] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
          Chat on WhatsApp
        </span>
      </a>

      {/* ── Desktop: Scroll-to-top ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`hidden md:flex fixed bottom-8 right-24 z-50 w-11 h-11 rounded-full bg-white border border-[#E8DDD6] items-center justify-center text-[#342820] shadow-md hover:border-[#C5A46D] hover:text-[#C5A46D] transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      {/* ── Mobile: Sticky bottom bar ── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex border-t border-[#E8DDD6] bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">

        {/* Call */}
        <a
          href="tel:8303407836"
          className="flex flex-1 flex-col items-center justify-center py-3.5 gap-1 hover:bg-[#FAF7F2] active:bg-[#EBD9D5] transition-colors"
        >
          <Phone className="w-5 h-5 text-[#342820]" />
          <span className="text-[0.65rem] font-medium text-[#342820] tracking-wide">Call</span>
        </a>

        {/* WhatsApp – highlighted */}
        <a
          href={`https://wa.me/918303407836?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 flex-col items-center justify-center py-3.5 gap-1 bg-green-500 active:bg-green-600 transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="text-[0.65rem] font-medium text-white tracking-wide">WhatsApp</span>
        </a>

        {/* Book */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-1 flex-col items-center justify-center py-3.5 gap-1 bg-[#C5A46D] active:bg-[#A88B54] transition-colors"
        >
          <Calendar className="w-5 h-5 text-white" />
          <span className="text-[0.65rem] font-medium text-white tracking-wide">Book Now</span>
        </a>
      </div>
    </>
  );
}
