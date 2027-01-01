import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';
import { AtircLogo } from '../../../components/AtircLogo';
import { authService } from '../../services/systemService';
import { AdminUser } from '../../types';
import { adminInputClass, adminPrimaryBtnClass, FormField } from '../../components/FormField';

interface LoginPageProps {
  onLogin: (user: AdminUser) => void;
}

const DEMO_ACCOUNTS = [
  { label: 'Super Admin', email: 'admin@atirc.org.ng' },
  { label: 'Editor', email: 'editor@atirc.org.ng' },
  { label: 'Reviewer', email: 'reviewer@atirc.org.ng' },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('We could not sign you in with those details. Please try again.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await authService.login(email, password);
      onLogin(user);
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'We could not sign you in with those details. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f9f0f2] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-[440px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <AtircLogo variant="dark" />
          <p className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-[#667085]">
            <Lock className="h-3.5 w-3.5 text-[#cf1c25]" aria-hidden="true" />
            <span>Staff Workspace</span>
          </p>
          <h1 className="mt-2 font-display font-bold text-[30px] leading-[36px] text-[#101828]">
            Admin Sign In
          </h1>
          <p className="mt-1.5 font-sans text-[14px] leading-[20px] text-[#667085]">
            Sign in with your ATIRC staff email to manage applications and content.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#eaecf0] bg-white p-6 sm:p-8 shadow-[0_12px_32px_rgba(16,24,40,0.06)]">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-3 text-[13.5px] text-[#b42318]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <FormField label="Work Email" htmlFor="admin-login-email" required>
              <input
                id="admin-login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@atirc.org.ng"
                className={adminInputClass}
                required
              />
            </FormField>

            <FormField label="Password" htmlFor="admin-login-password" required>
              <div className="relative">
                <input
                  id="admin-login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`${adminInputClass} pr-11`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#667085] hover:text-[#101828] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </FormField>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="font-sans text-[13px] font-medium text-[#cf1c25] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`${adminPrimaryBtnClass} w-full h-[46px]`}
            >
              {submitting ? 'Signing in…' : 'Log in'}
            </button>
          </form>

          <div className="mt-6 border-t border-[#eaecf0] pt-4">
            <p className="font-sans text-[12px] font-medium text-[#667085] mb-2">
              Prototype demo accounts (any password, 4+ characters):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DEMO_ACCOUNTS.map((acct) => (
                <button
                  key={acct.email}
                  type="button"
                  onClick={() => {
                    setEmail(acct.email);
                    setPassword('demo1234');
                    setError(null);
                  }}
                  className="rounded-[6px] border border-[#eaecf0] bg-[#f9fafb] px-2.5 py-1 font-sans text-[12px] font-medium text-[#344054] hover:border-[#cf1c25] hover:text-[#cf1c25] cursor-pointer transition-colors"
                >
                  {acct.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
