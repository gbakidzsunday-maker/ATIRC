import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  Mail,
  X,
} from 'lucide-react';
import { AtircLogo, AtircMark } from './AtircLogo';

export type CreateAccountStep = 'email' | 'verify' | 'create';

interface CreateAccountFlowProps {
  step: CreateAccountStep;
  onStepChange: (step: CreateAccountStep) => void;
  onOpenLogin: () => void;
  onGoHome: () => void;
  onAccountCreated?: (user: { name: string; email: string; avatar: string }) => void;
}

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.3a7.22 7.22 0 0 1 0-4.6V6.6H1.27a12 12 0 0 0 0 10.8l4.01-3.1Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4.01 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
    />
  </svg>
);

const NigeriaFlag: React.FC = () => (
  <svg viewBox="0 0 24 16" className="w-[22px] h-[15px] rounded-[2px] shrink-0" aria-hidden="true">
    <rect width="8" height="16" x="0" y="0" fill="#008751" />
    <rect width="8" height="16" x="8" y="0" fill="#FFFFFF" />
    <rect width="8" height="16" x="16" y="0" fill="#008751" />
  </svg>
);

const EDITORIAL_SLIDES = [
  {
    image: '/assets/signup-panel.jpg',
    titleLine1: 'Ideas Start Here.',
    titleLine2: 'Opportunities Grow Here.',
    description:
      'Be part of a community driven by learning, research and innovation. Discover opportunities, develop your ideas and take the next step with ATIRC.',
  },
  {
    image: '/assets/careers/apply-portrait.png',
    titleLine1: 'Learn Without Limits.',
    titleLine2: 'Build What Matters.',
    description:
      'Connect with mentors, practical programmes and applied research projects designed to turn curiosity into lasting impact across Africa.',
  },
  {
    image: '/assets/login-portrait.png',
    titleLine1: 'Collaborate Boldly.',
    titleLine2: 'Shape Tomorrow Together.',
    description:
      'Join researchers, founders and learners working side by side to solve real challenges and unlock global possibilities.',
  },
];

const formatCountdown = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const CreateAccountFlow: React.FC<CreateAccountFlowProps> = ({
  step,
  onStepChange,
  onOpenLogin,
  onGoHome,
  onAccountCreated,
}) => {
  // Step 1: Email
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [googleNotice, setGoogleNotice] = useState('');

  // Step 2: Verify email countdown
  const [countdown, setCountdown] = useState(59);

  // Step 3: Full account creation
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [formError, setFormError] = useState('');

  // Overlays & UI states
  const [activeSlide, setActiveSlide] = useState(0);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsDocTitle, setTermsDocTitle] = useState<'terms' | 'privacy'>('terms');
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [isLoadingAccount, setIsLoadingAccount] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Countdown for Verify Your Email
  useEffect(() => {
    if (step !== 'verify' || countdown <= 0) return;
    const interval = window.setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [step, countdown]);

  useEffect(() => {
    setEmailError('');
    setGoogleNotice('');
    setFormError('');
    if (step === 'verify') {
      setCountdown(59);
    }
  }, [step]);

  // Escape closes Terms modal
  useEffect(() => {
    if (!termsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTermsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [termsOpen]);

  // Password validation rules
  const hasMinLength = password.length >= 8;
  const hasNumberOrSymbol = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !pattern.test(trimmed)) {
      setEmailError('Please enter a valid email address to continue.');
      return;
    }
    setEmailError('');
    setGoogleNotice('');
    onStepChange('verify');
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(59);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Please enter both your first name and last name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (!hasMinLength || !hasNumberOrSymbol) {
      setFormError('Please satisfy both password requirements.');
      return;
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match. Please re-enter them.');
      return;
    }
    if (!agreedTerms) {
      setFormError("Please agree to ATIRC's Terms of Use and Privacy Policy.");
      return;
    }

    // Show green notification toast first, then loading overlay, then redirect home
    setShowSuccessToast(true);

    const loadingTimer = window.setTimeout(() => {
      setIsLoadingAccount(true);
    }, 1050);

    const finishTimer = window.setTimeout(() => {
      setIsLoadingAccount(false);
      setShowSuccessToast(false);
      if (onAccountCreated) {
        onAccountCreated({
          name: `${firstName.trim()} ${lastName.trim()}`.trim() || 'ATIRC Member',
          email: email.trim() || 'member@atirc.org.ng',
          avatar: '/assets/about/team-lasisi-full.png',
        });
      } else {
        onGoHome();
      }
    }, 2800);

    timersRef.current.push(loadingTimer, finishTimer);
  };

  // STEP 1 & STEP 2 share standard website chrome (Navigation rendered in App.tsx)
  if (step === 'email' || step === 'verify') {
    return (
      <section className="w-full bg-[#fef4f4] px-0 sm:px-4 md:px-6 -mt-[68px] sm:-mt-[88px] pt-[92px] sm:pt-[118px]">
        <div className="w-full max-w-[1360px] mx-auto bg-white px-5 sm:px-10 lg:px-[72px] pt-8 sm:pt-12 pb-20 sm:pb-28 min-h-[560px] sm:min-h-[680px]">
          {step === 'verify' && (
            <button
              type="button"
              onClick={() => onStepChange('email')}
              className="inline-flex items-center gap-1.5 font-sans text-[14px] sm:text-[15px] font-medium text-[#101828] hover:text-[#cf1c25] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              <span>Go Back</span>
            </button>
          )}

          {/* STEP 1: Get Started on ATIRC */}
          {step === 'email' && (
            <div className="w-full max-w-[440px] mx-auto pt-8 sm:pt-14 flex flex-col items-center text-center">
              <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-[12px] bg-[#fff5f5] border border-[#f8e4e4] flex items-center justify-center mb-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                <AtircMark className="w-[28px] h-[28px]" color="#CF1C25" />
              </div>

              <h1 className="font-sans font-bold text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] tracking-[-0.02em] text-[#0a0a0a]">
                Get Started on <span className="text-[#cf1c25]">ATIRC</span>
              </h1>
              <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[410px]">
                Join the ATIRC community. Create an account to access programmes, apply for opportunities and manage your activities in one place.
              </p>

              <form
                onSubmit={handleEmailSubmit}
                noValidate
                className="w-full mt-8 sm:mt-9 text-left flex flex-col gap-5"
              >
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Enter your email address"
                    aria-invalid={emailError ? true : undefined}
                    className={`w-full h-[48px] sm:h-[50px] px-3.5 rounded-[8px] bg-white border text-[15px] leading-[22px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:ring-2 transition-colors ${
                      emailError
                        ? 'border-[#fda29b] focus:border-[#fda29b] focus:ring-[#fee4e2]'
                        : 'border-[#d0d5dd] focus:border-[#cf1c25] focus:ring-[#fee9ea]'
                    }`}
                  />
                  {emailError && (
                    <p role="alert" className="mt-1.5 font-sans text-[12.5px] text-[#d92d20]">
                      {emailError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] text-white font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
                >
                  Proceed
                </button>
              </form>

              <div className="w-full my-5 flex items-center gap-4">
                <div className="flex-1 h-px bg-[#eaecf0]" />
                <span className="font-sans text-[12px] font-medium tracking-[0.04em] text-[#667085]">
                  OR
                </span>
                <div className="flex-1 h-px bg-[#eaecf0]" />
              </div>

              <button
                type="button"
                onClick={() =>
                  setGoogleNotice('Google sign-up will be available once account authentication is enabled.')
                }
                className="w-full h-[48px] sm:h-[52px] rounded-[8px] bg-white hover:bg-[#f9fafb] active:bg-[#f2f4f7] border border-[#d0d5dd] text-[#344054] font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                <GoogleMark />
                <span>Sign in with Google</span>
              </button>

              {googleNotice && (
                <p
                  role="status"
                  className="mt-3 w-full font-sans text-[13px] leading-[18px] text-[#801719] bg-[#fee9ea] border border-[#f5c2c5] rounded-[8px] px-3 py-2"
                >
                  {googleNotice}
                </p>
              )}

              <p className="mt-6 font-sans text-[14px] leading-[20px] text-[#667085]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="font-semibold text-[#cf1c25] hover:text-[#9c151a] cursor-pointer"
                >
                  Log In
                </button>
              </p>
            </div>
          )}

          {/* STEP 2: Verify Your Email */}
          {step === 'verify' && (
            <div className="w-full max-w-[440px] mx-auto pt-12 sm:pt-16 flex flex-col items-center text-center">
              <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full bg-[#fdf2f2] flex items-center justify-center mb-6 sm:mb-7">
                <Mail
                  className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-[#5b1014]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>

              <h1 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[34px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
                Verify Your Email
              </h1>
              <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[410px]">
                We&apos;ve sent a verification link to{' '}
                {email.trim() ? (
                  <span className="font-medium text-[#344054] break-all">{email.trim()}</span>
                ) : (
                  'your email address'
                )}
                . Please check your inbox and verify your email to activate your ATIRC account.
              </p>

              <p className="mt-10 sm:mt-11 font-sans text-[13.5px] sm:text-[14px] leading-[20px] text-[#344054]">
                Didn&apos;t receive anything?{' '}
                {countdown > 0 ? (
                  <>
                    Resend in{' '}
                    <span className="font-semibold text-[#101828] tabular-nums">
                      {formatCountdown(countdown)}
                    </span>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="font-semibold text-[#cf1c25] hover:text-[#9c151a] underline underline-offset-2 cursor-pointer"
                  >
                    Resend
                  </button>
                )}
              </p>

              <a
                href="mailto:"
                className="mt-4 w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] text-white font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] flex items-center justify-center transition-colors"
              >
                Open Email App
              </a>

              <button
                type="button"
                onClick={() => onStepChange('create')}
                className="mt-5 font-sans text-[13.5px] font-medium text-[#667085] hover:text-[#cf1c25] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Already verified? Continue to create account
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // STEP 3: Full-Height Split Screen — Create Your Account (+ Toast + Loading + Terms Modal)
  const slide = EDITORIAL_SLIDES[activeSlide];

  return (
    <div className="relative w-full min-h-[calc(100dvh-52px)] sm:min-h-[calc(100dvh-64px)] grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left: White Create Account Form */}
      <div className="relative bg-white px-5 py-8 sm:px-10 sm:py-10 lg:px-14 xl:px-[88px] flex flex-col justify-center">
        <div className="w-full max-w-[468px] mx-auto lg:mx-0 lg:ml-auto lg:mr-auto">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Go to ATIRC home"
            className="inline-flex items-center mb-10 sm:mb-12 cursor-pointer"
          >
            <AtircLogo variant="dark" className="w-[108px] sm:w-[116px] h-auto" />
          </button>

          <h1 className="font-sans font-bold text-[28px] sm:text-[32px] leading-[36px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
            Create Your Account
          </h1>
          <p className="mt-2 font-sans text-[14px] sm:text-[15px] leading-[22px] text-[#667085]">
            Register to create your ATIRC account
          </p>

          <form onSubmit={handleCreateSubmit} noValidate className="mt-7 sm:mt-8 flex flex-col gap-4 sm:gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="create-first-name"
                  className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                >
                  First Name
                </label>
                <input
                  id="create-first-name"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Enter your first name"
                  className="w-full h-[46px] sm:h-[48px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="create-last-name"
                  className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                >
                  Last Name
                </label>
                <input
                  id="create-last-name"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Enter your last name"
                  className="w-full h-[46px] sm:h-[48px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="create-phone"
                className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
              >
                Phone Number
              </label>
              <div className="flex items-center h-[46px] sm:h-[48px] rounded-[8px] bg-white border border-[#d0d5dd] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus-within:border-[#cf1c25] focus-within:ring-2 focus-within:ring-[#fee9ea] transition-colors overflow-hidden">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 pl-2.5 pr-2 sm:pl-3.5 sm:pr-3 h-full border-r border-[#e4e7ec] text-[13.5px] sm:text-[14px] font-medium text-[#101828] whitespace-nowrap shrink-0">
                  <NigeriaFlag />
                  <span>+234</span>
                </span>
                <input
                  id="create-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="000 - 000 - 000"
                  className="w-full h-full px-3.5 bg-transparent text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="create-new-password"
                className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="create-new-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="••••••••"
                  className="w-full h-[46px] sm:h-[48px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#667085] hover:text-[#101828] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-[17px] h-[17px]" aria-hidden="true" />
                  ) : (
                    <Eye className="w-[17px] h-[17px]" aria-hidden="true" />
                  )}
                </button>
              </div>

              <ul className="mt-2.5 flex flex-col gap-1.5">
                <li
                  className={`flex items-center gap-2 font-sans text-[12.5px] leading-[18px] ${
                    hasMinLength ? 'text-[#101828]' : 'text-[#475467]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 ${
                      hasMinLength ? 'text-[#16a34a]' : 'text-[#344054]'
                    }`}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>At least 8 characters</span>
                </li>
                <li
                  className={`flex items-center gap-2 font-sans text-[12.5px] leading-[18px] ${
                    hasNumberOrSymbol ? 'text-[#101828]' : 'text-[#475467]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 ${
                      hasNumberOrSymbol ? 'text-[#16a34a]' : 'text-[#344054]'
                    }`}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>Contains a number or symbol</span>
                </li>
              </ul>
            </div>

            <div>
              <label
                htmlFor="create-confirm-password"
                className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="create-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="••••••••"
                  className="w-full h-[46px] sm:h-[48px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#667085] hover:text-[#101828] cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-[17px] h-[17px]" aria-hidden="true" />
                  ) : (
                    <Eye className="w-[17px] h-[17px]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-0.5">
              <input
                id="create-agree-terms"
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => {
                  setAgreedTerms(e.target.checked);
                  if (formError) setFormError('');
                }}
                className="mt-0.5 w-[16px] h-[16px] rounded-[4px] border border-[#d0d5dd] accent-[#cf1c25] cursor-pointer shrink-0"
              />
              <label
                htmlFor="create-agree-terms"
                className="font-sans text-[13.5px] leading-[20px] text-[#344054] cursor-pointer"
              >
                I agree to ATIRC&apos;s{' '}
                <button
                  type="button"
                  onClick={() => {
                    setTermsDocTitle('terms');
                    setTermsOpen(true);
                  }}
                  className="font-medium text-[#cf1c25] hover:text-[#9c151a] underline-offset-2 hover:underline cursor-pointer"
                >
                  Terms of Use
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => {
                    setTermsDocTitle('privacy');
                    setTermsOpen(true);
                  }}
                  className="font-medium text-[#cf1c25] hover:text-[#9c151a] underline-offset-2 hover:underline cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </label>
            </div>

            {formError && (
              <p role="alert" className="font-sans text-[13px] leading-[18px] text-[#d92d20]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoadingAccount}
              className="mt-1 w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] disabled:opacity-70 text-white font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center font-sans text-[14px] leading-[20px] text-[#667085]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onOpenLogin}
              className="font-semibold text-[#cf1c25] hover:text-[#9c151a] cursor-pointer"
            >
              Log In
            </button>
          </p>
        </div>
      </div>

      {/* Right: Dark Editorial Photo Panel with Slide Carousel */}
      <div className="relative hidden lg:flex flex-col justify-end overflow-hidden bg-[#2b1f1c] min-h-[760px]">
        <img
          src={slide.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,16,15,0.22) 0%, rgba(20,16,15,0.52) 55%, rgba(20,14,12,0.88) 100%)',
          }}
        />

        {/* Slide Copy + Carousel Dots */}
        <div className="relative z-10 w-full px-10 xl:px-16 pb-12 xl:pb-14">
          <div className="max-w-[560px]">
            <h2 className="font-serif font-bold text-[34px] xl:text-[42px] leading-[1.18] tracking-[-0.01em] text-white">
              {slide.titleLine1}
              <br />
              {slide.titleLine2}
            </h2>
            <p className="mt-4 font-sans text-[15.5px] xl:text-[17px] leading-[25px] xl:leading-[26px] text-white/90 max-w-[490px]">
              {slide.description}
            </p>
          </div>

          {/* 3-dot Carousel Indicator centered across panel */}
          <div className="mt-10 flex items-center justify-center gap-2">
            {EDITORIAL_SLIDES.map((_, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-[9px] rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'w-[34px] bg-[#f3212b]'
                      : 'w-[9px] bg-white hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Green Success Notification Toast (Your Account Is Ready!) */}
      {showSuccessToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 sm:top-20 right-4 sm:right-8 lg:right-12 z-[60] w-[calc(100%-32px)] max-w-[440px] rounded-[8px] bg-[#e9fcf1] border border-[#b7f0cd] px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.18)] flex items-start gap-3"
        >
          <CheckCircle2
            className="w-[22px] h-[22px] text-[#0b8a3e] shrink-0 mt-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="flex-1 min-w-0">
            <p className="font-sans font-semibold text-[14px] leading-[20px] text-[#0b8a3e]">
              Your Account Is Ready!
            </p>
            <p className="mt-0.5 font-sans font-normal text-[13px] leading-[18px] text-[#15803d]">
              Your ATIRC account has been created successfully.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccessToast(false)}
            aria-label="Dismiss notification"
            className="text-[#0b8a3e] hover:text-[#065f46] cursor-pointer p-0.5 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Full-Screen Blurred Loading Account... Overlay */}
      {isLoadingAccount && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[10px] flex flex-col items-center justify-center gap-6"
        >
          <div className="relative w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] flex items-center justify-center">
            <div className="w-full h-full rounded-full border-[8px] border-white/30 border-r-white border-b-white animate-spin" />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-white/35" aria-hidden="true" />
          </div>
          <p className="font-sans font-medium text-[17px] leading-[24px] text-white tracking-[0.01em]">
            Loading Account...
          </p>
        </div>
      )}

      {/* ATIRC Terms of Use / Privacy Policy Modal */}
      {termsOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[8px] flex items-center justify-center p-4 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setTermsOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-modal-title"
            className="w-full max-w-[660px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)] p-5 sm:p-8 flex flex-col gap-4 sm:gap-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="terms-modal-title"
                className="font-serif text-[14px] sm:text-[15px] tracking-[0.05em] uppercase text-[#667085]"
              >
                {termsDocTitle === 'privacy' ? 'ATIRC PRIVACY POLICY' : 'ATIRC TERMS OF USE'}
              </h2>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close terms modal"
                className="w-[38px] h-[38px] rounded-full border border-[#d0d5dd] hover:border-[#98a2b3] hover:bg-[#f9fafb] flex items-center justify-center text-[#101828] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-[8px] border border-[#e4e7ec] p-4 sm:p-5 max-h-[50dvh] sm:max-h-[380px] overflow-y-auto text-[13.5px] leading-[21px] text-[#344054] space-y-5">
              <h3 className="font-sans font-bold text-[15px] text-[#0a0a0a]">
                {termsDocTitle === 'privacy' ? 'Privacy Policy' : 'Terms and Condition'}
              </h3>

              {termsDocTitle === 'privacy' ? (
                <>
                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">1. Introduction</h4>
                    <p>Welcome to ATIRC.</p>
                    <p className="mt-1">
                      At the Africa Technology Innovation &amp; Research Center (ATIRC), we are
                      committed to protecting your privacy and handling your personal information
                      transparently and responsibly across our website, programmes, and community
                      services.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      2. Information We Collect
                    </h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Account details such as your name, email address, and phone number.</li>
                      <li>
                        Application materials you voluntarily submit for programmes, internships,
                        or open positions.
                      </li>
                      <li>
                        Basic usage preferences and communications you share with our support team.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      3. How We Use Your Information
                    </h4>
                    <p>
                      We use the information you provide to operate ATIRC services, support your
                      participation, and improve learning and research experiences across our
                      community.
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Create, verify, and secure your ATIRC member account.</li>
                      <li>Review applications and coordinate programmes or events you join.</li>
                      <li>Send essential account notifications and updates you choose to receive.</li>
                      <li>Maintain platform safety and respond to inquiries or support requests.</li>
                      <li>Comply with applicable legal and institutional obligations.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      4. Data Sharing &amp; Protection
                    </h4>
                    <p>
                      ATIRC does not sell or rent your personal information to third parties. We
                      apply appropriate technical and organizational safeguards to protect your
                      data from unauthorized access, loss, or misuse.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      5. Your Privacy Rights
                    </h4>
                    <p>
                      You may request access to, correction of, or deletion of your personal
                      information at any time by contacting ATIRC at{' '}
                      <span className="font-medium text-[#101828]">atirc.org.ng</span>.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      6. Changes to This Policy
                    </h4>
                    <p>
                      We may revise this Privacy Policy from time to time to reflect new services
                      or legal requirements. Updates take effect once posted on this platform.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">1. Introduction</h4>
                    <p>Welcome to ATIRC.</p>
                    <p className="mt-1">
                      By creating an account or accessing ATIRC programmes, research resources,
                      and community spaces, you agree to comply with these terms and act in a
                      respectful, lawful, and constructive manner.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      2. Account Responsibility
                    </h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>You agree to provide accurate and up-to-date registration details.</li>
                      <li>You are responsible for keeping your login credentials confidential.</li>
                      <li>
                        Notify ATIRC promptly if you suspect unauthorized access to your account.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      3. Community &amp; Research Standards
                    </h4>
                    <p>
                      ATIRC fosters inclusive learning, applied research, and innovation across
                      Africa. Members agree not to misuse platform resources, distribute harmful
                      material, or infringe upon the intellectual property of other participants.
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Respect fellow learners, researchers, mentors, and partners.</li>
                      <li>Submit only original work or properly credited collaborations.</li>
                      <li>Follow programme-specific guidelines when applying for opportunities.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">4. Privacy &amp; Data Use</h4>
                    <p>
                      Your personal details are used strictly to manage your account, evaluate
                      applications, and deliver updates you opt into. We do not sell your personal
                      information to third parties.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#101828] mb-1">
                      5. Updates to These Terms
                    </h4>
                    <p>
                      ATIRC may update these terms periodically to reflect new programmes or
                      regulatory standards. Continued use of the platform after updates constitutes
                      acceptance of the revised terms.
                    </p>
                  </div>
                </>
              )}
            </div>

            <label className="inline-flex items-center gap-3 font-sans text-[14px] text-[#101828] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => {
                  setAgreedTerms(e.target.checked);
                  if (e.target.checked && formError) setFormError('');
                }}
                className="w-[18px] h-[18px] rounded-[4px] border border-[#d0d5dd] accent-[#f3212b] cursor-pointer shrink-0"
              />
              <span>
                {termsDocTitle === 'privacy'
                  ? 'I agree to the ATIRC Privacy Policy.'
                  : 'I agree to the ATIRC Terms of Use.'}
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
