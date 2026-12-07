import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageRoute } from '../data/policyContent';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Left: Official AL ABAYA uploaded logo */}
        <a
          href="#account-deletion-policy"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('deletion-policy');
          }}
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
          aria-label="AL ABAYA Account Deletion Policy"
        >
          <BrandLogo size="md" showWordmark />
        </a>

        {/* Right: Clean dark navigation with gold active indicator */}
        <div className="flex items-center gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] ${
                    isActive
                      ? 'text-[#E5CD94]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C6A15B] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#1A1A1A] text-white transition-colors duration-200 hover:border-[#C6A15B]/70 hover:text-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#1A1A1A] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-between border-b border-white/5 px-2 py-2.5 text-sm font-medium transition-colors duration-200 last:border-b-0 ${
                    isActive
                      ? 'text-[#E5CD94]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#C6A15B]">Active</span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
