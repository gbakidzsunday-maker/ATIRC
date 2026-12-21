import React, { useState } from 'react';
import {
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Share2,
  Youtube,
} from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { BauhausLines, TilePattern } from './VisualPatterns';
import { FOOTER_COLUMNS } from '../data/content';

interface FooterSectionProps {
  onNavigate: (href: string) => void;
}

const SOCIAL_LINKS = [
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'Instagram', Icon: Instagram },
  { label: 'YouTube', Icon: Youtube },
  { label: 'Website', Icon: Globe },
  { label: 'Share', Icon: Share2 },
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
    <footer id="footer" className="w-full px-3 sm:px-4 pb-6 pt-8">
      <div className="relative mx-auto w-full max-w-[1407px] min-h-[1000px] lg:min-h-[1203px] bg-deep-red-950 rounded-[24px] text-white overflow-hidden px-5 sm:px-10 lg:px-[64px] pt-12 lg:pt-[64px] pb-10 lg:pb-[64px] flex flex-col justify-between">
        {/* Bottom rotated line art */}
        <BauhausLines
          className="pointer-events-none absolute -bottom-24 -right-24 w-[760px] h-[520px] opacity-15 rotate-[-14deg]"
          stroke="#FFFFFF"
        />

        {/* Outlined wordmark along the bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 inset-x-0 flex justify-center overflow-hidden leading-none"
        >
          <span className="font-display font-bold text-[140px] sm:text-[220px] lg:text-[310px] tracking-[0.06em] atirc-wordmark-outline -mb-[38px] lg:-mb-[64px]">
            ATIRC
          </span>
        </div>

        {/* Newsletter Panel (1280 × 472px) */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto min-h-[420px] lg:h-[472px] rounded-[24px] atirc-newsletter-bg px-6 sm:px-12 lg:px-[64px] py-12 lg:py-[64px] overflow-hidden flex flex-col justify-center items-center text-center mb-16 lg:mb-[80px]">
          <TilePattern className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.06]" />

          <div className="relative z-10 w-full max-w-[680px] flex flex-col items-center">
            <EyebrowChip surface="white" className="mb-6">
              SUBSCRIBE TO OUR NEWSLETTER
            </EyebrowChip>

            <h2 className="font-display font-bold text-[32px] sm:text-[36px] lg:text-[40px] leading-[1.2] lg:leading-[54px] text-white mb-3">
              Stay close to what’s next.
            </h2>

            <p className="font-sans font-normal text-[16px] leading-[24px] text-white/90 mb-8">
              Ideas, opportunities and news from the ATIRC community.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full max-w-[540px] text-left"
            >
              <label
                htmlFor="newsletter-email"
                className="block font-sans font-semibold text-[14px] leading-[20px] text-white mb-2"
              >
                Email address
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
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
                  className="flex-1 h-[56px] px-4 rounded-[8px] bg-white text-charcoal placeholder:text-muted-text font-sans text-[16px] border border-white/80"
                />

                <Button
                  type="submit"
                  variant="flat"
                  size="large"
                  loading={status === 'submitting'}
                  loadingText="Subscribing…"
                  className="w-full sm:w-[169px] h-[56px] text-[16px] font-bold shadow-[0_6px_18px_rgba(19,3,4,0.22)]"
                >
                  Subscribe
                </Button>
              </div>

              {feedback ? (
                <p
                  id="newsletter-feedback"
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`mt-3 font-sans text-[14px] font-medium ${
                    status === 'error' ? 'text-atirc-red-100' : 'text-white'
                  }`}
                >
                  {feedback}
                </p>
              ) : (
                <p className="mt-3 font-sans font-normal text-[12px] leading-[16px] text-white/80">
                  Unsubscribe whenever you like.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Four Columns */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[380px_1fr_1fr_1.3fr] gap-12 lg:gap-10 pb-14 lg:pb-[64px]">
          {/* Brand Column (380px) */}
          <div className="flex flex-col items-start">
            <AtircLogo variant="light" className="w-[136px] h-[37px] mb-6" />
            <p className="font-noto-serif font-bold text-[26px] lg:text-[32px] leading-[1.35] lg:leading-[48px] text-white mb-4">
              African ingenuity. Global possibility.
            </p>
            <p className="font-sans font-normal text-[16px] leading-[24px] text-stat-label">
              Learning, research and incubation for the next generation.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-sans font-semibold text-[16px] leading-[24px] text-white mb-5">
              Explore
            </h3>
            <ul className="flex flex-col gap-[16px]">
              {FOOTER_COLUMNS.explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="font-sans font-normal text-[15px] leading-[22px] text-stat-label hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get involved */}
          <div>
            <h3 className="font-sans font-semibold text-[16px] leading-[24px] text-white mb-5">
              Get involved
            </h3>
            <ul className="flex flex-col gap-[16px]">
              {FOOTER_COLUMNS.getInvolved.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="font-sans font-normal text-[15px] leading-[22px] text-stat-label hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Find us */}
          <div>
            <h3 className="font-sans font-semibold text-[16px] leading-[24px] text-white mb-5">
              Find us
            </h3>
            <ul className="flex flex-col gap-[16px]">
              <li className="flex items-start gap-2.5 font-sans font-normal text-[15px] leading-[22px] text-stat-label">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-highlight-pink" aria-hidden="true" />
                <span>{FOOTER_COLUMNS.findUs[0]}</span>
              </li>
              <li className="flex items-center gap-2.5 font-sans font-normal text-[15px] leading-[22px] text-stat-label">
                <Phone className="w-4 h-4 shrink-0 text-highlight-pink" aria-hidden="true" />
                <a
                  href={`tel:${FOOTER_COLUMNS.findUs[1].replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {FOOTER_COLUMNS.findUs[1]}
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-sans font-normal text-[15px] leading-[22px] text-stat-label">
                <Mail className="w-4 h-4 shrink-0 text-highlight-pink" aria-hidden="true" />
                <a
                  href="https://atirc.org.ng"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {FOOTER_COLUMNS.findUs[2]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-sans font-normal text-[14px] leading-[20px] text-stat-label">
            © 2026 ATIRC. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-sans font-normal text-[14px] leading-[20px] text-stat-label">
              Connect with us
            </span>
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#footer"
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                  className="w-[32px] h-[32px] rounded-full bg-white/10 hover:bg-atirc-red text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
