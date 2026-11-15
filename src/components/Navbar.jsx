// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import pfp from '../assets/pfp.png';

const navLinks = [
  { name: 'Vision + Experience', href: '#services' },
  { name: 'Domains', href: '#solutions' },
  { name: 'Innovation', href: '#innovation' },
  { name: 'Vision + Reality', href: '#projects' },
  { name: 'Commercial', href: '#freelance' },
  { name: 'Technologies', href: '#skills' },
  { name: 'Methodology', href: '#process' },
  { name: 'Journey', href: '#experience' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = ['home', 'services', 'solutions', 'innovation', 'projects', 'freelance', 'skills', 'process', 'experience', 'contact'];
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
      {/* Blue Square X electric accent progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#0229d5] origin-left z-[70]"
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md shadow-sm'
            : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Brand Logo with signature Blue Square */}
            <a href="#home" className="group flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <img
                  src={pfp}
                  alt="Ankit Gurjar - Java Backend Developer & Top Website Developer"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 font-['Beausite_Classic',Arial,sans-serif] text-base font-semibold tracking-tight text-[#1b1e24]">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-[#0229d5]" />
                  ANKIT GURJAR
                </div>
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium tracking-wide text-[#5b626f]">
                  BACKEND &amp; EXPERIENTIAL WEB
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 xl:flex">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative rounded-md px-3 py-1.5 font-['Beausite_Classic',Arial,sans-serif] text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[#0229d5] font-semibold'
                        : 'text-[#5b626f] hover:text-[#1b1e24]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-[#0229d5]/8"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden items-center gap-3 sm:flex">
              <a
                href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                download="Ankit_Kumar_Gurjar_Resume.pdf"
                className="inline-flex items-center gap-1 rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-[#1b1e24] transition-all duration-300 hover:border-[#0229d5] hover:text-[#0229d5]"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b1e24] px-5 py-2.5 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-[#0229d5] hover:shadow-md"
              >
                <span className="h-1.5 w-1.5 rounded-[1px] bg-white" />
                Let's Be in Touch
              </a>
            </div>

            {/* Mobile Hamburger Button (visible on < xl viewports, fixing tablet gap) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="grid h-11 w-11 place-items-center rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] text-[#1b1e24] transition-colors xl:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-[#e5e7eb] pb-6 pt-3 xl:hidden"
              >
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 font-['Beausite_Classic',Arial,sans-serif] text-sm font-medium text-[#1b1e24] transition-colors hover:bg-[#f8f9fa] hover:text-[#0229d5]"
                    >
                      <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0229d5]" />
                      {link.name}
                    </a>
                  ))}
                  <div className="mt-4 flex flex-col gap-2 pt-2">
                    <a
                      href="#contact"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg bg-[#1b1e24] px-4 py-3 text-center font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0229d5]"
                    >
                      Let's Be in Touch
                    </a>
                    <a
                      href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      download="Ankit_Kumar_Gurjar_Resume.pdf"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-center font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold uppercase tracking-wider text-[#1b1e24]"
                    >
                      Download Resume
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
