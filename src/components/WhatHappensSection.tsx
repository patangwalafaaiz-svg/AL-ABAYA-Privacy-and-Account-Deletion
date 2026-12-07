import { useState } from 'react';
import { KeyRound, UserX, ClipboardCheck, Scale } from 'lucide-react';
import { ACCOUNT_OUTCOME_CONTENT, BRAND_CONFIG } from '../data/policyContent';

export function WhatHappensSection() {
  const [fabricImgError, setFabricImgError] = useState(false);
  const icons = [KeyRound, UserX, ClipboardCheck, Scale];

  return (
    <section
      id="what-happens"
      aria-labelledby="what-happens-heading"
      className="border-y border-white/10 bg-[#1A1A1A] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
                02. Account Effects
              </p>
              <h2
                id="what-happens-heading"
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl"
              >
                {ACCOUNT_OUTCOME_CONTENT.sectionTitle}
              </h2>
              <div
                aria-hidden="true"
                className="mt-5 h-px w-20 bg-[#C6A15B]"
              />
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
                {ACCOUNT_OUTCOME_CONTENT.sectionSubtitle}
              </p>
            </div>

            {/* Luxury black-and-gold abaya fabric texture detail */}
            <div className="mt-8 overflow-hidden border border-[#C6A15B]/30 bg-[#111111]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {!fabricImgError ? (
                  <img
                    src={BRAND_CONFIG.visuals.fabricDetail}
                    alt="Close-up of black crepe silk abaya fabric with fine metallic gold embroidery"
                    referrerPolicy="no-referrer"
                    onError={() => setFabricImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#111111]">
                    <KeyRound className="h-10 w-10 text-[#C6A15B]/50" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
                />
              </div>
              <p className="border-t border-white/10 px-4 py-3 text-xs tracking-wide text-[#E5CD94]/90">
                Authentication access is closed upon completion while required governance records remain protected.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {ACCOUNT_OUTCOME_CONTENT.points.map((point, index) => {
              const Icon = icons[index] || KeyRound;
              return (
                <div
                  key={point.title}
                  className="flex flex-col justify-between border border-white/10 bg-[#111111] p-6 transition-colors duration-200 hover:border-[#C6A15B]/70 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A15B]/50 bg-[#1A1A1A] text-[#E5CD94]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-white/40 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
