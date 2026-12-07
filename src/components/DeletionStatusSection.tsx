import { Clock, RefreshCw, CheckCircle2 } from 'lucide-react';
import { REQUEST_STATUS_CONTENT } from '../data/policyContent';

export function DeletionStatusSection() {
  const statusIcons = {
    Pending: Clock,
    Processing: RefreshCw,
    Completed: CheckCircle2,
  } as const;

  return (
    <section
      id="deletion-status"
      aria-labelledby="deletion-status-heading"
      className="border-t border-[#111111]/10 bg-[#F8F5EF] py-16 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8D6E33] uppercase">
            04. Request Lifecycle
          </p>
          <h2
            id="deletion-status-heading"
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111111] sm:text-4xl lg:text-5xl"
          >
            {REQUEST_STATUS_CONTENT.sectionTitle}
          </h2>
          <div
            aria-hidden="true"
            className="mt-5 h-px w-20 bg-[#C6A15B]"
          />
          <p className="mt-5 text-base leading-relaxed text-[#1A1A1A]/80">
            {REQUEST_STATUS_CONTENT.sectionSubtitle}
          </p>
        </div>

        {/* Luxury three-step timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal gold connecting line */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-12 left-12 hidden h-px bg-[#C6A15B]/55 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {REQUEST_STATUS_CONTENT.statuses.map((item, index) => {
              const Icon = statusIcons[item.status];
              return (
                <div key={item.status} className="relative flex flex-col">
                  {/* Timeline node */}
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#C6A15B] bg-[#111111] text-[#E5CD94]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#8D6E33] uppercase tabular-nums">
                        Stage {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#111111]">
                        {item.status}
                      </h3>
                    </div>
                  </div>

                  {/* Stage content */}
                  <div className="mt-5 flex-1 border border-[#111111]/12 bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(17,17,17,0.03)]">
                    <p className="text-base font-medium leading-relaxed text-[#111111]">
                      {item.summary}
                    </p>
                    <p className="mt-3 border-t border-[#111111]/10 pt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
                      {item.note}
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
