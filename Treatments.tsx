import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, TreatmentItem } from '../config/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface TreatmentsProps {
  onSelectTreatment: (treatment: TreatmentItem) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({ onSelectTreatment }) => {
  const { treatmentsSection } = siteConfig;

  return (
    <section
      id="treatments"
      className="bg-[#F5F0E7] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance mb-4">
              {treatmentsSection.headingLead}{' '}
              <span className="italic">{treatmentsSection.headingItalic}</span>{' '}
              {treatmentsSection.headingTail}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#202927]/78 max-w-[54ch]">
              {treatmentsSection.description}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatmentsSection.items.map((treatment, index) => (
            <Reveal key={treatment.id} delay={index * 0.06}>
              <button
                type="button"
                onClick={() => onSelectTreatment(treatment)}
                className="group w-full h-full text-left flex flex-col rounded-[20px] bg-[#EAE3D8] border border-[#063C3B]/12 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(6,60,59,0.09)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#063C3B]/8">
                  <SafeImage
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fallbackLabel={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif type-card-title font-semibold text-[#063C3B] mb-2">
                      {treatment.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#202927]/78">
                      {treatment.shortDescription}
                    </p>
                  </div>

                  <div className="pt-6 flex items-center justify-between">
                    <span className="text-[12.5px] font-medium tracking-[0.06em] uppercase text-[#063C3B]/70 group-hover:text-[#063C3B] transition-colors">
                      Explore Care
                    </span>

                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#063C3B] text-[#F5F0E7] flex items-center justify-center transition-all duration-200 group-hover:bg-[#032D2D]"
                    >
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
