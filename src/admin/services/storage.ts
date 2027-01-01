import { ActivityLogEntry, AdminSettings, AdminUser } from '../types';
import { SEED_ACTIVITY_LOG, SEED_SETTINGS } from '../mocks/seed';

export const ADMIN_AUTH_KEY = 'atirc_admin_user';

const PREFIX = 'atirc_admin_db_';
const DEFAULT_DELAY_MS = 220;

export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStore<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted preview browsers.
  }
}

export async function withDelay<T>(fn: () => T, ms = DEFAULT_DELAY_MS): Promise<T> {
  await new Promise((resolve) => window.setTimeout(resolve, ms));
  const settings = readStore<AdminSettings>('settings', SEED_SETTINGS);
  if (settings.simulateErrors) {
    throw new Error('Simulated network error. Disable error simulation in Settings or try again.');
  }
  return fn();
}

export function getStoredAdminUser(): AdminUser | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export function setStoredAdminUser(user: AdminUser | null): void {
  try {
    if (!user) {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    } else {
      window.localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(user));
    }
  } catch {
    // Ignore storage write errors.
  }
}

export function logActivity(
  action: string,
  targetType: string,
  targetLabel: string
): void {
  const actor = getStoredAdminUser();
  const list = readStore<ActivityLogEntry[]>('activity_log', SEED_ACTIVITY_LOG);
  const entry: ActivityLogEntry = {
    id: `act-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    actorName: actor?.name ?? 'System',
    actorRole: actor?.role ?? 'super_admin',
    action,
    targetType,
    targetLabel,
    at: new Date().toISOString(),
  };
  writeStore('activity_log', [entry, ...list].slice(0, 250));
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
