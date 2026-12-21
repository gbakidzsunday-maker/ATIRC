import React from 'react';
import { MediaFramePattern } from './VisualPatterns';

const STRIP_CARDS: { id: string; tone: 'grey' | 'rose' | 'crimson' | 'dark' | 'warm' | 'slate'; lower: boolean }[] = [
  { id: 'frame-136', tone: 'grey', lower: true },
  { id: 'frame-137', tone: 'dark', lower: false },
  { id: 'frame-138', tone: 'crimson', lower: true },
  { id: 'frame-139', tone: 'warm', lower: false },
  { id: 'frame-140', tone: 'rose', lower: true },
  { id: 'frame-141', tone: 'slate', lower: false },
];

export const PhotoStrip: React.FC = () => {
  const repeated = [...STRIP_CARDS, ...STRIP_CARDS];

  return (
    <section
      id="photo-strip"
      aria-label="Gallery strip"
      className="relative z-20 w-full -mt-[56px] sm:-mt-[72px] lg:-mt-[84px] pb-4 overflow-hidden atirc-marquee-wrapper"
    >
      <div className="atirc-marquee-track items-start">
        {repeated.map((card, index) => (
          <div
            key={`${card.id}-${index}`}
            className={`shrink-0 mr-4 sm:mr-[25px] ${
              card.lower ? 'mt-[28px] sm:mt-[40px] lg:mt-[53px]' : 'mt-0'
            }`}
          >
            <div
              className={`w-[176px] h-[176px] sm:w-[240px] sm:h-[240px] lg:w-[285px] lg:h-[285px] rounded-[8px] border-[4px] border-white overflow-hidden shadow-[0_12px_30px_rgba(19,3,4,0.12)] ${
                index % STRIP_CARDS.length === 0 ? 'bg-strip-fallback' : 'bg-white'
              }`}
            >
              <MediaFramePattern tone={card.tone} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
