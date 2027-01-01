import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { adminDangerBtnClass, adminInputClass, adminPrimaryBtnClass, adminSecondaryBtnClass } from './FormField';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  requireTypedWord?: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  requireTypedWord,
  loading = false,
  onCancel,
  onConfirm,
}) => {
  const [typed, setTyped] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setTyped('');
      return;
    }
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const els = dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (els.length === 0) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onCancel]);

  if (!open) return null;

  const canConfirm = !requireTypedWord || typed.trim() === requireTypedWord;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]"
      onClick={onCancel}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] rounded-[12px] border border-[#eaecf0] bg-white p-6 shadow-[0_24px_48px_rgba(16,24,40,0.2)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="confirm-dialog-title"
            className="font-sans text-[18px] font-semibold leading-[26px] text-[#101828]"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onCancel}
            className="rounded-[6px] p-1 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 font-sans text-[14px] leading-[20px] text-[#667085]">
          {description}
        </p>

        {requireTypedWord && (
          <div className="mt-4">
            <label
              htmlFor="confirm-typed-input"
              className="block font-sans text-[13px] font-medium text-[#344054] mb-1.5"
            >
              Type <strong>{requireTypedWord}</strong> to confirm
            </label>
            <input
              id="confirm-typed-input"
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className={adminInputClass}
              placeholder={requireTypedWord}
            />
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className={adminSecondaryBtnClass}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={!canConfirm || loading}
            onClick={onConfirm}
            className={tone === 'danger' ? adminDangerBtnClass : adminPrimaryBtnClass}
          >
            {loading ? 'Saving…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
