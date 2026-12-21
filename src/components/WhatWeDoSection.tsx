import React from 'react';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { BauhausLines, MediaFramePattern } from './VisualPatterns';
import {
  PATHWAY_CARDS,
  PATHWAY_TABS,
  PathwayId,
} from '../data/content';

interface WhatWeDoSectionProps {
  activeTab: PathwayId;
  onSelectTab: (id: PathwayId) => void;
  onPathwayAction: (id: PathwayId) => void;
}

const PATHWAY_TONES: Record<PathwayId, 'dark' | 'crimson' | 'warm' | 'rose'> = {
  learning: 'dark',
  incubation: 'crimson',
  research: 'warm',
  consulting: 'rose',
};

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({
  activeTab,
  onSelectTab,
  onPathwayAction,
}) => {
  return (
    <section
      id="what-we-do"
      className="w-full py-20 lg:pt-[143px] lg:pb-[108px] px-5 md:px-10"
    >
      {/* Block 6: Heading and tabs */}
      <div className="w-full max-w-[1282px] mx-auto flex flex-col items-center text-center mb-16 lg:mb-[72px]">
        <EyebrowChip surface="white" className="mb-6">
          WHAT WE DO
        </EyebrowChip>

        <h2 className="font-display font-normal text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.1] lg:leading-[54px] tracking-[-0.4px] text-charcoal mb-10 text-balance">
          Four Pillars. One Shared Purpose.
        </h2>

        <div
          role="tablist"
          aria-label="What we do pillars"
          className="inline-flex flex-wrap justify-center items-center gap-2 p-[16px] rounded-[18px] bg-white atirc-card-shadow"
        >
          {PATHWAY_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`w-[148px] sm:w-[165px] h-[40px] rounded-[40px] text-[16px] leading-[24px] font-display transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-atirc-red-700 text-white font-bold'
                    : 'bg-white text-tab-inactive font-normal hover:bg-page'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Block 7: Four pathway cards */}
      <div className="w-full max-w-[1282px] mx-auto flex flex-col gap-12 lg:gap-[80px]">
        {PATHWAY_CARDS.map((card) => {
          const isTextLeft = card.textSide === 'left';
          return (
            <article
              key={card.id}
              id={`pathway-${card.id}`}
              className="relative w-full min-h-[500px] lg:min-h-[589px] rounded-[32px] atirc-pathway-bg border border-white/70 overflow-hidden px-6 py-12 sm:px-12 lg:px-[76px] lg:py-[72px] flex items-center"
            >
              {/* Faint Bauhaus graphic tilted ~5 deg */}
              <BauhausLines
                className="pointer-events-none absolute -right-16 -top-10 w-[760px] h-[540px] opacity-30 rotate-[5deg]"
                stroke="#E58B91"
              />

              <div className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
                {/* Text Column */}
                <div
                  className={`w-full lg:w-[533px] shrink-0 ${
                    isTextLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-sans font-semibold text-[16px] leading-[24px] uppercase tracking-[0.08em] text-deep-red mb-4">
                    {card.label}
                  </p>
                  <h3 className="font-display font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] lg:leading-[54px] text-charcoal mb-5">
                    {card.heading}
                  </h3>
                  <p className="font-sans font-normal text-[16px] leading-[26px] text-charcoal/85 mb-8 max-w-[500px]">
                    {card.body}
                  </p>
                  <Button
                    variant="secondary"
                    size="default"
                    onClick={() => onPathwayAction(card.id)}
                  >
                    {card.buttonLabel}
                  </Button>
                </div>

                {/* Tilted stacked-print photo frame */}
                <div
                  className={`w-full max-w-[438px] aspect-[438/423] relative flex items-center justify-center shrink-0 ${
                    isTextLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Offset darker plate at 20% opacity */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[18px] bg-deep-red-950/20 translate-x-3 translate-y-3"
                    style={{
                      transform: 'rotate(-1.8deg) skewX(0.6deg)',
                    }}
                  />
                  {/* Primary tilted print */}
                  <div
                    className="relative w-full h-full rounded-[18px] overflow-hidden border border-white/60 shadow-[0_18px_40px_rgba(19,3,4,0.16)]"
                    style={{
                      transform: 'rotate(2.8deg) skewX(-0.9deg)',
                    }}
                  >
                    <MediaFramePattern tone={PATHWAY_TONES[card.id]} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
