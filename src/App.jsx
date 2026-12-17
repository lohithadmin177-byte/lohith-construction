import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import AirplaneGridCanvas from './components/AirplaneGridCanvas';
import BrandAuthority from './components/BrandAuthority';
import DiscoveryHub from './components/DiscoveryHub';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import GoldenCursor from './components/GoldenCursor';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsPortfolio from './components/ProjectsPortfolio';
import QualityTerminal from './components/QualityTerminal';
import SpecsMatrix from './components/SpecsMatrix';
import Testimonials from './components/Testimonials';
import WhatsAppWidget from './components/WhatsAppWidget';
import WhyLohith from './components/WhyLohith';

const InteriorsPage = lazy(() => import('./components/InteriorsPage'));
const ParticlesBackground = lazy(() => import('./components/ParticlesBackground'));

export default function App() {
  const [currentView, setCurrentView] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#interiors'
      ? 'interiors'
      : 'home'
  );
  const pendingTargetRef = useRef(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#interiors') {
        pendingTargetRef.current = null;
        setCurrentView('interiors');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetId = window.location.hash.replace('#', '');
        pendingTargetRef.current = targetId || null;
        setCurrentView('home');
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (currentView === 'home' && pendingTargetRef.current) {
      const targetId = pendingTargetRef.current;
      pendingTargetRef.current = null;
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, [currentView]);

  return (
    <>
      <GoldenCursor />
      <AirplaneGridCanvas />
      <Navbar currentView={currentView} />
      {currentView !== 'home' && (
        <Suspense fallback={null}>
          <ParticlesBackground />
        </Suspense>
      )}
      <main>
        {currentView === 'interiors' ? (
          <Suspense fallback={<div style={{ minHeight: '80vh' }} aria-hidden="true" />}>
            <InteriorsPage />
          </Suspense>
        ) : (
          <>
            <HeroSection />
            <BrandAuthority />
            <ProjectsPortfolio />
            <GallerySection />
            <QualityTerminal />
            <WhyLohith />
            <SpecsMatrix />
            <Testimonials />
            <FaqSection />
            <DiscoveryHub />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
