import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import Projects from './components/Projects';
import MobileApps from './components/MobileApps';
import Freelance from './components/Freelance';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-ink selection:bg-brand selection:text-white">
          <Navbar />
          <main id="home" className="w-full max-w-full overflow-x-hidden">
            <Hero />
            <QuickStats />
            <Projects />
            <MobileApps />
            <Freelance />
            <Experience />
            <Skills />
            <Contact />
          </main>
          <Footer />
          <FloatingContact />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
