import React from 'react';
import { Undo2 } from 'lucide-react';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onGoHome }) => {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative w-full -mt-[68px] sm:-mt-[88px] pt-[128px] sm:pt-[164px] pb-20 sm:pb-28 bg-gradient-to-b from-[#fff7f6] via-[#fef9f8] to-[#ffffff] overflow-hidden"
    >
      {/* Subtle architectural edge grid lines matching the reference frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1380px] border-x border-[#f4e4e2]/70"
      />

      <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <h1
          id="not-found-heading"
          className="font-sans font-bold text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.2] tracking-[-0.02em] text-[#101828]"
        >
          Page Not Found!
        </h1>

        {/* Crisp responsive 4-Ghost-4 editorial illustration */}
        <div
          className="mt-6 sm:mt-8 w-full max-w-[760px] select-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 880 350"
            className="w-full h-auto overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left blush "4" */}
            <text
              x="164"
              y="292"
              textAnchor="middle"
              fill="#f8e6e5"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
              fontWeight="800"
              fontSize="360"
            >
              4
            </text>

            {/* Right blush "4" */}
            <text
              x="716"
              y="292"
              textAnchor="middle"
              fill="#f8e6e5"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
              fontWeight="800"
              fontSize="360"
            >
              4
            </text>

            {/* Soft oval "0" backdrop behind the ghost */}
            <ellipse cx="440" cy="176" rx="118" ry="150" fill="#fceeee" />

            {/* Ghost inner pale fill & sheet silhouette */}
            <path
              d="M440 42C412 42 396 63 391 96C386 131 372 184 358 228C354 241 356 252 368 256C381 260 390 250 402 252C415 254 425 262 440 262C455 262 465 254 478 252C490 250 499 260 512 256C524 252 526 241 522 228C508 184 494 131 489 96C484 63 468 42 440 42Z"
              fill="#fdeceb"
            />
            <path
              d="M440 42C412 42 396 63 391 96C386 131 372 184 358 228C354 241 356 252 368 256C381 260 390 250 402 252C415 254 425 262 440 262C455 262 465 254 478 252C490 250 499 260 512 256C524 252 526 241 522 228C508 184 494 131 489 96C484 63 468 42 440 42Z"
              stroke="#101828"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Ghost inner drapery highlight curve */}
            <path
              d="M437 52C416 58 403 82 399 116C394 152 382 200 370 236C368 242 371 247 377 248"
              stroke="#101828"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.16"
            />
            <path
              d="M436 52C416 62 406 88 404 128C402 170 412 214 432 246"
              fill="#ffffff"
              opacity="0.92"
            />
            <path
              d="M448 56C472 68 483 102 487 140C491 176 502 214 514 242C504 248 492 242 482 244C470 246 462 253 450 252C462 210 462 140 448 56Z"
              fill="#f8e6e5"
              opacity="0.7"
            />
            {/* Redraw clean ghost center fold & outer contour so crisp above shading */}
            <path
              d="M417 249C420 218 421 182 419 144C418 118 422 92 430 74"
              stroke="#101828"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M472 246C468 214 467 178 469 142C470 120 468 102 465 88"
              stroke="#101828"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M440 42C412 42 396 63 391 96C386 131 372 184 358 228C354 241 356 252 368 256C381 260 390 250 402 252C415 254 425 262 440 262C455 262 465 254 478 252C490 250 499 260 512 256C524 252 526 241 522 228C508 184 494 131 489 96C484 63 468 42 440 42Z"
              stroke="#101828"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Two ghost eyes */}
            <ellipse cx="436" cy="86" rx="4.2" ry="5.6" fill="#101828" />
            <ellipse cx="456" cy="83" rx="4.2" ry="5.6" fill="#101828" />

            {/* Left boot */}
            <path
              d="M402 276H429V304H435V318H396V304H402V276Z"
              fill="#f8e6e5"
              stroke="#101828"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line
              x1="402"
              y1="286"
              x2="429"
              y2="286"
              stroke="#101828"
              strokeWidth="2.4"
            />
            <line
              x1="396"
              y1="311"
              x2="435"
              y2="311"
              stroke="#101828"
              strokeWidth="2.2"
            />
            <path
              d="M402 276H412V304H402V276Z"
              fill="#ffffff"
              opacity="0.7"
            />

            {/* Right boot */}
            <path
              d="M451 276H478V304H484V318H445V304H451V276Z"
              fill="#f8e6e5"
              stroke="#101828"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line
              x1="451"
              y1="286"
              x2="478"
              y2="286"
              stroke="#101828"
              strokeWidth="2.4"
            />
            <line
              x1="445"
              y1="311"
              x2="484"
              y2="311"
              stroke="#101828"
              strokeWidth="2.2"
            />
            <path
              d="M451 276H461V304H451V276Z"
              fill="#ffffff"
              opacity="0.7"
            />
          </svg>
        </div>

        <p className="mt-5 sm:mt-6 font-sans text-[15px] sm:text-[16.5px] leading-[1.6] text-[#344054]">
          The page you&apos;re looking for isn&apos;t here. Let&apos;s find another way.
        </p>

        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 sm:mt-7 inline-flex items-center justify-center gap-2.5 h-[46px] px-7 rounded-full bg-[#fdeceb] border-[1.75px] border-[#101828] font-sans text-[15px] font-medium text-[#101828] hover:bg-[#fad7d5] transition-colors cursor-pointer"
        >
          <Undo2 className="w-4 h-4 shrink-0" strokeWidth={2.1} aria-hidden="true" />
          <span>Go Homepage</span>
        </button>
      </div>
    </section>
  );
};
