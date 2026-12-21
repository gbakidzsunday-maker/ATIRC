import React, { useState } from 'react';
import { AtircLogo, AtircMark } from './AtircLogo';
import { FOOTER_COLUMNS } from '../data/content';

interface FooterSectionProps {
  onNavigate: (href: string) => void;
}

const SOCIAL_ICONS = [
  {
    label: 'LinkedIn',
    svg: (
      <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.27 8.22 13.35 9.21 12.88 9.93V8.5H9.5C9.55 9.48 9.5 19.5 9.5 19.5H12.88V13.36C12.88 13.02 12.91 12.69 13.01 12.45C13.28 11.78 13.89 11.09 14.92 11.09C16.25 11.09 17.06 12.1 17.06 13.59V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    svg: (
      <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-current" aria-hidden="true">
        <path d="M21.5 6.6C20.8 6.9 20.05 7.12 19.26 7.22C20.07 6.73 20.69 5.96 20.98 5.05C20.22 5.5 19.38 5.82 18.49 6C17.77 5.23 16.75 4.75 15.62 4.75C13.45 4.75 11.69 6.51 11.69 8.68C11.69 8.99 11.72 9.29 11.79 9.58C8.52 9.42 5.63 7.85 3.69 5.47C3.35 6.05 3.16 6.73 3.16 7.45C3.16 8.81 3.85 10.02 4.91 10.72C4.27 10.7 3.66 10.52 3.13 10.23V10.28C3.13 12.18 4.49 13.77 6.29 14.13C5.96 14.22 5.61 14.27 5.25 14.27C5 14.27 4.75 14.25 4.51 14.2C5.01 15.76 6.46 16.9 8.18 16.93C6.84 17.98 5.14 18.61 3.3 18.61C2.98 18.61 2.67 18.59 2.36 18.55C4.1 19.67 6.17 20.32 8.39 20.32C15.61 20.32 19.56 14.34 19.56 9.15C19.56 8.98 19.56 8.81 19.55 8.64C20.32 8.09 20.98 7.39 21.5 6.6Z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    svg: (
      <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-current" aria-hidden="true">
        <path d="M13.5 21V13H16.2L16.6 9.9H13.5V7.9C13.5 7 13.75 6.4 15.05 6.4H16.7V3.6C16.4 3.55 15.4 3.45 14.25 3.45C11.8 3.45 10.15 4.95 10.15 7.65V9.9H7.45V13H10.15V21H13.5Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    svg: (
      <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-none stroke-current" strokeWidth="2.1" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    svg: (
      <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-current" aria-hidden="true">
        <path d="M21.2 8.2C21 7.4 20.35 6.75 19.55 6.55C18.1 6.15 12 6.15 12 6.15C12 6.15 5.9 6.15 4.45 6.55C3.65 6.75 3 7.4 2.8 8.2C2.4 9.65 2.4 12 2.4 12C2.4 12 2.4 14.35 2.8 15.8C3 16.6 3.65 17.25 4.45 17.45C5.9 17.85 12 17.85 12 17.85C12 17.85 18.1 17.85 19.55 17.45C20.35 17.25 21 16.6 21.2 15.8C21.6 14.35 21.6 12 21.6 12C21.6 12 21.6 9.65 21.2 8.2ZM10.1 14.6V9.4L14.7 12L10.1 14.6Z" />
      </svg>
    ),
  },
];

export const FooterSection: React.FC<FooterSectionProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    window.setTimeout(() => {
      setStatus('success');
      setFeedback('Thank you for subscribing to the ATIRC newsletter.');
      setEmail('');
    }, 350);
  };

  return (
    <footer id="footer" className="w-full bg-page px-2 sm:px-4 lg:px-6 pt-4 pb-4 sm:pb-6">
      {/* Dark Rounded Footer Card wrapping both the Newsletter Banner (Frame 177) and Footer Links */}
      <div className="relative mx-auto w-full max-w-[1407px] bg-[#100102] rounded-[20px] sm:rounded-[28px] text-white overflow-hidden px-4 sm:px-8 lg:px-10 xl:px-[64px] pt-5 sm:pt-8 lg:pt-[52px] flex flex-col justify-start">
        {/* Warm dark maroon upper glow so the top edge blends seamlessly behind Frame 177 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[65%]"
          style={{
            background:
              'radial-gradient(85% 65% at 50% 0%, rgba(72,12,12,0.52) 0%, rgba(32,5,5,0.22) 52%, rgba(16,1,2,0) 100%)',
          }}
        />

        {/* User-provided footer background image: pinned to full card width at bottom with native aspect ratio so A-T-I-R-C never crops or zooms */}
        <img
          src="/assets/aistudio/Gemini_Generated_Image_44efc0fe6e11925c_3e31d3ea.jpeg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none atirc-footer-img-mask absolute inset-x-0 bottom-0 w-full h-auto object-contain object-bottom"
        />

        {/* Newsletter Banner (Frame 177: 1280×472, radius 24px) */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto min-h-[360px] sm:min-h-[410px] lg:min-h-[472px] rounded-[20px] sm:rounded-[24px] border border-white/15 atirc-newsletter-bg px-5 sm:px-10 lg:px-[64px] py-10 sm:py-14 lg:py-[72px] mb-10 sm:mb-14 lg:mb-[64px] overflow-hidden flex flex-col justify-center items-center text-center">
          {/* User-supplied crimson wave banner background (slight scale clips the exported dark rounded corners) */}
          <img
            src="/assets/aistudio/image_1dcd9413.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-[1.06]"
          />

          <div className="relative z-10 w-full max-w-[680px] flex flex-col items-center">
            {/* Compact white eyebrow chip */}
            <span className="inline-flex max-w-full items-center justify-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-[6px] bg-white text-deep-red font-sans font-semibold text-[10px] sm:text-[12px] leading-[15px] sm:leading-[16px] uppercase tracking-[0.06em] whitespace-normal sm:whitespace-nowrap text-center mb-5 sm:mb-6 shadow-[0_6px_20px_rgba(19,3,4,0.16)]">
              <AtircMark className="w-[15px] h-[15px] sm:w-[16px] sm:h-[16px] shrink-0" color="#F3212B" />
              <span>SUBSCRIBE TO OUR NEWSLETTER</span>
            </span>

            <h2 className="font-display font-bold text-[28px] sm:text-[38px] lg:text-[42px] leading-[1.2] lg:leading-[52px] tracking-[-0.015em] text-white mb-2.5">
              Stay close to what’s next.
            </h2>

            <p className="font-sans font-normal text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] text-white/90 mb-7 sm:mb-8">
              Ideas, opportunities and news from the ATIRC community.
            </p>

            {/* Unified bordered Email input + Subscribe button container matching Figma */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full max-w-[650px] text-left"
            >
              <label
                htmlFor="newsletter-email"
                className="block font-sans font-semibold text-[13px] leading-[18px] text-white mb-2"
              >
                Email address
              </label>

              <div
                className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-[10px] bg-white/10 backdrop-blur-[2px] border transition-colors ${
                  status === 'error'
                    ? 'border-white ring-2 ring-white/40'
                    : 'border-white/45 focus-within:border-white'
                }`}
              >
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  placeholder="you@example.com"
                  aria-invalid={status === 'error' || undefined}
                  aria-describedby={feedback ? 'newsletter-feedback' : undefined}
                  className="flex-1 min-w-0 h-[44px] sm:h-[48px] px-3 sm:px-4 bg-transparent border-0 text-white placeholder:text-white/85 font-sans text-[14px] sm:text-[15px] focus:outline-none focus-visible:outline-none"
                />

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-busy={status === 'submitting' || undefined}
                  className="w-full sm:w-[165px] h-[44px] sm:h-[48px] rounded-[6px] bg-[#6d1315] hover:bg-[#580f11] active:bg-[#460b0d] disabled:opacity-70 text-white font-sans font-semibold text-[14px] sm:text-[15px] leading-[22px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>

              <div className="mt-3 text-center">
                {feedback ? (
                  <p
                    id="newsletter-feedback"
                    role={status === 'error' ? 'alert' : 'status'}
                    className="font-sans text-[13px] font-medium text-white"
                  >
                    {feedback}
                  </p>
                ) : (
                  <p className="font-sans font-normal text-[12px] leading-[16px] text-white/85">
                    Unsubscribe whenever you like.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Four Columns */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-[minmax(250px,1.4fr)_1fr_1fr_1.2fr] xl:grid-cols-[440px_1fr_1fr_1.15fr] gap-x-6 gap-y-9 sm:gap-10 lg:gap-8 xl:gap-10 pb-10 sm:pb-12 lg:pb-[76px]">
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-1 flex flex-col items-start">
              <AtircLogo variant="light" className="h-[32px] sm:h-[34px] mb-5 sm:mb-6" />
              <p className="font-noto-serif font-bold text-[26px] sm:text-[28px] lg:text-[32px] leading-[1.28] lg:leading-[42px] text-white mb-3.5 sm:mb-4 max-w-[360px]">
                African ingenuity.
                <br />
                Global possibility.
              </p>
              <p className="font-sans font-normal text-[13px] sm:text-[14px] leading-[22px] text-white/80">
                Learning, research and incubation for the next generation.
              </p>
            </div>

            {/* Explore */}
            <div>
              <h3 className="font-sans font-semibold text-[13px] sm:text-[14px] leading-[20px] text-white mb-5">
                Explore
              </h3>
              <ul className="flex flex-col gap-3.5">
                {FOOTER_COLUMNS.explore.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="font-sans font-normal text-[13px] sm:text-[14px] leading-[20px] text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get involved */}
            <div>
              <h3 className="font-sans font-semibold text-[13px] sm:text-[14px] leading-[20px] text-white mb-5">
                Get involved
              </h3>
              <ul className="flex flex-col gap-3.5">
                {FOOTER_COLUMNS.getInvolved.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="font-sans font-normal text-[13px] sm:text-[14px] leading-[20px] text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Find us */}
            <div className="col-span-2 lg:col-span-1">
              <h3 className="font-sans font-semibold text-[13px] sm:text-[14px] leading-[20px] text-white mb-4 sm:mb-5">
                Find us
              </h3>
              <ul className="flex flex-col gap-4">
                <li className="font-sans font-normal text-[13px] sm:text-[14px] leading-[20px] text-white/80 max-w-[240px]">
                  {FOOTER_COLUMNS.findUs[0]}
                </li>
                <li className="font-sans font-normal text-[13px] sm:text-[14px] leading-[20px] text-white/80">
                  <a
                    href={`tel:${FOOTER_COLUMNS.findUs[1].replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {FOOTER_COLUMNS.findUs[1]}
                  </a>
                </li>
                <li className="font-sans font-normal text-[13px] sm:text-[14px] leading-[20px]">
                  <a
                    href="https://atirc.org.ng"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#c9383d] hover:text-[#f3212b] transition-colors"
                  >
                    {FOOTER_COLUMNS.findUs[2]}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Horizontal Divider + Legal Row sitting proportionally across the upper edge of the giant ATIRC wordmark */}
          <div className="relative z-10 w-full max-w-[1280px] mx-auto pt-6 sm:pt-7 pb-[23%] sm:pb-[20%] lg:pb-[16.5%] border-t border-white/25">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
              <p className="font-sans font-normal text-[12px] sm:text-[13px] leading-[18px] text-white/85">
                © 2026 ATIRC. All rights reserved.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <span className="font-sans font-normal text-[12px] sm:text-[13px] leading-[18px] text-white/85">
                  Connect with us
                </span>
                <div className="flex items-center gap-2.5 sm:gap-2">
                  {SOCIAL_ICONS.map(({ label, svg }) => (
                    <a
                      key={label}
                      href="#footer"
                      aria-label={label}
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      className="w-[34px] h-[34px] sm:w-[26px] sm:h-[26px] rounded-[5px] sm:rounded-[4px] bg-white hover:bg-atirc-red text-[#130304] hover:text-white flex items-center justify-center transition-colors"
                    >
                      {svg}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
    </footer>
  );
};
