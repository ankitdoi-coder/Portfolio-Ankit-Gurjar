import { Github, Linkedin, Mail, ArrowUpRight, Smartphone, FileText } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white text-ink">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              ANKIT GURJAR
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
              Java &amp; Spring Boot Backend Engineer, Full-Stack Architect, and Mobile App Developer. Building
              low-latency trading systems, healthcare microservices, and AI-powered Android apps.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { icon: Github, href: 'https://github.com/ankitdoi-coder', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ankit-kumar-gurjar/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ankitdoi82@gmail.com', label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-ink-secondary transition-all hover:border-brand/40 hover:bg-white hover:text-brand"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">Portfolio</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a href="#projects" className="transition-colors hover:text-brand">
                  Systems &amp; Proof of Work
                </a>
              </li>
              <li>
                <a href="#mobile-apps" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand">
                  <Smartphone className="h-3.5 w-3.5 text-brand" />
                  Mobile Apps &amp; APKs
                </a>
              </li>
              <li>
                <a href="#freelance" className="transition-colors hover:text-brand">
                  Commercial Client Work
                </a>
              </li>
              <li>
                <a href="#experience" className="transition-colors hover:text-brand">
                  Work Experience
                </a>
              </li>
              <li>
                <a href="#skills" className="transition-colors hover:text-brand">
                  Tech Stack
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Downloads & Contact */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">Direct Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a
                  href="https://drive.google.com/file/d/1mYUUA8vQKMGI79utD4Dt0d2X4OVzW7Lm/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-brand"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Download Resume
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://expo.dev/artifacts/eas/VK4DwhUVCJrwA4poh9yzZePFLQTydC7VlAn73RTkT5Y.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-brand transition-colors hover:underline"
                >
                  GK Quiz Studio APK
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-brand">
                  Contact / Hire Me
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© {year} Ankit Kumar Gurjar. Engineered in Jaipur, India.</p>
          <p className="font-mono text-[11px]">Built with React 19 · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
