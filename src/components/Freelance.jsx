// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import khandelwalDental from '../assets/khandelwal-dental-clinic.png';
import pizzaWorld from '../assets/pizzaworld.jpg';
import kitchen21 from '../assets/theKitchen21.jpg';
import deliciousYard from '../assets/thedeliciousyard.jpg';

const caseStudies = [
  {
    business: 'The Delicious Yard — Luxury Family Restaurant',
    category: 'Restaurant & Garden Dining — Commercial Website',
    problem:
      'Needed a luxury, celebration-focused online presence to stand out from typical dining pages — capturing their lush garden setting and converting party enquiries into instant WhatsApp reservations.',
    built:
      'A motion-rich single-page application with a cinematic parallax hero, garden-themed gallery, categorized menu explorer, and dedicated celebrations showcase funneling into a WhatsApp reservation flow.',
    features: [
      'Parallax scroll hero with floating garden motifs',
      'Interactive tabbed menu (North Indian, Chinese, Italian, Desserts)',
      'Celebrations showcase (birthdays, anniversaries, private parties)',
      'Masonry photo gallery with smooth hover reveals',
      'Guest reviews & Google rating summary integration',
      'Instant WhatsApp reservation flow + embedded Google Map',
    ],
    tech: ['React', 'TanStack Router', 'Motion (Framer Motion)', 'Tailwind CSS', 'Vite'],
    status: 'Live & deployed',
    screenshot: deliciousYard,
    live: 'https://thedeliciousyardjaipur.netlify.app/',
  },
  {
    business: 'Khandelwal Dental Clinic and Implant Centre',
    category: 'Healthcare & Dental Clinic — Commercial Website',
    problem:
      'Needed a professional online portal to establish patient trust, display clinical procedures and surgeon qualifications, and streamline direct patient enquiries.',
    built:
      'A fast, modern clinic web application featuring an interactive services overview, doctor credentials, patient before/after photo showcases, and high-visibility direct appointment flows.',
    features: [
      'Clinical procedures & implant services overview',
      'Chief dental surgeon profile & credentials',
      'High-resolution clinic infrastructure & results gallery',
      'Direct one-click phone call & WhatsApp booking flow',
    ],
    tech: ['React', 'Tailwind CSS', 'Vite', 'Lucide React'],
    status: 'Live & deployed',
    screenshot: khandelwalDental,
    live: 'https://khandelwalclinic.netlify.app',
  },
  {
    business: 'Pizza World — Unlimited Italian Food Factory',
    category: 'Restaurant & Buffet — Commercial Website',
    problem:
      'Needed a high-energy, vibrant digital storefront to showcase their unlimited buffet concept, interactive pricing, and cafe ambiance to convert local traffic into footfalls.',
    built:
      'A dynamic single-page web app with animated scroll reveals, interactive pricing tiers, photo gallery with lightbox, live promotional offers, and direct table reservation actions.',
    features: [
      'Dynamic hero & scroll-reveal promotional sections',
      'Interactive buffet menu grid with pricing tiers',
      'Step-by-step buffet concept walkthrough',
      'Photo gallery with instant image expansion',
      'Direct table reservation via phone, WhatsApp & Google Map',
    ],
    tech: ['React', 'TanStack Router', 'Tailwind CSS', 'Vite'],
    status: 'Live & deployed',
    screenshot: pizzaWorld,
    live: 'https://pizzaworldjaipur.netlify.app/',
  },
  {
    business: 'The Kitchen 21 — Pure Veg Multi-Cuisine Restaurant',
    category: 'Restaurant & Dining — Commercial Website',
    problem:
      'Needed an elegant digital presence to showcase their decade-long culinary legacy, pure-veg multi-cuisine menu, and family dining ambiance while driving reservations directly to staff.',
    built:
      'A sophisticated web application featuring floating entrance animations, signature dish showcases with spice meters, categorized menus, photo gallery, and direct WhatsApp table booking.',
    features: [
      'Cinematic hero with scroll reveals and micro-interactions',
      'Signature dishes showcase with dynamic spice-level meters',
      'Categorized interactive multi-cuisine menu grid',
      'Curated photo gallery with responsive lightbox viewing',
      'Direct WhatsApp table reservation form & interactive map',
    ],
    tech: ['React', 'TanStack Router', 'Tailwind CSS', 'Vite', 'Lucide React'],
    status: 'Live & deployed',
    screenshot: kitchen21,
    live: 'https://thekitchen21.netlify.app/',
  },
];

export default function Freelance() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="freelance" className="relative overflow-hidden border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            Commercial Work · Top Website Developer
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            High-converting websites built for modern businesses.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            As a top website developer and backend engineer, I build fast, responsive, and conversion-optimized web applications that turn organic visitors into paying customers.
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {caseStudies.map((project, index) => (
            <motion.div
              key={project.business}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-sm transition-all duration-300 hover:border-[#0229d5]/40 hover:shadow-sm"
            >
              {/* Screenshot header */}
              <div className="relative h-56 overflow-hidden border-b border-[#e5e7eb] bg-[#f8f9fa]">
                <img
                  src={project.screenshot}
                  alt={`${project.business} website showcase`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#0229d5]/20 bg-white/95 px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#0229d5] shadow-sm backdrop-blur">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {project.status}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-8">
                <span className="mb-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#0229d5]">
                  {project.category}
                </span>

                <h3 className="mb-3 font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                  {project.business}
                </h3>

                <p className="mb-3 text-sm text-[#5b626f]">
                  <strong className="font-semibold text-[#1b1e24]">The Challenge: </strong>
                  {project.problem}
                </p>

                <p className="mb-5 text-sm text-[#5b626f]">
                  <strong className="font-semibold text-[#1b1e24]">What Was Engineered: </strong>
                  {project.built}
                </p>

                <div className="mb-5 border-t border-[#e5e7eb] pt-4">
                  <span className="mb-2 block font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#1b1e24]">
                    Engineered Features:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-[#5b626f] leading-snug">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#0229d5]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-0.5 font-['JetBrains_Mono'] text-xs text-[#1b1e24]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#1b1e24] px-5 py-3 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-[#0229d5]"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Live Website
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-lg border border-[#e5e7eb] bg-white p-8 sm:p-12 text-center shadow-sm"
        >
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0229d5]/10 text-[#0229d5]">
            <span className="h-3 w-3 rounded-[2px] bg-[#0229d5]" />
          </div>
          <h3 className="mb-3 font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] sm:text-3xl [letter-spacing:-1.2px]">
            Looking for a Top Website Developer or Java Engineer?
          </h3>
          <p className="mx-auto mb-8 max-w-2xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f]">
            Whether you need a high-converting commercial website, an API architecture overhaul, or a scalable full-stack application, let's engineer something exceptional for your business.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0229d5] px-8 py-4 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#0229d5]/20 transition-all duration-300 hover:bg-[#011fa5]"
          >
            Let's Talk About Your Project
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
