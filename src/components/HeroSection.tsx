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
      className="relative w-full min-h-[540px] sm:min-h-[680px] lg:min-h-[762px] -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[176px] lg:pt-[194px] pb-[96px] sm:pb-[120px] lg:pb-[130px] overflow-x-clip flex items-start justify-center"
    >
      {/* Layer 1: Canvas backdrop image approximation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1749px] max-w-none h-[911px] opacity-65"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 25%, rgba(243,33,43,0.12) 0%, rgba(229,139,145,0.16) 40%, rgba(249,240,242,0) 78%)',
        }}
      />

      {/* Layer 2: Blurred glow shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[60px] left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full blur-[90px] opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(254,233,234,1) 0%, rgba(229,139,145,0.55) 48%, rgba(253,248,249,0) 75%)',
        }}
      />

      {/* Layer 3: Inset #FDF8F9 panel (1376 × 604 px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[16px] left-4 right-4 lg:left-8 lg:right-8 mx-auto max-w-[1376px] h-[604px] rounded-[24px] bg-hero-panel/85"
      />

      {/* Fading #FDF8F9 overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[674px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(253,248,249,0.2) 0%, rgba(253,248,249,0.65) 45%, rgba(249,240,242,0.95) 85%, rgba(249,240,242,1) 100%)',
        }}
      />

      {/* Centered 772px hero column */}
      <div className="relative z-10 w-full max-w-[772px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <EyebrowChip surface="tint" className="mb-5 sm:mb-7">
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

        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-6">
          <Button
            variant="gradient"
            size="default"
            onClick={onExploreWhatWeDo}
            className="w-full sm:w-auto py-3.5 sm:py-4"
          >
            Explore What We Do
          </Button>
          <Button
            variant="secondary"
            size="default"
            onClick={onGetToKnowUs}
            className="w-full sm:w-auto py-3.5 sm:py-4"
          >
            Get to Know Us
          </Button>
        </div>
      </div>
    </section>
  );
};
