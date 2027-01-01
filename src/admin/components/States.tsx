import React from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import { adminSecondaryBtnClass } from './FormField';

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="rounded-[12px] border border-[#eaecf0] bg-white px-6 py-12 text-center">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f9fafb] border border-[#eaecf0] text-[#667085]">
      <Inbox className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
    </div>
    <h3 className="mt-4 font-sans text-[16px] font-semibold text-[#101828]">{title}</h3>
    <p className="mx-auto mt-1.5 max-w-[420px] font-sans text-[14px] text-[#667085]">
      {description}
    </p>
    {action && <div className="mt-5 flex justify-center">{action}</div>}
  </div>
);

export const ErrorState: React.FC<{
  message: string;
  onRetry: () => void;
}> = ({ message, onRetry }) => (
  <div
    role="alert"
    className="rounded-[12px] border border-[#fecdca] bg-[#fef3f2] px-6 py-8 text-center"
  >
    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#fecdca] text-[#b42318]">
      <AlertCircle className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
    </div>
    <h3 className="mt-3 font-sans text-[15px] font-semibold text-[#912018]">
      Something went wrong
    </h3>
    <p className="mx-auto mt-1 max-w-[440px] font-sans text-[13.5px] text-[#b42318]">
      {message}
    </p>
    <div className="mt-4">
      <button type="button" onClick={onRetry} className={adminSecondaryBtnClass}>
        Try again
      </button>
    </div>
  </div>
);

export const SkeletonRows: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden divide-y divide-[#eaecf0]">
    <div className="h-11 bg-[#f9fafb]" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 px-5 py-4 animate-pulse">
        <div className="h-4 w-24 rounded bg-[#eaecf0]" />
        <div className="h-4 flex-1 rounded bg-[#f2f4f7]" />
        <div className="hidden sm:block h-4 w-28 rounded bg-[#eaecf0]" />
        <div className="h-6 w-20 rounded-full bg-[#f2f4f7]" />
      </div>
    ))}
  </div>
);
