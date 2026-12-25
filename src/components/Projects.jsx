// eslint-disable-next-line no-unused-vars
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  ExternalLink,
  Github,
  PlayCircle,
  X,
  Maximize2,
  ImagePlus,
  GitCommit,
  ShieldCheck,
  Server,
  Layers,
  Lock,
  CreditCard,
} from 'lucide-react';

// Healthcare System — role-based views
import healthcareAdminDashboard from '../assets/screenshots/healthcare/admin-dashboard.png';
import healthcareAdminEnq from '../assets/screenshots/healthcare/admin-enquiry.jpg';
import healthcareAdminAnalytics from '../assets/screenshots/healthcare/admin-analytics.png';
import healthcareDoctorDashboard from '../assets/screenshots/healthcare/doctor-dashboard.png';
import healthcareDoctorPatientRecords from '../assets/screenshots/healthcare/doctor-patient-records.png';
import healthcareDoctorPatientCalender from '../assets/screenshots/healthcare/doctor-patient-calender.jpg';
import profileupdate from '../assets/screenshots/healthcare/doctor-profile-update.jpg';
import healthcarePatientDashboard from '../assets/screenshots/healthcare/patient-dashboard.png';
import healthcarePatientBooking from '../assets/screenshots/healthcare/patient-appointment-booking.png';
import healthcarePatientMyAppointment from '../assets/screenshots/healthcare/patient-my-appointments.jpg';
import healthcarePatientFindDoctor from '../assets/screenshots/healthcare/patient-find-doctor.jpg';
import healthcareLoginOAuth from '../assets/screenshots/healthcare/login-oauth-screen.png';
import healthcareBillingInvoice from '../assets/screenshots/healthcare/billing-payment-invoice.png';
import chatBot from '../assets/screenshots/healthcare/ai.jpg';

// API Gateway & Guardrail System
import apiGatewaySwaggerDocs from '../assets/screenshots/api-gateway/swagger-api-docs.png';
import apiGatewayRateLimitLogs from '../assets/screenshots/api-gateway/rate-limit-console-logs.png';
import apiGatewayArchitectureDiagram from '../assets/screenshots/api-gateway/architecture-diagram.png';

// Personal Finance Tracker
import financeDashboardOverview from '../assets/screenshots/finance-tracker/dashboard-overview.png';
import financeAnalyticsCharts from '../assets/screenshots/finance-tracker/analytics-charts.png';
import financeExpenseCategoryView from '../assets/screenshots/finance-tracker/expense-category-view.png';
import financeTransactionHistory from '../assets/screenshots/finance-tracker/transaction-history.png';

// Movie Streaming & Catalog Platform
import movieCatalogHomepage from '../assets/screenshots/movie-platform/catalog-homepage.png';
import movieAdminContentPanel from '../assets/screenshots/movie-platform/admin-content-panel.png';
import moviePlayerScreen from '../assets/screenshots/movie-platform/movie-player-screen.jpg';
import { useLanguage } from '../context/LanguageContext';

// Online Book Store
import bookstoreHomepage from '../assets/screenshots/bookstore/homepage-catalog.png';
import bookstoreCartCheckout from '../assets/screenshots/bookstore/cart-checkout.png';
import bookstoreAdminPanel from '../assets/screenshots/bookstore/admin-product-panel.png';

const featuredProject = {
  title: 'Smart Healthcare Appointment & Records Platform',
  tagline: 'Enterprise multi-role clinical platform — 45+ REST APIs · 9 Domain Modules · 420+ Sole-Engineer Commits',
  highlights: [
    '45+ REST APIs architected across 9 domain modules for Admin, Doctor, and Patient roles as sole engineer, documented with Swagger/OpenAPI',
    'Stateless JWT authentication with RBAC, Google OAuth2, Email OTP, and Redis token blacklisting for true server-side logout',
    'Razorpay payment gateway integration with server-side HMAC-SHA256 signature verification across the entire checkout order lifecycle',
    'Migrated a modular monolith into microservices (appointment, patient, billing) with Eureka and API Gateway, and verified Resilience4j circuit-breaker fallback by stopping a service',
    'Modern React 19 + Redux Toolkit frontend with 3 dedicated role dashboards and server-side pagination across 8 list endpoints',
    'LLM-powered assistant layer (OpenAI API integration) for natural-language patient symptom triage and automated routing',
  ],
  modules: [
    { name: 'Auth & OAuth2', desc: 'JWT issuance, refresh rotation, Google OAuth2 & Redis token blacklist' },
    { name: 'Patient Core', desc: 'Medical history, profile, vitals & digital prescription access' },
    { name: 'Doctor Suite', desc: 'Consultation slots, calendar scheduling & clinical diagnosis notes' },
    { name: 'Appointments', desc: 'Conflict-free slot locking, status state machine & reminders' },
    { name: 'Razorpay Billing', desc: 'Order creation, HMAC-SHA256 webhook verification & PDF invoices' },
    { name: 'Admin Analytics', desc: 'Revenue metrics, department KPIs & paginated audit logs' },
    { name: 'Enquiry Desk', desc: 'Patient support tickets & automated triage routing' },
    { name: 'AI Symptom Layer', desc: 'OpenAI-backed natural-language symptom pre-screening' },
    { name: 'OpenAPI Contract', desc: 'Full Swagger UI documentation & DTO bean validation' },
  ],
  rbacMatrix: [
    { role: 'ADMIN', access: 'Department CRUD, doctor onboarding, platform revenue analytics, enquiry resolution & audit trails' },
    { role: 'DOCTOR', access: 'Availability slot management, calendar view, patient medical records & digital prescriptions' },
    { role: 'PATIENT', access: 'Doctor discovery, real-time slot booking, Razorpay checkout, invoice history & AI symptom triage' },
  ],
  tech: ['Java 17', 'Spring Boot 3.5', 'Spring Security', 'JWT', 'Redis', 'OAuth2', 'Razorpay', 'MySQL', 'React 19', 'Swagger', 'OpenAI API'],
  github: 'https://github.com/ankitdoi-coder/HealthCare-Appointment-and-Record-System-OverView.git',
  demo: 'https://youtube.com/playlist?list=PLmiLUrj3djKIWV-G-5VEgdpI8kFtuCUl1&si=o9EaHzYOURz_UD20',
  demoType: 'video',
  screenshots: [
    { role: 'Admin', label: 'Admin Dashboard', img: healthcareAdminDashboard, desc: 'Staff, department & platform-wide oversight.' },
    { role: 'Admin', label: 'Revenue Analytics', img: healthcareAdminAnalytics, desc: 'Real-time billing & revenue analytics.' },
    { role: 'Admin', label: 'Enquiries', img: healthcareAdminEnq, desc: 'Real-time patient enquiry oversight.' },
    { role: 'Doctor', label: 'Doctor Dashboard', img: healthcareDoctorDashboard, desc: 'Manage schedule and upcoming consultations.' },
    { role: 'Doctor', label: 'Patient Records', img: healthcareDoctorPatientRecords, desc: 'Full patient history & digital prescriptions.' },
    { role: 'Doctor', label: 'Appointment Calendar', img: healthcareDoctorPatientCalender, desc: 'Full interactive calendar view of consultations.' },
    { role: 'Doctor', label: 'Profile Update', img: profileupdate, desc: 'Doctor specialization, consultation slots & bio update.' },
    { role: 'Patient', label: 'Patient Dashboard', img: healthcarePatientDashboard, desc: 'Overview of scheduled consultations & medical records.' },
    { role: 'Patient', label: 'Appointment Booking', img: healthcarePatientBooking, desc: 'Real-time slot selection and booking flow.' },
    { role: 'Patient', label: 'Appointment Tracking', img: healthcarePatientMyAppointment, desc: 'Live booking tracking with status updates.' },
    { role: 'Patient', label: 'Find Doctors', img: healthcarePatientFindDoctor, desc: 'Specialty search & department filter across clinics.' },
    { role: 'Auth', label: 'Login / OAuth2', img: healthcareLoginOAuth, desc: 'JWT + Google OAuth2 secure role authentication.' },
    { role: 'Billing', label: 'Payment & Invoice', img: healthcareBillingInvoice, desc: 'Razorpay checkout with verified HMAC signatures.' },
    { role: 'LLM Integration', label: 'AI Symptom Assistant', img: chatBot, desc: 'Natural-language patient triage support layer.' },
  ],
};

const projects = [
  {
    category: 'ai',
    title: 'GK Quiz Studio — AI Quiz Video Maker',
    tagline: 'Android SaaS for GK creators: topic likho, Hindi quiz video automatic ready',
    highlights: [
      'AI generates Hindi/Hinglish GK quiz questions from any topic, with voice narration, designed vertical video and autopilot upload to YouTube/Facebook/Instagram',
      'Built for faceless GK creators (SSC, Railway, UPSC) — manual editing ke ghante bachakar roz consistent uploads',
      'Credit-based plans with 2 free video generations on registration; live product with real registered users',
    ],
    tech: ['React Native', 'Expo', 'AI / Gemini API', 'TTS', 'FFmpeg', 'Autopilot Posting'],
    demo: 'https://expo.dev/artifacts/eas/VK4DwhUVCJrwA4poh9yzZePFLQTydC7VlAn73RTkT5Y.apk',
    demoType: 'download',
    screenshots: [
      { label: 'AI Quiz Generation', desc: 'Topic se Hindi GK sawal automatic generate hote hain.' },
      { label: 'Voice + Video Render', desc: 'Voice, design aur vertical MP4 ek hi flow me ready.' },
      { label: 'Autopilot Upload', desc: 'Video seedha channel par post — bina manual upload ke.' },
    ],
  },
  {
    category: 'backend',
    title: 'High-Throughput API Gateway & Guardrail System',
    tagline: 'Distributed Spring Boot microservice with atomic Redis locks & bot defense',
    highlights: [
      'Handles 200+ concurrent requests atomically using Redis INCR to eradicate race conditions',
      'Virality scoring engine with automated bot rate limiting and token bucket algorithms',
      'CRON-based automated background sweeper for batched, resilient event notifications',
    ],
    tech: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Redis', 'Atomic Locks', 'OpenAPI'],
    github: 'https://github.com/ankitdoi-coder/Scalable-Social-API.git',
    demo: 'https://youtu.be/6ttpF7n_HyI?si=IhPihPZP-4IzlBxp',
    demoType: 'video',
    screenshots: [
      { label: 'API Docs (Swagger)', img: apiGatewaySwaggerDocs, desc: 'Full OpenAPI contracts and endpoint documentation.' },
      { label: 'Rate Limit Console', img: apiGatewayRateLimitLogs, desc: 'Live guardrail console logs under concurrent traffic.' },
      { label: 'System Architecture', img: apiGatewayArchitectureDiagram, desc: 'Redis-backed atomic request flow and microservice pipeline.' },
    ],
  },
  {
    category: 'backend',
    title: 'Personal Finance Tracking & Analytics Engine',
    tagline: 'Multi-user FinTech platform with strict per-user tenant isolation',
    highlights: [
      'Layered Spring Boot architecture across 5 modular sub-services (Dashboard, Expense, Category, Analytics, Profile)',
      'Real-time spending trends and category breakdowns across historical transaction sets',
      'Query optimization and indexing cut database response times by 30% (2000ms → 1400ms)',
    ],
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'Hibernate', 'MySQL', 'Thymeleaf'],
    github: 'https://github.com/ankitdoi-coder/Personal-Finance-Tracking-System-java-Full-Stack-App.git',
    demo: 'https://youtu.be/U8WnXUyxxU8?si=Cf_c5rdlWF_JlGb4',
    demoType: 'video',
    screenshots: [
      { label: 'Analytics Charts', img: financeAnalyticsCharts, desc: 'Historical spending trends and distribution breakdown.' },
      { label: 'Dashboard Overview', img: financeDashboardOverview, desc: 'Monthly cashflow summary and active budget tracker.' },
      { label: 'Category Breakdown', img: financeExpenseCategoryView, desc: 'Categorized expense distribution.' },
      { label: 'Transaction History', img: financeTransactionHistory, desc: 'Filterable, paginated transaction log.' },
    ],
  },
  {
    category: 'fullstack',
    title: 'Movie Streaming & Catalog Platform',
    tagline: 'Reactive SPA for catalog management and high-volume media exploration',
    highlights: [
      'Built on Angular and RxJS for reactive state handling and declarative streams',
      'Dynamic catalog indexing with secure JWT authentication and role-gated admin console',
      'High-performance client UI tuned for smooth playback across all screen viewports',
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Spring Boot', 'JWT Auth'],
    github: 'https://github.com/ankitdoi-coder/Movie-Downloding-Platform.git',
    demo: 'https://ajay-movies-frontend.onrender.com',
    demoType: 'live',
    screenshots: [
      { label: 'Catalog Homepage', img: movieCatalogHomepage, desc: 'Interactive search and multi-category filtering.' },
      { label: 'Admin Content Panel', img: movieAdminContentPanel, desc: 'Admin dashboard for catalog ingestion and metadata.' },
      { label: 'Streaming Player', img: moviePlayerScreen, desc: 'Responsive in-app streaming player view.' },
    ],
  },
  {
    category: 'fullstack',
    title: 'Online Book Store E-Commerce System',
    tagline: 'Full-stack transactional web application with dual customer/admin roles',
    highlights: [
      'Spring Boot + MySQL backend engineered for strict ACID transactional consistency',
      'Complete e-commerce lifecycle: user authentication, session cart management, and inventory CRUD',
      'Clean data persistence layer preventing stale cart state and race conditions',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'JSP'],
    github: 'https://github.com/ankitdoi-coder/Book-Store-E-Commerce-Full-Stack-Java.git',
    demo: 'https://youtu.be/Eax4XVx56_0?si=vBGIMCr29KB4yJ4f',
    demoType: 'video',
    screenshots: [
      { label: 'Catalog & Storefront', img: bookstoreHomepage, desc: 'Book catalog with search and genre filtering.' },
      { label: 'Cart & Checkout', img: bookstoreCartCheckout, desc: 'Atomic cart calculation and multi-item checkout.' },
      { label: 'Admin Product Panel', img: bookstoreAdminPanel, desc: 'Inventory management and price modification.' },
    ],
  },
];

function TechTags({ tech }) {
  return (
    <div className="mb-5 flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span
          key={t}
          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-brand/30 hover:bg-white hover:text-brand"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ github, demo, demoType }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {github && (
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View source code on GitHub"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
      >
        <Github className="h-4 w-4" />
        Source Code
      </a>
      )}
      <a
        href={demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={demoType === 'video' ? 'Watch demo video' : 'Open live demo'}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand"
      >
        {demoType === 'video' ? <PlayCircle className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
        {demoType === 'video' ? 'Watch Demo Video' : demoType === 'download' ? 'Download APK — 2 Videos Free' : 'Open Live Demo'}
      </a>
    </div>
  );
}

function ScreenshotGallery({ screenshots }) {
  const hasRoles = screenshots.some((s) => s.role);
  const roles = hasRoles ? [...new Set(screenshots.map((s) => s.role))] : null;

  const [activeRole, setActiveRole] = useState(roles ? roles[0] : null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleShots = hasRoles ? screenshots.filter((s) => s.role === activeRole) : screenshots;
  const active = visibleShots[activeIndex] || visibleShots[0];

  const handleRoleChange = (role) => {
    setActiveRole(role);
    setActiveIndex(0);
  };

  return (
    <div className="mb-6">
      {hasRoles && (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => handleRoleChange(role)}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                activeRole === role
                  ? 'bg-brand text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-ink-secondary hover:border-brand/40 hover:text-ink'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      )}

      <div className="mb-3.5 flex flex-wrap gap-1.5">
        {visibleShots.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setActiveIndex(i)}
            className={`min-h-[32px] rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeIndex === i
                ? 'bg-ink font-semibold text-white'
                : 'bg-slate-100 text-ink-secondary hover:bg-slate-200 hover:text-ink'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
        {active && active.img ? (
          <button
            onClick={() => setLightboxOpen(true)}
            className="block w-full text-left"
            aria-label={`View ${active.label} full size`}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active.label}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.25 }}
                src={active.img}
                alt={active.label}
                loading="lazy"
                className="max-h-[420px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </AnimatePresence>
            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 font-mono text-[11px] font-medium text-ink shadow-md backdrop-blur transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5 text-brand" />
              Expand
            </span>
          </button>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center gap-3 border-b border-dashed border-slate-200 text-ink-muted">
            <ImagePlus className="h-8 w-8" />
            <span className="font-mono text-xs">screenshot preview coming soon</span>
          </div>
        )}
        <div className="border-t border-slate-200 bg-white px-4 py-3 sm:px-5">
          <div className="text-sm font-semibold text-ink">{active?.label}</div>
          <p className="mt-0.5 text-xs text-ink-secondary">{active?.desc}</p>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && active?.img && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md md:p-10"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              src={active.img}
              alt={active.label}
              className="max-h-[88vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const projectTabs = [
  { id: 'all', label: 'All Systems (6)' },
  { id: 'ai', label: 'AI Product · GK Quiz Studio' },
  { id: 'healthcare', label: 'Healthcare Flagship' },
  { id: 'backend', label: 'Java / Spring Boot' },
  { id: 'fullstack', label: 'Full-Stack & Angular' },
];

const healthcareProofModes = [
  { id: 'screens', label: 'Live Role Screens (14)', icon: Layers },
  { id: 'modules', label: '9 Domain Modules & APIs', icon: Server },
  { id: 'security', label: 'Security & RBAC Proof', icon: Lock },
];

export default function Projects() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeTab, setActiveTab] = useState('all');
  const [proofMode, setProofMode] = useState('screens');

  const showHealthcare = activeTab === 'all' || activeTab === 'healthcare';
  const visibleSecondary = projects.filter((p) => {
    if (activeTab === 'all') return true;
    return p.category === activeTab;
  });

  return (
    <section id="projects" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/[0.06] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
            <GitCommit className="h-3.5 w-3.5" />
            {tr('Verified Proof of Work · Backend & Full-Stack', 'सत्यापित प्रूफ़ ऑफ़ वर्क · बैकएंड और फुल-स्टैक')}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {tr('Production Systems & Architecture.', 'प्रोडक्शन सिस्टम्स और आर्किटेक्चर।')}
          </h2>
          <p className="mt-3 max-w-3xl text-base text-ink-secondary sm:text-lg">
            {tr(
              'Every system below includes real source repositories, live Swagger/console evidence, database tuning metrics, and multi-role UI walkthroughs built end-to-end.',
              'नीचे दिए गए प्रत्येक सिस्टम में असली सोर्स कोड रिपॉज़िटरी, लाइव Swagger/कंसोल प्रमाण, डेटाबेस ट्यूनिंग मेट्रिक्स और एंड-टू-एंड मल्टी-रोल UI शामिल है।'
            )}
          </p>

          {/* Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-4">
            {projectTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'border border-slate-200 bg-white text-ink-secondary hover:border-brand/40 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-ink"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* FLAGSHIP HEALTHCARE PLATFORM */}
        {showHealthcare && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-12 overflow-hidden rounded-2xl border-2 border-brand/25 bg-white p-5 shadow-card sm:p-9"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Flagship Backend + Full-Stack
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                  <GitCommit className="h-3.5 w-3.5" />
                  420+ Commits · Sole Engineer
                </span>
              </div>
              <span className="font-mono text-xs text-ink-muted">9 Modules · 45+ REST Endpoints</span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {featuredProject.title}
            </h3>
            <p className="mt-1.5 text-sm text-ink-secondary sm:text-base">{featuredProject.tagline}</p>

            <ul className="my-6 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
              {featuredProject.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <TechTags tech={featuredProject.tech} />

            {/* Interactive Proof Mode Switcher */}
            <div className="mb-5 flex flex-wrap gap-2 border-y border-slate-200/80 py-3">
              {healthcareProofModes.map((m) => {
                const active = proofMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setProofMode(m.id)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-ink text-white shadow-sm'
                        : 'bg-slate-100 text-ink-secondary hover:bg-slate-200 hover:text-ink'
                    }`}
                  >
                    <m.icon className="h-3.5 w-3.5" />
                    {m.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {proofMode === 'screens' && (
                <motion.div
                  key="screens"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <ScreenshotGallery screenshots={featuredProject.screenshots} />
                </motion.div>
              )}

              {proofMode === 'modules' && (
                <motion.div
                  key="modules"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {featuredProject.modules.map((mod, idx) => (
                    <div
                      key={mod.name}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-brand/30 hover:bg-white"
                    >
                      <div className="font-mono text-[10px] font-bold text-brand">
                        MODULE 0{idx + 1}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-ink">{mod.name}</div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{mod.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {proofMode === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mb-6 space-y-3"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {featuredProject.rbacMatrix.map((item) => (
                      <div key={item.role} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="inline-flex items-center gap-1.5 rounded-md bg-brand/10 px-2.5 py-1 font-mono text-[11px] font-bold text-brand">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          ROLE_{item.role}
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">{item.access}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-emerald-950">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <CreditCard className="h-4 w-4 text-emerald-700" />
                      Razorpay HMAC-SHA256 Signature Verification
                    </span>
                    <span className="text-emerald-800">
                      Every payment callback is cryptographically verified server-side before marking consultations as
                      confirmed.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <ProjectLinks
              github={featuredProject.github}
              demo={featuredProject.demo}
              demoType={featuredProject.demoType}
            />
          </motion.div>
        )}

        {/* Secondary Systems Grid */}
        {visibleSecondary.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleSecondary.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card-hover sm:p-7"
              >
                <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{project.tagline}</p>

                <ul className="my-4 space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-xs leading-relaxed text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <TechTags tech={project.tech} />

                <ScreenshotGallery screenshots={project.screenshots} />

                <div className="mt-auto border-t border-slate-100 pt-4">
                  <ProjectLinks github={project.github} demo={project.demo} demoType={project.demoType} />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
