export function validateTitle(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Title is required.';
  if (trimmed.length > 120) return 'Title must be 120 characters or fewer.';
  return null;
}

export function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address.';
  }
  return null;
}

export function validateRequired(value: string, label: string): string | null {
  if (!value.trim()) return `${label} is required.`;
  return null;
}

export function validateFutureDeadline(isoDate: string): string | null {
  if (!isoDate) return 'Deadline date is required.';
  const target = new Date(`${isoDate}T23:59:59`);
  const now = new Date();
  if (Number.isNaN(target.getTime())) return 'Enter a valid date.';
  if (target.getTime() <= now.getTime()) {
    return 'Deadline must be in the future when publishing.';
  }
  return null;
}

export function validatePrice(value: number | string): string | null {
  const num = typeof value === 'string' ? Number(value) : value;
  if (Number.isNaN(num) || num < 0) return 'Price must be zero or more.';
  return null;
}

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
export const MAX_DOC_BYTES = 10 * 1024 * 1024;

export function validateImageFile(file: File): string | null {
  const lower = file.name.toLowerCase();
  const validExt =
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.png') ||
    lower.endsWith('.webp');
  if (!validExt) return 'Image must be JPG, PNG, or WebP.';
  if (file.size > MAX_IMAGE_BYTES) return 'Image must be 2 MB or smaller.';
  return null;
}

export function validateDocumentFile(file: File): string | null {
  const lower = file.name.toLowerCase();
  const validExt =
    lower.endsWith('.pdf') || lower.endsWith('.docx') || lower.endsWith('.doc');
  if (!validExt) return 'Document must be PDF or DOCX.';
  if (file.size > MAX_DOC_BYTES) return 'Document must be 10 MB or smaller.';
  return null;
}
