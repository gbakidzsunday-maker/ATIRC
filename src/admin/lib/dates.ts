export function formatDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatFileSize(bytes?: number): string {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatNaira(amount: number): string {
  if (amount <= 0) return 'Free';
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function isClosingWithinDays(isoDate: string, days = 7): boolean {
  if (!isoDate) return false;
  const target = new Date(`${isoDate}T23:59:59`).getTime();
  const now = Date.now();
  if (Number.isNaN(target) || target < now) return false;
  return target - now <= days * 24 * 60 * 60 * 1000;
}

export function daysUntil(isoDate: string): number {
  const target = new Date(`${isoDate}T23:59:59`).getTime();
  return Math.max(0, Math.ceil((target - Date.now()) / (24 * 60 * 60 * 1000)));
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
