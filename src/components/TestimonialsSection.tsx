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
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,12,10,0.12)_0%,rgba(15,12,10,0.22)_55%,rgba(15,12,10,0.32)_100%)]"
      />

      {/* Split Header */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
        <div>
          <EyebrowChip surface="white" className="mb-4 sm:mb-6 rounded-[6px] uppercase tracking-[0.08em]">
            TESTIMONIAL
          </EyebrowChip>
          <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.2] lg:leading-[1.25] text-white">
            <span className="font-bold">Real Experiences.</span>
            <br />
            <span className="italic font-normal">Lasting Impact.</span>
          </h2>
        </div>

        <p className="max-w-[420px] lg:pt-8 font-sans font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[25px] sm:leading-[28px] lg:leading-[30px] text-white/95">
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
        <div className="flex items-center justify-center gap-5 sm:gap-7 lg:gap-8 px-4 md:px-0 py-4">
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
                  'bg-white text-charcoal shrink-0 flex flex-col justify-between transition-[transform,opacity,box-shadow] duration-300',
                  isCenter
                    ? 'w-full max-w-[610px] min-h-[250px] sm:min-h-[296px] lg:min-h-[319px] rounded-[10px] p-5 sm:p-8 lg:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.32)] opacity-100 z-20'
                    : 'hidden md:flex w-[440px] lg:w-[500px] min-h-[246px] lg:min-h-[268px] rounded-[8px] p-6 lg:p-7 shadow-[0_16px_42px_rgba(0,0,0,0.22)] opacity-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] cursor-pointer z-10',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div
                      aria-hidden="true"
                      className={`rounded-full bg-atirc-red-100 border border-border-subtle flex items-center justify-center shrink-0 ${
                        isCenter
                          ? 'w-[50px] h-[50px] sm:w-[60px] sm:h-[60px]'
                          : 'w-[44px] h-[44px] lg:w-[48px] lg:h-[48px]'
                      }`}
                    >
                      <span
                        className={`font-poppins font-semibold text-deep-red ${
                          isCenter ? 'text-[15px] sm:text-[18px]' : 'text-[14px]'
                        }`}
                      >
                        DH
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`font-poppins font-semibold text-name-dark truncate ${
                          isCenter
                            ? 'text-[16px] sm:text-[18px] leading-[23px] sm:leading-[25px]'
                            : 'text-[15px] leading-[21px]'
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`font-poppins font-medium text-role-text ${
                          isCenter
                            ? 'text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px]'
                            : 'text-[12px] lg:text-[13px] leading-[17px]'
                        }`}
                      >
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Solid red rounded-square ATIRC mark matching Figma */}
                  <AtircMark
                    className={`shrink-0 ${
                      isCenter
                        ? 'w-[48px] h-[48px] sm:w-[62px] sm:h-[62px]'
                        : 'w-[42px] h-[42px] lg:w-[50px] lg:h-[50px]'
                    }`}
                    color="#F3212B"
                  />
                </div>

                <p
                  className={`font-sans font-normal text-charcoal ${
                    isCenter
                      ? 'text-[14px] sm:text-[17px] leading-[23px] sm:leading-[28px]'
                      : 'text-[14px] leading-[22px]'
                  }`}
                >
                  {item.quote}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* 9 Uniform Circular Pagination Dots */}
      <div
        className="relative z-10 mt-10 sm:mt-12 lg:mt-0 flex items-center justify-center gap-2.5 sm:gap-3"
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
              className={`w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-full transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'bg-atirc-red'
                  : 'bg-white/45 hover:bg-white/75'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
