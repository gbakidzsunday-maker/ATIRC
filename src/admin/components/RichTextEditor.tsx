import React from 'react';
import { Bold, Heading2, Heading3, Link2, List, ListOrdered, Plus, Trash2 } from 'lucide-react';
import { RichBlock } from '../types';
import { adminInputClass, adminTextareaClass } from './FormField';

interface RichTextEditorProps {
  blocks: RichBlock[];
  onChange: (blocks: RichBlock[]) => void;
  disabled?: boolean;
}

export const RichTextRenderer: React.FC<{ blocks: RichBlock[] }> = ({ blocks }) => (
  <div className="space-y-3 text-[#344054] font-sans text-[14.5px] leading-[23px]">
    {blocks.map((block, idx) => {
      if (block.type === 'h2') {
        return (
          <h2 key={idx} className="font-display font-bold text-[22px] text-[#101828] pt-2">
            {block.text}
          </h2>
        );
      }
      if (block.type === 'h3') {
        return (
          <h3 key={idx} className="font-sans font-semibold text-[16.5px] text-[#101828] pt-1">
            {block.text}
          </h3>
        );
      }
      if (block.type === 'ul') {
        return (
          <ul key={idx} className="list-disc pl-5 space-y-1">
            {block.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        );
      }
      if (block.type === 'ol') {
        return (
          <ol key={idx} className="list-decimal pl-5 space-y-1">
            {block.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ol>
        );
      }
      const safeHref =
        block.linkUrl && /^(https?:\/\/|\/|#)/i.test(block.linkUrl)
          ? block.linkUrl
          : undefined;
      return (
        <p key={idx} className={block.bold ? 'font-semibold text-[#101828]' : ''}>
          {block.text}{' '}
          {safeHref && block.linkText && (
            <a
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cf1c25] underline"
            >
              {block.linkText}
            </a>
          )}
        </p>
      );
    })}
  </div>
);

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  blocks,
  onChange,
  disabled = false,
}) => {
  const addBlock = (type: RichBlock['type']) => {
    const next: RichBlock =
      type === 'ul'
        ? { type: 'ul', items: [''] }
        : type === 'ol'
          ? { type: 'ol', items: [''] }
          : type === 'h2'
            ? { type: 'h2', text: '' }
            : type === 'h3'
              ? { type: 'h3', text: '' }
              : { type: 'p', text: '' };
    onChange([...blocks, next]);
  };

  const updateBlock = (index: number, nextBlock: RichBlock) => {
    const copy = [...blocks];
    copy[index] = nextBlock;
    onChange(copy);
  };

  const removeBlock = (index: number) => {
    onChange(blocks.filter((_, i) => i !== index));
  };

  return (
    <div className="rounded-[10px] border border-[#d0d5dd] bg-white overflow-hidden">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[#eaecf0] bg-[#f9fafb] px-3 py-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => addBlock('h2')}
          className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer disabled:opacity-50"
          aria-label="Add heading"
        >
          <Heading2 className="h-4 w-4" aria-hidden="true" />
          <span>H2</span>
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => addBlock('h3')}
          className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer disabled:opacity-50"
          aria-label="Add subheading"
        >
          <Heading3 className="h-4 w-4" aria-hidden="true" />
          <span>H3</span>
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => addBlock('p')}
          className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer disabled:opacity-50"
          aria-label="Add paragraph"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Paragraph</span>
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => addBlock('ul')}
          className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer disabled:opacity-50"
          aria-label="Add bullet list"
        >
          <List className="h-4 w-4" aria-hidden="true" />
          <span>Bullets</span>
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => addBlock('ol')}
          className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#344054] hover:bg-[#eaecf0] cursor-pointer disabled:opacity-50"
          aria-label="Add numbered list"
        >
          <ListOrdered className="h-4 w-4" aria-hidden="true" />
          <span>Numbered</span>
        </button>
      </div>

      <div className="p-3.5 space-y-3">
        {blocks.length === 0 && (
          <p className="text-[13px] text-[#667085] py-4 text-center">
            No content blocks yet. Use the toolbar above to add headings, paragraphs, lists, or links.
          </p>
        )}

        {blocks.map((block, idx) => (
          <div
            key={idx}
            className="rounded-[8px] border border-[#eaecf0] bg-[#fcfcfd] p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085]">
                {block.type === 'h2'
                  ? 'Heading'
                  : block.type === 'h3'
                    ? 'Subheading'
                    : block.type === 'ul'
                      ? 'Bullet List'
                      : block.type === 'ol'
                        ? 'Numbered List'
                        : 'Paragraph'}
              </span>
              <div className="flex items-center gap-1">
                {block.type === 'p' && (
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label="Toggle bold"
                    onClick={() => updateBlock(idx, { ...block, bold: !block.bold })}
                    className={`rounded p-1 cursor-pointer ${
                      block.bold ? 'bg-[#fee9ea] text-[#cf1c25]' : 'text-[#667085] hover:bg-[#eaecf0]'
                    }`}
                  >
                    <Bold className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  disabled={disabled}
                  aria-label="Remove block"
                  onClick={() => removeBlock(idx)}
                  className="rounded p-1 text-[#667085] hover:bg-[#fef3f2] hover:text-[#b42318] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {block.type === 'ul' || block.type === 'ol' ? (
              <textarea
                rows={3}
                disabled={disabled}
                value={block.items.join('\n')}
                onChange={(e) =>
                  updateBlock(idx, {
                    ...block,
                    items: e.target.value.split('\n'),
                  })
                }
                placeholder="One item per line"
                className={adminTextareaClass}
              />
            ) : block.type === 'p' ? (
              <div className="space-y-2">
                <textarea
                  rows={3}
                  disabled={disabled}
                  value={block.text}
                  onChange={(e) => updateBlock(idx, { ...block, text: e.target.value })}
                  placeholder="Write paragraph text…"
                  className={adminTextareaClass}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="relative">
                    <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#98a2b3]" />
                    <input
                      type="text"
                      disabled={disabled}
                      value={block.linkText ?? ''}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, linkText: e.target.value })
                      }
                      placeholder="Optional link label"
                      className={`${adminInputClass} h-[38px] pl-8 text-[13px]`}
                    />
                  </div>
                  <input
                    type="text"
                    disabled={disabled}
                    value={block.linkUrl ?? ''}
                    onChange={(e) =>
                      updateBlock(idx, { ...block, linkUrl: e.target.value })
                    }
                    placeholder="https://… (optional)"
                    className={`${adminInputClass} h-[38px] text-[13px]`}
                  />
                </div>
              </div>
            ) : (
              <input
                type="text"
                disabled={disabled}
                value={block.text}
                onChange={(e) => updateBlock(idx, { ...block, text: e.target.value })}
                placeholder={block.type === 'h2' ? 'Section heading…' : 'Subheading…'}
                className={`${adminInputClass} h-[40px]`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
