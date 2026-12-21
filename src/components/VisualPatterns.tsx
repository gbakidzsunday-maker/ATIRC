import React from 'react';

export const BauhausLines: React.FC<{ className?: string; stroke?: string }> = ({
  className = '',
  stroke = 'currentColor',
}) => (
  <svg
    viewBox="0 0 600 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
  >
    <circle cx="140" cy="210" r="160" stroke={stroke} strokeWidth="1.2" />
    <circle cx="140" cy="210" r="105" stroke={stroke} strokeWidth="1" />
    <line x1="0" y1="90" x2="600" y2="90" stroke={stroke} strokeWidth="1" />
    <line x1="0" y1="330" x2="600" y2="330" stroke={stroke} strokeWidth="1" />
    <line x1="300" y1="0" x2="300" y2="420" stroke={stroke} strokeWidth="1" />
    <path d="M300 90 A120 120 0 0 1 420 210" stroke={stroke} strokeWidth="1.2" />
    <path d="M420 210 L560 350" stroke={stroke} strokeWidth="1.2" />
    <rect x="380" y="130" width="160" height="160" stroke={stroke} strokeWidth="1" />
    <path d="M60 370 L260 50" stroke={stroke} strokeWidth="0.8" />
  </svg>
);

export const TilePattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    width="120"
    height="120"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="atirc-wave-tile"
        width="60"
        height="60"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M0 30 Q15 10 30 30 T60 30"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path
          d="M0 50 Q15 30 30 50 T60 50"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <circle cx="30" cy="10" r="2" fill="#FFFFFF" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#atirc-wave-tile)" />
  </svg>
);

export const SeigaihaPattern: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="atirc-seigaiha"
        width="84"
        height="42"
        patternUnits="userSpaceOnUse"
      >
        <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
          {/* Top staggered row */}
          <circle cx="0" cy="0" r="38" />
          <circle cx="0" cy="0" r="31" />
          <circle cx="0" cy="0" r="24" />
          <circle cx="0" cy="0" r="17" />
          <circle cx="0" cy="0" r="10" />
          <circle cx="84" cy="0" r="38" />
          <circle cx="84" cy="0" r="31" />
          <circle cx="84" cy="0" r="24" />
          <circle cx="84" cy="0" r="17" />
          <circle cx="84" cy="0" r="10" />
          {/* Middle row */}
          <circle cx="42" cy="21" r="38" />
          <circle cx="42" cy="21" r="31" />
          <circle cx="42" cy="21" r="24" />
          <circle cx="42" cy="21" r="17" />
          <circle cx="42" cy="21" r="10" />
          {/* Bottom row */}
          <circle cx="0" cy="42" r="38" />
          <circle cx="0" cy="42" r="31" />
          <circle cx="0" cy="42" r="24" />
          <circle cx="0" cy="42" r="17" />
          <circle cx="0" cy="42" r="10" />
          <circle cx="84" cy="42" r="38" />
          <circle cx="84" cy="42" r="31" />
          <circle cx="84" cy="42" r="24" />
          <circle cx="84" cy="42" r="17" />
          <circle cx="84" cy="42" r="10" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#atirc-seigaiha)" />
  </svg>
);

export const FooterRibbons: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 1407 720"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    preserveAspectRatio="none"
  >
    <path
      d="M-60 95 C 320 20, 960 15, 1480 120"
      stroke="rgba(180, 95, 95, 0.2)"
      strokeWidth="1.5"
    />
    <path
      d="M-60 165 C 360 120, 880 70, 1480 26"
      stroke="rgba(180, 95, 95, 0.24)"
      strokeWidth="1.5"
    />
    <path
      d="M-60 280 C 420 220, 980 210, 1480 310"
      stroke="rgba(180, 95, 95, 0.14)"
      strokeWidth="1.5"
    />
    <path
      d="M-60 410 C 320 490, 940 380, 1480 430"
      stroke="rgba(180, 95, 95, 0.16)"
      strokeWidth="1.5"
    />
    <path
      d="M-60 490 C 380 540, 1020 500, 1480 455"
      stroke="rgba(180, 95, 95, 0.18)"
      strokeWidth="1.5"
    />
  </svg>
);

export const MediaFramePattern: React.FC<{
  tone?: 'grey' | 'rose' | 'crimson' | 'dark' | 'warm' | 'slate';
  className?: string;
}> = ({ tone = 'grey', className = '' }) => {
  const palette: Record<typeof tone, string> = {
    grey: 'linear-gradient(145deg, #ababab 0%, #8f8f8f 55%, #735f5f 100%)',
    rose: 'linear-gradient(145deg, #e58b91 0%, #aa171e 60%, #801719 100%)',
    crimson: 'linear-gradient(145deg, #c70009 0%, #801719 60%, #300505 100%)',
    dark: 'linear-gradient(145deg, #300505 0%, #130304 65%, #801719 100%)',
    warm: 'linear-gradient(145deg, #816e70 0%, #5e4949 55%, #300505 100%)',
    slate: 'linear-gradient(145deg, #d9d9dc 0%, #ababab 55%, #717276 100%)',
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: palette[tone] }}
      aria-hidden="true"
    >
      <BauhausLines
        className="absolute inset-0 w-full h-full opacity-20"
        stroke="#FFFFFF"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.22), transparent 58%)',
        }}
      />
    </div>
  );
};
