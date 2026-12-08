import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (type) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [type, onClose]);

  const title = type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#032D2D]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[24px] bg-[#F5F0E7] text-[#202927] border border-[#063C3B]/15 p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#063C3B]/12 mb-5">
              <div>
                <div className="text-xs font-medium uppercase tracking-[0.16em] text-[#063C3B]/65 mb-1">
                  {siteConfig.brand.fullName}
                </div>
                <h3
                  id="legal-modal-title"
                  className="font-serif text-3xl text-[#063C3B]"
                >
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="w-10 h-10 rounded-full border border-[#063C3B]/15 text-[#063C3B] hover:bg-[#063C3B] hover:text-[#F5F0E7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {type === 'privacy' ? (
              <div className="space-y-4 text-sm leading-relaxed text-[#202927]/85">
                <p>
                  <strong>1. Information You Provide:</strong> When you submit an appointment request through{' '}
                  {siteConfig.brand.fullName}, we collect your name, phone number, email address, preferred treatment, preferred date/time, and any optional message strictly to coordinate your studio inquiry.
                </p>
                <p>
                  <strong>2. Patient Confidentiality:</strong> Submitted contact information is used solely for scheduling communication. We never sell, rent, or distribute personal details to unaffiliated third parties.
                </p>
                <p>
                  <strong>3. Access &amp; Deletion:</strong> You may request access to, updates to, or removal of your inquiry details at any time by contacting{' '}
                  <span className="text-[#063C3B] font-medium">
                    {siteConfig.contact.email}
                  </span>
                  .
                </p>
                <p className="text-xs text-[#202927]/60 pt-2">
                  Template Notice: Replace with your clinic’s regional healthcare privacy policy and data controller information prior to going live.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-sm leading-relaxed text-[#202927]/85">
                <p>
                  <strong>1. Informational Purpose:</strong> Content on the{' '}
                  {siteConfig.brand.fullName} website provides general information about dental care options and studio visits and does not replace an in-person clinical examination or diagnosis.
                </p>
                <p>
                  <strong>2. Appointment Requests:</strong> Submitting the online form initiates an appointment request; specific times are confirmed directly by our studio coordinator.
                </p>
                <p>
                  <strong>3. Intellectual Property:</strong> All visual layouts, typography, brand marks, and editorial copy remain the property of {siteConfig.brand.fullName}.
                </p>
                <p className="text-xs text-[#202927]/60 pt-2">
                  Template Notice: Update these terms to reflect your local clinic entity and scheduling policies before publishing.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
