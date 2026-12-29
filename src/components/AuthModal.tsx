import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Eye, EyeOff, X } from 'lucide-react';
import { AtircLogo } from './AtircLogo';

export type AuthModalMode = 'login' | 'signup' | 'forgot';

export interface AuthenticatedUser {
  name: string;
  email: string;
  avatar: string;
  phone?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  contextNotice?: string;
  customHeading?: string;
  customSubtitle?: string;
  customSubtitleLine2?: string;
  onClose: () => void;
  onLoginSuccess?: (user: AuthenticatedUser) => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] shrink-0" aria-hidden="true">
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

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  contextNotice = '',
  customHeading,
  customSubtitle,
  customSubtitleLine2,
  onClose,
  onLoginSuccess,
  onForgotPassword,
  onSignUp,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorToast, setErrorToast] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [notice, setNotice] = useState('');

  const emailInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setMode(initialMode);
      setErrorToast('');
      setPasswordError(false);
      setNotice('');
      setShowPassword(false);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: AuthModalMode) => {
    setMode(nextMode);
    setErrorToast('');
    setPasswordError(false);
    setNotice('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorToast('');
    setPasswordError(false);
    setNotice('');

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'signup' && !name.trim()) {
      setErrorToast('Please enter your full name to create your account.');
      return;
    }

    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      if (mode === 'login') {
        setPasswordError(true);
        setErrorToast(
          'Sorry, we don’t seem to recognize your email or password. Kindly try again or reset your password.'
        );
      } else {
        setErrorToast('Please enter a valid email address.');
      }
      return;
    }

    if (mode !== 'forgot' && password.length < 6) {
      setPasswordError(true);
      setErrorToast(
        mode === 'login'
          ? 'Sorry, we don’t seem to recognize your email or password. Kindly try again or reset your password.'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    if (mode === 'forgot') {
      setNotice('Password reset will be available once account authentication is enabled.');
    } else if (mode === 'signup') {
      if (onLoginSuccess) {
        onLoginSuccess({
          name: name.trim(),
          email: trimmedEmail,
          avatar: '/assets/about/team-lasisi-full.png',
        });
      } else {
        setNotice('Account registration will be available once account authentication is enabled.');
      }
    } else {
      if (onLoginSuccess) {
        const localPart = trimmedEmail.split('@')[0] || 'Member';
        const formattedName = localPart
          .split(/[._-]+/)
          .filter(Boolean)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ');
        onLoginSuccess({
          name: formattedName || 'Olivia Rhye',
          email: trimmedEmail,
          avatar: '/assets/about/team-lasisi-full.png',
        });
      } else {
        setNotice('Sign-in will be available once account authentication is enabled.');
      }
    }
  };

  const handleGoogleClick = () => {
    setErrorToast('');
    setPasswordError(false);
    setNotice('Google sign-in will be available once account authentication is enabled.');
  };

  const heading =
    mode === 'signup'
      ? 'Create your account'
      : mode === 'forgot'
        ? 'Reset your password'
        : customHeading || 'Log in to your account';

  const subtitle =
    mode === 'signup'
      ? 'Start your journey with ATIRC today.'
      : mode === 'forgot'
        ? 'Enter your email and we’ll send you a reset link.'
        : customSubtitle || 'Welcome back! Please enter your details.';

  const subtitleLine2 = mode === 'login' ? customSubtitleLine2 : undefined;

  const primaryLabel =
    mode === 'signup'
      ? 'Sign up'
      : mode === 'forgot'
        ? 'Send reset link'
        : 'Sign in';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6 md:py-12 backdrop-blur-[8px]"
      style={{
        background:
          'linear-gradient(0deg, rgba(28, 1, 1, 0.4), rgba(28, 1, 1, 0.4)), linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4))',
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative w-full max-w-[440px] md:max-w-[920px] lg:max-w-[1161px]"
      >
        {/* Top-right Error Notification Toast overlapping modal corner */}
        {errorToast && (
          <div
            role="alert"
            aria-live="assertive"
            className="fixed top-4 left-4 right-4 mx-auto md:mx-0 md:left-auto md:absolute md:-top-[26px] md:-right-3 lg:-right-[32px] xl:-right-[40px] 2xl:-right-[76px] z-[60] w-auto md:w-[440px] lg:w-[458px] max-w-[458px] rounded-[6px] bg-[#fff6f7] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_28px_rgba(19,3,4,0.14)] flex items-center gap-3.5"
          >
            <AlertCircle
              className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] text-[#e02424] shrink-0"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <p className="font-sans font-normal text-[13.5px] sm:text-[14px] leading-[20px] tracking-[-0.005em] text-[#101828] flex-1">
              {errorToast}
            </p>
            <button
              type="button"
              onClick={() => setErrorToast('')}
              aria-label="Dismiss notification"
              className="text-[#98a2b3] hover:text-[#101828] cursor-pointer shrink-0 p-0.5 self-start transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="relative w-full max-h-[calc(100dvh-32px)] overflow-y-auto md:overflow-hidden rounded-[20px] bg-white shadow-[1px_6px_32px_rgba(0,0,0,0.06)] grid grid-cols-1 md:grid-cols-[42.5%_57.5%]">
          {/* Left: Crisp full-height portrait panel with documented #200808 bottom gradient */}
          <div className="hidden md:block relative bg-[#200808] md:min-h-[600px] lg:min-h-[720px]">
            <img
              src="/assets/login-portrait.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(32, 8, 8, 0) 47%, #200808 100%)',
              }}
            />
          </div>

          {/* Right: Clean white sign-in form */}
          <div className="relative bg-white px-6 py-9 sm:px-10 sm:py-12 md:px-12 lg:px-[108px] flex flex-col justify-center">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 sm:top-8 sm:right-10 inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:text-[#101828] hover:bg-[#f2f4f7] transition-colors cursor-pointer"
            >
              <X className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px]" strokeWidth={1.6} aria-hidden="true" />
            </button>

          <div className="w-full max-w-[452px] mx-auto">
            {/* Brand Header */}
            <div className="flex flex-col items-center text-center mb-8 sm:mb-[44px]">
              <AtircLogo variant="dark" className="w-[118px] h-[32px] mb-5 sm:mb-6" />
              <h2
                id="auth-modal-title"
                className="font-sans font-semibold text-[24px] sm:text-[30px] leading-[32px] sm:leading-[38px] tracking-[-0.015em] text-[#101828]"
              >
                {heading}
              </h2>
              <p className="mt-2.5 sm:mt-3 font-sans font-normal text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] text-[#667085]">
                {subtitle}
              </p>
              {subtitleLine2 && (
                <p className="mt-2 font-sans font-normal text-[14px] sm:text-[15.5px] leading-[22px] sm:leading-[24px] text-[#667085]">
                  {subtitleLine2}
                </p>
              )}
              {contextNotice && mode === 'login' && (
                <p
                  role="status"
                  className="mt-4 w-full font-sans text-[13px] font-medium leading-[19px] text-[#801719] bg-[#fff5f5] border border-[#f8d7da] rounded-[8px] px-3.5 py-2.5"
                >
                  {contextNotice}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorToast) setErrorToast('');
                    }}
                    placeholder="Enter your name"
                    className="w-full h-[50px] sm:h-[52px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[15px] sm:text-[16px] leading-[24px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                >
                  Email
                </label>
                <input
                  ref={emailInputRef}
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorToast) setErrorToast('');
                  }}
                  placeholder="Enter your email"
                  className="w-full h-[50px] sm:h-[52px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[15px] sm:text-[16px] leading-[24px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block font-sans font-medium text-[14px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      aria-invalid={passwordError || undefined}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError(false);
                        if (errorToast) setErrorToast('');
                      }}
                      placeholder="••••••••"
                      className={`w-full h-[50px] sm:h-[52px] pl-3.5 ${
                        passwordError ? 'pr-16' : 'pr-10'
                      } rounded-[8px] bg-white border text-[15px] sm:text-[16px] leading-[24px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:ring-2 transition-colors ${
                        passwordError
                          ? 'border-[#fda29b] focus:border-[#fda29b] focus:ring-[#fee4e2]'
                          : 'border-[#d0d5dd] focus:border-[#cf1c25] focus:ring-[#fee9ea]'
                      }`}
                    />
                    {passwordError && (
                      <AlertCircle
                        className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[#d92d20]"
                        aria-hidden="true"
                      />
                    )}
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
                </div>
              )}

              {mode === 'login' && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <label className="inline-flex items-center gap-2 font-sans font-medium text-[14px] leading-[20px] text-[#344054] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-[16px] h-[16px] rounded-[4px] border border-[#d0d5dd] accent-[#cf1c25] cursor-pointer"
                    />
                    <span>Remember for 30 days</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (onForgotPassword) {
                        onForgotPassword();
                      } else {
                        switchMode('forgot');
                      }
                    }}
                    className="font-sans font-semibold text-[14px] leading-[20px] text-[#c64141] hover:text-[#801719] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Forgot password
                  </button>
                </div>
              )}

              {notice && (
                <p
                  role="status"
                  className="font-sans text-[13px] leading-[18px] text-[#801719] bg-[#fee9ea] border border-[#f5c2c5] rounded-[8px] px-3 py-2"
                >
                  {notice}
                </p>
              )}

              <button
                type="submit"
                className="mt-1 w-full h-[52px] sm:h-[56px] rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] border border-[#d95656] text-white font-sans font-semibold text-[15px] sm:text-[16px] leading-[24px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
              >
                {primaryLabel}
              </button>

              {mode !== 'forgot' && (
                <button
                  type="button"
                  onClick={handleGoogleClick}
                  className="w-full h-[52px] sm:h-[56px] rounded-[8px] bg-white hover:bg-[#f9fafb] active:bg-[#f2f4f7] border border-[#d0d5dd] text-[#344054] font-sans font-semibold text-[15px] sm:text-[16px] leading-[24px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] flex items-center justify-center gap-3 transition-colors cursor-pointer"
                >
                  <GoogleMark />
                  <span>{mode === 'signup' ? 'Sign up with Google' : 'Sign in with Google'}</span>
                </button>
              )}
            </form>

            {/* Footer mode switcher */}
            <p className="mt-7 sm:mt-8 text-center font-sans text-[14px] leading-[20px] text-[#667085]">
              {mode === 'login' && (
                <>
                  Don’t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      if (onSignUp) {
                        onSignUp();
                      } else {
                        switchMode('signup');
                      }
                    }}
                    className="font-semibold text-[#c64141] hover:text-[#801719] cursor-pointer"
                  >
                    Sign up
                  </button>
                </>
              )}
              {mode === 'signup' && (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#c64141] hover:text-[#801719] cursor-pointer"
                  >
                    Log in
                  </button>
                </>
              )}
              {mode === 'forgot' && (
                <>
                  Remember your password?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#c64141] hover:text-[#801719] cursor-pointer"
                  >
                    Back to log in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
