import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onExplore: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onExplore }) => {
  return (
    <div className="w-full min-h-[64px] bg-deep-red-950 text-white px-5 md:px-10 lg:px-[80px] py-3 flex flex-wrap items-center justify-between gap-4">
      <p className="font-display text-[12px] leading-[18px] text-white">
        Discover the latest opportunities, research and activities at ATIRC.
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="inline-flex items-center gap-1.5 rounded-[4px] bg-white/10 hover:bg-white/20 active:bg-white/25 transition-colors px-3 py-2 font-sans font-semibold text-[12px] leading-[16px] text-white whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span>Explore what’s new</span>
        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
};
