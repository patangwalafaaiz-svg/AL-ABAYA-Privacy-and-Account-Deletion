import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowToDeleteSection } from './components/HowToDeleteSection';
import { WhatHappensSection } from './components/WhatHappensSection';
import { DataRetentionSection } from './components/DataRetentionSection';
import { DeletionStatusSection } from './components/DeletionStatusSection';
import { SupportSection } from './components/SupportSection';
import { PlaceholderPageView } from './components/PlaceholderPageView';
import { Footer } from './components/Footer';
import { type PageRoute } from './data/policyContent';

function getRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'deletion-policy';
  const hash = window.location.hash;
  if (hash === '#home') return 'home';
  if (hash === '#privacy-policy') return 'privacy-policy';
  if (hash === '#terms-and-conditions') return 'terms-conditions';
  return 'deletion-policy';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    const hashMap: Record<PageRoute, string> = {
      'deletion-policy': '#account-deletion-policy',
      home: '#home',
      'privacy-policy': '#privacy-policy',
      'terms-conditions': '#terms-and-conditions',
    };
    if (window.location.hash !== hashMap[route]) {
      window.history.pushState(null, '', hashMap[route]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#111111] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#C6A15B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111111]"
      >
        Skip to main content
      </a>

      <Header activeRoute={activeRoute} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {activeRoute === 'deletion-policy' ? (
          <>
            <HeroSection />
            <HowToDeleteSection />
            <WhatHappensSection />
            <DataRetentionSection />
            <DeletionStatusSection />
            <SupportSection />
          </>
        ) : (
          <PlaceholderPageView
            route={activeRoute}
            onNavigateToPolicy={() => handleNavigate('deletion-policy')}
          />
        )}
      </main>

      <Footer activeRoute={activeRoute} onNavigate={handleNavigate} />
    </div>
  );
}
