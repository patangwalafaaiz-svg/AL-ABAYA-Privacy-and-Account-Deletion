import { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { SUPPORT_CONTENT } from '../data/policyContent';

export function SupportSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_CONTENT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="support"
      aria-labelledby="support-heading"
      className="border-t border-white/10 bg-[#111111] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#C6A15B]/40 bg-[#1A1A1A] p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
                05. Dedicated Assistance
              </p>
              <h2
                id="support-heading"
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl"
              >
                {SUPPORT_CONTENT.heading}
              </h2>
              <div
                aria-hidden="true"
                className="mt-5 h-px w-20 bg-[#C6A15B]"
              />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
                {SUPPORT_CONTENT.text}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                {SUPPORT_CONTENT.guidance}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <span className="text-xs font-medium tracking-[0.14em] text-white/55 uppercase">
                  Official Support Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-2 border border-white/15 bg-[#111111] px-4 py-3">
                  <a
                    href={SUPPORT_CONTENT.mailtoHref}
                    className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#E5CD94] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                    <span className="truncate">{SUPPORT_CONTENT.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy support email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-white/15 px-2.5 py-1 text-xs font-medium text-white/80 transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#E5CD94]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E5CD94]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={SUPPORT_CONTENT.mailtoHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E5CD94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CD94]"
              >
                <span>{SUPPORT_CONTENT.buttonLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
