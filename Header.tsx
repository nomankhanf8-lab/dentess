import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onBookVisit: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookVisit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'top-2.5 sm:top-3 px-3 sm:px-6' : 'top-6 sm:top-7 lg:top-8 px-6 sm:px-8 lg:px-11'
      }`}
    >
      <div className="max-w-[1380px] mx-auto">
        <div
          className={`flex items-center justify-between gap-4 lg:gap-8 rounded-[18px] border border-[rgba(255,255,255,0.22)] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#032D2D]/95 backdrop-blur-md shadow-[0_14px_34px_rgba(3,45,45,0.28)]'
              : 'bg-[#032D2D]/78 backdrop-blur-md'
          }`}
        >
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]/60 rounded-sm py-0.5 shrink-0"
            aria-label="DENTESS Dental Studio Home"
          >
            <BrandLogo tone="light" />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] font-normal text-[#F5F0E7]/85"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FFFFFF] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#F5F0E7] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#FFFFFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookVisit}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#F5F0E7] text-[#063C3B] hover:bg-[#FFFFFF] px-5 py-2.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
            >
              <span>Book a Visit</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(255,255,255,0.22)] text-[#F5F0E7] hover:bg-[#164D4A] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Animated Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2 rounded-[20px] bg-[#032D2D]/96 backdrop-blur-md border border-[rgba(255,255,255,0.22)] p-5 shadow-2xl"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[rgba(255,255,255,0.12)]">
                {siteConfig.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="py-3 text-[15px] text-[#F5F0E7]/90 hover:text-[#FFFFFF] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </nav>

              <div className="pt-4 mt-2 border-t border-[rgba(255,255,255,0.16)]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookVisit();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F0E7] text-[#063C3B] hover:bg-[#FFFFFF] px-5 py-3 text-[14px] font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
