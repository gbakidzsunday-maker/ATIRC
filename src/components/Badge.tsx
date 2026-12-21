import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center rounded-[16px] bg-badge-bg px-[10px] py-[2px] font-sans font-medium text-[14px] leading-[20px] text-charcoal whitespace-nowrap ${className}`}
  >
    {children}
  </span>
);
