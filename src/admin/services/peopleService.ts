import { SEED_PLATFORM_USERS, SEED_STAFF } from '../mocks/seed';
import { AdminUser, PlatformUser, Role } from '../types';
import { logActivity, makeId, readStore, withDelay, writeStore } from './storage';

export const usersService = {
  async list(search = ''): Promise<PlatformUser[]> {
    return withDelay(() => {
      const q = search.trim().toLowerCase();
      return readStore<PlatformUser[]>('platform_users', SEED_PLATFORM_USERS).filter((u) =>
        !q ? true : u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    });
  },

  async get(id: string): Promise<PlatformUser | null> {
    return withDelay(
      () => readStore<PlatformUser[]>('platform_users', SEED_PLATFORM_USERS).find((u) => u.id === id) ?? null
    );
  },

  async setStatus(id: string, status: PlatformUser['status']): Promise<PlatformUser> {
    return withDelay(() => {
      const list = readStore<PlatformUser[]>('platform_users', SEED_PLATFORM_USERS);
      const idx = list.findIndex((u) => u.id === id);
      if (idx === -1) throw new Error('User not found.');
      const updated = { ...list[idx], status };
      list[idx] = updated;
      writeStore('platform_users', list);
      logActivity(status === 'disabled' ? 'Disabled user' : 'Re-enabled user', 'User', updated.email);
      return updated;
    });
  },

  async remove(id: string): Promise<void> {
    return withDelay(() => {
      const list = readStore<PlatformUser[]>('platform_users', SEED_PLATFORM_USERS);
      const target = list.find((u) => u.id === id);
      writeStore(
        'platform_users',
        list.filter((u) => u.id !== id)
      );
      if (target) logActivity('Deleted user account', 'User', target.email);
    });
  },
};

export const staffService = {
  async list(): Promise<AdminUser[]> {
    return withDelay(() => readStore<AdminUser[]>('staff', SEED_STAFF));
  },

  async invite(data: { name: string; email: string; role: Role; title: string }): Promise<AdminUser> {
    return withDelay(() => {
      const list = readStore<AdminUser[]>('staff', SEED_STAFF);
      if (list.some((s) => s.email.toLowerCase() === data.email.trim().toLowerCase())) {
        throw new Error('A staff account with that email already exists.');
      }
      const now = new Date().toISOString();
      const created: AdminUser = {
        id: makeId('staff'),
        name: data.name.trim(),
        email: data.email.trim(),
        role: data.role,
        title: data.title.trim() || 'Staff Member',
        active: true,
        invitedAt: now,
        lastActive: now,
      };
      writeStore('staff', [created, ...list]);
      logActivity('Invited staff member', 'Staff', `${created.name} (${created.role})`);
      return created;
    });
  },

  async update(id: string, patch: Partial<Pick<AdminUser, 'name' | 'role' | 'title' | 'active'>>): Promise<AdminUser> {
    return withDelay(() => {
      const list = readStore<AdminUser[]>('staff', SEED_STAFF);
      const idx = list.findIndex((s) => s.id === id);
      if (idx === -1) throw new Error('Staff account not found.');
      const updated = { ...list[idx], ...patch };
      list[idx] = updated;
      writeStore('staff', list);
      logActivity('Updated staff member', 'Staff', updated.name);
      return updated;
    });
  },
};
