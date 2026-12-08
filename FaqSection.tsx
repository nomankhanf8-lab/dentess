import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const { faqSection } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#F5F0E7] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1040px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#063C3B]/70 mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance">
              {faqSection.heading}
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-[#063C3B]/14 border-y border-[#063C3B]/14">
          {faqSection.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B] rounded-lg"
                  >
                    <span className="font-serif text-[22px] sm:text-[25px] font-medium text-[#063C3B] group-hover:text-[#164D4A] transition-colors">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#063C3B] border-[#063C3B] text-[#F5F0E7]'
                          : 'border-[#063C3B]/25 text-[#063C3B] group-hover:border-[#063C3B]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.75} />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-[15.5px] leading-[1.68] text-[#202927]/80 max-w-[70ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
