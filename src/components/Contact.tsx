'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle, Calendar, Clock, CheckCircle, Send } from 'lucide-react';

const services = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Reception Makeup',
  'Party Makeup',
  'Navratri / Dandiya Makeup',
  'Hair Styling',
  'Facial',
  'Waxing',
  'Threading',
  'Home Service',
  'Other',
];

type FormData = {
  name: string;
  phone: string;
  service: string;
  eventDate: string;
  eventLocation: string;
  message: string;
};

const emptyForm: FormData = {
  name: '',
  phone: '',
  service: '',
  eventDate: '',
  eventLocation: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.service) e.service = 'Please select a service';
    return e;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: undefined }));
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello Nargis Makeup Artist! 🌸`,
      ``,
      `I would like to book an appointment.`,
      ``,
      `📌 *Name:* ${form.name}`,
      `📱 *Phone:* ${form.phone}`,
      `💄 *Service:* ${form.service}`,
    ];
    if (form.eventDate) lines.push(`📅 *Event Date:* ${form.eventDate}`);
    if (form.eventLocation) lines.push(`📍 *Location:* ${form.eventLocation}`);
    if (form.message) lines.push(`💬 *Message:* ${form.message}`);
    lines.push(``, `Please confirm my appointment. Thank you!`);
    return encodeURIComponent(lines.join('\n'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);

    try {
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      // Even if API fails, we still redirect to WhatsApp as the primary booking channel
    }

    // Open WhatsApp with pre-filled message
    const url = `https://wa.me/918303407836?text=${buildWhatsAppMessage()}`;
    window.open(url, '_blank');

    setSubmitted(true);
    setForm(emptyForm);
    setSubmitting(false);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-[#342820] bg-white outline-none transition-all duration-200 placeholder:text-[#B8A898] ${
      errors[field]
        ? 'border-red-300 focus:border-red-400'
        : 'border-[#E8DDD6] focus:border-[#C5A46D]'
    }`;

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ backgroundColor: '#FAF7F2' }}>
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
            Book an Appointment
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-[2.2rem] lg:text-[2.8rem] font-bold text-[#342820]"
          >
            Let's Create Your Look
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
            className="text-sm text-[#7A6558] mt-5 leading-relaxed"
          >
            Fill in the form below and we&apos;ll connect with you on WhatsApp to confirm your booking
          </motion.p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">

          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white rounded-2xl border border-[#E8DDD6] p-8 shadow-sm"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#EBD9D5] flex items-center justify-center mb-5">
                  <CheckCircle className="w-8 h-8 text-[#C5A46D]" />
                </div>
                <h3 className="font-serif text-[1.5rem] font-bold text-[#342820] mb-3">
                  Redirecting to WhatsApp!
                </h3>
                <p className="text-sm text-[#7A6558] mb-6 max-w-xs">
                  Your enquiry details have been prepared. Complete the booking on WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline px-6 py-2.5 rounded-full text-sm font-medium"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-serif text-[1.3rem] font-semibold text-[#342820] mb-6">
                  Appointment Details
                </h3>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                      Full Name <span className="text-[#C5A46D]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                      Phone Number <span className="text-[#C5A46D]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Your WhatsApp / phone number"
                      className={inputClass('phone')}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                      Service Required <span className="text-[#C5A46D]">*</span>
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={inputClass('service')}
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Date + Location row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={form.eventDate}
                        onChange={handleChange}
                        className={inputClass('eventDate')}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                        Event Location
                      </label>
                      <input
                        type="text"
                        name="eventLocation"
                        value={form.eventLocation}
                        onChange={handleChange}
                        placeholder="Venue / Area"
                        className={inputClass('eventLocation')}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-medium text-[#5C3D2E] mb-1.5 tracking-wide">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any special requirements or questions..."
                      className={`${inputClass('message')} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  >
                    {submitting ? (
                      'Preparing...'
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send via WhatsApp
                      </>
                    )}
                  </button>

                  <p className="text-center text-[0.7rem] text-[#B8A898]">
                    Submitting will open WhatsApp with your booking details pre-filled
                  </p>
                </div>
              </form>
            )}
          </motion.div>

          {/* ── Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Call */}
            <a
              href="tel:8303407836"
              className="flex items-center gap-4 bg-white rounded-2xl border border-[#E8DDD6] p-5 hover:border-[#C5A46D] hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EBD9D5] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C5A46D] transition-colors duration-300">
                <Phone className="w-5 h-5 text-[#C5A46D] group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs text-[#7A6558] mb-0.5">Call Directly</p>
                <p className="font-semibold text-[#342820] text-[1rem]">8303407836</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918303407836?text=Hello%20Nargis%20Makeup%20Artist%2C%20I%20would%20like%20to%20enquire%20about%20booking%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#342820] rounded-2xl p-5 hover:bg-[#4A3728] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/50 mb-0.5">WhatsApp Booking</p>
                <p className="font-semibold text-white text-[1rem]">Chat on WhatsApp</p>
              </div>
            </a>

            {/* Working hours */}
            <div className="bg-white rounded-2xl border border-[#E8DDD6] p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-4 h-4 text-[#C5A46D]" />
                <p className="text-sm font-semibold text-[#342820]">Working Hours</p>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#7A6558]">Monday – Saturday</span>
                  <span className="font-medium text-[#342820]">10 AM – 8 PM</span>
                </div>
                <div className="h-px bg-[#E8DDD6]" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#7A6558]">Sunday</span>
                  <span className="font-medium text-[#342820]">By Appointment</span>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <a
              href="https://instagram.com/nargiskhan4544"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl border border-[#E8DDD6] p-5 hover:border-[#C5A46D] hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#7A6558] mb-0.5">Follow on Instagram</p>
                <p className="font-semibold text-[#342820]">@nargiskhan4544</p>
              </div>
            </a>

            {/* Quick booking points */}
            <div className="bg-[#FAF7F2] rounded-2xl border border-[#E8DDD6] p-5">
              <p className="text-xs font-semibold text-[#342820] uppercase tracking-wide mb-3">Why Book With Us</p>
              <ul className="space-y-2">
                {[
                  'Professional & Experienced',
                  'Premium Quality Products',
                  'Hygiene & Safety First',
                  'Home Service Available',
                  'Flexible Timing',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#5C3D2E]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A46D] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
