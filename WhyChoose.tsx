import React from 'react';
import { Heart, ShieldCheck, Smile, Sparkles } from 'lucide-react';
import { siteConfig, WhyChooseItem } from '../config/siteConfig';
import { Reveal } from './Reveal';

const renderIcon = (iconName: WhyChooseItem['iconName']) => {
  switch (iconName) {
    case 'heart':
      return <Heart className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
    case 'smile':
      return <Smile className="w-5 h-5 text-[#A7B9AE]" strokeWidth={1.5} />;
  }
};

export const WhyChoose: React.FC = () => {
  const { whyChoose } = siteConfig;

  return (
    <section
      id="why-dentess"
      className="bg-[#063C3B] text-[#F5F0E7] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[rgba(255,255,255,0.22)]">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#A9B8B1] mb-3">
                WHY CHOOSE DENTESS
              </p>
              <h2 className="font-serif type-section font-normal text-[#F5F0E7] headline-balance">
                {whyChoose.heading}
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#A9B8B1] max-w-[40ch]">
              {whyChoose.description}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 lg:gap-x-0 lg:divide-x divide-[rgba(255,255,255,0.22)] pt-10 lg:pt-12">
          {whyChoose.items.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.06}>
              <div
                className={`py-6 sm:py-4 lg:py-2 ${
                  idx === 0
                    ? 'lg:pr-8'
                    : idx === whyChoose.items.length - 1
                    ? 'lg:pl-8'
                    : 'lg:px-8'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-[28px] italic text-[#A7B9AE] tabular-nums leading-none">
                    {item.number}
                  </span>
                  <span className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.22)] bg-[#032D2D]/50 flex items-center justify-center">
                    {renderIcon(item.iconName)}
                  </span>
                </div>

                <h3 className="font-serif text-[23px] font-medium text-[#F5F0E7] mb-2.5">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#A9B8B1]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
