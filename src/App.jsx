import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, BadgeCheck, CalendarCheck, Code2, Database,
  Download, Github, Linkedin, Mail, MapPin, MessageCircle, Play,
  Server, ShieldCheck, Smartphone, Sparkles, Stethoscope, UtensilsCrossed,
  Workflow, Youtube,
} from 'lucide-react'
import healthcareImg from './assets/screenshots/healthcare/patient-dashboard.png'
import clinicImg from './assets/khandelwal-dental-clinic.png'
import pizzaImg from './assets/pizzaworld.jpg'
import yardImg from './assets/thedeliciousyard.jpg'
import kitchenImg from './assets/theKitchen21.jpg'
import pfpImg from './assets/pfp.png'

const APK = 'https://expo.dev/artifacts/eas/VK4DwhUVCJrwA4poh9yzZePFLQTydC7VlAn73RTkT5Y.apk'
const WA = 'https://wa.me/919352134907?text=Hi%20Ankit%2C%20I%20saw%20your%20portfolio.%20I%20want%20to%20discuss%20a%20project.'
const EMAIL = 'ankitdoi82@gmail.com'

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
}

const proof = [
  ['2', 'Products shipped', 'GK Quiz Studio + Smart HealthCare'],
  ['4', 'Client websites live', 'Clinics & restaurants in Jaipur'],
  ['45+', 'REST APIs built', 'In the healthcare platform alone'],
  ['Jaipur', 'Based in Rajasthan', 'Working with clients remotely'],
]

const clientWork = [
  { img: clinicImg, name: 'Khandelwal Dental Clinic', type: 'Clinic website · Appointment flow', url: 'https://khandelwalclinic.netlify.app' },
  { img: yardImg, name: 'The Delicious Yard', type: 'Restaurant website · WhatsApp reservations', url: 'https://thedeliciousyardjaipur.netlify.app/' },
  { img: pizzaImg, name: 'Pizza World', type: 'Restaurant website · Menu & table booking', url: 'https://pizzaworldjaipur.netlify.app/' },
  { img: kitchenImg, name: 'The Kitchen 21', type: 'Restaurant website · Maps & WhatsApp booking', url: 'https://thekitchen21.netlify.app/' },
]

const services = [
  { icon: Stethoscope, title: 'Clinic & hospital software', desc: 'Appointment booking, patient records, online payments and notifications — so your front desk stops running on registers and phone calls.', points: ['Online appointments', 'Patient records', 'Razorpay payments'] },
  { icon: Server, title: 'Java backend & APIs', desc: 'Spring Boot services that stay fast under load — secure authentication, clean architecture, databases tuned for real traffic.', points: ['Spring Boot microservices', 'JWT & OTP security', 'PostgreSQL · Redis'] },
  { icon: Smartphone, title: 'Business websites & apps', desc: 'Fast, mobile-first websites and Android apps for local businesses, built to turn visitors into calls, bookings and orders.', points: ['Mobile-first design', 'WhatsApp booking', 'SEO-ready pages'] },
]

const experience = [
  { role: 'Backend Developer Intern', org: 'Navrasa IT Solutions', when: 'Jul 2026 — Present', desc: 'Sole backend developer on a live crypto copy-trading platform — real-time WebSocket systems, order execution and risk controls in production.' },
  { role: 'Junior Software Developer', org: 'SAG InfoTech', when: 'Dec 2025 — Feb 2026', desc: 'Built and shipped production features as part of a software development team.' },
  { role: 'Independent product builder', org: 'GK Quiz Studio · Smart HealthCare', when: '2026', desc: 'Designed, built and launched two software products end to end — backend, app, payments and deployment.' },
]

const skills = ['Java 17', 'Spring Boot', 'Microservices', 'REST APIs', 'PostgreSQL', 'MySQL', 'Redis', 'WebSockets', 'Docker', 'GitHub Actions', 'React', 'Angular', 'JWT Security', 'Razorpay']

const process = [
  ['01', 'Understand', 'We talk about your business problem first — not technology. What is costing you time or customers?'],
  ['02', 'Plan', 'You get a clear scope, timeline and price before any code is written. No surprises later.'],
  ['03', 'Build', 'Weekly progress you can see and test, not a black box that opens at the end.'],
  ['04', 'Launch & support', 'Deployment, training for your team, and support after go-live.'],
]

function SectionHead({ eyebrow, title, sub }) {
  return (
    <motion.div {...fade} className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-slate-400">{sub}</p>}
    </motion.div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090d] font-sans text-slate-200 antialiased selection:bg-violet-500 selection:text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#07090d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 font-display text-sm font-bold text-white">AG</span>
            <span className="font-display text-base font-bold text-white">Ankit Gurjar</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex" aria-label="Main">
            <a className="transition hover:text-white" href="#products">Products</a>
            <a className="transition hover:text-white" href="#work">Client work</a>
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
          </nav>
          <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-violet-200">
            <MessageCircle size={16} /> Start a project
          </a>
        </div>
      </header>

      <main id="home">
        <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Available for projects &amp; full-time roles
              </p>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl">
                I build software that businesses actually run on.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                I&apos;m <span className="font-semibold text-white">Ankit Gurjar</span>, a Java backend developer in Jaipur.
                I ship complete products — an AI video studio creators use daily, clinic software with
                appointments and payments, and websites for local businesses.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#products" className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500">
                  See my products <ArrowDown size={17} />
                </a>
                <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white/40">
                  <MessageCircle size={17} /> WhatsApp me
                </a>
              </div>
              <div className="mt-9 flex items-center gap-5 text-slate-500">
                <a aria-label="GitHub" className="transition hover:text-white" href="https://github.com/ankitdoi-coder" target="_blank" rel="noreferrer"><Github size={20} /></a>
                <a aria-label="LinkedIn" className="transition hover:text-white" href="https://www.linkedin.com/in/ankit-kumar-gurjar/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                <a aria-label="YouTube" className="transition hover:text-white" href="https://www.youtube.com/@ProgrammerAnkit" target="_blank" rel="noreferrer"><Youtube size={21} /></a>
                <span className="inline-flex items-center gap-1.5 text-sm"><MapPin size={15} /> Jaipur, India</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="relative pb-8">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-2xl shadow-black/60">
                <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" /><span className="h-2.5 w-2.5 rounded-full bg-slate-700" /><span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="ml-3 font-mono text-xs text-slate-500">smart-healthcare — patient dashboard</span>
                </div>
                <img src={healthcareImg} alt="Smart HealthCare patient dashboard built by Ankit Gurjar" className="aspect-[16/10] w-full object-cover object-top" />
              </div>
              <div className="absolute bottom-0 left-3 flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#10151f] p-4 shadow-2xl shadow-black/60 sm:-left-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600/20 text-violet-300"><Sparkles size={21} /></span>
                <div>
                  <p className="font-display text-sm font-bold text-white">GK Quiz Studio</p>
                  <p className="text-xs text-slate-400">AI quiz videos · 2 free to start</p>
                </div>
                <a href={APK} className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-500">
                  <Download size={14} /> App
                </a>
              </div>
            </motion.div>
          </div>

          <div className="relative mx-auto mt-20 max-w-6xl px-5 sm:px-8">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
              {proof.map(([num, label, sub]) => (
                <div key={label} className="bg-[#0a0d13] p-6">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-extrabold text-white">{num}</dd>
                  <dd className="mt-1 text-sm font-semibold text-slate-200">{label}</dd>
                  <dd className="mt-0.5 text-xs leading-relaxed text-slate-500">{sub}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="products" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHead eyebrow="Featured products" title="Not demos. Products people use." sub="Two complete software products, designed and built end to end — backend, interface, payments and deployment." />
            <div className="grid gap-6 lg:grid-cols-2">
              <motion.article {...fade} className="flex flex-col rounded-3xl border border-violet-400/20 bg-gradient-to-b from-violet-500/[0.08] to-[#0a0d13] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white"><Sparkles size={23} /></span>
                  <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-300">Android app · Live</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">GK Quiz Studio</h3>
                <p className="mt-3 leading-relaxed text-slate-400">
                  An AI studio for GK quiz creators. Type a topic and get a complete Hindi quiz video —
                  questions, voice, design and autopilot upload — in minutes instead of hours of editing.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  {['AI question generation in Hindi & English', 'Automatic voiceover and video rendering', 'Autopilot posting to YouTube & Instagram', 'Credit-based plans starting at ₹49'].map((p) => (
                    <li key={p} className="flex gap-2.5"><BadgeCheck size={17} className="mt-0.5 shrink-0 text-violet-400" />{p}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a href={APK} className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 font-semibold text-white transition hover:bg-violet-500"><Download size={16} /> Download — 2 videos free</a>
                  <a href="https://youtube.com/shorts/v1k-Kd52BmY" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-white/40"><Play size={16} /> Watch setup</a>
                </div>
              </motion.article>

              <motion.article {...fade} className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d13]">
                <img src={healthcareImg} alt="Smart HealthCare appointment and records dashboard" className="aspect-[16/8] w-full object-cover object-top" loading="lazy" />
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Smart HealthCare</h3>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">For clinics</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-slate-400">
                    Appointment and patient-record system for clinics and small hospitals — replacing the
                    register-and-phone routine with online booking, secure records and online payments.
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
                    {['Online appointment booking', 'Digital patient records', 'Razorpay online payments', 'OTP + JWT secure login', 'Real-time notifications', '45+ REST APIs (Spring Boot)'].map((p) => (
                      <li key={p} className="flex gap-2.5"><BadgeCheck size={17} className="mt-0.5 shrink-0 text-emerald-400" />{p}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-200"><CalendarCheck size={16} /> Book a demo</a>
                    <a href="https://youtube.com/playlist?list=PLmiLUrj3djKIWV-G-5VEgdpI8kFtuCUl1" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-white/40"><Play size={16} /> Video walkthrough</a>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 border-y border-white/5 bg-[#090c11] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHead eyebrow="Client work" title="Live websites for real businesses" sub="Clinics and restaurants in Jaipur running on websites I designed and delivered. Click any one — they are live." />
            <div className="grid gap-6 sm:grid-cols-2">
              {clientWork.map(({ img, name, type, url }) => (
                <motion.a key={name} {...fade} href={url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d13] transition hover:border-white/20">
                  <div className="overflow-hidden">
                    <img src={img} alt={`${name} website`} loading="lazy" className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{name}</h3>
                      <p className="mt-1 text-sm text-slate-500">{type}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-300 transition group-hover:border-violet-400 group-hover:text-violet-300"><ArrowUpRight size={18} /></span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHead eyebrow="Services" title="What I can build for you" sub="One developer, full ownership — you talk to the person who writes the code." />
            <div className="grid gap-6 md:grid-cols-3">
              {services.map(({ icon: Icon, title, desc, points }) => (
                <motion.article key={title} {...fade} className="rounded-3xl border border-white/10 bg-[#0a0d13] p-7 transition hover:border-violet-400/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-300"><Icon size={23} /></span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/5 pt-5 text-sm font-medium text-slate-300">
                    {points.map((p) => <li key={p} className="flex gap-2.5"><BadgeCheck size={16} className="mt-0.5 shrink-0 text-violet-400" />{p}</li>)}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 border-y border-white/5 bg-[#090c11] py-20">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHead eyebrow="Experience" title="Production experience, not just tutorials" />
              <div>
                {experience.map(({ role, org, when, desc }) => (
                  <motion.div key={role} {...fade} className="relative border-l border-white/10 pb-10 pl-8 last:pb-0">
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500" />
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-400">{when}</p>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">{role} <span className="font-medium text-slate-500">· {org}</span></h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <SectionHead eyebrow="Stack" title="Tools I ship with" />
              <motion.div {...fade} className="flex flex-wrap gap-2.5">
                {skills.map((s) => (
                  <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200">{s}</span>
                ))}
              </motion.div>
              <motion.div {...fade} className="mt-10 rounded-3xl border border-white/10 bg-[#0a0d13] p-7">
                <div className="flex items-center gap-4">
                  <img src={pfpImg} alt="Ankit Gurjar" className="h-14 w-14 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="font-display font-bold text-white">Ankit Kumar Gurjar</p>
                    <p className="text-sm text-slate-500">B.Tech CSE · Dr. K.N. Modi University, 2026</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-400">
                  I care about software that survives real users — secure logins, payments that reconcile,
                  and systems that stay up when it matters. Based in Jaipur, working with clients anywhere.
                </p>
                <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold">
                  <a className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="https://github.com/ankitdoi-coder" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>
                  <a className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="/resume.pdf" target="_blank" rel="noreferrer"><ShieldCheck size={16} /> Resume</a>
                  <a className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="https://www.linkedin.com/in/ankit-kumar-gurjar/" target="_blank" rel="noreferrer"><Workflow size={16} /> LinkedIn</a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHead eyebrow="How I work" title="A process with no surprises" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {process.map(([num, title, desc]) => (
                <motion.div key={num} {...fade} className="rounded-3xl border border-white/10 bg-[#0a0d13] p-7">
                  <p className="font-mono text-sm font-bold text-violet-400">{num}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div {...fade} className="relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-gradient-to-b from-violet-600/[0.14] to-[#0a0d13] px-7 py-14 text-center sm:px-12">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">Have a project in mind?</p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                Let&apos;s build something your customers will love.
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-slate-400">
                Clinic software, a business website, or a backend that needs to scale —
                message me and I will reply with honest next steps, not a sales script.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-400">
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-white/50">
                  <Mail size={18} /> {EMAIL}
                </a>
              </div>
              <p className="mt-7 inline-flex items-center gap-2 text-sm text-slate-500"><Database size={15} /> Jaipur, Rajasthan · Replies within a day</p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm text-slate-500 sm:px-8 md:flex-row">
          <p>© {new Date().getFullYear()} Ankit Gurjar · Java Backend Developer, Jaipur</p>
          <nav className="flex gap-7" aria-label="Footer">
            <a className="transition hover:text-white" href="#products">Products</a>
            <a className="transition hover:text-white" href="#work">Client work</a>
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href={`mailto:${EMAIL}`}>Email</a>
          </nav>
        </div>
      </footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30 transition hover:bg-emerald-400">
        <MessageCircle size={26} />
      </a>
    </div>
  )
}
