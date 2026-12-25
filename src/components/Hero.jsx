// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Download,
  Copy,
  Check,
  Terminal,
  Smartphone,
  ShieldCheck,
  Activity,
  Cpu,
} from 'lucide-react';
import pfp from '../assets/pfp.png';

const STACK = [
  'Java 17',
  'Spring Boot 3',
  'WebSockets (STOMP)',
  'Spring Security / JWT',
  'Redis Locks',
  'PostgreSQL & MySQL',
  'React 19',
  'Expo / React Native',
];

const CONSOLE_TABS = [
  {
    id: 'trading',
    label: 'Copy-Trading Engine',
    cmd: 'curl -s https://navrasa.internal/actuator/metrics/copy-trading',
    status: 'LIVE · 55% FASTER',
    payload: `{
  "role": "Sole Backend Developer @ Navrasa IT Solutions",
  "stack": ["Java 17", "Spring Boot 3.3", "PostgreSQL", "Web3j", "FastAPI AI"],
  "orderLatency": "1.9s -> 0.85s (-55% over 20+ mainnet trades)",
  "loadTest5Min": "HikariCP timeouts 531 -> 0 | pending threads 106 -> 0",
  "stopLoss": "100% automated confirmation (268/268 placements)",
  "testsAndCi": "374 tests (81-94% JaCoCo) | 60+ Flyway migrations"
}`,
  },
  {
    id: 'healthcare',
    label: 'Healthcare Core',
    cmd: 'GET /api/v1/healthcare/actuator/metrics',
    status: '200 OK · 45+ APIs',
    payload: `{
  "system": "Smart Healthcare & Records Platform",
  "ownership": "420+ commits (Sole Architect & Engineer)",
  "modules": "9 Modules | Eureka + API Gateway + Resilience4j",
  "endpoints": "45+ REST APIs (Swagger / OpenAPI 3)",
  "auth": ["JWT + RBAC", "Google OAuth2", "Email OTP", "Redis Blacklist"],
  "billing": "Razorpay HMAC-SHA256 Verified"
}`,
  },
  {
    id: 'examiq',
    label: 'GK Quiz Studio AI',
    cmd: 'eas build:inspect --app com.examiq.studio',
    status: 'APK READY · v1.0.0',
    payload: `{
  "app": "ExamIQ GK Quiz Studio (Server AI Agent)",
  "pipeline": "Topic -> 6 LLMs -> 7 TTS -> Skia -> FFmpeg",
  "themes": 10,
  "security": "Expo SecureStore + SQLite Encrypted Vault",
  "targets": ["YouTube Shorts", "FB Reels", "IG Reels"],
  "artifact": "Android APK Available for Direct Install"
}`,
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [activeConsole, setActiveConsole] = useState('trading');

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeConsole) || CONSOLE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentTab.cmd;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white px-4 pt-24 pb-16 text-ink sm:px-6 sm:pt-32 sm:pb-20 lg:px-8"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Soft cobalt ambient glow */}
      <div className="pointer-events-none absolute -top-36 right-1/4 h-96 w-96 rounded-full bg-brand/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          {/* LEFT: Recruiter-First Value Proposition */}
          <div>
            <motion.div {...fadeUp(0)} className="mb-5 flex flex-wrap items-center gap-2.5">
              <div className="h-9 w-9 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-sm">
                <img src={pfp} alt="Ankit Gurjar" className="h-full w-full object-cover" />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Backend Engineer @ Navrasa IT Solutions
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            >
              Java &amp; Spring Boot{' '}
              <span className="text-brand">Backend Engineer.</span>
              <span className="mt-1 block text-2xl font-semibold text-ink-secondary sm:text-3xl lg:text-[2.15rem]">
                Full-Stack Systems &amp; AI Mobile Products.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[17px]"
            >
              I architect high-throughput <strong className="font-semibold text-ink">Spring Boot 3 microservices</strong>,{' '}
              <strong className="font-semibold text-ink">real-time STOMP WebSocket</strong> trading feeds, and{' '}
              <strong className="font-semibold text-ink">production React &amp; Android apps</strong>. Proven track
              record with 420+ sole-architect commits, 45+ live REST APIs, and 3 shipped Android APKs.
            </motion.p>

            {/* Core Engineering Stack Pills */}
            <motion.div {...fadeUp(0.24)} className="mt-6 flex flex-wrap gap-1.5 sm:gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-brand/40 hover:bg-white hover:text-brand sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary Action CTAs — Mobile-Friendly 44px+ targets */}
            <motion.div {...fadeUp(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:shadow-card-hover"
              >
                Explore Proof of Work
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#mobile-apps"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand/[0.06] px-5 py-3 text-sm font-semibold text-brand transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
              >
                <Smartphone className="h-4 w-4" />
                Mobile Apps &amp; APKs
              </a>

              <a
                href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                download="Ankit_Kumar_Gurjar_Resume.pdf"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </motion.div>

            {/* Direct Recruiter Links */}
            <motion.div {...fadeUp(0.4)} className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Profiles:
              </span>
              {[
                { icon: Github, href: 'https://github.com/ankitdoi-coder', label: 'GitHub', text: 'GitHub' },
                {
                  icon: Linkedin,
                  href: 'https://www.linkedin.com/in/ankit-kumar-gurjar/',
                  label: 'LinkedIn',
                  text: 'LinkedIn',
                },
                { icon: Cpu, href: 'https://leetcode.com/u/ANKITDOI0', label: 'LeetCode', text: 'LeetCode' },
                { icon: ShieldCheck, href: 'https://www.hackerrank.com/profile/ankitdoi82', label: 'HackerRank', text: 'HackerRank 5★' },
                { icon: Mail, href: 'mailto:ankitdoi82@gmail.com', label: 'Email', text: 'ankitdoi82@gmail.com' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-ink-secondary shadow-sm transition-all duration-200 hover:border-brand/40 hover:text-brand"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  <span>{item.text}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Interactive Engineering Proof Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0f19] text-white shadow-elevated">
              {/* Console Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#111827] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-brand" />
                    proof-of-work.sh
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    title="Copy command"
                    className="flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-brand hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span className="text-emerald-400">copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>copy</span>
                      </>
                    )}
                  </button>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    {currentTab.status}
                  </span>
                </div>
              </div>

              {/* Interactive System Switcher Tabs */}
              <div className="flex gap-1 border-b border-white/10 bg-[#0f1623] px-3 py-2 overflow-x-auto">
                {CONSOLE_TABS.map((tab) => {
                  const active = tab.id === activeConsole;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveConsole(tab.id)}
                      className={`relative shrink-0 rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroConsoleTab"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-brand/90"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Console Body */}
              <div className="p-5 font-mono text-xs leading-relaxed">
                <p className="truncate text-slate-400">
                  <span className="font-semibold text-brand">$</span> {currentTab.cmd}
                </p>

                <AnimatePresence mode="wait">
                  <motion.pre
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 overflow-x-auto whitespace-pre-wrap break-words font-mono text-[11.5px] leading-relaxed text-slate-200 sm:text-xs"
                  >
                    {currentTab.payload}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </div>

            {/* Verified Proof Strip directly under Console */}
            <div className="mt-3.5 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-card">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-ink-muted">
                  <Activity className="h-3 w-3 text-brand" />
                  Latency Cut
                </div>
                <div className="mt-1 font-display text-lg font-bold text-ink tabular-nums sm:text-xl">-55%</div>
                <div className="font-mono text-[10px] text-ink-muted">1.9s → 0.85s</div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-card">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-ink-muted">
                  <Cpu className="h-3 w-3 text-brand" />
                  Tests &amp; CI
                </div>
                <div className="mt-1 font-display text-lg font-bold text-ink tabular-nums sm:text-xl">374</div>
                <div className="font-mono text-[10px] text-ink-muted">81-94% JaCoCo</div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-card">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-ink-muted">
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                  Shipped
                </div>
                <div className="mt-1 font-display text-lg font-bold text-brand tabular-nums sm:text-xl">45+ APIs</div>
                <div className="font-mono text-[10px] text-ink-muted">+ 3 Android APKs</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Attached Trust / Proof Bar */}
        <motion.div
          {...fadeUp(0.45)}
          className="mt-14 border-t border-slate-200/80 pt-8"
        >
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
              Production Experience &amp; Client Deployments
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-sm font-semibold text-ink-secondary">
              {[
                'Navrasa IT Solutions',
                'SAG Infotech Pvt. Ltd.',
                'The Delicious Yard',
                'Khandelwal Dental Clinic',
                'Pizza World',
                'The Kitchen 21',
              ].map((org) => (
                <span key={org} className="flex items-center gap-2 transition-colors hover:text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand/70" />
                  {org}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
