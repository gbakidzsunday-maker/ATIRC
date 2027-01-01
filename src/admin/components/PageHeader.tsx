import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  backLink?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  action,
  backLink,
}) => (
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0">
      {backLink && <div className="mb-2">{backLink}</div>}
      <h1 className="font-sans font-semibold text-[24px] leading-[32px] tracking-[-0.015em] text-[#101828]">
        {title}
      </h1>
      {description && (
        <p className="mt-1 font-sans text-[14px] leading-[20px] text-[#667085] max-w-[680px]">
          {description}
        </p>
      )}
    </div>
    {action && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{action}</div>}
  </div>
);
