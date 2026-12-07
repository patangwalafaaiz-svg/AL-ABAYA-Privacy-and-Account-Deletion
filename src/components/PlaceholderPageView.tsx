import { ArrowLeft, FileText, Shield, Mail } from 'lucide-react';
import { BRAND_CONFIG, PLACEHOLDER_PAGES, type PageRoute } from '../data/policyContent';

interface PlaceholderPageViewProps {
  route: Exclude<PageRoute, 'deletion-policy'>;
  onNavigateToPolicy: () => void;
}

export function PlaceholderPageView({
  route,
  onNavigateToPolicy,
}: PlaceholderPageViewProps) {
  const isHome = route === 'home';
  const content =
    route === 'home'
      ? PLACEHOLDER_PAGES.home
      : route === 'privacy-policy'
        ? PLACEHOLDER_PAGES.privacy
        : PLACEHOLDER_PAGES.terms;

  return (
    <section
      aria-labelledby="placeholder-page-heading"
      className="min-h-[70vh] bg-[#111111] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border border-white/10 bg-[#1A1A1A] p-8 sm:p-12">
          <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#C6A15B] uppercase">
            {isHome ? (
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{content.eyebrow}</span>
          </div>

          <h1
            id="placeholder-page-heading"
            className="font-display mt-4 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl"
          >
            {content.title}
          </h1>

          <div
            aria-hidden="true"
            className="mt-5 h-px w-20 bg-[#C6A15B]"
          />

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            {content.description}
          </p>

          {isHome && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PLACEHOLDER_PAGES.home.cards.map((card) => (
                <div
                  key={card.title}
                  className="border border-white/10 bg-[#111111] p-6"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#E5CD94]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-8">
            <button
              type="button"
              onClick={onNavigateToPolicy}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CD94]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View Account Deletion Policy</span>
            </button>

            <a
              href={BRAND_CONFIG.supportMailto}
              className="inline-flex min-h-11 items-center gap-2 border border-white/20 bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
            >
              <Mail className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Contact Support</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
