import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TreatmentItem } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

interface TreatmentModalProps {
  treatment: TreatmentItem | null;
  onClose: () => void;
  onBookTreatment: (treatmentTitle: string) => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({
  treatment,
  onClose,
  onBookTreatment,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (treatment) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [treatment, onClose]);

  return (
    <AnimatePresence>
      {treatment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#032D2D]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[24px] bg-[#F5F0E7] text-[#202927] border border-[#063C3B]/15 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="relative aspect-[16/9] w-full bg-[#063C3B]">
              <SafeImage
                src={treatment.image}
                alt={treatment.imageAlt}
                fallbackLabel={treatment.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close treatment details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#032D2D]/80 text-[#F5F0E7] hover:bg-[#032D2D] border border-[rgba(255,255,255,0.22)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="text-[12px] text-[#063C3B]/70 mb-1.5">
                {treatment.visitSummary} · {treatment.designedFor}
              </div>

              <h3
                id="treatment-modal-title"
                className="font-serif text-[34px] text-[#063C3B] leading-tight mb-4"
              >
                {treatment.title}
              </h3>

              <p className="text-[15.5px] leading-[1.68] text-[#202927]/85 mb-6">
                {treatment.fullDescription}
              </p>

              <div className="rounded-[16px] bg-[#EAE3D8] border border-[#063C3B]/12 p-5 mb-7">
                <div className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#063C3B]/75 mb-3">
                  What to Expect
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {treatment.focusAreas.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#202927]/85"
                    >
                      <Check
                        className="w-4 h-4 text-[#063C3B] shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onBookTreatment(treatment.title)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#063C3B] text-[#F5F0E7] hover:bg-[#032D2D] px-6 py-3 text-[14px] font-medium transition-colors cursor-pointer group"
                >
                  <span>Book {treatment.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-[14px] text-[#063C3B]/75 hover:text-[#063C3B] transition-colors cursor-pointer px-3 py-2"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
