import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { FAQ_ITEMS } from '../data/content';

interface FaqSectionProps {
  onContactSupport: () => void;
  chipSurface?: 'white' | 'tint';
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onContactSupport,
  chipSurface = 'white',
}) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full py-16 sm:py-20 lg:py-[112px] px-4 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 mb-10 sm:mb-14 lg:mb-[64px]">
          <div>
            <EyebrowChip surface={chipSurface} className="mb-4 sm:mb-5 rounded-[6px] uppercase tracking-[0.08em]">
              FAQ
            </EyebrowChip>
            <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.15] text-charcoal">
              <span className="font-bold">Got Questions?</span>
              <br />
              <span className="font-normal text-faq-muted">We Have Answers.</span>
            </h2>
          </div>

          <p className="max-w-[460px] lg:max-w-[440px] xl:max-w-[480px] font-sans font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[24px] sm:leading-[26px] text-charcoal/85">
            Have questions about <strong className="font-bold text-charcoal">ATIRC</strong>, our programmes or how
            to get involved? Find helpful answers to some of the most common questions
            below.
          </p>
        </div>

        {/* Left Accordion + Right Help Card */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 sm:gap-10 lg:gap-10 xl:gap-[56px]">
          {/* Left: 5 Accordion Items (fluid on lg, 696px on xl) */}
          <div className="w-full lg:flex-1 lg:min-w-0 xl:max-w-[696px] flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const questionParts = item.question.includes('ATIRC')
                ? item.question.split('ATIRC')
                : null;
              return (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-border-faq bg-white shadow-[0_6px_22px_rgba(19,3,4,0.03)] atirc-faq-ring overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full px-4 sm:px-[28px] lg:px-[32px] flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer hover:bg-hero-panel/60 transition-colors ${
                      isOpen && item.answer
                        ? 'pt-5 sm:pt-[26px] pb-3 sm:pb-3.5'
                        : 'min-h-[68px] sm:min-h-[82px] lg:min-h-[88px] py-4 sm:py-[22px]'
                    }`}
                  >
                    <span className="font-sans font-semibold text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.35] sm:leading-[28px] text-charcoal">
                      {questionParts && item.id === 'faq-1' ? (
                        <>
                          {questionParts[0]}
                          <span className="text-atirc-red-mid">ATIRC</span>
                          {questionParts[1]}
                        </>
                      ) : (
                        item.question
                      )}
                    </span>
                    <span className="shrink-0 text-charcoal" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="w-[16px] h-[16px]" strokeWidth={2} />
                      ) : (
                        <Plus className="w-[16px] h-[16px]" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  {isOpen && item.answer && (
                    <div className="px-4 sm:px-[28px] lg:px-[32px] pb-5 sm:pb-[26px] pt-0">
                      <p className="font-sans font-normal text-[14px] sm:text-[15.5px] leading-[22px] sm:leading-[24px] text-charcoal/80">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Help Card (fluid on lg, 528×528px on xl) */}
          <aside className="relative w-full max-w-[528px] mx-auto lg:mx-0 lg:w-[41%] lg:max-w-[528px] aspect-square min-h-[310px] sm:min-h-[420px] rounded-[16px] overflow-hidden p-7 sm:p-11 lg:p-10 xl:p-12 flex flex-col justify-between shrink-0 text-white shadow-[0_18px_46px_rgba(48,5,5,0.22)]">
            {/* User-supplied vortex + frosted glass panel backdrop */}
            <img
              src="/assets/aistudio/image_4d0d73b7.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Subtle bottom scrim so white text stays crisp without hiding the artwork */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(19,3,4,0)_0%,rgba(19,3,4,0.12)_50%,rgba(19,3,4,0.52)_100%)]"
            />

            {/* Full horizontal white ATIRC logo badge matching Figma */}
            <div className="relative z-10 inline-flex items-center self-start bg-white rounded-[6px] px-3 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_22px_rgba(0,0,0,0.2)]">
              <AtircLogo variant="dark" className="h-[22px] sm:h-[28px]" />
            </div>

            <div className="relative z-10 mt-5 sm:mt-10">
              <h3 className="font-display font-bold text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[28px] leading-[28px] sm:leading-[34px] text-white mb-2 sm:mb-3">
                Need More Help?
              </h3>
              <p className="font-sans font-normal text-[13.5px] sm:text-[15px] leading-[20px] sm:leading-[23px] text-white/95 mb-4 sm:mb-6">
                Didn’t find what you’re looking for? Our team is happy to answer your
                questions and help you find the information you need.
              </p>

              <Button
                variant="white"
                onClick={onContactSupport}
                className="w-full h-[48px] sm:h-[54px] text-[15px] sm:text-[16px] font-semibold text-charcoal rounded-[8px] shadow-[0_6px_18px_rgba(0,0,0,0.2)]"
              >
                Contact Support
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
