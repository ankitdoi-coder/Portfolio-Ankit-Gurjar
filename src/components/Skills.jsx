// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Database, ShieldCheck, Layout, Wrench, Sparkles } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const skills = [
  {
    category: 'Backend Core & Microservices',
    icon: Server,
    items: ['Java 17', 'Spring Boot 3', 'Spring MVC', 'WebSockets (STOMP)', 'Spring Events', 'REST API Architecture', 'Hibernate & JPA', 'Bean Validation'],
  },
  {
    category: 'Data Systems & Caching',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'Redis In-Memory', 'Distributed Locks', 'Schema Modeling', 'Query Indexing & Tuning'],
  },
  {
    category: 'API Security & Governance',
    icon: ShieldCheck,
    items: ['Stateless JWT', 'Spring Security 6', 'OAuth 2.0 Login', 'Role-Based Access Control', 'Swagger / OpenAPI 3', 'HMAC-SHA256 Signatures'],
  },
  {
    category: 'Frontend & Reactive UI',
    icon: Layout,
    items: ['React 19', 'Angular', 'TypeScript', 'Tailwind CSS', 'Vite', 'TanStack Router', 'Framer Motion', 'Responsive UI/UX'],
  },
  {
    category: 'DevOps & Cloud Integrations',
    icon: Wrench,
    items: ['Docker Containers', 'Git & GitHub', 'Maven Build Tool', 'Postman API Suite', 'Razorpay Payments API', 'Cloudinary CDN'],
  },
  {
    category: 'Distributed & Emerging Systems',
    icon: Sparkles,
    items: ['Spring Cloud Gateway', 'Eureka Discovery', 'JUnit 5 & Mockito', 'Apache Kafka', 'OpenAI & Groq LLM APIs', 'High Concurrency'],
    exploring: true,
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-8">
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
            Products &amp; Technologies
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            The technology stack behind secure, scalable platforms.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            A comprehensive matrix of languages, frameworks, and database engines grouped by how they are deployed and orchestrated in enterprise production.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <SpotlightCard
                className={`h-full p-8 ${
                  skill.exploring
                    ? 'border-dashed border-[#e5e7eb] bg-[#f8f9fa]/70'
                    : 'border-[#e5e7eb] bg-white'
                }`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] text-[#0229d5]">
                    <skill.icon className="h-5 w-5" />
                  </div>
                  {skill.exploring && (
                    <span className="rounded-md border border-[#0229d5]/20 bg-[#0229d5]/5 px-2.5 py-1 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#0229d5]">
                      Active Horizon
                    </span>
                  )}
                </div>

                <h3 className="mb-4 font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24] [letter-spacing:-0.8px]">
                  {skill.category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 font-['JetBrains_Mono'] text-xs text-[#1b1e24] transition-colors hover:border-[#0229d5]/40 hover:bg-white hover:text-[#0229d5]"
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
