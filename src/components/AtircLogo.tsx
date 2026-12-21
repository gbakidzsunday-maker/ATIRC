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
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="0" y="0" width="28" height="28" rx="4" fill={color} />
    <path
      d="M7.5 18.8L12.7 9.2H16.3L11.1 18.8H7.5Z"
      fill="#FFFFFF"
    />
    <path
      d="M12.9 18.8L18.1 9.2H20.8L15.6 18.8H12.9Z"
      fill="#FFFFFF"
      fillOpacity="0.9"
    />
    <path d="M10.2 15.2H18.4L17.3 17.2H9.1L10.2 15.2Z" fill={color} />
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
