import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { IMPACT_STATS } from '../data/content';

interface WhoWeAreSectionProps {
  onLearnAboutUs: () => void;
}

export const WhoWeAreSection: React.FC<WhoWeAreSectionProps> = ({
  onLearnAboutUs,
}) => {
  return (
    <section
      id="who-we-are"
      className="relative w-full bg-deep-red text-white overflow-hidden -mt-[124px] sm:-mt-[158px] lg:-mt-[180px] flex flex-col justify-between"
    >
      {/* Photo background area spanning all the way up behind the PhotoStrip down to the stats bar */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center overflow-hidden pt-[164px] sm:pt-[216px] lg:pt-[260px] pb-16 sm:pb-24 lg:pb-[120px]">
        <img
          src="/assets/aistudio/image_36ecdd08.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle warm dark scrim to keep white text crisp without hiding the photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(40,4,4,0) 0%, rgba(40,4,4,0.16) 24%, rgba(40,4,4,0.28) 60%, rgba(40,4,4,0.36) 100%)',
          }}
        />

        {/* Soft atmospheric top fade blending the photo smoothly into the pale blush Hero/PhotoStrip canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[64px] sm:h-[82px] lg:h-[96px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(249,240,242,1) 0%, rgba(249,240,242,0.72) 28%, rgba(249,240,242,0.28) 62%, rgba(249,240,242,0) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col items-center justify-center text-center">
          <EyebrowChip surface="white" className="mb-7 sm:mb-9 rounded-[6px] shadow-[0_6px_18px_rgba(19,3,4,0.16)]">
            WHO WE ARE
          </EyebrowChip>

          <p className="max-w-[976px] font-sans font-medium text-[22px] sm:text-[32px] lg:text-[40px] leading-[1.4] lg:leading-[54px] tracking-[-0.01em] lg:tracking-[-0.4px] text-white mb-9 sm:mb-12">
            <strong className="font-bold">ATIRC</strong> is a centre for learning, research
            and innovation. We equip people with skills, support emerging ideas and help
            turn knowledge into practical solutions through{' '}
            <span className="text-highlight-pink">
              learning, incubation, research and consultancy.
            </span>
          </p>

          <Button
            variant="gradient"
            size="default"
            onClick={onLearnAboutUs}
            className="w-full sm:w-auto font-bold text-[15px] sm:text-[16px] px-6 py-3.5 sm:py-3.5 rounded-[8px] shadow-[0_8px_22px_rgba(19,3,4,0.28)]"
          >
            <span>Learn About Us</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-[4px] bg-white text-atirc-red ml-1 shrink-0"
            >
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={3} />
            </span>
          </Button>
        </div>
      </div>

      {/* Impact numbers strip on #300505 */}
      <div className="relative z-10 w-full bg-deep-red-900 py-10 sm:py-[52px]">
        <div className="w-full max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center lg:grid lg:grid-cols-5 gap-y-8 sm:gap-y-10 gap-x-4 sm:gap-x-6 text-center">
            {IMPACT_STATS.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className={`flex flex-col items-center justify-center md:w-[29%] lg:w-auto ${
                  idx === IMPACT_STATS.length - 1 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <span className="font-display font-bold text-[32px] sm:text-[44px] lg:text-[48px] leading-[1.15] lg:leading-[55px] tracking-[-1px] lg:tracking-[-1.44px] text-white tabular-nums">
                  {stat.number}
                </span>
                <span className="mt-1.5 sm:mt-2 font-noto-sans font-normal text-[13px] sm:text-[17px] lg:text-[18px] leading-[20px] sm:leading-[26px] text-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
