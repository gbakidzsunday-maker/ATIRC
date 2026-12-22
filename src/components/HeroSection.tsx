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
      className="relative w-full min-h-[540px] sm:min-h-[680px] lg:min-h-[762px] -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[176px] lg:pt-[194px] pb-[96px] sm:pb-[120px] lg:pb-[132px] bg-white overflow-hidden flex items-start justify-center"
    >
      {/* Uploaded Frame 135 dotted-grid & warm ambient glow background */}
      <img
        src="/assets/aistudio/Frame_135_bb4f8f7f.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top"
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
