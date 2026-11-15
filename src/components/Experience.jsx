// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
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
    tags: ['Java', 'Spring Boot', 'React', 'REST APIs', 'MySQL', 'Tailwind CSS'],
    description:
      'Providing end-to-end software engineering and website development services to commercial clients, specializing in full-stack Java applications and high-converting web apps.',
    achievements: [
      'Built and shipped custom full-stack web applications and scalable Spring Boot backends',
      'Developed secure REST APIs with JWT authentication, input validation, and clear documentation',
      'Designed normalized database schemas and optimized relational queries',
      'Delivered 4 production commercial client websites with 100% uptime',
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            Professional Journey &amp; Milestones
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            Engineering experience with production accountability.
          </h2>
          <p className="mt-4 max-w-2xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            A proven record of designing, resolving concurrency bottlenecks, and deploying systems in live production environments.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <SpotlightCard className="p-7 sm:p-9">
                <div className="mb-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-2xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0229d5]/30 bg-[#0229d5]/10 px-3 py-0.5 font-['JetBrains_Mono'] text-[11px] font-semibold text-[#0229d5]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0229d5] animate-pulse" />
                          CURRENT ROLE
                        </span>
                      )}
                    </div>
                    <div className="mt-1 font-['Beausite_Classic',Arial,sans-serif] text-lg font-medium text-[#1b1e24]">
                      {exp.company}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#0229d5]">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                </div>

                {exp.description && (
                  <p className="mb-5 text-sm leading-relaxed text-[#5b626f]">
                    {exp.description}
                  </p>
                )}

                <ul className="mb-6 space-y-2.5">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1b1e24]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#0229d5]" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                {exp.tags && (
                  <div className="flex flex-wrap gap-1.5 border-t border-[#e5e7eb] pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#1b1e24]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-dashed border-[#e5e7eb] bg-[#f8f9fa] px-6 py-5 text-center">
          <p className="font-['JetBrains_Mono'] text-xs text-[#5b626f]">
            <span className="font-semibold text-[#0229d5]">engineering standard:</span> fully comfortable stepping into existing legacy or greenfield codebases, diagnosing concurrency bottlenecks, and scaling backend services with zero downtime.
          </p>
        </div>
      </div>
    </section>
  );
}
