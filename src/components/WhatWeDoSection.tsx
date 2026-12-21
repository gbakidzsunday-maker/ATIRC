import React from 'react';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { Abstract205Vector, MediaFramePattern, PathwayPetalVector } from './VisualPatterns';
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
      className="w-full py-16 sm:py-20 lg:pt-[143px] lg:pb-[108px] px-4 sm:px-6 md:px-10"
    >
      {/* Block 6: Heading and tabs */}
      <div className="w-full max-w-[1282px] mx-auto flex flex-col items-center text-center mb-12 sm:mb-16 lg:mb-[72px]">
        <EyebrowChip surface="white" className="mb-5 sm:mb-6">
          WHAT WE DO
        </EyebrowChip>

        <h2 className="font-display font-normal text-[30px] sm:text-[40px] lg:text-[48px] xl:text-[52px] leading-[1.12] xl:leading-[54px] tracking-[-0.4px] text-charcoal mb-8 sm:mb-10 text-balance">
          Four Pillars. One Shared Purpose.
        </h2>

        <div
          role="tablist"
          aria-label="What we do pillars"
          className="grid grid-cols-2 md:inline-flex md:flex-nowrap justify-center items-center w-full max-w-[380px] md:max-w-none md:w-auto gap-2 p-2.5 md:p-3 lg:p-[16px] rounded-[16px] md:rounded-[18px] bg-white atirc-card-shadow"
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
                className={`w-full md:w-[148px] lg:w-[165px] h-[44px] md:h-[40px] px-3 rounded-[40px] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[24px] font-display transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
      <div className="w-full max-w-[1282px] mx-auto flex flex-col gap-8 sm:gap-12 lg:gap-16 xl:gap-[80px]">
        {PATHWAY_CARDS.map((card) => {
          const isTextLeft = card.textSide === 'left';
          const isAbstractPinwheel =
            card.id === 'incubation' || card.id === 'consulting';
          return (
            <article
              key={card.id}
              id={`pathway-${card.id}`}
              className={`relative w-full min-h-0 lg:min-h-[520px] xl:min-h-[589px] rounded-[24px] lg:rounded-[32px] border border-white/70 overflow-hidden px-5 pt-9 pb-12 sm:px-10 sm:pt-12 sm:pb-16 lg:px-12 lg:py-14 xl:px-[76px] xl:py-[72px] flex items-center ${
                isAbstractPinwheel
                  ? isTextLeft
                    ? 'bg-[linear-gradient(180deg,#ffffff_0%,#fcfcfc_55%,#f5f5f5_100%)] lg:bg-[linear-gradient(270deg,#f7f7f7_0%,#fcfcfc_45%,#ffffff_100%)]'
                    : 'bg-[linear-gradient(180deg,#ffffff_0%,#fcfcfc_55%,#f5f5f5_100%)] lg:bg-[linear-gradient(90deg,#f7f7f7_0%,#fcfcfc_45%,#ffffff_100%)]'
                  : 'atirc-pathway-bg'
              }`}
            >
              <div className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-14 lg:gap-10 xl:gap-16">
                {/* Text Column */}
                <div
                  className={`relative z-10 w-full max-w-[540px] lg:max-w-[533px] lg:flex-1 lg:min-w-0 mx-auto lg:mx-0 ${
                    isTextLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-sans font-semibold text-[13px] sm:text-[15px] xl:text-[16px] leading-[22px] sm:leading-[24px] uppercase tracking-[0.08em] text-deep-red mb-3 sm:mb-4">
                    {card.label}
                  </p>
                  <h3 className="font-display font-bold text-[26px] sm:text-[34px] lg:text-[34px] xl:text-[40px] leading-[1.2] xl:leading-[54px] text-charcoal mb-4 sm:mb-5 text-balance">
                    {card.heading}
                  </h3>
                  <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-charcoal/85 mb-6 sm:mb-8 max-w-[500px]">
                    {card.body}
                  </p>
                  <Button
                    variant="secondary"
                    size="default"
                    onClick={() => onPathwayAction(card.id)}
                    className="w-full sm:w-auto py-3.5 sm:py-4"
                  >
                    {card.buttonLabel}
                  </Button>
                </div>

                {/* Tilted stacked-print photo frame matching Figma */}
                <div
                  className={`w-[calc(100%-24px)] max-w-[270px] sm:w-full sm:max-w-[340px] md:max-w-[380px] lg:max-w-[360px] xl:max-w-[420px] aspect-[438/423] relative z-0 flex items-center justify-center shrink-0 my-3 sm:my-4 lg:my-0 ${
                    isTextLeft
                      ? 'lg:order-2 lg:mr-3 xl:mr-8'
                      : 'lg:order-1 lg:ml-3 xl:ml-8'
                  }`}
                >
                  {/* Background geometric vector scaled proportionally to photo frame on mobile/tablet and exact Figma span on desktop */}
                  {isAbstractPinwheel ? (
                    <Abstract205Vector
                      idSuffix={card.id}
                      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[163%] max-w-none aspect-square lg:w-[590px] lg:h-[590px] xl:w-[686px] xl:h-[686px] opacity-30 rotate-[5.35deg] -z-10 ${
                        isTextLeft
                          ? 'lg:left-[56%] xl:left-[58.3%]'
                          : 'lg:left-[44%] xl:left-[41.7%]'
                      }`}
                    />
                  ) : (
                    <PathwayPetalVector
                      idSuffix={card.id}
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[163%] max-w-none aspect-[686.16/682.51] lg:w-[590px] lg:h-[587px] xl:w-[686.16px] xl:h-[682.51px] opacity-20 rotate-[5.35deg] -z-10"
                    />
                  )}
                  {/* Translucent outer framed plate extending on all 4 sides */}
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-3 sm:-inset-4 xl:-inset-5 rounded-[20px] sm:rounded-[24px] ${
                      isAbstractPinwheel ? 'bg-[#7f7f84]/20' : 'bg-[#6e5658]/20'
                    }`}
                    style={{
                      transform: 'rotate(2.2deg)',
                    }}
                  />
                  {/* Primary tilted print */}
                  <div
                    className="relative w-full h-full rounded-[16px] sm:rounded-[18px] overflow-hidden shadow-[0_18px_40px_rgba(19,3,4,0.14)]"
                    style={{
                      transform: 'rotate(2.2deg)',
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
