import { BRAND_CONFIG } from '../data/policyContent';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandLogo({ size = 'md', showWordmark = true }: BrandLogoProps) {
  const frameSize =
    size === 'sm'
      ? 'h-9 w-9 p-1'
      : size === 'lg'
        ? 'h-12 w-12 p-1.5'
        : 'h-10 w-10 p-1';

  const wordmarkSize =
    size === 'sm'
      ? 'text-lg sm:text-xl'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-xl sm:text-2xl';

  return (
    <span className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#C6A15B]/50 bg-[#FFFFFF] ${frameSize}`}
      >
        <img
          src={BRAND_CONFIG.logoSrc}
          alt={BRAND_CONFIG.logoAlt}
          className="h-full w-full object-contain"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-[0.14em] text-[#FFFFFF] ${wordmarkSize}`}
        >
          {BRAND_CONFIG.name}
        </span>
      )}
    </span>
  );
}
