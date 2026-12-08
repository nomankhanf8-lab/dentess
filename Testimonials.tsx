import React from 'react';
import { Quote } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

export const Testimonials: React.FC = () => {
  const { testimonialsSection } = siteConfig;

  return (
    <section
      id="testimonials"
      className="bg-[#F5F0E7] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#063C3B]/70 mb-3">
              PATIENT EXPERIENCES
            </p>
            <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance">
              {testimonialsSection.heading}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsSection.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07}>
              <article className="h-full flex flex-col justify-between rounded-[20px] bg-[#EAE3D8] border border-[#063C3B]/12 p-7 sm:p-8">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#063C3B] text-[#F5F0E7] flex items-center justify-center mb-6">
                    <Quote className="w-4 h-4" strokeWidth={1.6} />
                  </div>

                  <blockquote className="font-serif text-[23px] sm:text-[25px] leading-[1.35] text-[#063C3B]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer className="pt-6 mt-8 border-t border-[#063C3B]/12">
                  <div className="text-[15px] font-medium text-[#202927]">
                    {item.patientName}
                  </div>
                  <div className="text-[12.5px] text-[#063C3B]/70 mt-1">
                    {item.treatmentCategory}
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
