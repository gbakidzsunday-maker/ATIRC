import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AtircMark } from './AtircLogo';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { BauhausLines } from './VisualPatterns';
import { FAQ_ITEMS } from '../data/content';

interface FaqSectionProps {
  onContactSupport: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onContactSupport }) => {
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 mb-10 sm:mb-14 lg:mb-[64px]">
          <div>
            <EyebrowChip surface="tint" className="mb-4 sm:mb-5">
              FAQ
            </EyebrowChip>
            <h2 className="font-display font-bold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.15] text-charcoal">
              Got Questions?
              <br />
              <span className="text-faq-muted">We Have Answers.</span>
            </h2>
          </div>

          <p className="max-w-[490px] font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-muted-text">
            Have questions about ATIRC, our programmes or how to get involved? Find
            helpful answers to some of the most common questions below.
          </p>
        </div>

        {/* Left Accordion + Right Help Card */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-between gap-8 sm:gap-10 lg:gap-[56px]">
          {/* Left: 5 Accordion Items (696px) */}
          <div className="w-full lg:w-[696px] flex flex-col gap-4 sm:gap-5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-border-faq bg-white atirc-faq-ring overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[72px] sm:min-h-[92.8px] px-4 sm:px-[32px] py-4 sm:py-[24px] flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer hover:bg-hero-panel/60 transition-colors"
                  >
                    <span className="font-sans font-medium text-[16px] sm:text-[20px] leading-[1.4] sm:leading-[28.8px] text-charcoal">
                      {item.question}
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
                    <div className="px-4 sm:px-[32px] pb-5 sm:pb-[24px] pt-0">
                      <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-muted-text">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Help Card (528 × 541px) */}
          <aside className="relative w-full lg:w-[528px] min-h-0 lg:h-[541px] rounded-[16px] overflow-hidden p-6 sm:p-10 flex flex-col justify-between shrink-0 text-white"
            style={{
              background:
                'linear-gradient(155deg, #c70009 0%, #801719 58%, #300505 100%)',
            }}
          >
            <BauhausLines
              className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
              stroke="#FFFFFF"
            />

            <div className="relative z-10 w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[12px] bg-white flex items-center justify-center shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
              <AtircMark className="w-[26px] h-[24px] sm:w-[28px] sm:h-[26px]" color="#F3212B" />
            </div>

            <div className="relative z-10 mt-10 sm:mt-12">
              <h3 className="font-display font-bold text-[24px] sm:text-[26px] leading-[32px] sm:leading-[34px] text-white mb-3 sm:mb-4">
                Need More Help?
              </h3>
              <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-white/90 mb-7 sm:mb-8">
                Didn’t find what you’re looking for? Our team is happy to answer your
                questions and help you find the information you need.
              </p>

              <Button
                variant="white"
                onClick={onContactSupport}
                className="w-full h-[54px] sm:h-[62px] text-[16px] sm:text-[18px] font-semibold text-charcoal rounded-[8px]"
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
