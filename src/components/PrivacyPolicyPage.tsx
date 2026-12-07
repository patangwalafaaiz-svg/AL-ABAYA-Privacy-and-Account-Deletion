import { useState } from 'react';
import {
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/policyContent';
import {
  PRIVACY_POLICY_HERO,
  PRIVACY_POLICY_SECTIONS,
} from '../data/privacyPolicyContent';

interface PrivacyPolicyPageProps {
  onNavigateToDeletionPolicy: () => void;
}

export function PrivacyPolicyPage({
  onNavigateToDeletionPolicy,
}: PrivacyPolicyPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#111111] text-white">
      {/* Dark Luxury Editorial Masthead */}
      <section
        aria-labelledby="privacy-policy-heading"
        className="border-b border-white/10 bg-[#111111] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">
              {PRIVACY_POLICY_HERO.brandLabel}
            </p>
            <h1
              id="privacy-policy-heading"
              className="font-display mt-4 text-4xl font-semibold tracking-[0.03em] text-balance text-white sm:text-5xl lg:text-6xl"
            >
              {PRIVACY_POLICY_HERO.title}
            </h1>
            <div
              aria-hidden="true"
              className="mt-6 h-px w-28 bg-gradient-to-r from-[#C6A15B] via-[#E5CD94] to-transparent"
            />
            <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
              {PRIVACY_POLICY_HERO.subtitle}
            </p>
            <p className="mt-5 text-xs font-medium tracking-[0.12em] text-[#E5CD94]/90 uppercase">
              {PRIVACY_POLICY_HERO.scopeNote}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#account-deletion"
                className="inline-flex min-h-11 items-center gap-2 bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CD94]"
              >
                <span>Account Deletion Summary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToDeletionPolicy();
                }}
                className="inline-flex min-h-11 items-center gap-2 border border-white/20 bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
              >
                <span>View Full Account Deletion Policy</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Editorial Reading Canvas */}
      <section className="bg-[#F8F5EF] py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Section Index Sidebar */}
            <aside
              aria-label="Privacy Policy table of contents"
              className="lg:col-span-4"
            >
              <div className="border border-[#111111]/12 bg-[#FFFFFF] p-6 lg:sticky lg:top-24">
                <div className="flex items-center gap-2.5 border-b border-[#111111]/10 pb-4">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#8D6E33]"
                    aria-hidden="true"
                  />
                  <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#111111] uppercase">
                    Policy Contents
                  </h2>
                </div>

                <nav className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {PRIVACY_POLICY_SECTIONS.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-3 py-1.5 text-sm text-[#1A1A1A]/75 transition-colors duration-150 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                    >
                      <span className="text-xs font-semibold text-[#8D6E33] tabular-nums">
                        {section.number}.
                      </span>
                      <span className="group-hover:underline group-hover:decoration-[#C6A15B] group-hover:underline-offset-4">
                        {section.title}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Right Long-Form Policy Prose */}
            <div className="lg:col-span-8">
              <div className="border border-[#111111]/12 bg-[#FFFFFF] p-6 sm:p-10 lg:p-12">
                <div className="divide-y divide-[#111111]/12">
                  {PRIVACY_POLICY_SECTIONS.map((section) => (
                    <article
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`heading-${section.id}`}
                      className="scroll-mt-24 py-8 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold tracking-[0.14em] text-[#8D6E33] tabular-nums">
                          {section.number}.
                        </span>
                        <h2
                          id={`heading-${section.id}`}
                          className="font-display text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl"
                        >
                          {section.title}
                        </h2>
                      </div>

                      <div className="mt-4 max-w-3xl space-y-4">
                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-sm leading-relaxed text-[#1A1A1A]/85 sm:text-base"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="mt-5 max-w-3xl space-y-2.5 border-t border-[#111111]/10 pt-4">
                          {section.bullets.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#1A1A1A]/85 sm:text-base"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C6A15B]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.confirmationNote && (
                        <div className="mt-5 max-w-3xl border border-[#C6A15B]/55 bg-[#F8F5EF] p-4">
                          <div className="flex items-start gap-3">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6E33]"
                              aria-hidden="true"
                            />
                            <p className="text-xs leading-relaxed text-[#1A1A1A] sm:text-sm">
                              <span className="font-semibold text-[#111111]">
                                Requires Confirmation:{' '}
                              </span>
                              {section.confirmationNote}
                            </p>
                          </div>
                        </div>
                      )}

                      {section.showAccountDeletionLink && (
                        <div className="mt-6 max-w-3xl border border-[#111111]/15 bg-[#111111] p-6 text-white">
                          <p className="text-xs font-semibold tracking-[0.14em] text-[#E5CD94] uppercase">
                            Dedicated Deletion Procedure
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-white/80">
                            Review complete step-by-step instructions for Customers
                            and Sellers, status stages, and retained record details on
                            our dedicated Account Deletion Policy page.
                          </p>
                          <a
                            href="/"
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigateToDeletionPolicy();
                            }}
                            className="mt-4 inline-flex min-h-11 items-center gap-2 bg-[#C6A15B] px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CD94]"
                          >
                            <span>Read Account Deletion Policy</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      )}

                      {section.showContactCard && (
                        <div className="mt-6 max-w-3xl border border-[#C6A15B]/45 bg-[#111111] p-6 text-white sm:p-8">
                          <p className="text-xs font-semibold tracking-[0.16em] text-[#C6A15B] uppercase">
                            Official Support Channel
                          </p>
                          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C6A15B]/50 bg-[#1A1A1A] text-[#E5CD94]">
                                <Mail className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div>
                                <p className="text-xs text-white/60">
                                  Support Email
                                </p>
                                <a
                                  href={BRAND_CONFIG.supportMailto}
                                  className="text-sm font-semibold text-[#E5CD94] transition-colors duration-200 hover:text-white sm:text-base"
                                >
                                  {BRAND_CONFIG.supportEmail}
                                </a>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 border border-white/20 bg-[#1A1A1A] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#E5CD94]"
                              >
                                {copied ? (
                                  <>
                                    <Check
                                      className="h-3.5 w-3.5 text-[#E5CD94]"
                                      aria-hidden="true"
                                    />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Copy Email</span>
                                  </>
                                )}
                              </button>
                              <a
                                href={BRAND_CONFIG.supportMailto}
                                className="inline-flex min-h-10 items-center gap-2 bg-[#C6A15B] px-5 py-2 text-xs font-semibold tracking-wider text-[#111111] uppercase transition-colors duration-200 hover:bg-[#E5CD94]"
                              >
                                <span>Contact Support</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
