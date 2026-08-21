import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';
import PortfolioIntro from './components/PortfolioIntro';
import LiquidGoldBackground from './components/LiquidGoldBackground';

export default function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [preFilledMessage, setPreFilledMessage] = useState('');

  const handlePreFillContact = (message: string) => {
    setPreFilledMessage(message);
    // Clear it after short delay so user can edit it freely
    setTimeout(() => {
      setPreFilledMessage('');
    }, 1000);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen text-neutral-100 antialiased font-sans">
      <LiquidGoldBackground />
      <div className="portfolio-ui-layer">
      {isIntroVisible && <PortfolioIntro onComplete={() => setIsIntroVisible(false)} />}

      {/* Floating Header */}
      <Header onOpenCvModal={() => setIsCvModalOpen(true)} />

      {/* Hero Home Cover Banner */}
      <Hero
        onScrollToProjects={() => handleScrollToSection('projects')}
        onScrollToContact={() => handleScrollToSection('contact')}
        onOpenCvModal={() => setIsCvModalOpen(true)}
      />

      {/* About & Education Sections */}
      <About />

      {/* Projects, QP Compiler, Web Viewports Section */}
      <Projects />

      {/* Experience & Live Flutter Builder Section */}
      <Experience />

      {/* Technical Skills and context explorer */}
      <Skills />

      {/* Services offerings with estimate workspace */}
      <Services onPreFillContact={handlePreFillContact} />

      {/* Contact and India Clock Details */}
      <Contact preFilledMessage={preFilledMessage} />

      {/* Standard Footer */}
      <Footer />

      {/* Interactive CV Generator Sheet Modal */}
      <AnimatePresence>
        {isCvModalOpen && (
          <CvModal onClose={() => setIsCvModalOpen(false)} />
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}

