import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldOff } from 'lucide-react';
import { adminPrimaryBtnClass } from '../components/FormField';

export const AccessDeniedPage: React.FC = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fef3f2] border border-[#fecdca] text-[#b42318]">
      <ShieldOff className="h-6 w-6" aria-hidden="true" />
    </div>
    <h1 className="mt-4 font-sans text-[22px] font-semibold text-[#101828]">
      You don&apos;t have access
    </h1>
    <p className="mt-1.5 max-w-[420px] font-sans text-[14px] text-[#667085]">
      Your current staff role does not include permission to open this section. Contact a Super
      Admin if you need access.
    </p>
    <Link to="/" className={`${adminPrimaryBtnClass} mt-6`}>
      Back to dashboard
    </Link>
  </div>
);
