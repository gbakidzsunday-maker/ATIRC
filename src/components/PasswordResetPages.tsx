import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  Lock,
} from 'lucide-react';
import { AtircLogo } from './AtircLogo';

export type PasswordResetStep = 'forgot' | 'check-inbox' | 'reset' | 'change';

interface PasswordResetPagesProps {
  step: PasswordResetStep;
  onStepChange: (step: PasswordResetStep) => void;
  onBackToLogin: () => void;
  onGoHome: () => void;
  onBackFromChange?: () => void;
}

const formatCountdown = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const PasswordResetPages: React.FC<PasswordResetPagesProps> = ({
  step,
  onStepChange,
  onBackToLogin,
  onGoHome,
  onBackFromChange,
}) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [countdown, setCountdown] = useState(59);

  const [currentPassword, setCurrentPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetDone, setResetDone] = useState(false);

  // Live countdown timer on "Check Your Inbox" step
  useEffect(() => {
    if (step !== 'check-inbox' || countdown <= 0) return;
    const timer = window.setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, countdown]);

  // Clear transient errors when switching steps
  useEffect(() => {
    setEmailError('');
    setResetError('');
    if (step !== 'reset' && step !== 'change') {
      setResetDone(false);
    }
    if (step === 'check-inbox') {
      setCountdown(59);
    }
  }, [step]);

  const hasMinLength = newPassword.length >= 8;
  const hasNumberOrSymbol = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(newPassword);

  const handleGoBack = () => {
    if (step === 'check-inbox') {
      onStepChange('forgot');
      return;
    }
    if (step === 'reset') {
      onStepChange('check-inbox');
      return;
    }
    if (step === 'change') {
      if (onBackFromChange) {
        onBackFromChange();
      } else {
        onGoHome();
      }
      return;
    }
    onBackToLogin();
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailPattern.test(trimmed)) {
      setEmailError('Please enter a valid email address linked to your account.');
      return;
    }
    setEmailError('');
    onStepChange('check-inbox');
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(59);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');

    if (step === 'change' && !currentPassword.trim()) {
      setResetError('Please enter your current password.');
      return;
    }
    if (!hasMinLength || !hasNumberOrSymbol) {
      setResetError('Please satisfy both password requirements above.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setResetError('Passwords do not match. Please re-enter them.');
      return;
    }

    setResetDone(true);
  };

  return (
    <div className="w-full bg-[#fef4f4]">
      {/* Logo-only white header bar matching screenshots */}
      <header className="w-full bg-white border-b border-[#f5e7e7]">
        <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 h-[72px] sm:h-[80px] flex items-center justify-between">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Go to ATIRC home"
            className="inline-flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cf1c25] rounded-[4px]"
          >
            <AtircLogo variant="dark" className="w-[106px] sm:w-[116px] h-auto" />
          </button>
        </div>
      </header>

      {/* Pale blush outer gutter framing centered white card surface */}
      <section className="w-full px-0 sm:px-4 md:px-6">
        <div className="w-full max-w-[1360px] mx-auto bg-white px-5 sm:px-10 lg:px-[72px] pt-8 sm:pt-12 pb-20 sm:pb-32 min-h-[560px] sm:min-h-[680px]">
          {/* Top-left Go Back */}
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-1.5 font-sans text-[14px] sm:text-[15px] font-medium text-[#101828] hover:text-[#cf1c25] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            <span>Go Back</span>
          </button>

          {/* Centered Flow Content */}
          <div className="w-full max-w-[440px] mx-auto pt-10 sm:pt-14 flex flex-col items-center text-center">
            {/* Circular Blush Lock Icon Badge */}
            <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full bg-[#fdf2f2] flex items-center justify-center mb-6 sm:mb-7">
              {resetDone && (step === 'reset' || step === 'change') ? (
                <CheckCircle2
                  className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#16a34a]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              ) : (
                <Lock
                  className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-[#5b1014]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
            </div>

            {/* STEP 1: Forgot Your Password? */}
            {step === 'forgot' && (
              <>
                <h1 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[34px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
                  Forgot Your Password?
                </h1>
                <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085]">
                  Don&apos;t panic, we can help you.
                </p>
                <p className="mt-3 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[360px]">
                  Enter the email address linked to your ATIRC account. We&apos;ll send you a link to reset your password.
                </p>

                <form
                  onSubmit={handleForgotSubmit}
                  noValidate
                  className="w-full mt-9 sm:mt-10 text-left flex flex-col gap-5 sm:gap-6"
                >
                  <div>
                    <label
                      htmlFor="reset-email"
                      className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="Enter your email"
                      aria-invalid={emailError ? true : undefined}
                      className={`w-full h-[48px] sm:h-[50px] px-3.5 rounded-[8px] bg-white border text-[15px] leading-[22px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:ring-2 transition-colors ${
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
                    Send Reset Link
                  </button>
                </form>

                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="mt-5 sm:mt-6 inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101828] hover:text-[#cf1c25] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                  <span className="underline underline-offset-4">Back to Login</span>
                </button>
              </>
            )}

            {/* STEP 2: Check Your Inbox */}
            {step === 'check-inbox' && (
              <>
                <h1 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[34px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
                  Check Your Inbox
                </h1>
                <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[390px]">
                  We&apos;ve sent a password reset link to{' '}
                  {email.trim() ? (
                    <span className="font-medium text-[#344054] break-all">{email.trim()}</span>
                  ) : (
                    'your email address'
                  )}
                  . Follow the instructions to create a new password.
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
                  onClick={onBackToLogin}
                  className="mt-5 sm:mt-6 inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101828] hover:text-[#cf1c25] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                  <span className="underline underline-offset-4">Back to Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => onStepChange('reset')}
                  className="mt-4 font-sans text-[13px] font-medium text-[#667085] hover:text-[#cf1c25] transition-colors cursor-pointer"
                >
                  Have a reset link? Create new password
                </button>
              </>
            )}

            {/* STEP 3: Create New Password / Change Password */}
            {(step === 'reset' || step === 'change') && !resetDone && (
              <>
                <h1 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[34px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
                  {step === 'change' ? 'Change Password' : 'Create New Password'}
                </h1>
                <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[380px]">
                  {step === 'change'
                    ? 'Enter your current password and choose a strong new password to keep your ATIRC account secure.'
                    : 'Choose a strong password to keep your ATIRC account secure.'}
                </p>

                <form
                  onSubmit={handleResetSubmit}
                  noValidate
                  className="w-full mt-9 sm:mt-10 text-left flex flex-col gap-5 sm:gap-6"
                >
                  {step === 'change' && (
                    <div>
                      <label
                        htmlFor="current-password"
                        className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                      >
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          id="current-password"
                          type={showCurrentPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={currentPassword}
                          onChange={(e) => {
                            setCurrentPassword(e.target.value);
                            if (resetError) setResetError('');
                          }}
                          placeholder="••••••••"
                          className="w-full h-[48px] sm:h-[50px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[15px] leading-[22px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword((v) => !v)}
                          aria-label={
                            showCurrentPassword ? 'Hide current password' : 'Show current password'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#667085] hover:text-[#101828] cursor-pointer"
                        >
                          {showCurrentPassword ? (
                            <EyeOff className="w-[17px] h-[17px]" aria-hidden="true" />
                          ) : (
                            <Eye className="w-[17px] h-[17px]" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="new-password"
                      className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                    >
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        id="new-password"
                        type={showNewPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          if (resetError) setResetError('');
                        }}
                        placeholder="••••••••"
                        className="w-full h-[48px] sm:h-[50px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[15px] leading-[22px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((v) => !v)}
                        aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#667085] hover:text-[#101828] cursor-pointer"
                      >
                        {showNewPassword ? (
                          <EyeOff className="w-[17px] h-[17px]" aria-hidden="true" />
                        ) : (
                          <Eye className="w-[17px] h-[17px]" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {/* Password requirements checklist */}
                    <ul className="mt-3 flex flex-col gap-2">
                      <li
                        className={`flex items-center gap-2 font-sans text-[13px] leading-[18px] transition-colors ${
                          hasMinLength ? 'text-[#101828]' : 'text-[#475467]'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 ${
                            hasMinLength ? 'text-[#16a34a]' : 'text-[#344054]'
                          }`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>At least 8 characters</span>
                      </li>
                      <li
                        className={`flex items-center gap-2 font-sans text-[13px] leading-[18px] transition-colors ${
                          hasNumberOrSymbol ? 'text-[#101828]' : 'text-[#475467]'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 ${
                            hasNumberOrSymbol ? 'text-[#16a34a]' : 'text-[#344054]'
                          }`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Contains a number or symbol</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <label
                      htmlFor="confirm-password"
                      className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (resetError) setResetError('');
                        }}
                        placeholder="••••••••"
                        className="w-full h-[48px] sm:h-[50px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[15px] leading-[22px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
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

                  {resetError && (
                    <p role="alert" className="-mt-2 font-sans text-[12.5px] text-[#d92d20]">
                      {resetError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-1 w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] text-white font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
                  >
                    {step === 'change' ? 'Change Password' : 'Reset Password'}
                  </button>
                </form>
              </>
            )}

            {/* Confirmation after Create New Password / Change Password succeeds */}
            {(step === 'reset' || step === 'change') && resetDone && (
              <>
                <h1 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[34px] sm:leading-[40px] tracking-[-0.02em] text-[#0a0a0a]">
                  {step === 'change'
                    ? 'Password Changed Successfully'
                    : 'Password Reset Successful'}
                </h1>
                <p className="mt-3 sm:mt-4 font-sans font-normal text-[14px] sm:text-[15px] leading-[22px] text-[#667085] max-w-[360px]">
                  {step === 'change'
                    ? 'Your password has been updated. Your ATIRC account is now secured with your new password.'
                    : 'Your password has been updated. You can now log in to your ATIRC account with your new password.'}
                </p>
                <button
                  type="button"
                  onClick={
                    step === 'change'
                      ? onBackFromChange ?? onGoHome
                      : onBackToLogin
                  }
                  className="mt-8 w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] text-white font-sans font-semibold text-[15px] leading-[22px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
                >
                  {step === 'change' ? 'Back to Resources' : 'Back to Login'}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
