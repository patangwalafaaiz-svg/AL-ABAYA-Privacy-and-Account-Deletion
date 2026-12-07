import {
  ShoppingBag,
  CreditCard,
  Percent,
  Wallet,
  FolderArchive,
  FileSearch,
  KeyRound,
  Database,
} from 'lucide-react';
import { DATA_RETENTION_CONTENT } from '../data/policyContent';

export function DataRetentionSection() {
  const recordIcons = [
    ShoppingBag,
    CreditCard,
    Percent,
    Wallet,
    FolderArchive,
    FileSearch,
  ];

  return (
    <section
      id="data-retention"
      aria-labelledby="data-retention-heading"
      className="bg-[#FFFFFF] py-16 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial summary + key distinction */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8D6E33] uppercase">
              03. Data Retention
            </p>
            <h2
              id="data-retention-heading"
              className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111111] sm:text-4xl lg:text-5xl"
            >
              {DATA_RETENTION_CONTENT.sectionTitle}
            </h2>
            <div
              aria-hidden="true"
              className="mt-5 h-px w-20 bg-[#C6A15B]"
            />
            <p className="mt-5 text-base leading-relaxed text-[#1A1A1A]/80">
              {DATA_RETENTION_CONTENT.intro}
            </p>

            {/* Clear two-tier editorial distinction without excessive cards */}
            <div className="mt-8 space-y-6 border-t border-[#111111]/12 pt-8">
              <div className="bg-[#111111] p-6 text-white">
                <div className="flex items-center gap-2.5 text-[#E5CD94]">
                  <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Authentication Access
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl font-semibold text-white">
                  {DATA_RETENTION_CONTENT.distinction.authTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {DATA_RETENTION_CONTENT.distinction.authDescription}
                </p>
              </div>

              <div className="border border-[#111111]/12 bg-[#F8F5EF] p-6 text-[#111111]">
                <div className="flex items-center gap-2.5 text-[#8D6E33]">
                  <Database className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Retained Business Data
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl font-semibold text-[#111111]">
                  {DATA_RETENTION_CONTENT.distinction.recordsTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/80">
                  {DATA_RETENTION_CONTENT.distinction.recordsDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Right clean editorial ledger list (no excessive cards) */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#111111]/15">
              {DATA_RETENTION_CONTENT.retainedRecords.map((record, index) => {
                const Icon = recordIcons[index] || Database;
                return (
                  <div
                    key={record.title}
                    className="flex items-start gap-5 border-b border-[#111111]/12 py-6 transition-colors duration-200 hover:bg-[#F8F5EF]/60 sm:px-4"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#C6A15B]/55 bg-[#111111] text-[#E5CD94]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-semibold text-[#111111]">
                          {record.title}
                        </h3>
                        <span className="text-xs font-semibold tracking-[0.12em] text-[#8D6E33] uppercase">
                          {record.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1A1A1A]/75">
                        {record.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-sm leading-relaxed text-[#1A1A1A]/75">
              {DATA_RETENTION_CONTENT.closingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
