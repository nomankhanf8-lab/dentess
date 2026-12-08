import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, TeamMemberItem } from '../config/siteConfig';
import { Reveal } from './Reveal';

const TeamPortraitPlate: React.FC<{ member: TeamMemberItem; index: number }> = ({
  member,
  index,
}) => {
  const palettes = [
    { bg: '#063C3B', accent: '#A7B9AE' },
    { bg: '#164D4A', accent: '#EAE3D8' },
    { bg: '#032D2D', accent: '#A7B9AE' },
  ];
  const palette = palettes[index % palettes.length];

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: palette.bg }}
    >
      {/* Subtle architectural portrait framing */}
      <svg
        viewBox="0 0 320 240"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-55"
        aria-hidden="true"
      >
        <path
          d="M80 240 C80 164, 240 164, 240 240"
          stroke={palette.accent}
          strokeWidth="1.25"
          opacity="0.45"
        />
        <circle
          cx="160"
          cy="102"
          r="56"
          stroke="rgba(245,240,231,0.22)"
          strokeWidth="1"
        />
        <circle
          cx="160"
          cy="102"
          r="76"
          stroke="rgba(167,185,174,0.14)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full border border-[rgba(255,255,255,0.28)] bg-[#032D2D]/50 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105">
          <span className="font-serif text-[28px] tracking-[0.12em] text-[#F5F0E7]">
            {member.initials}
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#A9B8B1]">
          Editable Practitioner Portrait
        </span>
      </div>
    </div>
  );
};

export const TeamSection: React.FC = () => {
  const { teamSection } = siteConfig;

  return (
    <section
      id="team"
      className="bg-[#EAE3D8] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#063C3B]/70 mb-3">
                OUR DENTAL TEAM
              </p>
              <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance">
                {teamSection.heading}
              </h2>
            </div>

            <div className="max-w-[44ch]">
              <p className="text-[16px] leading-[1.65] text-[#202927]/80">
                {teamSection.description}
              </p>
              <p className="mt-2 text-[12.5px] text-[#063C3B]/65">
                {teamSection.demoNotice}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamSection.members.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.07}>
              <article className="group h-full flex flex-col rounded-[20px] bg-[#F5F0E7] border border-[#063C3B]/12 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(6,60,59,0.08)]">
                <TeamPortraitPlate member={member} index={idx} />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] text-[#063C3B]/65 mb-2">
                      {member.focusNote}
                    </p>
                    <h3 className="font-serif text-[24px] font-semibold text-[#063C3B] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-[14px] font-medium text-[#164D4A] mt-0.5 mb-3">
                      {member.designation}
                    </p>
                    <p className="text-[14.5px] leading-[1.6] text-[#202927]/78">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#063C3B]/10 flex items-center justify-between text-[13px] text-[#063C3B]">
                    <span className="text-[#202927]/60">Connect</span>
                    <div className="flex items-center gap-4">
                      {member.socials.linkedin && (
                        <a
                          href={member.socials.linkedin}
                          className="inline-flex items-center gap-1 hover:text-[#164D4A] transition-colors"
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.socials.instagram && (
                        <a
                          href={member.socials.instagram}
                          className="inline-flex items-center gap-1 hover:text-[#164D4A] transition-colors"
                        >
                          <span>Instagram</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
