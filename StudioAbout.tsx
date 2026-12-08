import React from 'react';
import { ArrowRight, Calendar, DoorOpen, ScanLine, Users } from 'lucide-react';
import { siteConfig, StudioFeatureItem, JourneyMetricItem } from '../config/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface StudioAboutProps {
  onPlanVisit: () => void;
}

const ToothOutlineIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7.5 3.5C5.2 3.5 3.8 5.4 4.1 8.1c.3 2.5 1.1 4.2 1.7 6.9.5 2.3.8 5.5 2.4 5.5 1.2 0 1.6-2.4 2.3-4.2.4-1 1-1.3 1.5-1.3s1.1.3 1.5 1.3c.7 1.8 1.1 4.2 2.3 4.2 1.6 0 1.9-3.2 2.4-5.5.6-2.7 1.4-4.4 1.7-6.9.3-2.7-1.1-4.6-3.4-4.6-1.4 0-2.5.6-3.5 1.1-.6.3-1.4.3-2 0-1-.5-2.1-1.1-3.5-1.1Z" />
  </svg>
);

const renderStudioIcon = (icon: StudioFeatureItem['icon']) => {
  switch (icon) {
    case 'planning':
      return <ScanLine className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
    case 'team':
      return <Users className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
    case 'rooms':
      return <DoorOpen className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
  }
};

const renderJourneyIcon = (icon: JourneyMetricItem['icon']) => {
  switch (icon) {
    case 'tooth':
      return <ToothOutlineIcon className="w-5 h-5 text-[#F5F0E7]" />;
    case 'calendar':
      return <Calendar className="w-5 h-5 text-[#F5F0E7]" strokeWidth={1.5} />;
    case 'users':
      return <Users className="w-5 h-5 text-[#F5F0E7]" strokeWidth={1.5} />;
  }
};

export const StudioAbout: React.FC<StudioAboutProps> = ({ onPlanVisit }) => {
  const { studioSection } = siteConfig;

  return (
    <section
      id="studio"
      className="bg-[#F5F0E7] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto space-y-5">
        {/* Third Composition: Clinic Interior with Translucent Dark Teal Left Panel */}
        <Reveal>
          <div className="relative rounded-[22px] overflow-hidden border border-[#063C3B]/15 min-h-[500px] lg:min-h-[560px] flex items-stretch">
            {/* Wide Reception Photograph */}
            <SafeImage
              src={studioSection.image}
              alt={studioSection.imageAlt}
              fallbackLabel="DENTESS Dental Studio Interior"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Measured gradient scrim ensuring clear legibility on the left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#032D2D]/82 via-[#032D2D]/35 to-transparent"
            />

            {/* Left Translucent Dark Teal Info Panel */}
            <div className="relative z-10 w-full lg:w-[480px] xl:w-[510px] p-5 sm:p-8 lg:p-10 flex items-center">
              <div className="w-full rounded-[20px] bg-[#032D2D]/86 backdrop-blur-md border border-[rgba(255,255,255,0.22)] p-7 sm:p-9 text-[#F5F0E7]">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A9B8B1] mb-3">
                  DENTESS DENTAL STUDIO
                </p>

                <h2 className="font-serif type-section font-normal text-[#F5F0E7] headline-balance mb-7">
                  {studioSection.headingLine1}
                  <br />
                  <span className="italic">{studioSection.headingLine2}</span>
                </h2>

                <div className="divide-y divide-[rgba(255,255,255,0.16)]">
                  {studioSection.features.map((feature) => (
                    <div
                      key={feature.id}
                      className="py-4 first:pt-0 last:pb-0 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.22)] bg-[#063C3B]/70 flex items-center justify-center shrink-0 mt-0.5">
                        {renderStudioIcon(feature.icon)}
                      </div>
                      <div>
                        <h3 className="font-serif text-[21px] font-medium text-[#F5F0E7] leading-snug mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.55] text-[#A9B8B1]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Patient Journey Strip */}
        <Reveal delay={0.08}>
          <div className="rounded-[20px] bg-[#063C3B] border border-[rgba(255,255,255,0.22)] px-6 sm:px-8 lg:px-10 py-6 sm:py-7">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(255,255,255,0.16)]">
                {studioSection.journeyStrip.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 ${
                      idx > 0 ? 'pt-5 sm:pt-0 sm:pl-6 lg:pl-8' : ''
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-[#164D4A] border border-[rgba(255,255,255,0.22)] flex items-center justify-center shrink-0">
                      {renderJourneyIcon(item.icon)}
                    </div>
                    <div>
                      <div className="font-serif text-[21px] font-medium text-[#F5F0E7] leading-tight tabular-nums">
                        {item.title}
                      </div>
                      <div className="text-[13.5px] text-[#A9B8B1] mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="shrink-0 pt-2 lg:pt-0">
                <button
                  type="button"
                  onClick={onPlanVisit}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F5F0E7] text-[#063C3B] hover:bg-[#FFFFFF] px-7 py-3.5 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
                >
                  <span>{studioSection.journeyStrip.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
