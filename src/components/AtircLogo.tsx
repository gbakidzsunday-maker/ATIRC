import React from 'react';

interface AtircMarkProps {
  className?: string;
  color?: string;
}

export const AtircMark: React.FC<AtircMarkProps> = ({
  className = 'w-[21px] h-[20px]',
  color = '#F3212B',
}) => (
  <svg
    viewBox="0 0 28 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 1.5L25.5 22.5H19.4L14 12.2L8.6 22.5H2.5L14 1.5Z"
      fill={color}
    />
    <path d="M14 15.2L17.4 22.5H10.6L14 15.2Z" fill={color} fillOpacity="0.65" />
    <rect x="11.2" y="23.2" width="5.6" height="1.8" rx="0.9" fill={color} />
  </svg>
);

interface AtircLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const AtircLogo: React.FC<AtircLogoProps> = ({
  variant = 'dark',
  className = 'w-[136px] h-[37px]',
}) => {
  const textColor = variant === 'light' ? '#FFFFFF' : '#130304';
  return (
    <span
      className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}
      aria-label="ATIRC"
    >
      <AtircMark className="w-[29px] h-[27px] shrink-0" color="#F3212B" />
      <span
        className="font-display font-bold text-[22px] leading-none tracking-[-0.03em]"
        style={{ color: textColor }}
      >
        ATIRC
      </span>
    </span>
  );
};
