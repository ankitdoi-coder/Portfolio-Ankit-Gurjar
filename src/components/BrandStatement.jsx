// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function BrandStatement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative overflow-hidden border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-24 sm:px-6 lg:px-8">
      {/* Subtle structural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#1b1e24 1px, transparent 1px), linear-gradient(90deg, #1b1e24 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          {/* Blue Square signature mark */}
          <div className="mx-auto mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white shadow-sm">
            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#0229d5]" />
          </div>

          <div className="mb-4 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            Architectural Philosophy · Core Engineering Identity
          </div>

          {/* Scraped centerpiece statement formatted in editorial high-fashion typography */}
          <h2 className="mx-auto max-w-4xl font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium leading-tight text-[#1b1e24] sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.18] tracking-tight">
            Ankit Gurjar is an experiential technology engineer who{' '}
            <span className="text-[#0229d5]">blends robust software architecture</span>, high-throughput microservices, and modern web design into resilient production realities.
          </h2>

          <div className="mx-auto my-8 h-px w-24 bg-[#0229d5]/30" />

          <p className="mx-auto max-w-2xl font-['Beausite_Classic',Arial,sans-serif] text-base leading-relaxed text-[#5b626f] sm:text-lg">
            From concept to execution, I design, build, and support high-reliability systems and high-converting web applications that perform flawlessly under heavy production workloads.
          </p>

          <p className="mt-4 font-['Beausite_Classic',Arial,sans-serif] text-lg font-medium text-[#1b1e24]">
            Let’s create something unforgettable together!
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-lg bg-[#0229d5] px-8 py-3.5 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#0229d5]/20 transition-all duration-300 hover:bg-[#011fa5]"
            >
              Talk to Me
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-8 py-3.5 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-[#1b1e24] shadow-sm transition-all duration-300 hover:border-[#0229d5] hover:text-[#0229d5]"
            >
              Explore Vision + Reality
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
