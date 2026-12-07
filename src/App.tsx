import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowToDeleteSection } from './components/HowToDeleteSection';
import { WhatHappensSection } from './components/WhatHappensSection';
import { DataRetentionSection } from './components/DataRetentionSection';
import { DeletionStatusSection } from './components/DeletionStatusSection';
import { SupportSection } from './components/SupportSection';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { PlaceholderPageView } from './components/PlaceholderPageView';
import { Footer } from './components/Footer';
import { type PageRoute } from './data/policyContent';

function getRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return 'deletion-policy';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/privacy-policy') return 'privacy-policy';

  const hash = window.location.hash;
  if (hash === '#home') return 'home';
  if (hash === '#privacy-policy') return 'privacy-policy';
  if (hash === '#terms-and-conditions') return 'terms-conditions';
  return 'deletion-policy';
}

const PAGE_TITLES: Record<PageRoute, string> = {
  'deletion-policy': 'AL ABAYA – Account Deletion Policy',
  'privacy-policy': 'AL ABAYA Privacy Policy',
  home: 'AL ABAYA – Marketplace Overview',
  'terms-conditions': 'AL ABAYA – Terms & Conditions',
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(getRouteFromLocation);

  useEffect(() => {
    const syncRoute = () => {
      setActiveRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activeRoute];
  }, [activeRoute]);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    const targetUrlMap: Record<PageRoute, string> = {
      'deletion-policy': '/',
      'privacy-policy': '/privacy-policy',
      home: '/#home',
      'terms-conditions': '/#terms-and-conditions',
    };
    const nextUrl = targetUrlMap[route];
    const currentUrl = window.location.pathname + window.location.hash;
    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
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
        ) : activeRoute === 'privacy-policy' ? (
          <PrivacyPolicyPage
            onNavigateToDeletionPolicy={() => handleNavigate('deletion-policy')}
          />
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
