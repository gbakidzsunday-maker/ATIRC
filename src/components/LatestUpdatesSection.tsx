import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { MediaFramePattern } from './VisualPatterns';
import { NEWS_CARDS, NewsCardItem } from '../data/content';

interface LatestUpdatesSectionProps {
  onSelectArticle: (article: NewsCardItem) => void;
  onViewAllNews: () => void;
}

export const LatestUpdatesSection: React.FC<LatestUpdatesSectionProps> = ({
  onSelectArticle,
  onViewAllNews,
}) => {
  const featured = NEWS_CARDS[0];
  const secondary = NEWS_CARDS.slice(1);

  return (
    <section
      id="latest-updates"
      className="w-full py-16 sm:py-20 lg:py-[108px] px-4 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1288px] mx-auto">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 lg:mb-[64px]">
          <EyebrowChip surface="tint" className="mb-4 sm:mb-5">
            LATEST UPDATES
          </EyebrowChip>
          <h2 className="font-display font-normal text-[28px] sm:text-[38px] lg:text-[40px] leading-[1.22] lg:leading-[54px] text-charcoal mb-3">
            What’s Happening at{' '}
            <strong className="font-bold text-atirc-red">ATIRC?</strong>
          </h2>
          <p className="max-w-[600px] font-sans font-normal text-[15px] sm:text-[16px] leading-[23px] sm:leading-[24px] text-muted-text">
            Stay up to date with our latest activities, announcements, events and
            stories from across the centre.
          </p>
        </div>

        {/* 1288px Grid with 32px gap */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-[32px]">
          {/* Left: Large Vertical Card (628 × 464px) */}
          <button
            type="button"
            onClick={() => onSelectArticle(featured)}
            className="group text-left bg-white rounded-[16px] border border-border-subtle/70 overflow-hidden flex flex-col justify-between h-full lg:min-h-[464px] hover:shadow-[0_16px_38px_rgba(19,3,4,0.08)] transition-shadow duration-200 cursor-pointer"
          >
            <div className="w-full h-[190px] sm:h-[248px] overflow-hidden shrink-0">
              <MediaFramePattern
                tone={featured.tone}
                className="group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-sans font-semibold text-[13px] sm:text-[14px] leading-[20px] text-meta-red mb-2">
                  {featured.meta}
                </p>
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
                  <h3 className="font-sans font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[1.35] lg:leading-[32px] text-title-dark group-hover:text-deep-red transition-colors">
                    {featured.title}
                  </h3>
                  <ArrowUpRight
                    className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-title-dark shrink-0 mt-0.5 sm:mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[23px] sm:leading-[24px] text-muted-text mb-5">
                  {featured.excerpt}
                </p>
              </div>
              <div>
                <Badge>{featured.badge}</Badge>
              </div>
            </div>
          </button>

          {/* Right: Two Horizontal Cards (628 × 216px each) */}
          <div className="flex flex-col gap-6 sm:gap-[32px]">
            {secondary.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectArticle(card)}
                className="group text-left bg-white rounded-[16px] border border-border-subtle/70 overflow-hidden flex flex-col sm:flex-row lg:min-h-[216px] hover:shadow-[0_16px_38px_rgba(19,3,4,0.08)] transition-shadow duration-200 cursor-pointer"
              >
                <div className="w-full sm:w-[220px] md:w-[252px] lg:w-[180px] xl:w-[252px] h-[168px] sm:h-auto shrink-0 overflow-hidden">
                  <MediaFramePattern
                    tone={card.tone}
                    className="group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 sm:p-6 lg:p-5 xl:p-6 flex flex-col flex-1 justify-between min-w-0">
                  <div>
                    <p className="font-sans font-semibold text-[13px] sm:text-[14px] leading-[20px] text-meta-red mb-1.5">
                      {card.meta}
                    </p>
                    <h3 className="font-sans font-semibold text-[17px] sm:text-[18px] leading-[25px] sm:leading-[26px] text-title-dark line-clamp-2 group-hover:text-deep-red transition-colors mb-1.5">
                      {card.title}
                    </h3>
                    <p className="font-sans font-normal text-[14px] leading-[22px] text-muted-text line-clamp-2 mb-4">
                      {card.excerpt}
                    </p>
                  </div>
                  <div>
                    <Badge>{card.badge}</Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Centered CTA */}
        <div className="mt-10 sm:mt-14 lg:mt-[60px] flex justify-center">
          <Button
            variant="flat"
            size="large"
            onClick={onViewAllNews}
            className="w-full sm:w-[216px] h-[52px] sm:h-[56px] px-4 text-[16px] font-bold"
          >
            All insights and News
          </Button>
        </div>
      </div>
    </section>
  );
};
