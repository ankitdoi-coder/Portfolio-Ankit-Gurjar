// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const experiences = [
  {
    title: 'Backend Engineer (Java / Spring Boot)',
    company: 'Navrasa IT Solutions',
    period: 'July 2026 - Present',
    current: true,
    tags: ['Spring Boot 3', 'WebSockets (STOMP)', 'Spring Events', 'PostgreSQL', 'High Concurrency', 'Redis'],
    description:
      'Engineering high-throughput backend services for a real-time stock and cryptocurrency trading platform, tackling low-latency data streaming, concurrency bottlenecks, and state synchronization.',
    achievements: [
      'Architected real-time market data streaming engine using Spring WebSockets (STOMP), broadcasting live stock and crypto tick updates to active client sessions',
      'Implemented an in-memory event-driven architecture using Spring Events (@EventListener & ApplicationEventPublisher) to asynchronously decouple trading events with zero broker overhead',
      'Resolved complex real-time concurrency bottlenecks and race conditions during high-volatility trading using thread-safe synchronization and strict transactional isolation',
      'Mitigated WebSocket connection drops and stale price feeds by implementing heartbeat monitoring, reconnection resilience, and optimized payload serialization',
      'Optimized database queries and indexing for time-critical order books and trade history to achieve low-latency read and write performance',
    ],
  },
  {
    title: 'Software Developer (Backend – Spring Boot)',
    company: 'SAG Infotech Pvt. Ltd.',
    period: 'Nov 2025 - Feb 2026',
    current: false,
    tags: ['Spring Boot', 'PostgreSQL', 'JWT Auth', 'REST APIs', 'Angular Integration'],
    description:
      'Engineered and maintained production enterprise services, optimized database queries, and implemented secure role-based access for multi-tenant users.',
    achievements: [
      'Developed and deployed 15+ Spring Boot REST APIs currently running in production handling live traffic',
      'Reduced database query execution times by profiling and indexing high-volume PostgreSQL tables',
      'Implemented stateless JWT-based authentication and role-based access control for 3 user tiers',
      'Resolved 20+ critical production bugs with zero downtime deployments',
      'Integrated Angular frontend client modules with Spring Boot backend endpoints',
    ],
  },
  {
    title: 'Freelance Software & Website Engineer',
    company: 'Self-Employed / Commercial Client Practice',
    period: 'Jan 2025 - Nov 2025',
    current: false,
    tags: ['Java', 'Spring Boot', 'React', 'React Native', 'MySQL', 'Tailwind CSS'],
    description:
      'Providing end-to-end software engineering, mobile app development, and commercial website delivery to clients, specializing in full-stack Java applications and high-converting web apps.',
    achievements: [
      'Built and shipped custom full-stack web applications and scalable Spring Boot backends',
      'Developed secure REST APIs with JWT authentication, input validation, and clear documentation',
      'Shipped 3 Android APKs (ExamIQ GK Quiz Studio AI Agent, I Like PDF, GK Quiz App) via Expo EAS',
      'Delivered 4 production commercial client websites with 100% uptime',
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/[0.06] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
            <Briefcase className="h-3.5 w-3.5" />
            Work History &amp; Production Ownership
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Engineering Experience.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-secondary sm:text-lg">
            Proven record of building low-latency backend services, resolving concurrency bottlenecks, and shipping
            production software.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative pl-0 md:pl-8">
          {/* Scroll-linked vertical timeline bar on desktop */}
          <div className="absolute left-0 top-2 bottom-2 hidden w-[2px] bg-slate-200 md:block">
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="h-full w-full origin-top bg-brand"
            />
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[37px] top-8 hidden h-3 w-3 rounded-full border-2 border-white shadow md:block ${
                    exp.current ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : 'bg-brand'
                  }`}
                />

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{exp.title}</h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
                            CURRENT
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-base font-semibold text-ink-secondary">{exp.company}</div>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-brand">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-ink-secondary">{exp.description}</p>

                  <ul className="mb-5 space-y-2.5">
                    {exp.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
