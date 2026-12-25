// eslint-disable-next-line no-unused-vars
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Download,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Server,
  Video,
  Mic,
  CheckCircle2,
  FileImage,
  HelpCircle,
  Copy,
  Check,
  Lock,
  Layers,
  Youtube,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import iLikePdfIcon from '../assets/apps/i-like-pdf.jpg';
import smartStudyPlusIcon from '../assets/apps/smart-study-plus.png';
import { useLanguage } from '../context/LanguageContext';

const PIPELINE_STEPS = [
  {
    id: 'topic',
    step: '01',
    title: 'Topic & Mode',
    desc: 'Select competitive exam domain (SSC, Railway, UPSC, Police) and Shorts/Long video profile.',
    tech: 'Expo Router · Zustand Store',
  },
  {
    id: 'ai',
    step: '02',
    title: '6-LLM Quiz Agent',
    desc: 'Server-backed AI orchestrator generates fact-checked MCQs across Gemini, OpenAI, OpenRouter, Kimi, MiMo & GLM.',
    tech: 'Zod Schema Validation · Fact Gate',
  },
  {
    id: 'tts',
    step: '03',
    title: '7-Provider TTS',
    desc: 'Synthesizes natural Hindi/English narration via ElevenLabs, Azure, Edge, OpenAI, or Pollinations.',
    tech: 'Audio Alignment · Timing Sync',
  },
  {
    id: 'render',
    step: '04',
    title: 'Skia + FFmpeg',
    desc: 'Renders 10 visual themes using React Native Skia and composes 1080×1920 video with FFmpeg.wasm.',
    tech: 'react-native-skia · @ffmpeg/ffmpeg',
  },
  {
    id: 'qa',
    step: '05',
    title: 'Technical QA Gate',
    desc: 'Automated pre-publish verification checks resolution, audio loudness, silence gaps & text overflow.',
    tech: 'Automated QA Pipeline',
  },
  {
    id: 'publish',
    step: '06',
    title: 'Multi-Platform Push',
    desc: 'Secure OAuth2 publishing directly to YouTube Shorts, Facebook Reels & Instagram Reels.',
    tech: 'SecureStore Vault · Graph/YouTube API',
  },
];

const COMPANION_APPS = [
  {
    name: 'I Like PDF — Image Extractor',
    badge: 'UTILITY APP · ANDROID APK',
    icon: FileImage,
    image: iLikePdfIcon,
    tagline: 'Extract high-resolution embedded images directly from any PDF document on Android.',
    highlights: [
      'Parses multi-page PDF documents and isolates embedded raster images cleanly',
      'One-tap batch export & share directly to device media library',
      'Fast local processing with clean, mobile-first React Native UI',
    ],
    tech: ['React Native', 'Expo', 'FileSystem', 'Media Library'],
    apkUrl: 'https://expo.dev/artifacts/eas/oK2DxdtBI1FS2_JpqA0GoIuzSnRbbfwYNBe_jA9rZR8.apk',
    filename: 'I-Like-PDF-Extractor.apk',
  },
  {
    name: 'Smart Study Plus — GK Quiz App',
    badge: 'EDTECH APP · ANDROID APK',
    icon: HelpCircle,
    image: smartStudyPlusIcon,
    tagline: 'Interactive mobile quiz companion ("Learn Smart, Score More") engineered for competitive exam prep.',
    highlights: [
      'Timed MCQ practice sessions with instant answer verification & score tracking',
      'Lightweight, responsive mobile UX built for zero-lag daily revision',
      'Packaged and signed via Expo EAS Build for instant Android installation',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'EAS Build'],
    apkUrl: 'https://expo.dev/artifacts/eas/ta64nL0vJ34PHW_znib2Ef0VTEOefI_P_R8otiE1iSU.apk',
    filename: 'Smart-Study-Plus.apk',
  },
];

export default function MobileApps() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeStep, setActiveStep] = useState(PIPELINE_STEPS[0]);
  const [copiedUrl, setCopiedUrl] = useState(null);

  const studioApkUrl = 'https://smartstudyplus2.duckdns.org/downloads/gk-quiz-studio-latest.apk';

  const handleCopyApk = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="mobile-apps"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#0b0f19] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle dark engineering grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-brand/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
            <Smartphone className="h-3.5 w-3.5" />
            {tr('Shipped Android Applications & AI Agents', 'लाइव Android ऐप्स और AI एजेंट्स')}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {tr('Production Mobile Apps & AI Automation.', 'प्रोडक्शन मोबाइल ऐप्स और AI ऑटोमेशन।')}
          </h2>
          <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
            {tr(
              'End-to-end React Native & Expo applications built, signed via EAS, and ready for direct Android APK installation — led by my flagship secure server-based AI Quiz Video Agent.',
              'React Native और Expo से बने एंड-टू-एंड मोबाइल ऐप्स, EAS से साइन्ड और सीधे Android APK इंस्टॉलेशन के लिए तैयार — मेरे प्रमुख सिक्योर सर्वर-बेस्ड AI क्विज़ वीडियो एजेंट के साथ।'
            )}
          </p>
        </motion.div>

        {/* #1 PRIORITY FLAGSHIP: GK Quiz Studio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 overflow-hidden rounded-2xl border border-blue-500/40 bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#0b132b] p-6 shadow-elevated sm:p-9"
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            {/* Left Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" />
                  {tr('#1 Flagship AI Agent', '#1 प्रमुख AI एजेंट')}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {tr('Pure Secure & Server-Based', 'पूर्णतः सुरक्षित और सर्वर-आधारित')}
                </span>
                <span className="font-mono text-xs text-slate-400">Android App · v1.1.0</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                GK Quiz Studio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {tr(
                  'An autonomous, server-backed AI Agent mobile studio that turns any competitive-exam topic into a polished, fact-checked, voice-narrated 1080×1920 quiz video and publishes directly to YouTube Shorts, Facebook Reels, and Instagram Reels.',
                  'एक ऑटोमेटेड, सर्वर-आधारित AI एजेंट मोबाइल स्टूडियो जो किसी भी प्रतियोगी परीक्षा के विषय को फ़ैक्ट-चेक्ड, वॉइस-नैरेटेड 1080×1920 क्विज़ वीडियो में बदलकर सीधे YouTube Shorts, Facebook Reels और Instagram Reels पर पब्लिश करता है।'
                )}
              </p>

              {/* Key Engineering Proof Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: Server,
                    title: '6 AI + 7 TTS Orchestrator',
                    desc: 'Gemini, OpenAI, OpenRouter, Kimi, MiMo, GLM + ElevenLabs, Azure, Edge & OpenAI TTS.',
                  },
                  {
                    icon: Video,
                    title: 'Skia + FFmpeg.wasm Engine',
                    desc: '10 custom visual themes rendered in Skia and aligned into MP4 via FFmpeg with QA gates.',
                  },
                  {
                    icon: Lock,
                    title: 'Encrypted Vault & OAuth2',
                    desc: 'Expo SecureStore + SQLite encrypted storage with custom OAuth2 callback deep-linking.',
                  },
                  {
                    icon: Youtube,
                    title: 'Direct Multi-Platform Push',
                    desc: 'One-tap publishing to YouTube Data API, Meta Graph API (FB & IG Reels) with QA verification.',
                  },
                ].map((feat) => (
                  <div
                    key={feat.title}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-400/40"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <feat.icon className="h-4 w-4 text-blue-400" />
                      {feat.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{feat.desc}</p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {[
                  'React Native 0.88',
                  'Expo Router',
                  'TypeScript',
                  'Skia Graphics',
                  'FFmpeg.wasm',
                  'Zustand',
                  'SecureStore + SQLite',
                  'YouTube & Meta APIs',
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* PROMINENT APK DOWNLOAD UX */}
              <div className="mt-7 flex flex-col gap-3 rounded-xl border border-blue-500/30 bg-blue-950/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    {tr('Direct Android APK Ready (v1.1.0 · CI/CD)', 'डायरेक्ट Android APK डाउनलोड के लिए तैयार (v1.1.0)')}
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                    {tr('Register karo, pehle 2 video bilkul FREE — tap to download & install on any Android device', 'रजिस्टर करें, पहले 2 वीडियो बिल्कुल FREE — किसी भी Android फ़ोन में डाउनलोड करने के लिए टैप करें')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={studioApkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="GK-Quiz-Studio.apk"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 sm:flex-initial"
                  >
                    <Download className="h-4 w-4" />
                    {tr('Download APK', 'APK डाउनलोड करें')}
                  </a>

                  <button
                    onClick={() => handleCopyApk(studioApkUrl)}
                    title="Copy APK link"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
                  >
                    {copiedUrl === studioApkUrl ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-400">{tr('Copied', 'कॉपी हुआ')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>{tr('Copy Link', 'लिंक कॉपी करें')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Interactive 6-Stage AI Agent Pipeline Visualizer */}
            <div className="rounded-2xl border border-white/10 bg-[#070b14] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-300">
                  <Layers className="h-4 w-4" />
                  Interactive Agent Pipeline
                </div>
                <span className="font-mono text-[10px] text-slate-400">Tap any stage</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PIPELINE_STEPS.map((item) => {
                  const isActive = activeStep.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveStep(item)}
                      className={`flex min-h-[54px] flex-col items-start rounded-xl border p-3 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-blue-500 bg-brand/20 text-white shadow-sm'
                          : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold text-blue-400">{item.step}</span>
                      <span className="mt-0.5 text-xs font-semibold leading-tight">{item.title}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-400">
                      STAGE {activeStep.step} · {activeStep.title.toUpperCase()}
                    </span>
                    <Mic className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">{activeStep.desc}</p>
                  <div className="mt-3 inline-block rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                    {activeStep.tech}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Supported Themes Strip */}
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  10 Built-in Skia Render Themes
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    'Bright MCQ',
                    'Globe',
                    'Premium',
                    'Quiz Card Luxury',
                    'Short Visuals',
                    'Long Classic',
                    'FB Legacy White',
                    'YT Thumbnail',
                  ].map((theme) => (
                    <span
                      key={theme}
                      className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Companion Android Apps (2-Column Grid) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPANION_APPS.map((app, index) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <SpotlightCard dark className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {app.image ? (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white shadow-md">
                        <img
                          src={app.image}
                          alt={`${app.name} icon`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/5 text-blue-400">
                        <app.icon className="h-6 w-6" />
                      </div>
                    )}
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-400">
                        {app.badge}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white">{app.name}</h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{app.tagline}</p>

                <ul className="mt-4 space-y-2">
                  {app.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {app.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Clear Download Action Row */}
                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5 mt-6">
                  <a
                    href={app.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={app.filename}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-400 hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    {tr('Download APK', 'APK डाउनलोड करें')}
                  </a>
                  <button
                    onClick={() => handleCopyApk(app.apkUrl)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {copiedUrl === app.apkUrl ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">{tr('Copied', 'कॉपी हुआ')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{tr('Copy', 'कॉपी')}</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
