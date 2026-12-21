import React from 'react';
import { AtircMark } from './AtircLogo';

interface EyebrowChipProps {
  children: React.ReactNode;
  surface?: 'tint' | 'white' | 'glass';
  showMark?: boolean;
  className?: string;
}

export const EyebrowChip: React.FC<EyebrowChipProps> = ({
  children,
  surface = 'tint',
  showMark = true,
  className = '',
}) => {
  const bgClass =
    surface === 'white'
      ? 'bg-white text-deep-red'
      : surface === 'glass'
        ? 'bg-white/95 text-deep-red'
        : 'bg-atirc-red-100 text-deep-red';

  return (
    <span
      className={`inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[9px] font-sans font-semibold text-[10px] sm:text-[12px] leading-[15px] sm:leading-[16px] uppercase tracking-[0.06em] sm:tracking-[0.08em] text-center whitespace-normal sm:whitespace-nowrap ${bgClass} ${className}`}
    >
      {showMark && (
        <AtircMark
          className="w-[16px] h-[16px] sm:w-[21px] sm:h-[20px] shrink-0"
          color="#F3212B"
        />
      )}
      <span>{children}</span>
    </span>
  );
};
