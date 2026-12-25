// eslint-disable-next-line no-unused-vars
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2, MessageCircle, X } from 'lucide-react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.warn('EmailJS environment variables not set; simulating successful message transmission.');
      // Graceful fallback for local development or unset keys
      setTimeout(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0229d5', '#1b1e24', '#38BDF8', '#7EE787'],
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
      }, 700);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(
        () => {
          setSubmitStatus('success');
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            company: '',
            message: '',
          });
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#0229d5', '#1b1e24', '#38BDF8', '#7EE787'],
          });
        },
        (error) => {
          console.error('Email send failed:', error.text);
          setSubmitStatus('error');
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: 'ankitdoi82@gmail.com', href: 'mailto:ankitdoi82@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 9352134907', href: 'tel:+919352134907' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+91 9352134907 (Chat Directly)', href: 'https://wa.me/919352134907' },
    { icon: MapPin, label: 'Location', value: 'Jaipur, Rajasthan, India', href: null },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            {tr('Connect & Collaborate', 'संपर्क और सहयोग')}
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            {tr('Let’s Be in Touch', 'आइए संपर्क में रहें')}
          </h2>
          <p className="mt-4 max-w-2xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            {tr(
              'Ready to build scalable backend systems, fix concurrency bottlenecks, or engineer a high-converting website? Share your project details below.',
              'स्केलेबल बैकएंड सिस्टम्स बनाने, कॉनकरेंसी समस्याएँ हल करने या हाई-कन्वर्टिंग वेबसाइट बनवाने के लिए तैयार हैं? नीचे अपनी जानकारी साझा करें।'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* LEFT: Information & Engagement Types */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SpotlightCard className="p-6">
                <div className="mb-2 flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#0229d5]">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                  Backend Engineering
                </div>
                <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-lg font-semibold text-[#1b1e24]">
                  Java &amp; Microservices
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                  Open for full-time engineering and consulting roles specializing in high-concurrency Spring Boot, real-time WebSockets, and database optimizations.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="mb-2 flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#0229d5]">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                  Commercial Web
                </div>
                <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-lg font-semibold text-[#1b1e24]">
                  Website Development
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                  End-to-end delivery of high-converting business websites for clinics, dining establishments, and SaaS platforms.
                </p>
              </SpotlightCard>
            </div>

            {/* Direct contact info list */}
            <div className="space-y-3">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-xl border border-[#e5e7eb] bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#0229d5]/30 hover:shadow-md"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#0229d5]/10 text-[#0229d5]">
                    <item.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="block font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#8f96a3]">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-['Beausite_Classic',Arial,sans-serif] text-sm font-medium text-[#1b1e24] hover:text-[#0229d5] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-['Beausite_Classic',Arial,sans-serif] text-sm font-medium text-[#1b1e24]">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Production assurance card */}
            <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#0229d5] uppercase tracking-wider">
                // Reliability Standard
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                Every project benefits from direct developer communication, production-grade test verification, and post-launch tuning support.
              </p>
            </div>
          </motion.div>

          {/* RIGHT: "Let's Be in Touch" Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-lg border border-[#e5e7eb] bg-white p-6 sm:p-10 shadow-sm"
            >
              <h3 className="mb-2 font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                {tr('Submit an Inquiry', 'संदेश भेजें')}
              </h3>
              <p className="mb-6 font-['Beausite_Classic',Arial,sans-serif] text-xs text-[#8f96a3]">
                {tr('* indicates required field', '* आवश्यक फ़ील्ड को दर्शाता है')}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                    placeholder="Jane"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              {/* Comprehensive hidden inputs for all EmailJS template configurations */}
              <input
                type="hidden"
                name="name"
                value={`${formData.firstName} ${formData.lastName}`.trim()}
              />
              <input
                type="hidden"
                name="user_name"
                value={`${formData.firstName} ${formData.lastName}`.trim()}
              />
              <input
                type="hidden"
                name="from_name"
                value={`${formData.firstName} ${formData.lastName}`.trim()}
              />
              <input
                type="hidden"
                name="user_email"
                value={formData.email}
              />
              <input
                type="hidden"
                name="reply_to"
                value={formData.email}
              />

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                    placeholder="jane@company.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="company" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                  placeholder="Acme Corp / Studio"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24]">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2.5 text-sm text-[#1b1e24] placeholder-[#8f96a3] transition-all focus:border-[#0229d5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                  placeholder="Tell me about your system requirements, timeline, or engineering goals..."
                  required
                />
              </div>

              <p className="mt-4 font-['Beausite_Classic',Arial,sans-serif] text-xs text-[#8f96a3] leading-relaxed">
                By submitting this form, you agree to receive communications regarding your software engineering or web development inquiry. You can unsubscribe anytime. See our{' '}
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="text-[#1b1e24] underline hover:text-[#0229d5] transition-colors"
                >
                  Privacy Policy
                </button>.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex w-full min-h-[50px] items-center justify-center gap-2 rounded-lg bg-[#1b1e24] px-6 py-3.5 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-[#0229d5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Form
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#0229d5]/30 bg-[#0229d5]/5 p-3.5 font-['JetBrains_Mono'] text-xs font-medium text-[#0229d5]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Thank you! Your message has been sent successfully. I will respond promptly.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <p className="mt-4 text-center font-['JetBrains_Mono'] text-xs text-red-600">
                  Something went wrong. Please email directly at ankitdoi82@gmail.com.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111317]/80 p-4 backdrop-blur-sm"
          >
            <div className="relative max-h-[85vh] max-w-xl overflow-y-auto rounded-lg border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xl">
              <button
                onClick={() => setPrivacyOpen(false)}
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-[#f8f9fa] text-[#1b1e24] hover:bg-[#e5e7eb]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24]">
                Privacy Policy
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#5b626f]">
                Your privacy is paramount. Information submitted through this form (name, email, phone, company, message) is collected exclusively to respond directly to your technical inquiries, project consultations, or contract negotiations.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                We never sell, rent, or distribute personal information to third parties. All messages are securely handled and kept strictly confidential. You may request deletion of your submitted details at any time by contacting ankitdoi82@gmail.com.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
