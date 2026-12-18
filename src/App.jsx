import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import AirplaneGridCanvas from './components/AirplaneGridCanvas';
import BrandAuthority from './components/BrandAuthority';
import ContactStrip from './components/ContactStrip';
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
  const currentViewRef = useRef(currentView);
  const pendingTargetRef = useRef(null);

  useEffect(() => {
    const getScrollBehavior = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    const syncFromHash = (isInitial = false) => {
      const prevView = currentViewRef.current;
      const behavior = getScrollBehavior();
      if (window.location.hash === '#interiors') {
        pendingTargetRef.current = null;
        currentViewRef.current = 'interiors';
        setCurrentView('interiors');
        window.scrollTo({ top: 0, behavior });
      } else {
        const targetId = window.location.hash.replace('#', '');
        const switchingFromInteriors = prevView !== 'home';
        pendingTargetRef.current = (switchingFromInteriors || isInitial) && targetId ? targetId : null;
        currentViewRef.current = 'home';
        setCurrentView('home');
        if (isInitial && targetId && !switchingFromInteriors) {
          document.getElementById(targetId)?.scrollIntoView({ behavior });
        }
      }
    };

    syncFromHash(true);
    const onHashChange = () => syncFromHash(false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentView === 'home' && pendingTargetRef.current) {
      const targetId = pendingTargetRef.current;
      pendingTargetRef.current = null;
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior });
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
            <ContactStrip />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
