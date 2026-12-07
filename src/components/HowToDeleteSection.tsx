import { useState } from 'react';
import { Smartphone, Store, AlertCircle, Info } from 'lucide-react';
import { BRAND_CONFIG, DELETION_STEPS_CONTENT } from '../data/policyContent';

export function HowToDeleteSection() {
  const [customerImgError, setCustomerImgError] = useState(false);
  const [sellerImgError, setSellerImgError] = useState(false);

  return (
    <section
      id="how-to-delete"
      aria-labelledby="how-to-delete-heading"
      className="bg-[#F8F5EF] py-16 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8D6E33] uppercase">
            01. Step-by-Step Procedure
          </p>
          <h2
            id="how-to-delete-heading"
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111111] sm:text-4xl lg:text-5xl"
          >
            {DELETION_STEPS_CONTENT.sectionTitle}
          </h2>
          <div
            aria-hidden="true"
            className="mt-5 h-px w-20 bg-[#C6A15B]"
          />
          <p className="mt-5 text-base leading-relaxed text-[#1A1A1A]/80">
            {DELETION_STEPS_CONTENT.sectionSubtitle}
          </p>
        </div>

        {/* Two Elegant Side-by-Side Cards: Customer & Seller */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Customer Account Card */}
          <article className="flex flex-col overflow-hidden border border-[#111111]/12 bg-[#FFFFFF] shadow-[0_8px_30px_rgba(17,17,17,0.04)] transition-colors duration-200 hover:border-[#C6A15B]">
            <div className="relative h-60 w-full overflow-hidden bg-[#1A1A1A]">
              {!customerImgError ? (
                <img
                  src={BRAND_CONFIG.visuals.customerBoutique}
                  alt="Luxury modest fashion boutique interior showcasing black silk abayas illuminated by warm gold light"
                  referrerPolicy="no-referrer"
                  onError={() => setCustomerImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1A1A1A]">
                  <Smartphone className="h-12 w-12 text-[#C6A15B]" aria-hidden="true" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-[#C6A15B]/60 bg-[#111111] text-[#E5CD94]">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium tracking-[0.16em] text-[#E5CD94] uppercase">
                    {DELETION_STEPS_CONTENT.customer.appName}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#111111] sm:text-3xl">
                  {DELETION_STEPS_CONTENT.customer.title}
                </h3>

                <ol className="mt-6 divide-y divide-[#111111]/10">
                  {DELETION_STEPS_CONTENT.customer.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#C6A15B]/70 bg-[#111111] text-xs font-semibold text-[#E5CD94] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="pt-0.5 text-sm leading-relaxed font-medium text-[#1A1A1A] sm:text-base">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 border border-[#111111]/10 bg-[#F8F5EF] p-4">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6E33]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#1A1A1A]/80 sm:text-sm">
                    {DELETION_STEPS_CONTENT.customer.note}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Seller Account Card */}
          <article className="flex flex-col overflow-hidden border border-[#111111]/12 bg-[#FFFFFF] shadow-[0_8px_30px_rgba(17,17,17,0.04)] transition-colors duration-200 hover:border-[#C6A15B]">
            <div className="relative h-60 w-full overflow-hidden bg-[#1A1A1A]">
              {!sellerImgError ? (
                <img
                  src={BRAND_CONFIG.visuals.sellerAtelier}
                  alt="Couture fashion atelier table with black silk textile, gold shears, and gold-embroidered trim"
                  referrerPolicy="no-referrer"
                  onError={() => setSellerImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1A1A1A]">
                  <Store className="h-12 w-12 text-[#C6A15B]" aria-hidden="true" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-[#C6A15B]/60 bg-[#111111] text-[#E5CD94]">
                    <Store className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium tracking-[0.16em] text-[#E5CD94] uppercase">
                    {DELETION_STEPS_CONTENT.seller.appName}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#111111] sm:text-3xl">
                  {DELETION_STEPS_CONTENT.seller.title}
                </h3>

                <ol className="mt-6 divide-y divide-[#111111]/10">
                  {DELETION_STEPS_CONTENT.seller.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#C6A15B]/70 bg-[#111111] text-xs font-semibold text-[#E5CD94] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="pt-0.5 text-sm leading-relaxed font-medium text-[#1A1A1A] sm:text-base">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 border border-[#C6A15B]/60 bg-[#C6A15B]/12 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6E33]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed font-medium text-[#111111] sm:text-sm">
                    {DELETION_STEPS_CONTENT.seller.note}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Important clarification notice */}
        <div className="mt-8 border border-[#111111]/15 bg-[#FFFFFF] p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#111111] text-[#E5CD94]">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-[#1A1A1A]">
              {DELETION_STEPS_CONTENT.importantClarification}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
