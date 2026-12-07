import { Mail } from 'lucide-react';
import { BRAND_CONFIG, type PageRoute } from '../data/policyContent';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ activeRoute, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#111111] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
          <div>
            <a
              href="#account-deletion-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('deletion-policy');
              }}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
              aria-label="AL ABAYA Account Deletion Policy"
            >
              <BrandLogo size="md" showWordmark />
            </a>
            <p className="mt-3 text-xs font-medium tracking-[0.18em] text-[#C6A15B] uppercase">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm"
            >
              <a
                href="#account-deletion-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('deletion-policy');
                }}
                className={`transition-colors duration-200 ${
                  activeRoute === 'deletion-policy'
                    ? 'font-medium text-[#E5CD94]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Account Deletion Policy
              </a>
              <a
                href="#privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('privacy-policy');
                }}
                className={`transition-colors duration-200 ${
                  activeRoute === 'privacy-policy'
                    ? 'font-medium text-[#E5CD94]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Privacy Policy (Placeholder)
              </a>
              <a
                href="#terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('terms-conditions');
                }}
                className={`transition-colors duration-200 ${
                  activeRoute === 'terms-conditions'
                    ? 'font-medium text-[#E5CD94]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Terms &amp; Conditions (Placeholder)
              </a>
            </nav>

            <a
              href={BRAND_CONFIG.supportMailto}
              className="inline-flex items-center gap-2 border border-white/15 bg-[#1A1A1A] px-4 py-2 text-xs font-medium text-[#E5CD94] transition-colors duration-200 hover:border-[#C6A15B] hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
              <span>{BRAND_CONFIG.supportEmail}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>{BRAND_CONFIG.copyright}</p>
          <p>Official Policy Portal for Customer &amp; Seller Applications</p>
        </div>
      </div>
    </footer>
  );
}
