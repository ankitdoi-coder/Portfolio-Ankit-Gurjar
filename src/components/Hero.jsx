// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Copy, Check, Terminal } from 'lucide-react';
import pfp from '../assets/pfp.png';

const STACK = ['Java 17', 'Spring Boot 3', 'WebSockets', 'Spring Events', 'PostgreSQL', 'Redis', 'REST APIs', 'React 19'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('curl -s https://api.ankit.dev/profile | jq');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Graceful fallback for non-secure contexts
      const textarea = document.createElement('textarea');
      textarea.value = 'curl -s https://api.ankit.dev/profile | jq';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-white px-4 pt-32 pb-20 text-[#1b1e24] sm:px-6 lg:px-8">
      {/* Blue Square X subtle structural background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(#1b1e24 1px, transparent 1px), linear-gradient(90deg, #1b1e24 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle royal blue glow backdrop */}
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-[#0229d5]/8 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 left-10 h-72 w-72 rounded-full bg-[#0229d5]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* LEFT: Core Pitch & Typography */}
          <div>
            <motion.div {...fadeUp(0)} className="mb-6 flex flex-wrap items-center gap-3">
              <div className="h-8 w-8 overflow-hidden rounded-md border border-[#e5e7eb] bg-[#f8f9fa] shadow-sm">
                <img src={pfp} alt="Ankit Gurjar" className="h-full w-full object-cover" />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0229d5]/20 bg-[#0229d5]/5 px-3.5 py-1.5 font-['JetBrains_Mono'] text-xs font-medium text-[#0229d5]">
                <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
                Building Real-Time Trading @ Navrasa IT Solutions
              </span>

              <span className="hidden items-center gap-1.5 font-['JetBrains_Mono'] text-xs text-[#5b626f] sm:inline-flex">
                <span>$</span> whoami // Ankit Gurjar
              </span>
            </motion.div>

            {/* Immersive Experiences. Lasting Impressions. -> Immersive Systems. Lasting Engineering. */}
            <motion.h1
              {...fadeUp(0.1)}
              className="font-['Beausite_Classic',Arial,sans-serif] text-4xl font-medium tracking-tight text-[#1b1e24] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] [letter-spacing:-2px]"
            >
              Immersive Systems.
              <span className="block text-[#0229d5]">Lasting Engineering.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 max-w-2xl font-['Beausite_Classic',Arial,sans-serif] text-base leading-relaxed text-[#5b626f] sm:text-lg"
            >
              I'm <strong className="font-semibold text-[#1b1e24]">Ankit Gurjar</strong> — a specialized{' '}
              <span className="font-semibold text-[#1b1e24]">Java Backend Developer</span> and{' '}
              <span className="font-semibold text-[#1b1e24]">top website developer &amp; engineer</span>. I design,
              build, and support high-throughput Spring Boot microservices, real-time WebSockets, and conversion-focused
              web applications that perform flawlessly under heavy production workloads.
            </motion.p>

            {/* Stack Pills in Blue Square X styling */}
            <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1.5 font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24] transition-colors hover:border-[#0229d5]/40 hover:bg-white hover:text-[#0229d5]"
                >
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTAs matching Blue Square X buttons: [Our Services] [Our Latest Experience] */}
            <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#1b1e24] px-7 py-3 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:bg-[#0229d5] hover:shadow-lg hover:shadow-[#0229d5]/25"
              >
                Our Services
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-[#e5e7eb] bg-white px-7 py-3 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold tracking-wide text-[#1b1e24] shadow-sm transition-all duration-300 hover:border-[#0229d5] hover:text-[#0229d5]"
              >
                Our Latest Experience
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-[#e5e7eb] bg-white px-5 py-3 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold tracking-wide text-[#1b1e24] shadow-sm transition-all duration-300 hover:border-[#0229d5] hover:text-[#0229d5]"
              >
                Let’s Be in Touch
              </a>

              <a
                href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                download="Ankit_Kumar_Gurjar_Resume.pdf"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-5 py-3 font-['Beausite_Classic',Arial,sans-serif] text-sm font-medium text-[#5b626f] transition-colors hover:border-[#1b1e24] hover:text-[#1b1e24]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.5)} className="mt-10 flex items-center gap-3">
              <span className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#8f96a3]">
                Connect:
              </span>
              {[
                { icon: Github, href: 'https://github.com/ankitdoi-coder', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ankit-kumar-gurjar/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ankitdoi82@gmail.com', label: 'Email' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[#e5e7eb] bg-white text-[#5b626f] shadow-sm transition-all duration-200 hover:border-[#0229d5] hover:text-[#0229d5]"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: High-End Architectural Terminal Display */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Terminal Window */}
            <div className="overflow-hidden rounded-lg border border-[#1b1e24] bg-[#111317] text-white shadow-2xl shadow-black/15">
              <div className="flex items-center justify-between border-b border-[#232a32] bg-[#171a20] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3a424b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3a424b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3a424b]" />
                  </div>
                  <span className="ml-2 flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs text-[#8f96a3]">
                    <Terminal className="h-3 w-3 text-[#0229d5]" />
                    systems-console
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopy}
                    title="Copy curl command"
                    className="flex items-center gap-1 rounded border border-[#2e353f] bg-[#1b1e24] px-2 py-1 font-['JetBrains_Mono'] text-[10px] text-[#8f96a3] transition-colors hover:border-[#0229d5] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#0229d5]" />
                        <span className="text-[#0229d5]">copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>copy curl</span>
                      </>
                    )}
                  </button>
                  <span className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0229d5] animate-pulse" />
                    200 OK · 42ms
                  </span>
                </div>
              </div>

              <div className="p-5 font-['JetBrains_Mono'] text-xs sm:text-[13px] leading-relaxed">
                <p className="text-[#8f96a3]">
                  <span className="text-[#0229d5] font-semibold">$</span> curl -s api.ankit.dev/profile | jq
                </p>
                <pre className="mt-3 whitespace-pre-wrap break-words overflow-x-auto text-[#e5e7eb] font-['JetBrains_Mono'] text-xs">
{`{
  "engineer": "Ankit Gurjar",
  "discipline": "Java Backend Developer & Top Website Engineer",
  "currentRole": "Navrasa IT Solutions (Real-Time Trading)",
  "specialties": [
    "High-Throughput Microservices (Spring Boot 3)",
    "Real-Time WebSockets & Event-Driven Streaming",
    "Stateless Security & Atomic Redis Guardrails",
    "Full-Stack Conversion-Engineered Web Applications"
  ],
  "productionUptime": "100%",
  "status": "ready-for-production"
}`}
                </pre>
                <p className="mt-3 text-[#8f96a3]">
                  <span className="text-[#0229d5] font-semibold">$</span>{' '}
                  <span className="inline-block h-3.5 w-2 animate-pulse bg-[#0229d5] align-middle" />
                </p>
              </div>
            </div>

            {/* Quick Metrics Under Terminal */}
            <div className="mt-4 grid grid-cols-3 divide-x divide-[#e5e7eb] rounded-lg border border-[#e5e7eb] bg-white px-4 py-4 text-center shadow-sm">
              <div className="px-2">
                <div className="font-['Beausite_Classic',Arial,sans-serif] text-lg sm:text-xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                  1.5+ yrs
                </div>
                <div className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#5b626f]">
                  production exp
                </div>
              </div>
              <div className="px-2">
                <div className="font-['Beausite_Classic',Arial,sans-serif] text-lg sm:text-xl font-semibold text-[#1b1e24] [letter-spacing:-1px]">
                  45+
                </div>
                <div className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#5b626f]">
                  APIs deployed
                </div>
              </div>
              <div className="px-2">
                <div className="font-['Beausite_Classic',Arial,sans-serif] text-lg sm:text-xl font-semibold text-[#0229d5] [letter-spacing:-1px]">
                  100%
                </div>
                <div className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#5b626f]">
                  uptime record
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trusted by the industry leaders proof strip matching Blue Square X */}
        <motion.div
          {...fadeUp(0.6)}
          className="mt-16 border-t border-[#e5e7eb] pt-10"
        >
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <span className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest text-[#8f96a3]">
              Trusted by industry leaders:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold tracking-tight text-[#1b1e24]">
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                Navrasa IT Solutions
              </span>
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                SAG Infotech
              </span>
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                The Delicious Yard
              </span>
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                Khandelwal Dental Clinic
              </span>
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                Pizza World
              </span>
              <span className="flex items-center gap-1.5 transition-colors hover:text-[#0229d5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                The Kitchen 21
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
