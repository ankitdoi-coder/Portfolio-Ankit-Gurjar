import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import Services from './components/Services';
import Solutions from './components/Solutions';
import BrandStatement from './components/BrandStatement';
import Innovation from './components/Innovation';
import Projects from './components/Projects';
import Freelance from './components/Freelance';
import Skills from './components/Skills';
import Process from './components/Process';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1b1e24] w-full max-w-full overflow-x-hidden selection:bg-[#0229d5] selection:text-white">
      <Navbar />
      <main id="home" className="w-full max-w-full overflow-x-hidden">
        <Hero />
        <QuickStats />
        <Services />
        <Solutions />
        <BrandStatement />
        <Innovation />
        <Projects />
        <Freelance />
        <Skills />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
