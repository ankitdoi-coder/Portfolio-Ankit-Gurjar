// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, Cpu, Network, MonitorCheck, Zap } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const products = [
  {
    tier: 'Vision X',
    category: 'Core Microservices Architecture',
    tagline: 'Bold ideas become immersive realities where architecture, technology, and story converge.',
    metric: '45+ REST APIs',
    description:
      'Enterprise-grade Java 17 and Spring Boot microservice foundations built with modular domain boundaries, normalized schemas, and stateless authentication.',
    actionText: 'Explore Flagship System',
    target: '#projects',
    icon: Cpu,
    highlights: ['Spring Boot 3.5 Core', 'Stateless JWT & RBAC', 'PostgreSQL / MySQL', 'OpenAPI Specifications'],
  },
  {
    tier: 'Xterra',
    category: 'Edge Gateways & Concurrency Guardrails',
    tagline: 'Every high-traffic system has a story waiting to unfold. Give it the resilience it deserves.',
    metric: '200+ Atomic RPS',
    description:
      'High-throughput distributed microservices engineered with atomic Redis INCR locks, automated rate limiting, and CRON background sweepers that eliminate race conditions.',
    actionText: 'Inspect Guardrail Architecture',
    target: '#projects',
    icon: Network,
    highlights: ['Atomic Redis Locks', 'Rate Limiting Algorithms', 'Race Condition Elimination', 'Automated Health Probes'],
  },
  {
    tier: 'Vivid X',
    category: 'High-Conversion Web Applications',
    tagline: 'Transform any web property into a canvas for engagement, conversion, and seamless interaction.',
    metric: '100% Mobile Fluidity',
    description:
      'Modern responsive single-page applications built on React 19, Angular, and Vite, engineered for instant user conversion and high search visibility.',
    actionText: 'View Commercial Deployments',
    target: '#freelance',
    icon: MonitorCheck,
    highlights: ['React 19 & Tailwind CSS', 'Instant WhatsApp Funnels', 'Sub-second Page Loads', 'Zero Horizontal Overflow'],
  },
  {
    tier: 'Square X',
    category: 'Speciality Real-Time Concurrency',
    tagline: 'Bring high-throughput event streaming into critical systems where timing and accuracy matter most.',
    metric: '<50ms STOMP Latency',
    description:
      'Low-latency WebSocket streaming architectures built with STOMP and decoupled in-memory Spring Events for real-time market trading feeds and order books.',
    actionText: 'Review Real-Time Architecture',
    target: '#experience',
    icon: Zap,
    highlights: ['STOMP WebSockets', 'Spring @EventListener', 'Heartbeat Keep-Alive', 'Order Book Synchronization'],
  },
];

export default function Innovation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="innovation" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header matching Blue Square X "Innovation + Experience" */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            Innovation + Experience
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            Cutting-edge solutions that merge seamlessly with design to deliver unforgettable impact.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            Specialized engineering tiers inspired by Blue Square X's product architecture, delivering specialized hardware-level reliability into web software and distributed cloud microservices.
          </p>
        </motion.div>

        {/* 4 Specialized Product Tiers Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((prod, index) => (
            <motion.div
              key={prod.tier}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] text-[#0229d5]">
                    <prod.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-[#0229d5]/20 bg-[#0229d5]/5 px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] font-semibold text-[#0229d5]">
                    {prod.metric}
                  </span>
                </div>

                <div className="mb-1 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5b626f]">
                  {prod.category}
                </div>

                <h3 className="mb-2 font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                  {prod.tier}
                </h3>

                <p className="mb-4 font-['Beausite_Classic',Arial,sans-serif] text-xs font-medium italic text-[#0229d5]">
                  "{prod.tagline}"
                </p>

                <p className="mb-5 text-sm leading-relaxed text-[#5b626f]">
                  {prod.description}
                </p>

                <div className="mt-auto border-t border-[#e5e7eb] pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {prod.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2 py-0.5 font-['JetBrains_Mono'] text-[11px] text-[#1b1e24]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <a
                    href={prod.target}
                    className="inline-flex items-center gap-1 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-[#1b1e24] transition-colors hover:text-[#0229d5]"
                  >
                    {prod.actionText}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
