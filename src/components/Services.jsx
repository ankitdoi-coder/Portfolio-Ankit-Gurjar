// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, Cpu, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const pillars = [
  {
    num: '01',
    title: 'Design',
    subtitle: 'System & Data Architecture',
    icon: Compass,
    description:
      'Shaping bold software ideas into resilient, scalable system blueprints that seamlessly unite business logic, database schemas, and microservice APIs.',
    capabilities: [
      'Microservices & Distributed Systems Planning',
      'Normalized Database Schema Modeling (PostgreSQL / MySQL)',
      'Domain-Driven Architecture & Feature Modularity',
      'OpenAPI / Swagger Contract-First Specifications',
    ],
  },
  {
    num: '02',
    title: 'Build',
    subtitle: 'High-Throughput Backend Engineering',
    icon: Cpu,
    description:
      'Engineering and integrating robust Java 17 and Spring Boot microservices that deliver flawless performance and low latencies under concurrent loads.',
    capabilities: [
      'Spring Boot 3 REST APIs & Event-Driven Workflows',
      'Thread-Safe Concurrency & Race Condition Resolution',
      'Stateless JWT Authentication, OAuth2 & RBAC Access Control',
      'Transactional Integrity & Hibernate/JPA Performance',
    ],
  },
  {
    num: '03',
    title: 'Create',
    subtitle: 'Real-Time Streaming & Web Delivery',
    icon: Sparkles,
    description:
      'Crafting tailored real-time engines and modern web applications that enhance interactivity, user conversion, and end-to-end system throughput.',
    capabilities: [
      'Real-Time WebSocket Streaming (STOMP) for Trading & Feeds',
      'Spring Events (@EventListener) Decoupled Architectures',
      'Modern High-Performance Web Applications (React 19, Angular)',
      'Conversion-Optimized Commercial Websites with Instant WhatsApp Flows',
    ],
  },
  {
    num: '04',
    title: 'Support',
    subtitle: 'Optimization & Production Reliability',
    icon: ShieldCheck,
    description:
      'Providing proactive query optimization, atomic Redis guardrails, and rapid bug resolution to ensure every production application performs at its peak.',
    capabilities: [
      'Query Profiling & Latency Reduction (e.g. 2000ms → 1400ms)',
      'Redis Distributed Locks, Caching & Atomic Rate Limiting',
      'Zero-Downtime Hotfix Deployments & Code Refactoring',
      'Heartbeat Health Monitoring & Connection Resilience',
    ],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header matching Blue Square X "Vision + Experience" */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            Vision + Experience
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            We design, build, create, and support systems that perform and connect.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            Every software platform requires both rigorous engineering discipline and elegant user delivery. Here is how I transform complex requirements into production realities.
          </p>
        </motion.div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#f8f9fa] text-[#0229d5] border border-[#e5e7eb]">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#8f96a3]">
                    {pillar.num}
                  </span>
                </div>

                <div className="mb-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#0229d5]">
                  {pillar.subtitle}
                </div>

                <h3 className="mb-3 font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] [letter-spacing:-1.2px]">
                  {pillar.title}
                </h3>

                <p className="mb-6 text-sm leading-relaxed text-[#5b626f]">
                  {pillar.description}
                </p>

                <div className="mt-auto border-t border-[#e5e7eb] pt-5">
                  <span className="mb-3 block font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#1b1e24]">
                    Capabilities:
                  </span>
                  <ul className="space-y-2">
                    {pillar.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-[#5b626f] leading-snug">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#0229d5]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Section Footer Callout */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] p-6 sm:p-8">
          <div>
            <div className="font-['Beausite_Classic',Arial,sans-serif] text-lg font-semibold text-[#1b1e24]">
              Need high-concurrency architecture or full-stack web engineering?
            </div>
            <div className="mt-1 font-['Beausite_Classic',Arial,sans-serif] text-sm text-[#5b626f]">
              Let's tailor a solution that fits your exact technical roadmap.
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1b1e24] px-6 py-3 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0229d5]"
          >
            Explore Options
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
