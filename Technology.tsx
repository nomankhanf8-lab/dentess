import React from 'react';
import { Monitor, Scan, Sparkles } from 'lucide-react';
import { siteConfig, TechnologyItem } from '../config/siteConfig';
import { Reveal } from './Reveal';

const TechnologyVisual: React.FC<{ variant: TechnologyItem['variant'] }> = ({
  variant,
}) => {
  if (variant === 'planning') {
    return (
      <div className="relative w-full aspect-[4/3] bg-[#063C3B] overflow-hidden flex items-center justify-center p-6">
        <svg
          viewBox="0 0 360 270"
          fill="none"
          className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Subtle Architectural Grid */}
          <rect
            x="24"
            y="24"
            width="312"
            height="222"
            rx="14"
            stroke="rgba(245,240,231,0.2)"
            strokeWidth="1"
          />
          <line
            x1="180"
            y1="24"
            x2="180"
            y2="246"
            stroke="rgba(167,185,174,0.22)"
            strokeDasharray="4 4"
          />
          <line
            x1="24"
            y1="135"
            x2="336"
            y2="135"
            stroke="rgba(167,185,174,0.22)"
            strokeDasharray="4 4"
          />
          {/* Golden Proportion Smile Curve & Arch Contour */}
          <path
            d="M72 126 C112 182, 248 182, 288 126"
            stroke="#F5F0E7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M88 118 C126 154, 234 154, 272 118"
            stroke="#A7B9AE"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Subtle Tooth Proportion Guides */}
          <rect x="132" y="108" width="20" height="32" rx="6" stroke="#F5F0E7" strokeWidth="1.2" opacity="0.85" />
          <rect x="156" y="104" width="22" height="38" rx="6" stroke="#F5F0E7" strokeWidth="1.4" />
          <rect x="182" y="104" width="22" height="38" rx="6" stroke="#F5F0E7" strokeWidth="1.4" />
          <rect x="208" y="108" width="20" height="32" rx="6" stroke="#F5F0E7" strokeWidth="1.2" opacity="0.85" />
          {/* Precision Measurement Callipers */}
          <circle cx="180" cy="135" r="78" stroke="rgba(245,240,231,0.14)" strokeWidth="1" />
          <circle cx="156" cy="104" r="3" fill="#A7B9AE" />
          <circle cx="204" cy="104" r="3" fill="#A7B9AE" />
          <text
            x="40"
            y="50"
            fill="#A9B8B1"
            fontSize="10"
            letterSpacing="2.4"
            fontFamily="DM Sans, sans-serif"
          >
            SYMMETRY · PROPORTION
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'diagnostics') {
    return (
      <div className="relative w-full aspect-[4/3] bg-[#032D2D] overflow-hidden flex items-center justify-center p-6">
        <svg
          viewBox="0 0 360 270"
          fill="none"
          className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Concentric Diagnostic Waveforms */}
          <circle cx="180" cy="135" r="92" stroke="rgba(167,185,174,0.18)" strokeWidth="1" />
          <circle cx="180" cy="135" r="66" stroke="rgba(245,240,231,0.24)" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="180" cy="135" r="40" stroke="#A7B9AE" strokeWidth="1.25" />
          {/* Isometric Arch Plane */}
          <ellipse
            cx="180"
            cy="142"
            rx="78"
            ry="32"
            stroke="#F5F0E7"
            strokeWidth="1.5"
            opacity="0.9"
          />
          <path
            d="M118 136 C140 112, 220 112, 242 136"
            stroke="#A7B9AE"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Crosshair Nodes */}
          <line x1="180" y1="30" x2="180" y2="240" stroke="rgba(245,240,231,0.14)" strokeWidth="1" />
          <line x1="60" y1="135" x2="300" y2="135" stroke="rgba(245,240,231,0.14)" strokeWidth="1" />
          <circle cx="180" cy="110" r="3.5" fill="#F5F0E7" />
          <circle cx="136" cy="132" r="3" fill="#A7B9AE" />
          <circle cx="224" cy="132" r="3" fill="#A7B9AE" />
          <text
            x="40"
            y="50"
            fill="#A9B8B1"
            fontSize="10"
            letterSpacing="2.4"
            fontFamily="DM Sans, sans-serif"
          >
            DIGITAL IMAGING · CLARITY
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] bg-[#164D4A] overflow-hidden flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 270"
        fill="none"
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {/* Architectural Window & Calm Light Rays */}
        <rect
          x="40"
          y="34"
          width="116"
          height="196"
          rx="58"
          stroke="rgba(245,240,231,0.3)"
          strokeWidth="1.25"
        />
        <line x1="98" y1="34" x2="98" y2="230" stroke="rgba(245,240,231,0.16)" strokeWidth="1" />
        <line x1="40" y1="132" x2="156" y2="132" stroke="rgba(245,240,231,0.16)" strokeWidth="1" />
        {/* Soft Architectural Lounge / Treatment Silhouette */}
        <path
          d="M174 182 C196 150, 232 146, 268 156 L304 168"
          stroke="#F5F0E7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M174 198 L308 198"
          stroke="#A7B9AE"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="258" cy="88" r="34" stroke="rgba(245,240,231,0.22)" strokeWidth="1" />
        <circle cx="258" cy="88" r="14" stroke="#A7B9AE" strokeWidth="1.25" />
        <text
          x="184"
          y="50"
          fill="#F5F0E7"
          opacity="0.72"
          fontSize="10"
          letterSpacing="2.4"
          fontFamily="DM Sans, sans-serif"
        >
          QUIET SUITE · DAYLIGHT
        </text>
      </svg>
    </div>
  );
};

const renderTechIcon = (variant: TechnologyItem['variant']) => {
  switch (variant) {
    case 'planning':
      return <Monitor className="w-4 h-4 text-[#063C3B]" strokeWidth={1.6} />;
    case 'diagnostics':
      return <Scan className="w-4 h-4 text-[#063C3B]" strokeWidth={1.6} />;
    case 'comfort':
      return <Sparkles className="w-4 h-4 text-[#063C3B]" strokeWidth={1.6} />;
  }
};

export const Technology: React.FC = () => {
  const { technologySection } = siteConfig;

  return (
    <section
      id="technology"
      className="bg-[#F5F0E7] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#063C3B]/70 mb-3">
                {technologySection.kicker}
              </p>
              <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance">
                {technologySection.heading}
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#202927]/78 max-w-[42ch]">
              {technologySection.description}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technologySection.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07}>
              <article className="group h-full flex flex-col rounded-[20px] bg-[#EAE3D8] border border-[#063C3B]/12 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(6,60,59,0.08)]">
                <TechnologyVisual variant={item.variant} />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="w-8 h-8 rounded-full bg-[#F5F0E7] border border-[#063C3B]/12 flex items-center justify-center shrink-0">
                        {renderTechIcon(item.variant)}
                      </span>
                      <h3 className="font-serif type-card-title font-semibold text-[#063C3B]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[15px] leading-[1.6] text-[#202927]/80">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#063C3B]/10 text-[13px] text-[#063C3B]/70">
                    {item.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
