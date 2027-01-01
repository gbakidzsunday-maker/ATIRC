import { SEED_MESSAGES, SEED_NOTIFICATIONS, SEED_SUBSCRIBERS } from '../mocks/seed';
import { BroadcastNotification, ContactMessage, MessageState, Subscriber } from '../types';
import { getStoredAdminUser, logActivity, makeId, readStore, withDelay, writeStore } from './storage';

export const messagesService = {
  async list(filters: { search?: string; state?: MessageState | 'all' } = {}): Promise<ContactMessage[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return readStore<ContactMessage[]>('messages', SEED_MESSAGES)
        .filter((m) => (!filters.state || filters.state === 'all' ? true : m.state === filters.state))
        .filter((m) =>
          !q
            ? true
            : m.senderName.toLowerCase().includes(q) ||
              m.senderEmail.toLowerCase().includes(q) ||
              m.subject.toLowerCase().includes(q)
        )
        .sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());
    });
  },

  async updateState(id: string, state: MessageState): Promise<ContactMessage> {
    return withDelay(() => {
      const list = readStore<ContactMessage[]>('messages', SEED_MESSAGES);
      const idx = list.findIndex((m) => m.id === id);
      if (idx === -1) throw new Error('Message not found.');
      const updated = { ...list[idx], state };
      list[idx] = updated;
      writeStore('messages', list);
      logActivity(`Marked message ${state}`, 'Message', updated.subject);
      return updated;
    });
  },
};

export const subscribersService = {
  async list(search = ''): Promise<Subscriber[]> {
    return withDelay(() => {
      const q = search.trim().toLowerCase();
      return readStore<Subscriber[]>('subscribers', SEED_SUBSCRIBERS)
        .filter((s) => !s.archived)
        .filter((s) => (!q ? true : s.email.toLowerCase().includes(q) || (s.name ?? '').toLowerCase().includes(q)))
        .sort((a, b) => new Date(b.subscribedAt).getTime() - new Date(a.subscribedAt).getTime());
    });
  },

  async archive(id: string): Promise<void> {
    return withDelay(() => {
      const list = readStore<Subscriber[]>('subscribers', SEED_SUBSCRIBERS);
      const target = list.find((s) => s.id === id);
      writeStore(
        'subscribers',
        list.map((s) => (s.id === id ? { ...s, archived: true } : s))
      );
      if (target) logActivity('Removed subscriber', 'Subscriber', target.email);
    });
  },
};

export const notificationsService = {
  async list(): Promise<BroadcastNotification[]> {
    return withDelay(() =>
      readStore<BroadcastNotification[]>('notifications', SEED_NOTIFICATIONS).sort(
        (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
      )
    );
  },

  async send(
    payload: Omit<BroadcastNotification, 'id' | 'sentAt' | 'sentBy'>
  ): Promise<BroadcastNotification> {
    return withDelay(() => {
      const list = readStore<BroadcastNotification[]>('notifications', SEED_NOTIFICATIONS);
      const actor = getStoredAdminUser();
      const created: BroadcastNotification = {
        ...payload,
        id: makeId('ntf'),
        sentBy: actor?.name ?? 'Staff',
        sentAt: new Date().toISOString(),
      };
      writeStore('notifications', [created, ...list]);
      logActivity(
        'Sent notification',
        'Notification',
        `${created.title} (${created.audience === 'all' ? 'All users' : created.targetUserName ?? 'Single user'})`
      );
      return created;
    });
  },
};
