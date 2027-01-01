import React, { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';

interface PreviewPanelProps {
  title?: string;
  children: React.ReactNode;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  title = 'Website Preview',
  children,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[#eaecf0] bg-[#f9fafb] px-4 py-2.5">
        <span className="font-sans text-[13px] font-semibold text-[#344054]">{title}</span>
        <div className="inline-flex rounded-[8px] border border-[#d0d5dd] bg-white p-0.5">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            aria-label="Desktop preview"
            className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
              viewport === 'desktop'
                ? 'bg-[#fee9ea] text-[#cf1c25]'
                : 'text-[#667085] hover:text-[#101828]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            aria-label="Mobile preview"
            className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
              viewport === 'mobile'
                ? 'bg-[#fee9ea] text-[#cf1c25]'
                : 'text-[#667085] hover:text-[#101828]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      <div className="bg-[#f2f4f7] p-4 flex justify-center">
        <div
          className={`rounded-[10px] border border-[#eaecf0] bg-white p-5 sm:p-6 shadow-sm transition-all ${
            viewport === 'mobile' ? 'w-full max-w-[375px]' : 'w-full'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
