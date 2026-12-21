import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onExplore: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onExplore }) => {
  return (
    <div className="w-full min-h-[52px] sm:min-h-[64px] bg-deep-red-950 text-white px-4 sm:px-8 lg:px-[80px] py-2.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2 sm:gap-4">
      <p className="font-display text-[11px] sm:text-[12px] leading-[16px] sm:leading-[18px] text-white">
        Discover the latest opportunities, research and activities at ATIRC.
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="inline-flex items-center gap-1.5 rounded-[4px] bg-white/10 hover:bg-white/20 active:bg-white/25 transition-colors px-3 py-1.5 sm:py-2 font-sans font-semibold text-[12px] leading-[16px] text-white whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span>Explore what’s new</span>
        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
};
