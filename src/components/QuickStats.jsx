// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { value: 55, suffix: '%', label: 'Order Latency Reduced', detail: '1.9s → 0.85s over 20+ mainnet trades' },
  { value: 374, suffix: '', label: 'Automated Tests Shipped', detail: '81–94% JaCoCo · GitHub Actions CI/CD' },
  { value: 268, suffix: '/268', label: 'Live Stop-Loss Confirmed', detail: 'HikariCP pool timeouts cut 531 → 0' },
  { value: 45, suffix: '+', label: 'Healthcare REST APIs', detail: '+ 3 Android APKs & 4 Client Sites' },
];

function AnimatedNumber({ value, suffix, isInView }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frame = 0;
    const totalFrames = 40;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      const current = Math.round(value * progress);
      setDisplayValue(current);
      if (frame >= totalFrames) {
        setDisplayValue(value);
        clearInterval(timer);
      }
    }, 24);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function QuickStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="relative overflow-hidden border-y border-slate-200/80 bg-surface-subtle px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4 md:divide-x md:divide-slate-200/80"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-card transition-all duration-300 hover:border-brand/30 md:rounded-none md:border-0 md:bg-transparent md:px-6 md:py-1 md:shadow-none"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <div className="mt-1.5 text-xs font-semibold text-ink sm:text-sm">{stat.label}</div>
              <div className="mt-0.5 font-mono text-[10px] text-ink-muted sm:text-[11px]">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
