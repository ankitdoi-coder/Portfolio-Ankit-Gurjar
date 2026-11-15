// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Activity, ShieldAlert, ShoppingBag, Utensils, BarChart3, ArrowRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const domains = [
  {
    icon: TrendingUp,
    domain: 'FinTech & Real-Time Trading',
    summary:
      'High-concurrency market tick broadcasting, WebSocket STOMP streams, and decoupled in-memory event dispatching under high-volatility loads.',
    metrics: '<50ms WebSocket Broadcasts',
    focus: ['Spring WebSockets', 'Spring Events', 'Concurrency Isolation', 'Order Books'],
  },
  {
    icon: Activity,
    domain: 'Healthcare & Clinical Portals',
    summary:
      'Multi-role platforms (Admin, Doctor, Patient) with HIPAA-style records isolation, verified Razorpay payment signatures, and AI triage assistants.',
    metrics: '45+ APIs · 9 Modules',
    focus: ['Stateless JWT', 'RBAC Security', 'Razorpay HMAC-SHA256', 'React 19'],
  },
  {
    icon: ShieldAlert,
    domain: 'Enterprise API Gateways & Security',
    summary:
      'High-throughput microservices engineered with atomic Redis INCR locks, bot defense guardrails, and automated CRON sweeping jobs.',
    metrics: '200+ Concurrent Requests',
    focus: ['Redis Atomic Locks', 'Rate Limiting', 'Spring Boot 3', 'Swagger Docs'],
  },
  {
    icon: ShoppingBag,
    domain: 'Digital Commerce & Inventory',
    summary:
      'Data-consistent e-commerce architectures managing product catalogs, cart workflows, user authentication, and transactional state.',
    metrics: 'ACID Consistency',
    focus: ['Spring Data JPA', 'MySQL Transactions', 'Cart Management', 'REST APIs'],
  },
  {
    icon: Utensils,
    domain: 'Luxury Hospitality & Local Business',
    summary:
      'High-conversion experiential web applications engineered for restaurants and clinics, funneling organic visitors directly into WhatsApp reservations.',
    metrics: '4 Shipped Commercial Sites',
    focus: ['React + Vite', 'TanStack Router', 'Framer Motion', 'WhatsApp Booking'],
  },
  {
    icon: BarChart3,
    domain: 'SaaS Analytics & Expense Engines',
    summary:
      'Multi-user financial dashboards with strict tenant data isolation, historical charting, and database query optimizations that slash response times.',
    metrics: '30% Latency Reduction',
    focus: ['PostgreSQL / MySQL', 'Query Tuning', 'Spending Analytics', 'Security'],
  },
];

export default function Solutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="solutions" className="relative overflow-hidden border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-24 sm:px-6 lg:px-8">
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
            Experiences + Impact
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            Targeted solutions engineered for high-stakes domains.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            From low-latency financial systems to consumer-facing booking engines, every architecture is engineered around specific domain constraints and measurable business outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((item, index) => (
            <motion.div
              key={item.domain}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-white border border-[#e5e7eb] text-[#0229d5] shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-[#0229d5]/20 bg-[#0229d5]/5 px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] font-semibold text-[#0229d5]">
                    {item.metrics}
                  </span>
                </div>

                <h3 className="mb-3 font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24] [letter-spacing:-0.8px]">
                  {item.domain}
                </h3>

                <p className="mb-6 text-sm leading-relaxed text-[#5b626f]">
                  {item.summary}
                </p>

                <div className="mt-auto border-t border-[#e5e7eb] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2 py-0.5 font-['JetBrains_Mono'] text-[11px] text-[#1b1e24]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
