// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, Award, ExternalLink } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

const experiences = [
  {
    title: 'Backend Developer (Intern)',
    company: 'Navrasa IT Solutions',
    location: 'Jaipur, Rajasthan',
    period: 'Jul 2026 – Present',
    current: true,
    tags: ['Java 17', 'Spring Boot 3.3', 'PostgreSQL', 'Web3j', 'FastAPI AI', 'GitHub Actions CI/CD', 'JaCoCo'],
    description:
      'Sole backend developer of a live crypto copy-trading platform mirroring a lead trader’s Binance/BingX futures trades to followers’ accounts, with wallets, withdrawals, and a FastAPI AI service for exit and news signals.',
    achievements: [
      'Eliminated overdrafts and double debits in 3-wallet withdrawals (0 lost updates across a 20-thread concurrency test) by implementing PostgreSQL row locking, idempotency keys, and on-chain USDT verification (Web3j)',
      'Cut order-execution latency by 55% (1.9s → 0.85s avg over 20+ mainnet trades) by setting leverage and position mode once per account, removing 2 of 3 exchange calls per order',
      'Eliminated backend freezes during price spikes: HikariCP pool-timeout errors 531 → 0, peak pending threads 106 → 0, and DB writes 41.8 → 0.98/sec per trade in a 5-min load test (50 ticks/sec, 10 open trades) via per-trade locks, in-memory trade state, 1s write throttling, and caching',
      'Ensured 100% (9/9) healthy followers’ orders executed when 1 of 10 failed across 6 failure-injection tests by isolating each follower with async fan-out thread pools and REQUIRES_NEW transactions (<200ms vs 500ms sequential)',
      'Achieved 99% (102/103) exchange-verified PnL on live Binance/BingX trades via a 3-step retry (200/450/850ms), queryOrder fallback, and a 60s reconciliation job',
      'Automated high-impact news risk controls: handled 803 live blackout windows over 5 weeks (299 resumed on signal, 502 by expiry sweep), blocked 175 AI entries with 0 stuck legs',
      'Shipped 374 automated tests with 81–94% JaCoCo line coverage (CopyTradingEngine 94%, AiTradeSizing 93%, NewsEngine 84%), GitHub Actions CI/CD with Docker/Nginx on VPS, and 60+ Flyway migrations',
    ],
  },
  {
    title: 'Jr. Software Developer (Full Time)',
    company: 'SAG InfoTech Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    period: 'Dec 2025 – Feb 2026',
    current: false,
    tags: ['Angular', 'Spring Boot', 'TypeScript', 'Reactive Forms', 'REST APIs', 'Production Support'],
    description:
      'Engineered production enterprise portals for CA/GST tax-tech clients and resolved critical backend and frontend issues.',
    achievements: [
      'Delivered UI for 3+ CA/GST filing firm portals (multi-file upload, payment gateway checkout, filing forms) built in Angular (components, reactive forms, services, HTTP integration)',
      'Handled backend tasks in Spring Boot and resolved 10+ production bugs to keep client tax-filing workflows running smoothly',
    ],
  },
  {
    title: 'Freelance Software & Mobile Engineer',
    company: 'Self-Employed / Commercial Client Practice',
    location: 'Jaipur, Rajasthan',
    period: 'Jan 2025 – Nov 2025',
    current: false,
    tags: ['Java', 'Spring Boot', 'React', 'React Native / Expo', 'MySQL', 'Tailwind CSS'],
    description:
      'End-to-end software engineering, mobile app development, and commercial website delivery for clients.',
    achievements: [
      'Shipped 3 Android APKs via Expo EAS (GK Quiz Studio AI Agent, I Like PDF Extractor, Smart Study Plus)',
      'Delivered 4 live commercial client websites (The Delicious Yard, Khandelwal Dental Clinic, Pizza World, The Kitchen 21) with 100% uptime',
    ],
  },
];

export default function Experience() {
  const { tr } = useLanguage();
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
            {tr('Work History & Measured Impact', 'कार्य अनुभव और वास्तविक परिणाम')}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {tr('Engineering Experience.', 'इंजीनियरिंग अनुभव।')}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-secondary sm:text-lg">
            {tr(
              'Production ownership across live crypto copy-trading, enterprise CA/GST portals, and client web & mobile deployments.',
              'लाइव क्रिप्टो कॉपी-ट्रेडिंग, एंटरप्राइज़ CA/GST पोर्टल्स और क्लाइंट वेब व मोबाइल डिप्लॉयमेंट्स का प्रोडक्शन अनुभव।'
            )}
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative pl-0 md:pl-8">
          <div className="absolute left-0 top-2 bottom-2 hidden w-[2px] bg-slate-200 md:block">
            <motion.div style={{ scaleY: lineScaleY }} className="h-full w-full origin-top bg-brand" />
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
                      <div className="mt-1 text-base font-semibold text-ink-secondary">
                        {exp.company} · <span className="text-sm font-normal text-ink-muted">{exp.location}</span>
                      </div>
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

        {/* Education & Certifications */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <SpotlightCard className="p-6">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand">
              <GraduationCap className="h-4 w-4" />
              {tr('Education', 'शिक्षा')}
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-ink">
              {tr('B.Tech in Computer Science & Engineering', 'B.Tech — कंप्यूटर साइंस एंड इंजीनियरिंग')}
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">Dr. K.N. Modi University, Rajasthan</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800">
                CGPA: 8.4 / 10
              </span>
              <span className="font-mono text-xs text-ink-muted">Aug 2022 – Jun 2026</span>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand">
              <Award className="h-4 w-4" />
              {tr('Certifications & Coding Profiles', 'सर्टिफिकेशन्स और कोडिंग प्रोफ़ाइल्स')}
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-ink sm:text-sm">
              <li>• Core &amp; Advanced Java Bootcamp (Infosys Springboard)</li>
              <li>• HackerRank: 5 Stars in Java · REST API &amp; React (Intermediate)</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://leetcode.com/u/ANKITDOI0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand"
              >
                LeetCode: ANKITDOI0
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://www.hackerrank.com/profile/ankitdoi82"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand"
              >
                HackerRank: ankitdoi82
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
