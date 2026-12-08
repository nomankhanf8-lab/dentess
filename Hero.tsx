import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookVisit: () => void;
  onExploreStudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookVisit, onExploreStudio }) => {
  const { hero } = siteConfig;

  return (
    <section
      id="home"
      className="bg-[#F5F0E7] pt-3 sm:pt-4 lg:pt-5 px-3 sm:px-5 lg:px-7 pb-8"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="relative rounded-[22px] bg-[#063C3B] border border-[#063C3B]/15 overflow-hidden shadow-[0_24px_60px_rgba(3,45,45,0.14)] min-h-[580px] lg:min-h-[640px] flex flex-col lg:flex-row lg:items-center">
          {/* Subtle ambient radial depth inside deep teal hero */}
          <div
            aria-hidden="true"
            className="ambient-glow pointer-events-none absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-[#164D4A]/45 blur-3xl"
          />

          {/* Right Photographic Layer (seamlessly masked on left & top edges so zero vertical seam occurs) */}
          <div className="relative order-2 lg:order-none lg:absolute lg:top-16 lg:bottom-0 lg:right-0 lg:w-[62%] min-h-[340px] sm:min-h-[420px] lg:min-h-0 overflow-hidden">
            {/* Subtle curved architectural line accents framing the portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 700 620"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-10 opacity-45"
              preserveAspectRatio="none"
            >
              <path
                d="M110 -20 C 205 160, 140 430, 40 640"
                stroke="rgba(245,240,231,0.22)"
                strokeWidth="1"
              />
              <circle
                cx="535"
                cy="155"
                r="225"
                stroke="rgba(245,240,231,0.16)"
                strokeWidth="1"
              />
              <circle
                cx="505"
                cy="495"
                r="185"
                stroke="rgba(167,185,174,0.18)"
                strokeWidth="1"
              />
            </svg>

            <div className="w-full h-full hero-photo-mask">
              <SafeImage
                src={hero.image}
                alt={hero.imageAlt}
                loading="eager"
                fallbackLabel="DENTESS Dental Studio"
                className="w-full h-full object-cover object-[center_14%]"
              />
            </div>

            {/* Soft top fade into deep teal header band & bottom depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#063C3B] via-[#063C3B]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none lg:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#063C3B] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#032D2D]/45 to-transparent"
            />
          </div>

          {/* Left Content Column */}
          <div className="relative z-10 order-1 lg:order-none w-full lg:w-[54%] xl:w-[50%] flex flex-col justify-center px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 lg:pt-28 pb-10 lg:pb-14">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#A9B8B1] mb-4">
              {hero.kicker}
            </p>

            <h1 className="font-serif type-hero font-normal text-[#F5F0E7] headline-balance mb-6">
              {hero.headlineLine1}
              <br />
              {hero.headlineLine2}
              <br />
              <span className="italic font-normal text-[#F5F0E7]">
                {hero.headlineItalic}
              </span>
            </h1>

            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#A9B8B1] max-w-[44ch] mb-8">
              {hero.description}
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F0E7] text-[#063C3B] hover:bg-[#FFFFFF] px-6 py-3 text-[14px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>

              <button
                type="button"
                onClick={onExploreStudio}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.28)] bg-[#032D2D]/35 text-[#F5F0E7] hover:bg-[#164D4A] hover:border-[rgba(255,255,255,0.45)] px-6 py-3 text-[14px] font-normal whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
              >
                <span>{hero.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
