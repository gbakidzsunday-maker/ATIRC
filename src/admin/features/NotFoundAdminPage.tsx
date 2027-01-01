import React from 'react';
import { Link } from 'react-router-dom';
import { adminPrimaryBtnClass } from '../components/FormField';

export const NotFoundAdminPage: React.FC = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
    <p className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#cf1c25]">
      404
    </p>
    <h1 className="mt-2 font-sans text-[24px] font-semibold text-[#101828]">
      Admin page not found
    </h1>
    <p className="mt-1.5 max-w-[420px] font-sans text-[14px] text-[#667085]">
      The section you are looking for does not exist or may have moved.
    </p>
    <Link to="/" className={`${adminPrimaryBtnClass} mt-6`}>
      Return to dashboard
    </Link>
  </div>
);
