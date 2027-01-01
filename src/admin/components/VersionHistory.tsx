import React from 'react';
import { History, RotateCcw } from 'lucide-react';
import { VersionSnapshot } from '../types';
import { formatDateTime } from '../lib/dates';

interface VersionHistoryProps<T> {
  versions: VersionSnapshot<T>[];
  onRestore: (snapshot: VersionSnapshot<T>) => void;
  disabled?: boolean;
}

export function VersionHistory<T>({
  versions,
  onRestore,
  disabled = false,
}: VersionHistoryProps<T>) {
  return (
    <div className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
      <div className="flex items-center gap-2 border-b border-[#eaecf0] bg-[#f9fafb] px-4 py-3">
        <History className="h-4 w-4 text-[#667085]" aria-hidden="true" />
        <h3 className="font-sans text-[13.5px] font-semibold text-[#101828]">
          Version History
        </h3>
      </div>

      {versions.length === 0 ? (
        <p className="p-4 font-sans text-[13px] text-[#667085]">
          No previous versions saved yet.
        </p>
      ) : (
        <ul className="divide-y divide-[#eaecf0] max-h-[320px] overflow-y-auto">
          {versions.map((ver, idx) => (
            <li key={ver.id} className="p-3.5 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-sans text-[13px] font-medium text-[#101828]">
                  {ver.summary}
                  {idx === 0 && (
                    <span className="ml-2 rounded-full bg-[#ecfdf3] px-2 py-0.5 text-[11px] font-medium text-[#15803d]">
                      Latest
                    </span>
                  )}
                </p>
                <p className="mt-0.5 font-sans text-[12px] text-[#667085]">
                  {ver.author} · {formatDateTime(ver.savedAt)}
                </p>
              </div>
              {idx > 0 && !disabled && (
                <button
                  type="button"
                  onClick={() => onRestore(ver)}
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[#d0d5dd] bg-white px-2.5 py-1 text-[12px] font-medium text-[#344054] hover:bg-[#f9fafb] cursor-pointer shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Restore</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
