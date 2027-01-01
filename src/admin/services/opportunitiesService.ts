import { SEED_OPPORTUNITIES } from '../mocks/seed';
import { ApplicationType, Opportunity, PublishState } from '../types';
import { logActivity, makeId, readStore, withDelay, writeStore } from './storage';

export interface OpportunityFilters {
  search?: string;
  type?: ApplicationType | 'all';
  state?: PublishState | 'all';
}

const KEY = 'opportunities';
const getAll = (): Opportunity[] => readStore<Opportunity[]>(KEY, SEED_OPPORTUNITIES);

export const opportunitiesService = {
  async list(filters: OpportunityFilters = {}): Promise<Opportunity[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return getAll()
        .filter((o) => (!filters.type || filters.type === 'all' ? true : o.type === filters.type))
        .filter((o) => (!filters.state || filters.state === 'all' ? true : o.state === filters.state))
        .filter((o) => {
          if (!q) return true;
          return (
            o.title.toLowerCase().includes(q) ||
            o.summary.toLowerCase().includes(q) ||
            o.location.toLowerCase().includes(q)
          );
        })
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    });
  },

  async get(id: string): Promise<Opportunity | null> {
    return withDelay(() => getAll().find((o) => o.id === id) ?? null);
  },

  async create(data: Omit<Opportunity, 'id' | 'updatedAt'>): Promise<Opportunity> {
    return withDelay(() => {
      const list = getAll();
      const created: Opportunity = {
        ...data,
        id: makeId('opp'),
        updatedAt: new Date().toISOString(),
      };
      writeStore(KEY, [created, ...list]);
      logActivity('Created opportunity', 'Opportunity', created.title);
      return created;
    });
  },

  async update(id: string, patch: Partial<Opportunity>): Promise<Opportunity> {
    return withDelay(() => {
      const list = getAll();
      const idx = list.findIndex((o) => o.id === id);
      if (idx === -1) throw new Error('Opportunity not found.');
      const updated: Opportunity = {
        ...list[idx],
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeStore(KEY, list);
      logActivity(
        patch.state ? `Set opportunity to ${patch.state}` : 'Updated opportunity',
        'Opportunity',
        updated.title
      );
      return updated;
    });
  },

  async duplicate(id: string): Promise<Opportunity> {
    return withDelay(() => {
      const list = getAll();
      const orig = list.find((o) => o.id === id);
      if (!orig) throw new Error('Opportunity not found.');
      const copy: Opportunity = {
        ...orig,
        id: makeId('opp'),
        title: `${orig.title} (Copy)`,
        state: 'draft',
        updatedAt: new Date().toISOString(),
      };
      writeStore(KEY, [copy, ...list]);
      logActivity('Duplicated opportunity', 'Opportunity', copy.title);
      return copy;
    });
  },

  async archive(id: string): Promise<Opportunity> {
    return this.update(id, { state: 'archived' });
  },
};
