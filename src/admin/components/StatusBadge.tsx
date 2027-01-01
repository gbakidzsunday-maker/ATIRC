import React from 'react';

const STATUS_STYLE_MAP: Record<string, string> = {
  // PublishState
  draft: 'bg-[#f2f4f7] text-[#344054] border-[#eaecf0]',
  published: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  closed: 'bg-[#fff7ed] text-[#b45309] border-[#fed7aa]',
  archived: 'bg-[#f2f4f7] text-[#475467] border-[#d0d5dd]',
  // ReviewStatus
  New: 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]',
  'Under Review': 'bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]',
  Reviewed: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  // Decision
  Pending: 'bg-[#f2f4f7] text-[#344054] border-[#eaecf0]',
  Accepted: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  Declined: 'bg-[#fef3f2] text-[#b42318] border-[#fecdca]',
  // Payment
  Paid: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  Unpaid: 'bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]',
  Free: 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]',
  // Message state
  unread: 'bg-[#fee9ea] text-[#cf1c25] border-[#fecdd3]',
  read: 'bg-[#f2f4f7] text-[#344054] border-[#eaecf0]',
  // User status
  active: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  disabled: 'bg-[#fef3f2] text-[#b42318] border-[#fecdca]',
  inactive: 'bg-[#f2f4f7] text-[#475467] border-[#d0d5dd]',
  // Source
  website: 'bg-[#f9fafb] text-[#344054] border-[#eaecf0]',
  admin: 'bg-[#fee9ea] text-[#801719] border-[#fecdd3]',
};

const LABEL_MAP: Record<string, string> = {
  draft: 'Draft',
  published: 'Published',
  closed: 'Closed',
  archived: 'Archived',
  unread: 'Unread',
  read: 'Read',
  active: 'Active',
  disabled: 'Disabled',
  inactive: 'Inactive',
  website: 'Website',
  admin: 'Added by admin',
};

interface StatusBadgeProps {
  status: string;
  label?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  className = '',
}) => {
  const styles =
    STATUS_STYLE_MAP[status] ?? 'bg-[#f2f4f7] text-[#344054] border-[#eaecf0]';
  const text = label ?? LABEL_MAP[status] ?? status;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-sans text-[12px] font-medium leading-[18px] whitespace-nowrap ${styles} ${className}`}
    >
      {text}
    </span>
  );
};
