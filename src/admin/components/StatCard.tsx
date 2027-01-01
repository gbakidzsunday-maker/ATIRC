import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number | string;
  to?: string;
  helper?: string;
  icon: React.ReactNode;
  accent?: 'red' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  to,
  helper,
  icon,
  accent = 'neutral',
}) => {
  const content = (
    <div className="rounded-[12px] border border-[#eaecf0] bg-white p-5 transition-shadow hover:shadow-[0_4px_16px_rgba(16,24,40,0.06)] h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-sans text-[13px] font-medium text-[#667085]">{label}</p>
          <p className="mt-2 font-sans font-semibold text-[30px] leading-[36px] tracking-[-0.02em] text-[#101828] tabular-nums">
            {value}
          </p>
        </div>
        <span
          aria-hidden="true"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-[10px] shrink-0 ${
            accent === 'red'
              ? 'bg-[#fee9ea] text-[#cf1c25]'
              : 'bg-[#f9fafb] text-[#344054] border border-[#eaecf0]'
          }`}
        >
          {icon}
        </span>
      </div>
      {(helper || to) && (
        <div className="flex items-center justify-between gap-2 text-[13px] font-medium">
          <span className="text-[#667085]">{helper ?? 'View details'}</span>
          {to && (
            <span className="inline-flex items-center gap-1 text-[#cf1c25]">
              <span>Open</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#801719]">
        {content}
      </Link>
    );
  }
  return content;
};
