// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Database, ShieldCheck, Layout, Smartphone, Sparkles } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

const skills = [
  {
    category: 'Java & Spring Boot Backend',
    icon: Server,
    items: [
      'Java 17',
      'Spring Boot 3.5',
      'Spring MVC',
      'Spring Data JPA / Hibernate',
      'Spring Cloud & Eureka',
      'Resilience4j',
      'WebSocket & Web3j',
      'REST APIs',
    ],
  },
  {
    category: 'Databases & Migrations',
    icon: Database,
    items: [
      'PostgreSQL',
      'MySQL',
      'Redis In-Memory',
      'Flyway Migrations',
      'Pessimistic Row Locking',
      'Query Indexing & Tuning',
    ],
  },
  {
    category: 'Security, Auth & Payments',
    icon: ShieldCheck,
    items: [
      'Spring Security 6',
      'Stateless JWT & OAuth2',
      'Email OTP & Redis Blacklist',
      'RBAC Access Control',
      'Idempotency Keys',
      'Razorpay HMAC-SHA256',
    ],
  },
  {
    category: 'Testing & DevOps CI/CD',
    icon: Sparkles,
    items: [
      'JUnit 5 & Mockito',
      'AssertJ & JaCoCo',
      'Docker & Linux VPS',
      'GitHub Actions CI/CD',
      'Nginx & Maven',
      'Micrometer / Actuator & OpenAPI',
    ],
  },
  {
    category: 'Frontend Engineering',
    icon: Layout,
    items: [
      'React 19',
      'Angular & RxJS',
      'TypeScript & JavaScript',
      'Tailwind CSS',
      'Vite & TanStack Router',
      'Redux Toolkit & Framer Motion',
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
      'OpenAI / Gemini / FastAPI AI',
    ],
  },
];

export default function Skills() {
  const { tr } = useLanguage();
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
            {tr('Technical Stack & Capabilities', 'टेक्निकल स्टैक और क्षमताएँ')}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {tr('Core Engineering Stack.', 'कोर इंजीनियरिंग स्टैक।')}
          </h2>
          <p className="mt-3 max-w-3xl text-base text-ink-secondary sm:text-lg">
            {tr(
              'Production-tested tools across Java backend microservices, relational & in-memory data stores, reactive web apps, and AI-powered mobile applications.',
              'Java बैकएंड माइक्रोसर्विसेज़, रिलेशनल और इन-मेमोरी डेटाबेस, रिएक्टिव वेब ऐप्स और AI-आधारित मोबाइल ऐप्स में आज़माए हुए टूल्स।'
            )}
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
