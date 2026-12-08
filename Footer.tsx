import React from 'react';
import { siteConfig, TreatmentItem } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onSelectTreatment: (treatment: TreatmentItem) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onSelectTreatment,
}) => {
  const { brand, treatmentsSection, contact, social } = siteConfig;

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#studio' },
    { label: 'Treatments', href: '#treatments' },
    { label: 'Technology', href: '#technology' },
    { label: 'Our Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#032D2D] text-[#F5F0E7] border-t border-[rgba(255,255,255,0.14)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[rgba(255,255,255,0.14)]">
          {/* Left: Brand Lockup & Description */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]/60 rounded-sm"
              aria-label="Back to top"
            >
              <BrandLogo tone="light" showSubtitle />
            </a>

            <p className="text-[14.5px] leading-[1.65] text-[#A9B8B1] max-w-[36ch]">
              {brand.footerDescription}
            </p>

            <p className="font-serif italic text-[18px] text-[#F5F0E7]/90">
              “{brand.tagline}”
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#A9B8B1] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14.5px]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-[#F5F0E7]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#A9B8B1] mb-4">
              Treatments
            </h3>
            <ul className="space-y-2.5 text-[14.5px]">
              {treatmentsSection.items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(item)}
                    className="text-[#F5F0E7]/85 hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (Editable Sample Details) */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#A9B8B1] mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#F5F0E7]/85">
              <li>{contact.phone}</li>
              <li>{contact.email}</li>
              <li className="leading-relaxed text-[#A9B8B1]">
                {contact.address}
              </li>
              <li className="text-[#A9B8B1]">{contact.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#A9B8B1]">
          <p>
            © {brand.copyrightYear} {brand.fullName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>

            <span aria-hidden="true" className="text-[rgba(255,255,255,0.22)]">
              |
            </span>

            {social.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="hover:text-[#FFFFFF] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
