// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquareText, Layers, Database, Cpu, Monitor, FlaskConical, Rocket, Wrench } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const steps = [
  {
    icon: MessageSquareText,
    num: '01',
    title: 'Understand Requirements',
    desc: 'Clarify the exact business goals, traffic expectations, and domain edge cases before committing code.',
  },
  {
    icon: Layers,
    num: '02',
    title: 'Architect System Blueprint',
    desc: 'Define modular boundaries, event flow, and API contracts so the system scales gracefully over time.',
  },
  {
    icon: Database,
    num: '03',
    title: 'Model Schema & Persistence',
    desc: 'Design normalized tables, indexing, and foreign constraints so queries remain fast under heavy growth.',
  },
  {
    icon: Cpu,
    num: '04',
    title: 'Engineer Backend & APIs',
    desc: 'Develop secure, stateless Spring Boot microservices with atomic concurrency controls and full Swagger specs.',
  },
  {
    icon: Monitor,
    num: '05',
    title: 'Craft Web Interface',
    desc: 'Build reactive, responsive user interfaces (React/Angular) that integrate seamlessly with backend endpoints.',
  },
  {
    icon: FlaskConical,
    num: '06',
    title: 'Stress Test & Verify',
    desc: 'Perform concurrent load testing, verify role-based permissions, and test edge conditions before going live.',
  },
  {
    icon: Rocket,
    num: '07',
    title: 'Deploy to Production',
    desc: 'Ship live with automated build pipelines and zero-downtime procedures that protect existing workflows.',
  },
  {
    icon: Wrench,
    num: '08',
    title: 'Monitor & Optimize',
    desc: 'Continuously track latency metrics, apply query tuning, and deliver rapid enhancements post-launch.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="relative overflow-hidden border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-24 sm:px-6 lg:px-8">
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
            Methodology &amp; Execution
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            From concept to production: disciplined engineering.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            A repeatable 8-stage methodology that guarantees technical reliability, transparent timelines, and production-grade software delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-lg border border-[#e5e7eb] bg-white text-[#0229d5] shadow-sm">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#8f96a3]">
                    {step.num}
                  </span>
                </div>

                <h3 className="mb-2 font-['Beausite_Classic',Arial,sans-serif] text-lg font-semibold text-[#1b1e24] [letter-spacing:-0.5px]">
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#5b626f]">
                  {step.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
