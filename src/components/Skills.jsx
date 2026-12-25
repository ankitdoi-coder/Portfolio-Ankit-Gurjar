// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Database, ShieldCheck, Layout, Smartphone, Sparkles } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const skills = [
  {
    category: 'Java & Spring Boot Backend',
    icon: Server,
    items: [
      'Java 17',
      'Spring Boot 3',
      'Spring MVC',
      'WebSockets (STOMP)',
      'Spring Events',
      'REST API Design',
      'Hibernate & JPA',
      'Bean Validation',
    ],
  },
  {
    category: 'Databases & Caching',
    icon: Database,
    items: [
      'PostgreSQL',
      'MySQL',
      'Redis In-Memory',
      'Distributed Locks',
      'Schema Modeling',
      'Query Indexing & Tuning',
    ],
  },
  {
    category: 'Security & Payments',
    icon: ShieldCheck,
    items: [
      'Stateless JWT',
      'Spring Security 6',
      'OAuth 2.0 Login',
      'RBAC Access Control',
      'Swagger / OpenAPI 3',
      'Razorpay HMAC-SHA256',
    ],
  },
  {
    category: 'Frontend Engineering',
    icon: Layout,
    items: [
      'React 19',
      'Angular & RxJS',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'TanStack Router',
      'Framer Motion',
      'Redux Toolkit',
    ],
  },
  {
    category: 'Mobile Apps & AI Agents',
    icon: Smartphone,
    items: [
      'React Native & Expo',
      'Expo Router',
      'Skia & FFmpeg.wasm',
      'SecureStore + SQLite',
      'EAS Android Builds',
      'OpenAI / Gemini / Groq APIs',
    ],
  },
  {
    category: 'Distributed & DevOps',
    icon: Sparkles,
    items: [
      'Spring Cloud Gateway',
      'Eureka Discovery',
      'Docker Containers',
      'JUnit 5 & Mockito',
      'Apache Kafka',
      'Git & Maven',
    ],
    exploring: true,
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-slate-200/80 bg-surface-subtle px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/[0.06] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
            <Server className="h-3.5 w-3.5" />
            Technical Stack &amp; Capabilities
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Core Engineering Stack.
          </h2>
          <p className="mt-3 max-w-3xl text-base text-ink-secondary sm:text-lg">
            Production-tested tools across Java backend microservices, relational &amp; in-memory data stores, reactive
            web apps, and AI-powered mobile applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                className={`h-full p-6 sm:p-7 ${
                  skill.exploring ? 'border-dashed bg-slate-50/80' : 'bg-white'
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-brand">
                    <skill.icon className="h-5 w-5" />
                  </div>
                  {skill.exploring && (
                    <span className="rounded-full border border-brand/25 bg-brand/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                      Scaling Up
                    </span>
                  )}
                </div>

                <h3 className="mb-4 font-display text-lg font-bold text-ink">{skill.category}</h3>

                <div className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-brand/40 hover:bg-white hover:text-brand"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
