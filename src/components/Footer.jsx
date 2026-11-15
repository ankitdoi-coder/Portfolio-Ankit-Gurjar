// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export default function Footer() {
  const [newsletterData, setNewsletterData] = useState({
    firstName: '',
    email: '',
  });
  const [subscribed, setSubscribed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterData.firstName.trim() && newsletterData.email.trim()) {
      setSubscribed(true);
      setNewsletterData({ firstName: '', email: '' });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#e5e7eb] bg-white text-[#1b1e24]">
      {/* "Stay Inspired" Newsletter Banner matching Blue Square X */}
      <div className="border-b border-[#e5e7eb] bg-[#f8f9fa] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
                <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
                Stay Inspired
              </div>
              <h3 className="mt-2 font-['Beausite_Classic',Arial,sans-serif] text-2xl sm:text-3xl font-medium tracking-tight text-[#1b1e24] [letter-spacing:-1px]">
                Get the latest insights, systems, and engineering innovations.
              </h3>
              <p className="mt-2 font-['Beausite_Classic',Arial,sans-serif] text-sm text-[#5b626f]">
                Get the latest insights, projects, and innovations from Ankit Gurjar straight to your inbox.
              </p>
              <p className="mt-2 font-['JetBrains_Mono'] text-xs text-[#8f96a3]">
                * indicates required
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="rounded-lg border border-[#0229d5]/30 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold text-[#0229d5] uppercase">
                    <CheckCircle2 className="h-4 w-4" />
                    Welcome Aboard!
                  </div>
                  <h4 className="mt-2 font-['Beausite_Classic',Arial,sans-serif] text-lg font-semibold text-[#1b1e24]">
                    Thanks for Joining Our Newsletter
                  </h4>
                  <p className="mt-1 font-['Beausite_Classic',Arial,sans-serif] text-sm text-[#5b626f]">
                    We'll keep you inspired with the latest projects, system architecture insights, and software innovations.
                  </p>
                  <a
                    href="#home"
                    onClick={() => setSubscribed(false)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1b1e24] px-4 py-2 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0229d5]"
                  >
                    Take Me Home
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        value={newsletterData.firstName}
                        onChange={(e) => setNewsletterData((p) => ({ ...p, firstName: e.target.value }))}
                        placeholder="First Name *"
                        className="w-full rounded-lg border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-[#1b1e24] placeholder-[#8f96a3] focus:border-[#0229d5] focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        value={newsletterData.email}
                        onChange={(e) => setNewsletterData((p) => ({ ...p, email: e.target.value }))}
                        placeholder="Email Address *"
                        className="w-full rounded-lg border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-[#1b1e24] placeholder-[#8f96a3] focus:border-[#0229d5] focus:outline-none focus:ring-2 focus:ring-[#0229d5]/15"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-['Beausite_Classic',Arial,sans-serif] text-xs text-[#8f96a3]">
                      Stay Inspired! Subscribe for the latest updates.
                    </span>
                    <button
                      type="submit"
                      className="shrink-0 rounded-lg bg-[#1b1e24] px-7 py-3 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#0229d5]"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Directory Columns matching Blue Square X Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2 pr-4">
            <div className="flex items-center gap-2 font-['Beausite_Classic',Arial,sans-serif] text-xl font-bold tracking-tight text-[#1b1e24]">
              <span className="h-3 w-3 rounded-[2px] bg-[#0229d5]" />
              ANKIT GURJAR
            </div>
            <p className="mt-3 max-w-sm font-['Beausite_Classic',Arial,sans-serif] text-xs leading-relaxed text-[#5b626f]">
              An experiential engineering and software architecture practice blending rigorous Java backend systems with high-converting, modern web applications.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Github, href: 'https://github.com/ankitdoi-coder', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ankit-kumar-gurjar/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ankitdoi82@gmail.com', label: 'Email' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] text-[#1b1e24] transition-all hover:border-[#0229d5] hover:text-[#0229d5]"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Core Capabilities */}
          <div>
            <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#1b1e24]">
              Capabilities
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#5b626f]">
              <li>
                <a href="#services" className="hover:text-[#0229d5] transition-colors">
                  System Design &amp; Architecture
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#0229d5] transition-colors">
                  Java 17 &amp; Spring Boot 3
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#0229d5] transition-colors">
                  Real-Time WebSockets (STOMP)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#0229d5] transition-colors">
                  Redis Locks &amp; Rate Limiting
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#0229d5] transition-colors">
                  React 19 &amp; Angular Web Apps
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions / Domains */}
          <div>
            <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#1b1e24]">
              Domains
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#5b626f]">
              <li>
                <a href="#solutions" className="hover:text-[#0229d5] transition-colors">
                  FinTech &amp; Real-Time Trading
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#0229d5] transition-colors">
                  Healthcare &amp; Clinical Portals
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#0229d5] transition-colors">
                  Enterprise API Gateways
                </a>
              </li>
              <li>
                <a href="#innovation" className="hover:text-[#0229d5] transition-colors">
                  Innovation Product Tiers
                </a>
              </li>
              <li>
                <a href="#freelance" className="hover:text-[#0229d5] transition-colors">
                  Luxury Dining &amp; Clinic Sites
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation / Company */}
          <div>
            <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#1b1e24]">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#5b626f]">
              <li>
                <a href="#projects" className="hover:text-[#0229d5] transition-colors">
                  Vision + Reality (Work)
                </a>
              </li>
              <li>
                <a href="#freelance" className="hover:text-[#0229d5] transition-colors">
                  Commercial Case Studies
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#0229d5] transition-colors">
                  Engineering Methodology
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#0229d5] transition-colors">
                  Professional Journey
                </a>
              </li>
              <li>
                <a
                  href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  download="Ankit_Kumar_Gurjar_Resume.pdf"
                  className="inline-flex items-center gap-1 text-[#0229d5] font-medium hover:underline"
                >
                  Download Resume
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e5e7eb] pt-8 text-xs text-[#8f96a3] sm:flex-row">
          <div>
            © {new Date().getFullYear()} Ankit Gurjar. All rights reserved. Top Website Developer &amp; Java Backend Engineer.
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#1b1e24] underline transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => setTermsOpen(true)}
              className="hover:text-[#1b1e24] underline transition-colors"
            >
              Terms of Use
            </button>
            <span>•</span>
            <a href="#home" className="hover:text-[#1b1e24] transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111317]/80 p-4 backdrop-blur-sm"
          >
            <div className="relative max-h-[85vh] max-w-xl overflow-y-auto rounded-lg border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xl">
              <button
                onClick={() => setPrivacyOpen(false)}
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-[#f8f9fa] text-[#1b1e24] hover:bg-[#e5e7eb]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24]">
                Privacy Policy
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#5b626f]">
                Your privacy is paramount. Information submitted through this website (name, email, phone, company, message) is collected exclusively to respond directly to your technical inquiries, project consultations, or newsletter subscriptions.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                We do not sell, rent, or distribute personal information to third parties. Communications are managed with industry-standard cryptographic encryption and strict data minimization. You may request deletion of your submitted details at any time by contacting ankitdoi82@gmail.com.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terms of Use Modal */}
      <AnimatePresence>
        {termsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111317]/80 p-4 backdrop-blur-sm"
          >
            <div className="relative max-h-[85vh] max-w-xl overflow-y-auto rounded-lg border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xl">
              <button
                onClick={() => setTermsOpen(false)}
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-[#f8f9fa] text-[#1b1e24] hover:bg-[#e5e7eb]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24]">
                Terms of Use
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#5b626f]">
                All code samples, project architectures, screenshots, and technical summaries presented on this portfolio represent intellectual property and production contributions of Ankit Gurjar.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5b626f]">
                Client work and trademarks (including Navrasa IT Solutions, SAG Infotech, The Delicious Yard, Khandelwal Dental Clinic, Pizza World, and The Kitchen 21) remain the property of their respective owners and are referenced solely for showcase and verification purposes.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
