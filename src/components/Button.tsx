import React from 'react';

export type ButtonVariant = 'gradient' | 'flat' | 'secondary' | 'white' | 'darkGlass';
export type ButtonSize = 'compact' | 'default' | 'large';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  gradient:
    'atirc-btn-gradient text-white font-semibold border border-transparent hover:brightness-95',
  flat:
    'bg-atirc-red text-white font-bold border border-transparent hover:bg-atirc-red-700 active:bg-deep-red',
  secondary:
    'bg-white text-charcoal font-medium border border-[#d5d5d9] shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:bg-page active:bg-atirc-red-100',
  white:
    'bg-white text-charcoal font-semibold border border-transparent hover:bg-page active:bg-atirc-red-100',
  darkGlass:
    'bg-white/10 text-white font-semibold border border-white/15 hover:bg-white/20 active:bg-white/25',
};

const sizeClasses: Record<ButtonSize, string> = {
  compact: 'px-3 py-2 text-[12px] leading-[16px] rounded-[4px]',
  default: 'px-6 py-4 text-[16px] leading-[24px] rounded-[8px]',
  large: 'px-6 h-[56px] text-[16px] leading-[24px] rounded-[8px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'gradient',
  size = 'default',
  loading = false,
  loadingText = 'Loading…',
  disabled = false,
  className = '',
  type = 'button',
  children,
  onClick,
  ...rest
}) => {
  const isDisabled = disabled || loading;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={handleClick}
      className={[
        'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,transform,opacity,box-shadow] duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-red',
        variantClasses[variant],
        sizeClasses[size],
        loading ? 'opacity-80 cursor-wait' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {loading ? loadingText : children}
    </button>
  );
};
