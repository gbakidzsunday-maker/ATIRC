import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import { AtircLogo } from './AtircLogo';

export type AuthModalMode = 'login' | 'signup' | 'forgot';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  onClose: () => void;
}

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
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
  onClose,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const emailInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError('');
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
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: AuthModalMode) => {
    setMode(nextMode);
    setError('');
    setNotice('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode !== 'forgot' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'forgot') {
      setNotice('Password reset will be available once account authentication is enabled.');
    } else if (mode === 'signup') {
      setNotice('Account registration will be available once account authentication is enabled.');
    } else {
      setNotice('Sign-in will be available once account authentication is enabled.');
    }
  };

  const handleGoogleClick = () => {
    setError('');
    setNotice('Google sign-in will be available once account authentication is enabled.');
  };

  const heading =
    mode === 'signup'
      ? 'Create your account'
      : mode === 'forgot'
        ? 'Reset your password'
        : 'Log in to your account';

  const subtitle =
    mode === 'signup'
      ? 'Start your journey with ATIRC today.'
      : mode === 'forgot'
        ? 'Enter your email and we’ll send you a reset link.'
        : 'Welcome back! Please enter your details.';

  const primaryLabel =
    mode === 'signup'
      ? 'Sign up'
      : mode === 'forgot'
        ? 'Send reset link'
        : 'Sign in';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1a090b]/40 backdrop-blur-[10px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative w-full max-w-[440px] md:max-w-[840px] lg:max-w-[900px] max-h-[calc(100dvh-32px)] overflow-y-auto md:overflow-hidden rounded-[16px] bg-white shadow-[0_24px_72px_rgba(19,3,4,0.3)] grid grid-cols-1 md:grid-cols-[46%_54%]"
      >
        {/* Left: Crisp full-height portrait panel */}
        <div className="hidden md:block relative bg-[#2d1414] md:min-h-[560px] lg:min-h-[600px]">
          <img
            src="/assets/login-portrait.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </div>

        {/* Right: Clean white login form */}
        <div className="relative bg-white px-6 py-8 sm:px-10 sm:py-10 md:px-11 lg:px-12 flex flex-col justify-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 inline-flex items-center justify-center w-10 h-10 rounded-[8px] text-[#667085] hover:text-charcoal hover:bg-[#f2f4f7] transition-colors cursor-pointer"
          >
            <X className="w-[20px] h-[20px]" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="w-full max-w-[360px] mx-auto">
            {/* Brand Header */}
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7">
              <AtircLogo variant="dark" className="h-[26px] sm:h-[28px] mb-5" />
              <h2
                id="auth-modal-title"
                className="font-sans font-semibold text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] tracking-[-0.015em] text-[#101828]"
              >
                {heading}
              </h2>
              <p className="mt-1.5 font-sans font-normal text-[13px] sm:text-[14px] leading-[20px] text-[#667085]">
                {subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block font-sans font-medium text-[13px] leading-[18px] text-[#344054] mb-1.5"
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
                      if (error) setError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full h-[44px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#d91f26] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block font-sans font-medium text-[13px] leading-[18px] text-[#344054] mb-1.5"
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
                    if (error) setError('');
                  }}
                  placeholder="Enter your email"
                  className="w-full h-[44px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#d91f26] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block font-sans font-medium text-[13px] leading-[18px] text-[#344054] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="••••••••"
                      className="w-full h-[44px] pl-3.5 pr-10 rounded-[8px] bg-white border border-[#d0d5dd] text-[14px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#d91f26] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#667085] hover:text-charcoal cursor-pointer"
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
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <label className="inline-flex items-center gap-2 font-sans font-medium text-[13px] text-[#344054] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-[15px] h-[15px] rounded-[4px] border border-[#d0d5dd] accent-[#d91f26] cursor-pointer"
                    />
                    <span>Remember for 30 days</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="font-sans font-semibold text-[13px] text-[#d91f26] hover:text-[#801719] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Forgot password
                  </button>
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="font-sans text-[13px] leading-[18px] text-[#b42318] bg-[#fef3f2] border border-[#fecdca] rounded-[8px] px-3 py-2"
                >
                  {error}
                </p>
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
                className="mt-1 w-full h-[44px] rounded-[8px] bg-[#d91f26] hover:bg-[#b9191f] active:bg-[#9c151a] text-white font-sans font-semibold text-[14px] leading-[20px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
              >
                {primaryLabel}
              </button>

              {mode !== 'forgot' && (
                <button
                  type="button"
                  onClick={handleGoogleClick}
                  className="w-full h-[44px] rounded-[8px] bg-white hover:bg-[#f9fafb] active:bg-[#f2f4f7] border border-[#d0d5dd] text-[#344054] font-sans font-semibold text-[14px] leading-[20px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                >
                  <GoogleMark />
                  <span>{mode === 'signup' ? 'Sign up with Google' : 'Sign in with Google'}</span>
                </button>
              )}
            </form>

            {/* Footer mode switcher */}
            <p className="mt-6 sm:mt-7 text-center font-sans text-[13px] leading-[18px] text-[#667085]">
              {mode === 'login' && (
                <>
                  Don’t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-[#d91f26] hover:text-[#801719] cursor-pointer"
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
                    className="font-semibold text-[#d91f26] hover:text-[#801719] cursor-pointer"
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
                    className="font-semibold text-[#d91f26] hover:text-[#801719] cursor-pointer"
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
  );
};
