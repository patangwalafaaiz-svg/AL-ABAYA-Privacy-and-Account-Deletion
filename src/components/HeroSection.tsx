import { useState } from 'react';
import { ArrowDownRight, Lock, ShieldCheck, FileLock2 } from 'lucide-react';
import { BRAND_CONFIG, HERO_CONTENT } from '../data/policyContent';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="account-deletion-policy"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#111111] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.26em] text-[#C6A15B] uppercase">
                {HERO_CONTENT.brandLabel}
              </p>

              <h1
                id="hero-heading"
                className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-[0.04em] text-balance text-white sm:text-5xl lg:text-6xl"
              >
                {HERO_CONTENT.heading}
              </h1>

              {/* Thin gold decorative line */}
              <div
                aria-hidden="true"
                className="mt-6 h-px w-28 bg-gradient-to-r from-[#C6A15B] via-[#E5CD94] to-transparent"
              />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {HERO_CONTENT.supportingText}
              </p>

              {/* Quick chapter navigation */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#how-to-delete"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CD94]"
                >
                  <span>Deletion Steps</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#data-retention"
                  className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border border-white/20 bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                >
                  What Data May Be Retained?
                </a>
              </div>
            </div>

            {/* Security & privacy highlights */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {HERO_CONTENT.highlights.map((item, idx) => {
                const Icon =
                  idx === 0 ? Lock : idx === 1 ? ShieldCheck : FileLock2;
                return (
                  <div key={item.title} className="space-y-2">
                    <div className="flex items-center gap-2 text-[#E5CD94]">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <h2 className="font-sans text-sm font-semibold tracking-wide text-white">
                        {item.title}
                      </h2>
                    </div>
                    <p className="text-xs leading-relaxed text-white/70">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right luxury abaya fashion showcase column */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden border border-[#C6A15B]/35 bg-[#1A1A1A] lg:min-h-[540px]">
              {!imageError ? (
                <img
                  src={BRAND_CONFIG.visuals.hero}
                  alt="Editorial silhouette of a luxury matte black silk abaya with delicate champagne gold embroidery"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1A1A1A] via-[#111111] to-[#231d13]"
                >
                  <ShieldCheck className="h-20 w-20 text-[#C6A15B]/50" />
                </div>
              )}

              {/* Subtle decorative gold curves inspired by the logo silhouette */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-55"
                preserveAspectRatio="none"
              >
                <path
                  d="M32 490C115 390 120 265 215 170C275 110 335 72 382 40"
                  stroke="url(#heroGoldCurve)"
                  strokeWidth="1.25"
                />
                <path
                  d="M72 505C165 405 182 288 268 205C315 160 355 130 390 105"
                  stroke="url(#heroGoldCurveLight)"
                  strokeWidth="0.9"
                />
                <defs>
                  <linearGradient
                    id="heroGoldCurve"
                    x1="32"
                    y1="490"
                    x2="382"
                    y2="40"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C6A15B" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#E5CD94" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#C6A15B" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient
                    id="heroGoldCurveLight"
                    x1="72"
                    y1="505"
                    x2="390"
                    y2="105"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#E5CD94" stopOpacity="0" />
                    <stop offset="0.55" stopColor="#C6A15B" stopOpacity="0.65" />
                    <stop offset="1" stopColor="#E5CD94" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Measured scrim for crisp WCAG AA contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent"
              />

              <div className="relative z-20 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-[#E5CD94] uppercase">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Privacy &amp; Trust</span>
                </div>
                <p className="font-display mt-2 text-2xl font-medium text-white">
                  Customer &amp; Seller Data Governance
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  Transparent steps for requesting account deletion across the
                  AL ABAYA Customer and Seller apps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
