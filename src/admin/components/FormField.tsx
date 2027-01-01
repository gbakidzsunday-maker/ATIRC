import React from 'react';

export const adminInputClass =
  'w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] disabled:bg-[#f9fafb] disabled:text-[#667085] disabled:cursor-not-allowed transition-shadow';

export const adminTextareaClass =
  'w-full rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 py-2.5 font-sans text-[14px] leading-[20px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] disabled:bg-[#f9fafb] disabled:text-[#667085] resize-y transition-shadow';

export const adminSelectClass =
  'w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3 font-sans text-[14px] text-[#101828] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] disabled:bg-[#f9fafb] disabled:text-[#667085] cursor-pointer';

export const adminPrimaryBtnClass =
  'atirc-btn-gradient inline-flex items-center justify-center gap-2 h-[44px] px-4 rounded-[8px] font-sans text-[14px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#801719]';

export const adminSecondaryBtnClass =
  'inline-flex items-center justify-center gap-2 h-[44px] px-4 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-semibold text-[#344054] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#801719]';

export const adminDangerBtnClass =
  'inline-flex items-center justify-center gap-2 h-[44px] px-4 rounded-[8px] bg-[#b42318] hover:bg-[#912018] font-sans text-[14px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#801719]';

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  help?: string;
  error?: string | null;
  required?: boolean;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  help,
  error,
  required,
  children,
}) => (
  <div className="space-y-1.5">
    <label
      htmlFor={htmlFor}
      className="block font-sans text-[13.5px] font-medium text-[#344054]"
    >
      {label}
      {required && (
        <span className="ml-0.5 text-[#cf1c25]" aria-hidden="true">
          *
        </span>
      )}
    </label>
    {children}
    {error ? (
      <p role="alert" className="font-sans text-[12.5px] text-[#b42318]">
        {error}
      </p>
    ) : (
      help && <p className="font-sans text-[12.5px] text-[#667085]">{help}</p>
    )}
  </div>
);
