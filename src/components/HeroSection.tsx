import React from 'react';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';

interface HeroSectionProps {
  onExploreWhatWeDo: () => void;
  onGetToKnowUs: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWhatWeDo,
  onGetToKnowUs,
}) => {
  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] sm:min-h-[680px] lg:min-h-[762px] -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[176px] lg:pt-[194px] pb-[96px] sm:pb-[120px] lg:pb-[132px] bg-[#faf2f3] overflow-hidden flex items-start justify-center"
    >
      {/* Layer 1: Subtle ambient warm-blush wash around the top outer edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(75% 55% at 50% 0%, rgba(254,233,234,0.55) 0%, rgba(250,242,243,0.4) 55%, rgba(249,240,242,1) 100%)',
        }}
      />

      {/* Layer 2: Crisp luminous near-white inset panel matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12px] left-2.5 right-2.5 sm:top-[16px] sm:left-4 sm:right-4 lg:left-8 lg:right-8 mx-auto max-w-[1376px] h-[calc(100%-24px)] sm:h-[calc(100%-32px)] max-h-[660px] rounded-[20px] sm:rounded-[24px] border border-white/80"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,253,253,0.92) 0%, rgba(255,255,255,0.98) 32%, rgba(255,254,254,0.96) 72%, rgba(250,241,243,0.88) 100%)',
        }}
      />

      {/* Layer 3: Gentle bottom fade merging seamlessly into #F9F0F2 behind the top of PhotoStrip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] sm:h-[150px] lg:h-[180px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(249,240,242,0) 0%, rgba(249,240,242,0.72) 58%, rgba(249,240,242,1) 100%)',
        }}
      />

      {/* Centered 772px hero column */}
      <div className="relative z-10 w-full max-w-[772px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <EyebrowChip surface="tint" showMark={false} className="mb-5 sm:mb-7 rounded-[6px] px-4 sm:px-5 py-1.5 sm:py-2">
          ROOTED IN AFRICA. BUILT FOR THE WORLD.
        </EyebrowChip>

        <h1 className="font-display font-normal text-[36px] sm:text-[58px] lg:text-[72px] leading-[1.12] lg:leading-[80px] tracking-[-0.03em] lg:tracking-[-3px] text-headline mb-5 sm:mb-6">
          Shaping
          <br />
          <span className="text-headline-muted">Tomorrow</span> Together.
        </h1>

        <p className="max-w-[660px] font-sans font-normal text-[16px] sm:text-[19px] lg:text-[20px] leading-[25px] sm:leading-[27px] tracking-[-0.003em] text-charcoal mb-8 sm:mb-10">
          <span className="font-semibold text-atirc-red">ATIRC</span> helps people build
          skills, develop ideas and turn research into practical solutions that drive
          progress across Africa.
        </p>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-5">
          <Button
            variant="gradient"
            size="default"
            onClick={onExploreWhatWeDo}
            className="w-full sm:w-auto py-3.5 sm:py-4 rounded-[6px]"
          >
            Explore What We Do
          </Button>
          <Button
            variant="secondary"
            size="default"
            onClick={onGetToKnowUs}
            className="w-full sm:w-auto py-3.5 sm:py-4 rounded-[6px]"
          >
            Get to Know Us
          </Button>
        </div>
      </div>
    </section>
  );
};
