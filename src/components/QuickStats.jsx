// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { value: 45, suffix: '+', label: 'Production REST APIs Built', detail: 'Spring Boot 3, Microservices' },
  { value: 5, suffix: '', label: 'Full-Stack Apps Shipped', detail: 'End-to-end delivery' },
  { value: 20, suffix: '+', label: 'APIs Live in Production', detail: 'Active client traffic' },
  { value: 480, suffix: '+', label: 'Flagship System Commits', detail: 'Sole architect & engineer' },
];

function AnimatedNumber({ value, suffix, isInView }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function QuickStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="relative overflow-hidden border-y border-[#e5e7eb] bg-[#f8f9fa] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#1b1e24] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            System Metrics · Real-World Engineering Benchmarks
          </div>
          <div className="font-['JetBrains_Mono'] text-xs text-[#5b626f]">
            // Low-Latency · High-Throughput · Zero-Downtime
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:divide-x md:divide-[#e5e7eb]">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#0229d5]/30 md:border-0 md:bg-transparent md:px-6 md:py-2 md:shadow-none"
            >
              <div className="font-['Beausite_Classic',Arial,sans-serif] text-3xl font-semibold tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <div className="mt-2 font-['Beausite_Classic',Arial,sans-serif] text-sm font-medium text-[#1b1e24]">
                {stat.label}
              </div>
              <div className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#5b626f]">
                {stat.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
