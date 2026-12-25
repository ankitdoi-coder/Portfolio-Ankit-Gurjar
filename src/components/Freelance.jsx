// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, CheckCircle2, ArrowRight, Globe } from 'lucide-react';
import khandelwalDental from '../assets/khandelwal-dental-clinic.png';
import pizzaWorld from '../assets/pizzaworld.jpg';
import kitchen21 from '../assets/theKitchen21.jpg';
import deliciousYard from '../assets/thedeliciousyard.jpg';
import { useLanguage } from '../context/LanguageContext';

const caseStudies = [
  {
    business: 'The Delicious Yard — Luxury Family Restaurant',
    category: 'Restaurant & Garden Dining · Client Website',
    problem:
      'Needed a celebration-focused online presence to stand out from typical dining pages — capturing their lush garden setting and converting party enquiries into instant WhatsApp reservations.',
    built:
      'A motion-rich single-page application with a parallax hero, garden-themed gallery, categorized menu explorer, and dedicated celebrations showcase funneling into WhatsApp booking.',
    features: [
      'Parallax scroll hero with floating garden motifs',
      'Interactive tabbed menu (North Indian, Chinese, Italian, Desserts)',
      'Celebrations showcase (birthdays, anniversaries, private parties)',
      'Instant WhatsApp reservation flow + embedded Google Map',
    ],
    tech: ['React', 'TanStack Router', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    status: 'Live & Deployed',
    screenshot: deliciousYard,
    live: 'https://thedeliciousyardjaipur.netlify.app/',
  },
  {
    business: 'Khandelwal Dental Clinic and Implant Centre',
    category: 'Healthcare & Dental Clinic · Client Website',
    problem:
      'Needed a trustworthy online portal to establish patient confidence, display clinical procedures and surgeon qualifications, and streamline direct patient enquiries.',
    built:
      'A fast, mobile-first clinic web application featuring an interactive services overview, doctor credentials, patient before/after showcases, and one-tap appointment flows.',
    features: [
      'Clinical procedures & implant services overview',
      'Chief dental surgeon profile & credentials',
      'High-resolution clinic infrastructure & results gallery',
      'Direct one-click phone call & WhatsApp booking flow',
    ],
    tech: ['React', 'Tailwind CSS', 'Vite', 'Lucide React'],
    status: 'Live & Deployed',
    screenshot: khandelwalDental,
    live: 'https://khandelwalclinic.netlify.app',
  },
  {
    business: 'Pizza World — Unlimited Italian Food Factory',
    category: 'Restaurant & Buffet · Client Website',
    problem:
      'Needed a vibrant digital storefront to showcase their unlimited buffet concept, interactive pricing, and cafe ambiance to convert local traffic into footfalls.',
    built:
      'A dynamic single-page web app with animated scroll reveals, interactive pricing tiers, photo gallery with lightbox, live offers, and direct table reservation actions.',
    features: [
      'Dynamic hero & scroll-reveal promotional sections',
      'Interactive buffet menu grid with pricing tiers',
      'Photo gallery with instant image expansion',
      'Direct table reservation via phone, WhatsApp & Google Map',
    ],
    tech: ['React', 'TanStack Router', 'Tailwind CSS', 'Vite'],
    status: 'Live & Deployed',
    screenshot: pizzaWorld,
    live: 'https://pizzaworldjaipur.netlify.app/',
  },
  {
    business: 'The Kitchen 21 — Pure Veg Multi-Cuisine',
    category: 'Restaurant & Dining · Client Website',
    problem:
      'Needed an elegant digital presence to showcase their decade-long culinary legacy, pure-veg multi-cuisine menu, and family dining ambiance while driving direct table bookings.',
    built:
      'A refined web application featuring smooth entrance animations, signature dish showcases with spice meters, categorized menus, and direct WhatsApp table booking.',
    features: [
      'Smooth hero with scroll reveals and micro-interactions',
      'Signature dishes showcase with dynamic spice-level meters',
      'Categorized interactive multi-cuisine menu grid',
      'Direct WhatsApp table reservation form & interactive map',
    ],
    tech: ['React', 'TanStack Router', 'Tailwind CSS', 'Vite'],
    status: 'Live & Deployed',
    screenshot: kitchen21,
    live: 'https://thekitchen21.netlify.app/',
  },
];

export default function Freelance() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="freelance"
      className="relative overflow-hidden border-t border-slate-200/80 bg-surface-subtle px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/[0.06] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
            <Globe className="h-3.5 w-3.5" />
            {tr('Commercial Client Portfolio · 4 Live Websites', 'क्लाइंट पोर्टफोलियो · 4 लाइव वेबसाइट्स')}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {tr('Client Websites Shipped to Production.', 'प्रोडक्शन में लाइव क्लाइंट वेबसाइट्स।')}
          </h2>
          <p className="mt-3 max-w-3xl text-base text-ink-secondary sm:text-lg">
            {tr(
              'Fast, mobile-responsive commercial websites built for real businesses — turning local visitors into direct WhatsApp bookings and walk-in customers.',
              'असली बिज़नेस के लिए बनाई गई तेज़, मोबाइल-फ़्रेंडली वेबसाइट्स — जो विज़िटर्स को सीधे WhatsApp बुकिंग और कस्टमर में बदलती हैं।'
            )}
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {caseStudies.map((project, index) => (
            <motion.div
              key={project.business}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card-hover"
            >
              {/* Screenshot header */}
              <div className="relative h-52 overflow-hidden border-b border-slate-200/80 bg-slate-100 sm:h-56">
                <img
                  src={project.screenshot}
                  alt={`${project.business} live website`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 shadow-sm backdrop-blur">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {project.status}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                  {project.category}
                </span>

                <h3 className="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">{project.business}</h3>

                <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  <strong className="font-semibold text-ink">Challenge: </strong>
                  {project.problem}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  <strong className="font-semibold text-ink">Delivered: </strong>
                  {project.built}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs leading-snug text-ink-secondary">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-brand"
                >
                  <ExternalLink className="h-4 w-4" />
                  {tr('Visit Live Website', 'लाइव वेबसाइट देखें')}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Inquiry Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
              {tr(
                'Need a high-converting website, backend API, or mobile app?',
                'क्या आपको हाई-कन्वर्टिंग वेबसाइट, बैकएंड API या मोबाइल ऐप चाहिए?'
              )}
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              {tr(
                'Available for freelance builds, Spring Boot backends, and React Native mobile products.',
                'फ़्रीलांस प्रोजेक्ट्स, Spring Boot बैकएंड और React Native मोबाइल ऐप्स के लिए उपलब्ध।'
              )}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-brand px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
          >
            {tr('Start a Project', 'प्रोजेक्ट शुरू करें')}
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
