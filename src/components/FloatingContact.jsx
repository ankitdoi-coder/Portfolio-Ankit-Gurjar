// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MessageCircle, Phone, Mail, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const actions = [
  {
    label: 'WhatsApp',
    icon: MessageCircle,
    href: 'https://wa.me/919352134907',
  },
  {
    label: 'Call Direct',
    icon: Phone,
    href: 'tel:+919352134907',
  },
  {
    label: 'Email',
    icon: Mail,
    href: 'mailto:ankitdoi82@gmail.com',
  },
];

export default function FloatingContact() {
  const { tr } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#e5e7eb] bg-white text-[#1b1e24] shadow-md transition-colors hover:border-[#0229d5] hover:text-[#0229d5]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Action Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="flex flex-col items-end gap-2.5">
            {actions.map((action, index) => (
              <motion.a
                key={action.label}
                href={action.href}
                target={action.href.startsWith('http') ? '_blank' : undefined}
                rel={action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={action.label}
                initial={{ opacity: 0, y: 15, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.7 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center gap-3"
              >
                <span className="hidden whitespace-nowrap rounded-md border border-[#e5e7eb] bg-white px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#1b1e24] shadow-md sm:block">
                  {action.label === 'Call Direct' ? tr('Call Direct', 'सीधा कॉल करें') : action.label === 'Email' ? tr('Email', 'ईमेल') : action.label}
                </span>
                <div className="rounded-lg border border-[#e5e7eb] bg-white p-3 text-[#1b1e24] shadow-md transition-colors group-hover:border-[#0229d5] group-hover:text-[#0229d5]">
                  <action.icon className="h-4.5 w-4.5" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close contact channels' : 'Open contact channels'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative grid h-12 w-12 place-items-center rounded-lg bg-[#0229d5] text-white shadow-lg shadow-[#0229d5]/30"
      >
        <span
          className={`font-['JetBrains_Mono'] text-sm font-bold transition-transform duration-300 ${
            isOpen ? 'rotate-90' : ''
          }`}
        >
          {isOpen ? '✕' : '+'}
        </span>
      </motion.button>
    </div>
  );
}
