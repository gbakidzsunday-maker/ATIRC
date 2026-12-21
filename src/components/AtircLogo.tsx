import React from 'react';

interface AtircMarkProps {
  className?: string;
  color?: string;
}

export const AtircMark: React.FC<AtircMarkProps> = ({
  className = 'w-[20px] h-[20px]',
  color = '#F3212B',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="0" y="0" width="36" height="36" rx="2" fill={color} />
    {/* Top beveled trapezoid */}
    <path d="M17.5 7 H29 V17.5 H7 Z" fill="#FFFFFF" />
    {/* Bottom-left right triangle */}
    <path d="M17.5 18.5 V29 H7 Z" fill="#FFFFFF" />
    {/* Bottom-right right triangle */}
    <path d="M29 18.5 V29 H18.5 Z" fill="#FFFFFF" />
  </svg>
);

interface AtircLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const AtircLogo: React.FC<AtircLogoProps> = ({
  variant = 'dark',
  className = 'h-[37px]',
}) => {
  const textColor = variant === 'light' ? '#FFFFFF' : '#130304';
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
      aria-label="ATIRC"
    >
      <AtircMark className="w-[30px] h-[30px] shrink-0" color="#F3212B" />
      <span
        className="font-sans font-extrabold text-[22px] leading-none tracking-[0.04em]"
        style={{ color: textColor }}
      >
        ATIRC
      </span>
    </span>
  );
};
