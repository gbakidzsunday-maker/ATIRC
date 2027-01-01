import { SEED_ACTIVITY_LOG, SEED_SETTINGS, SEED_STAFF } from '../mocks/seed';
import { ActivityLogEntry, AdminSettings, AdminUser } from '../types';
import {
  getStoredAdminUser,
  logActivity,
  readStore,
  setStoredAdminUser,
  withDelay,
  writeStore,
} from './storage';

export const authService = {
  getCurrentUser(): AdminUser | null {
    return getStoredAdminUser();
  },

  async login(email: string, password: string): Promise<AdminUser> {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    const trimmed = email.trim().toLowerCase();
    const staff = readStore<AdminUser[]>('staff', SEED_STAFF);
    const match = staff.find((s) => s.email.toLowerCase() === trimmed);

    // Single generic error message so login never leaks which field was wrong
    if (!match || !match.active || password.length < 4) {
      throw new Error('We could not sign you in with those details. Please try again.');
    }

    const updated = { ...match, lastActive: new Date().toISOString() };
    writeStore(
      'staff',
      staff.map((s) => (s.id === updated.id ? updated : s))
    );
    setStoredAdminUser(updated);
    logActivity('Signed in to admin panel', 'Auth', updated.email);
    return updated;
  },

  logout(): void {
    const actor = getStoredAdminUser();
    if (actor) {
      logActivity('Signed out', 'Auth', actor.email);
    }
    setStoredAdminUser(null);
  },

  async requestPasswordReset(email: string): Promise<void> {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      throw new Error('Enter a valid email address.');
    }
  },
};

export const settingsService = {
  async get(): Promise<AdminSettings> {
    return withDelay(() => readStore<AdminSettings>('settings', SEED_SETTINGS));
  },

  async save(next: AdminSettings): Promise<AdminSettings> {
    // Save settings directly without failing on simulateErrors so user can always disable it
    await new Promise((resolve) => window.setTimeout(resolve, 180));
    writeStore('settings', next);
    logActivity('Updated admin settings', 'Settings', next.organisationName);
    return next;
  },
};

export const activityService = {
  async list(search = ''): Promise<ActivityLogEntry[]> {
    return withDelay(() => {
      const q = search.trim().toLowerCase();
      return readStore<ActivityLogEntry[]>('activity_log', SEED_ACTIVITY_LOG).filter((e) =>
        !q
          ? true
          : e.actorName.toLowerCase().includes(q) ||
            e.action.toLowerCase().includes(q) ||
            e.targetLabel.toLowerCase().includes(q)
      );
    });
  },
};
