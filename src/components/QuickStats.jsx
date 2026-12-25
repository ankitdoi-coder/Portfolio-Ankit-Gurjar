// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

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
  const { tr } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const stats = [
    {
      value: 55,
      suffix: '%',
      label: tr('Order Latency Reduced', 'ऑर्डर लेटेंसी में कमी'),
      detail: tr('1.9s → 0.85s over 20+ mainnet trades', '20+ मेननेट ट्रेड्स पर 1.9s → 0.85s'),
    },
    {
      value: 374,
      suffix: '',
      label: tr('Automated Tests Shipped', 'ऑटोमेटेड टेस्ट्स'),
      detail: tr('81–94% JaCoCo · GitHub Actions CI/CD', '81–94% JaCoCo · GitHub Actions CI/CD'),
    },
    {
      value: 268,
      suffix: '/268',
      label: tr('Live Stop-Loss Confirmed', 'लाइव स्टॉप-लॉस कन्फ़र्मेशन'),
      detail: tr('HikariCP pool timeouts cut 531 → 0', 'HikariCP पूल टाइमआउट्स 531 → 0'),
    },
    {
      value: 45,
      suffix: '+',
      label: tr('Healthcare REST APIs', 'हेल्थकेयर REST APIs'),
      detail: tr('+ 3 Android APKs & 4 Client Sites', '+ 3 Android APKs और 4 क्लाइंट साइट्स'),
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-slate-200/80 bg-surface-subtle px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4 md:divide-x md:divide-slate-200/80"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value + stat.suffix}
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
