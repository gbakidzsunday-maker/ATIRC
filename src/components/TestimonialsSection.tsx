import React, { useRef, useState } from 'react';
import { AtircMark } from './AtircLogo';
import { EyebrowChip } from './EyebrowChip';
import { TESTIMONIALS } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const count = TESTIMONIALS.length;
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const visibleCards = [
    { item: TESTIMONIALS[prevIndex], position: 'left' as const, index: prevIndex },
    { item: TESTIMONIALS[activeIndex], position: 'center' as const, index: activeIndex },
    { item: TESTIMONIALS[nextIndex], position: 'right' as const, index: nextIndex },
  ];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const handleNext = () => setActiveIndex((i) => (i + 1) % count);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (delta > 50) handlePrev();
    else if (delta < -50) handleNext();
  };

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative w-full min-h-0 lg:h-[871px] bg-deep-red-950 text-white overflow-hidden flex flex-col justify-between py-16 sm:py-20 lg:py-[96px]"
    >
      {/* User-supplied blurred photo backdrop */}
      <img
        src="/assets/aistudio/image_2f364c78.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Subtle dark scrim to keep white text and dots crisp without hiding the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(19,3,4,0.18)_0%,rgba(19,3,4,0.3)_55%,rgba(19,3,4,0.38)_100%)]"
      />

      {/* Split Header */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8">
        <div>
          <EyebrowChip surface="white" className="mb-4 sm:mb-6">
            Testimonial
          </EyebrowChip>
          <h2 className="font-display font-normal text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.2] lg:leading-[72px] text-white">
            Real Experiences.
            <br />
            <span className="italic">Lasting Impact.</span>
          </h2>
        </div>

        <p className="max-w-[460px] font-sans font-normal text-[16px] sm:text-[18px] lg:text-[22px] leading-[25px] sm:leading-[30px] lg:leading-[33px] text-white/90">
          Hear from the people who have learned, collaborated, researched and grown
          with ATIRC.
        </p>
      </div>

      {/* 3-card Carousel cropped by viewport edges */}
      <div
        className="relative z-10 w-full mt-10 sm:mt-14 lg:mt-0 overflow-hidden select-none touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handlePrev();
          if (e.key === 'ArrowRight') handleNext();
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials carousel"
      >
        <div className="flex items-center justify-center gap-6 lg:gap-8 px-4 lg:px-0">
          {visibleCards.map(({ item, position }) => {
            const isCenter = position === 'center';
            return (
              <article
                key={`${position}-${item.id}`}
                onClick={() => {
                  if (position === 'left') handlePrev();
                  if (position === 'right') handleNext();
                }}
                className={[
                  'bg-white text-charcoal shrink-0 flex flex-col justify-between transition-[transform,opacity] duration-300',
                  isCenter
                    ? 'w-full max-w-[610px] min-h-[240px] sm:min-h-[296px] lg:min-h-[319px] rounded-[10px] p-5 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.35)] opacity-100 z-20'
                    : 'hidden md:flex w-[440px] lg:w-[512px] min-h-[250px] lg:min-h-[268px] rounded-[8px] p-7 opacity-85 hover:opacity-100 cursor-pointer z-10',
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      aria-hidden="true"
                      className="w-[48px] h-[48px] sm:w-[62px] sm:h-[62px] rounded-full bg-atirc-red-100 border border-border-subtle flex items-center justify-center shrink-0"
                    >
                      <span className="font-poppins font-semibold text-[15px] sm:text-[18px] text-deep-red">
                        DH
                      </span>
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-name-dark">
                        {item.name}
                      </h3>
                      <p className="font-poppins font-medium text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] text-role-text">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-[8px] bg-atirc-red-100 flex items-center justify-center shrink-0">
                    <AtircMark className="w-[18px] h-[18px] sm:w-[20px] sm:h-[19px]" color="#F3212B" />
                  </div>
                </div>

                <p
                  className={`font-sans font-normal text-charcoal/85 ${
                    isCenter
                      ? 'text-[14px] sm:text-[16px] leading-[23px] sm:leading-[26px]'
                      : 'text-[14px] leading-[22px] line-clamp-4'
                  }`}
                >
                  “{item.quote}”
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* 9 Pagination Dots */}
      <div
        className="relative z-10 mt-12 lg:mt-0 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {TESTIMONIALS.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'w-7 bg-atirc-red'
                  : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
