import React from 'react';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  tone = 'light',
  showSubtitle = false,
  className = '',
}) => {
  const primaryColor = tone === 'light' ? 'text-[#F5F0E7]' : 'text-[#063C3B]';
  const subtitleColor = tone === 'light' ? 'text-[#A9B8B1]' : 'text-[#063C3B]/70';

  if (!showSubtitle) {
    return (
      <span
        className={`font-serif text-[1.45rem] sm:text-[1.6rem] font-semibold uppercase tracking-[0.26em] leading-none whitespace-nowrap shrink-0 select-none ${primaryColor} ${className}`}
      >
        DENTESS
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <span
        className={`font-serif text-[1.55rem] sm:text-[1.75rem] font-semibold uppercase tracking-[0.28em] leading-none whitespace-nowrap ${primaryColor}`}
      >
        DENTESS
      </span>
      <span
        className={`mt-1.5 text-[9.5px] font-sans font-medium uppercase tracking-[0.34em] leading-none whitespace-nowrap ${subtitleColor}`}
      >
        DENTAL STUDIO
      </span>
    </span>
  );
};
