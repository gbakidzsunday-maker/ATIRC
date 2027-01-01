import React, { useRef, useState } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import { validateDocumentFile, validateImageFile } from '../lib/validation';
import { formatFileSize } from '../lib/dates';

interface FileUploadProps {
  label: string;
  mode: 'image' | 'document';
  valueUrl?: string;
  valueName?: string;
  valueSize?: number;
  multiple?: boolean;
  onSelect: (file: File, previewUrl: string) => void;
  onClear?: () => void;
  help?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  mode,
  valueUrl,
  valueName,
  valueSize,
  onSelect,
  onClear,
  help,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accept = mode === 'image' ? '.jpg,.jpeg,.png,.webp' : '.pdf,.doc,.docx';

  const processFile = (file: File) => {
    const err = mode === 'image' ? validateImageFile(file) : validateDocumentFile(file);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    if (mode === 'image') {
      const reader = new FileReader();
      reader.onload = () => {
        onSelect(file, typeof reader.result === 'string' ? reader.result : '');
      };
      reader.readAsDataURL(file);
    } else {
      onSelect(file, URL.createObjectURL(file));
    }
  };

  return (
    <div className="space-y-1.5">
      <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
        {label}
      </span>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) processFile(file);
        }}
      />

      {valueUrl ? (
        <div className="flex items-center justify-between gap-3 rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] p-3">
          <div className="flex items-center gap-3 min-w-0">
            {mode === 'image' ? (
              <img
                src={valueUrl}
                alt={valueName || label}
                className="h-12 w-12 rounded-[6px] object-cover border border-[#eaecf0] shrink-0"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-white border border-[#eaecf0] text-[#cf1c25] shrink-0">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate font-sans text-[13.5px] font-medium text-[#101828]">
                {valueName || (mode === 'image' ? 'Uploaded image' : 'Attached document')}
              </p>
              <p className="font-sans text-[12px] text-[#667085]">
                {valueSize ? formatFileSize(valueSize) : 'Ready'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer"
            >
              Replace
            </button>
            {onClear && (
              <button
                type="button"
                aria-label="Remove file"
                onClick={onClear}
                className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#eaecf0] hover:text-[#101828] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) processFile(file);
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`flex flex-col items-center justify-center gap-1.5 rounded-[8px] border border-dashed px-4 py-5 text-center cursor-pointer transition-colors ${
            dragging
              ? 'border-[#cf1c25] bg-[#fee9ea]/40'
              : 'border-[#d0d5dd] bg-white hover:border-[#cf1c25] hover:bg-[#f9fafb]'
          }`}
        >
          <Upload className="h-5 w-5 text-[#667085]" aria-hidden="true" />
          <p className="font-sans text-[13.5px] font-medium text-[#344054]">
            Click to upload or drag and drop
          </p>
          <p className="font-sans text-[12px] text-[#667085]">
            {help ??
              (mode === 'image'
                ? 'JPG, PNG or WebP, up to 2 MB'
                : 'PDF or DOCX, up to 10 MB')}
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="font-sans text-[12.5px] text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
};
