// eslint-disable-next-line no-unused-vars
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, PlayCircle, X, Maximize2, ImagePlus } from 'lucide-react';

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

// Online Book Store
import bookstoreHomepage from '../assets/screenshots/bookstore/homepage-catalog.png';
import bookstoreCartCheckout from '../assets/screenshots/bookstore/cart-checkout.png';
import bookstoreAdminPanel from '../assets/screenshots/bookstore/admin-product-panel.png';

// Flagship project — shown in a prominent featured card
const featuredProject = {
  title: 'Smart Healthcare Appointment & Records Platform',
  tagline: 'Enterprise multi-role healthcare system — Admin / Doctor / Patient / Clinical Workflows',
  highlights: [
    '45+ REST APIs architected across 9 domain modules, packaged by business feature so modules deploy independently',
    'Stateless JWT authentication with RBAC across 3 roles, Google OAuth2 login, and Redis-backed token blacklisting for true server-side logout',
    'Razorpay payment gateway integration with server-side HMAC-SHA256 signature verification across the entire checkout order lifecycle',
    'Billing & revenue module with comprehensive payment audit trails, real-time analytics, and server-side pagination across 8 list endpoints',
    'Modern React 19 + Redux Toolkit frontend with 3 dedicated role dashboards, fully documented via Swagger/OpenAPI — 420+ commits as sole engineer',
    'LLM-powered assistant layer (OpenAI API integration) for natural-language patient symptom triage and automated routing',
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
    <div className="mb-6 flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span
          key={t}
          className="rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24] transition-colors hover:border-[#0229d5]/30 hover:bg-white hover:text-[#0229d5]"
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
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View source code on GitHub"
        className="inline-flex items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-5 py-2.5 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-[#1b1e24] shadow-sm transition-all duration-200 hover:border-[#0229d5] hover:text-[#0229d5]"
      >
        <Github className="h-4 w-4" />
        Source Code
      </a>
      <a
        href={demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={demoType === 'video' ? 'Watch demo video' : 'Open live demo'}
        className="inline-flex items-center gap-2 rounded-lg bg-[#1b1e24] px-5 py-2.5 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#0229d5]"
      >
        {demoType === 'video' ? (
          <PlayCircle className="h-4 w-4" />
        ) : (
          <ExternalLink className="h-4 w-4" />
        )}
        {demoType === 'video' ? 'Watch Demo Video' : 'Open Live Demo'}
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

  const visibleShots = hasRoles
    ? screenshots.filter((s) => s.role === activeRole)
    : screenshots;

  const active = visibleShots[activeIndex] || visibleShots[0];

  const handleRoleChange = (role) => {
    setActiveRole(role);
    setActiveIndex(0);
  };

  return (
    <div className="mb-6">
      {/* Role tabs */}
      {hasRoles && (
        <div className="mb-3 flex flex-wrap gap-2">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => handleRoleChange(role)}
              className={`rounded-lg px-3.5 py-1.5 font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                activeRole === role
                  ? 'bg-[#0229d5] text-white shadow-sm'
                  : 'border border-[#e5e7eb] bg-white text-[#5b626f] hover:border-[#0229d5] hover:text-[#1b1e24]'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      )}

      {/* Screen tabs within role */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {visibleShots.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setActiveIndex(i)}
            className={`rounded-md px-3 py-1 font-['JetBrains_Mono'] text-xs transition-colors ${
              activeIndex === i
                ? 'bg-[#1b1e24] text-white font-semibold'
                : 'bg-[#f8f9fa] text-[#5b626f] hover:bg-[#e5e7eb] hover:text-[#1b1e24]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Active Screenshot Display */}
      <div className="group relative overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] shadow-sm">
        {active && active.img ? (
          <button
            onClick={() => setLightboxOpen(true)}
            className="block w-full text-left"
            aria-label={`View ${active.label} full size`}
          >
            <img
              src={active.img}
              alt={active.label}
              loading="lazy"
              className="max-h-[440px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 font-['JetBrains_Mono'] text-xs font-medium text-[#1b1e24] shadow-md backdrop-blur opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5 text-[#0229d5]" />
              Expand Screenshot
            </span>
          </button>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center gap-3 border-b border-dashed border-[#e5e7eb] text-[#8f96a3]">
            <ImagePlus className="h-8 w-8" />
            <span className="font-['JetBrains_Mono'] text-xs">screenshot preview coming soon</span>
          </div>
        )}
        <div className="border-t border-[#e5e7eb] bg-white px-5 py-3">
          <div className="font-['Beausite_Classic',Arial,sans-serif] text-sm font-semibold text-[#1b1e24]">
            {active?.label}
          </div>
          <p className="mt-0.5 text-xs text-[#5b626f]">{active?.desc}</p>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && active?.img && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-[#111317]/90 p-4 backdrop-blur-md md:p-10"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-white text-[#1b1e24] shadow-lg transition-transform hover:scale-105"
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
              className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const projectTabs = [
  { id: 'all', label: 'All Systems' },
  { id: 'healthcare', label: 'Healthcare Platform' },
  { id: 'gateway', label: 'API Gateway & Guardrails' },
  { id: 'finance', label: 'Finance Engine' },
  { id: 'movie', label: 'Movie Streaming' },
  { id: 'bookstore', label: 'Bookstore E-Commerce' },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('all');

  const showHealthcare = activeTab === 'all' || activeTab === 'healthcare';

  const visibleSecondary = projects.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'gateway' && p.title.includes('API Gateway')) return true;
    if (activeTab === 'finance' && p.title.includes('Finance')) return true;
    if (activeTab === 'movie' && p.title.includes('Movie')) return true;
    if (activeTab === 'bookstore' && p.title.includes('Book Store')) return true;
    return false;
  });

  return (
    <section id="projects" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header matching Blue Square X "Vision + Reality" */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold tracking-wider text-[#0229d5] uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-[#0229d5]" />
            Vision + Reality
          </div>
          <h2 className="mt-3 font-['Beausite_Classic',Arial,sans-serif] text-3xl font-medium tracking-tight text-[#1b1e24] sm:text-4xl lg:text-5xl [letter-spacing:-1.6px]">
            Engineered systems delivered into real production.
          </h2>
          <p className="mt-4 max-w-3xl font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f] sm:text-lg">
            A portfolio of production-grade backend microservices and full-stack platforms engineered with data consistency, concurrency guardrails, and architectural integrity.
          </p>

          {/* System Tabs matching Blue Square X [Gaylord] [Folkestone Triennial] [Pagani] [26th&2nd Wynwood] */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#e5e7eb] pb-4">
            <span className="mr-2 font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#8f96a3]">
              Filter By System:
            </span>
            {projectTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-4 py-2 font-['Beausite_Classic',Arial,sans-serif] text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#1b1e24] text-white shadow-sm'
                    : 'border border-[#e5e7eb] bg-white text-[#5b626f] hover:border-[#0229d5] hover:text-[#1b1e24]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Flagship Project Card */}
        {showHealthcare && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative mb-12 rounded-lg border-2 border-[#0229d5]/30 bg-white p-6 sm:p-10 shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0229d5] px-3 py-1 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-white">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-white" />
                Flagship Platform Showcase
              </span>
              <span className="font-['JetBrains_Mono'] text-xs text-[#5b626f]">
                420+ Commits · Sole Architect &amp; Engineer
              </span>
            </div>

            <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-2xl sm:text-3xl font-semibold text-[#1b1e24] [letter-spacing:-1.2px]">
              {featuredProject.title}
            </h3>
            <p className="mt-2 font-['Beausite_Classic',Arial,sans-serif] text-base text-[#5b626f]">
              {featuredProject.tagline}
            </p>

            <ul className="my-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {featuredProject.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-[#1b1e24]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#0229d5]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <TechTags tech={featuredProject.tech} />

            {/* Interactive Role-Tabbed Screenshot Gallery */}
            <ScreenshotGallery screenshots={featuredProject.screenshots} />

            <div className="pt-2">
              <ProjectLinks
                github={featuredProject.github}
                demo={featuredProject.demo}
                demoType={featuredProject.demoType}
              />
            </div>
          </motion.div>
        )}

        {/* 2-Column Grid for Remaining Systems */}
        {visibleSecondary.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleSecondary.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex h-full flex-col rounded-lg border border-[#e5e7eb] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#0229d5]/40 hover:shadow-sm"
              >
                <h3 className="font-['Beausite_Classic',Arial,sans-serif] text-xl font-semibold text-[#1b1e24] [letter-spacing:-0.8px]">
                  {project.title}
                </h3>
                <p className="mt-1 font-['Beausite_Classic',Arial,sans-serif] text-sm text-[#5b626f]">
                  {project.tagline}
                </p>

                <ul className="my-5 space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-xs leading-relaxed text-[#1b1e24]">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#0229d5]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <TechTags tech={project.tech} />

                <ScreenshotGallery screenshots={project.screenshots} />

                <div className="mt-auto pt-4 border-t border-[#e5e7eb]">
                  <ProjectLinks github={project.github} demo={project.demo} demoType={project.demoType} />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Additional Practice Work */}
        <div className="mt-14 rounded-lg border border-dashed border-[#e5e7eb] bg-[#f8f9fa] p-8 text-center">
          <h4 className="font-['Beausite_Classic',Arial,sans-serif] text-base font-semibold text-[#1b1e24]">
            Additional Engineering Work &amp; Interactive Clones
          </h4>
          <p className="mt-2 font-['JetBrains_Mono'] text-xs text-[#5b626f]">
            Spotify UI Clone (Audio Streams, Web API) · Netflix UI Clone (Responsive Video UI) · Microservice Event Handlers
          </p>
        </div>
      </div>
    </section>
  );
}
