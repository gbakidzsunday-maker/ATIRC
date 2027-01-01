import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AtircLogo } from '../../../components/AtircLogo';
import { authService } from '../../services/systemService';
import { adminInputClass, adminPrimaryBtnClass, FormField } from '../../components/FormField';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authService.requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enter a valid email address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f9f0f2] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-[440px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <AtircLogo variant="dark" />
          <h1 className="mt-5 font-display font-bold text-[28px] leading-[34px] text-[#101828]">
            Reset Password
          </h1>
          <p className="mt-1.5 font-sans text-[14px] text-[#667085]">
            Enter your ATIRC staff email and we will send reset instructions.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#eaecf0] bg-white p-6 sm:p-8 shadow-[0_12px_32px_rgba(16,24,40,0.06)]">
          {sent ? (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfdf3] text-[#16a34a]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-sans text-[18px] font-semibold text-[#101828]">
                Check your inbox
              </h2>
              <p className="font-sans text-[14px] text-[#667085]">
                If an active staff account matches <strong>{email}</strong>, a password reset link
                has been sent.
              </p>
              <Link to="/login" className={`${adminPrimaryBtnClass} w-full`}>
                Back to sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <FormField label="Work Email" htmlFor="reset-email" error={error} required>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@atirc.org.ng"
                  className={adminInputClass}
                  required
                />
              </FormField>

              <button
                type="submit"
                disabled={loading}
                className={`${adminPrimaryBtnClass} w-full h-[46px]`}
              >
                {loading ? 'Sending…' : 'Send reset link'}
              </button>

              <div className="pt-2 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-medium text-[#344054] hover:text-[#cf1c25]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to sign in</span>
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
