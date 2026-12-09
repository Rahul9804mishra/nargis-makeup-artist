'use client';

import { Phone, MapPin, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Bridal Packages', href: '#bridal' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Reception Makeup',
  'Party Makeup',
  'Hair Styling',
  'Navratri Makeup',
  'Home Service',
  'Beauty Care',
];

export default function Footer() {
  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: '#1C1008' }}>

      {/* Top gold accent line */}
      <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #C5A46D, transparent)' }} />

      {/* Subtle decorative circles */}
      <div className="absolute -right-32 -top-32 w-80 h-80 rounded-full bg-[#C5A46D]/5 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 bottom-0 w-64 h-64 rounded-full bg-white/3 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-10">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <h2 className="font-serif text-[2rem] font-bold text-white leading-none">Nargis</h2>
              <p className="text-[0.6rem] tracking-[0.4em] uppercase text-[#C5A46D] mt-1 font-medium">
                Makeup Artist
              </p>
            </div>

            <p className="text-sm text-white/55 leading-relaxed mb-6 max-w-xs">
              Professional bridal makeup, beauty services and personalised looks crafted with
              premium products in Lucknow.
            </p>

            {/* Instagram */}
            <a
              href="https://instagram.com/nargiskhan4544"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-full border border-white/15 bg-white/8 flex items-center justify-center group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D] transition-all duration-300">
                <svg className="w-4 h-4 text-white/70 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <div>
                <p className="text-[0.65rem] text-white/35 uppercase tracking-wider">Instagram</p>
                <p className="text-sm text-white/80 group-hover:text-[#C5A46D] transition-colors">@nargiskhan4544</p>
              </div>
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-[1.1rem] font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                    className="group flex items-center gap-1.5 text-sm text-white/50 hover:text-[#C5A46D] transition-colors duration-200 w-fit"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-[1.1rem] font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); handleNav('#services'); }}
                    className="group flex items-center gap-1.5 text-sm text-white/50 hover:text-[#C5A46D] transition-colors duration-200 w-fit"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Address */}
          <div>
            <h3 className="font-serif text-[1.1rem] font-semibold text-white mb-6">Get In Touch</h3>

            <div className="space-y-5">
              {/* Phone */}
              <a
                href="tel:8303407836"
                className="flex items-start gap-3 group"
              >
                <span className="w-8 h-8 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#C5A46D] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                </span>
                <div>
                  <p className="text-[0.65rem] text-white/35 uppercase tracking-wider mb-0.5">Phone</p>
                  <p className="text-sm text-white/75 group-hover:text-[#C5A46D] transition-colors">8303407836</p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                </span>
                <div>
                  <p className="text-[0.65rem] text-white/35 uppercase tracking-wider mb-0.5">Studio Address</p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    E Block Market, Raja Ji Puram,<br />
                    Shop No. 209, Lucknow, UP
                  </p>
                </div>
              </div>

              {/* Book CTA */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
                className="inline-flex items-center gap-2 mt-2 bg-[#C5A46D] text-white px-5 py-2.5 rounded-full text-xs font-medium hover:bg-[#D4B896] transition-colors"
              >
                Book Appointment
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/8 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Nargis Makeup Artist. All Rights Reserved.
          </p>
          <p className="text-xs text-white/25 tracking-widest uppercase">
            Beauty · Elegance · Confidence
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white/50 hover:bg-[#C5A46D] hover:border-[#C5A46D] hover:text-white transition-all duration-300 text-xs"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
