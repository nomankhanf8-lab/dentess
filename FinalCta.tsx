import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface FinalCtaProps {
  onBookVisit: () => void;
  onContact: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({
  onBookVisit,
  onContact,
}) => {
  const { finalCta } = siteConfig;

  return (
    <section className="bg-[#F5F0E7] pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="relative rounded-[24px] bg-[#063C3B] border border-[rgba(255,255,255,0.22)] overflow-hidden px-6 sm:px-12 lg:px-16 py-16 sm:py-20 text-center">
            {/* Subtle decorative curves */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 400"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
              preserveAspectRatio="none"
            >
              <circle
                cx="140"
                cy="200"
                r="220"
                stroke="rgba(245,240,231,0.16)"
                strokeWidth="1"
              />
              <circle
                cx="1060"
                cy="200"
                r="240"
                stroke="rgba(167,185,174,0.16)"
                strokeWidth="1"
              />
              <path
                d="M120 360 C 420 260, 780 260, 1080 360"
                stroke="rgba(245,240,231,0.12)"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#A9B8B1] mb-4">
                {siteConfig.brand.fullName}
              </p>

              <h2 className="font-serif type-section font-normal text-[#F5F0E7] headline-balance mb-4">
                {finalCta.heading}
              </h2>

              <p className="text-[16px] leading-[1.65] text-[#A9B8B1] mb-8">
                {finalCta.description}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F0E7] text-[#063C3B] hover:bg-[#FFFFFF] px-7 py-3.5 text-[14.5px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
                >
                  <span>{finalCta.primaryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </button>

                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.26)] text-[#F5F0E7] hover:bg-[#164D4A] px-7 py-3.5 text-[14.5px] font-normal whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
                >
                  <span>{finalCta.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
