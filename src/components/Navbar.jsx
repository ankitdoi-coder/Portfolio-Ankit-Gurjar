// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download, Smartphone, Languages } from 'lucide-react';
import pfp from '../assets/pfp.png';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { lang, toggleLanguage, tr } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: tr('Systems & Proof', 'सिस्टम्स और प्रूफ़'), href: '#projects' },
    { name: tr('Mobile Apps', 'मोबाइल ऐप्स'), href: '#mobile-apps', highlight: true },
    { name: tr('Client Work', 'क्लाइंट प्रोजेक्ट्स'), href: '#freelance' },
    { name: tr('Experience', 'अनुभव'), href: '#experience' },
    { name: tr('Tech Stack', 'टेक स्टैक'), href: '#skills' },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = ['home', 'projects', 'mobile-apps', 'freelance', 'experience', 'skills', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-brand"
      />

      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl'
            : 'border-b border-transparent bg-white/75 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between sm:h-[72px]">
            {/* Identity */}
            <a href="#home" className="group flex items-center gap-2.5 sm:gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                <img
                  src={pfp}
                  alt="Ankit Gurjar — Java Backend & Full-Stack Engineer"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-ink sm:text-base">
                  <span>{tr('ANKIT GURJAR', 'अंकित गुर्जर')}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title="Available" />
                </div>
                <span className="font-mono text-[10px] font-medium tracking-wide text-ink-muted sm:text-[11px]">
                  JAVA · SPRING BOOT · FULL-STACK
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive ? 'font-semibold text-brand' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-brand/[0.07]"
                      />
                    )}
                    {link.highlight && <Smartphone className="relative z-10 h-3.5 w-3.5 text-brand" />}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </div>

            {/* Right Action Buttons + Language Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Language Switcher Button (Always visible on top bar) */}
              <button
                onClick={toggleLanguage}
                aria-label={tr('Switch website language to Hindi', 'वेबसाइट की भाषा इंग्लिश में बदलें')}
                title={tr('Translate to Hindi', 'English में देखें')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-ink transition-all duration-200 hover:border-brand/40 hover:bg-white hover:text-brand"
              >
                <Languages className="h-3.5 w-3.5 text-brand" />
                <span>{lang === 'en' ? 'हिंदी' : 'EN'}</span>
              </button>

              <div className="hidden items-center gap-2 sm:flex">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download="Ankit_Kumar_Gurjar_Resume.pdf"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-all duration-200 hover:border-brand/40 hover:text-brand"
                >
                  <Download className="h-3.5 w-3.5" />
                  {tr('Resume', 'रिज़्यूमे')}
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand"
                >
                  {tr('Hire / Contact', 'संपर्क / हायर करें')}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-ink transition-colors hover:bg-slate-100 lg:hidden"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-slate-200 pb-5 pt-3 lg:hidden"
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const targetId = link.href.replace('#', '');
                    const isActive = activeSection === targetId;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-brand/[0.08] font-semibold text-brand'
                            : 'text-ink-secondary hover:bg-slate-50 hover:text-ink'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {link.highlight && <Smartphone className="h-4 w-4 text-brand" />}
                          {link.name}
                        </span>
                        <ArrowUpRight className="h-4 w-4 opacity-50" />
                      </a>
                    );
                  })}

                  <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      download="Ankit_Kumar_Gurjar_Resume.pdf"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {tr('Resume', 'रिज़्यूमे')}
                    </a>
                    <a
                      href="#contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white"
                    >
                      {tr('Hire / Contact', 'संपर्क करें')}
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
}
