import { SEED_APPLICATIONS } from '../mocks/seed';
import {
  Application,
  ApplicationNote,
  ApplicationType,
  Decision,
  ReviewStatus,
} from '../types';
import { getStoredAdminUser, logActivity, makeId, readStore, withDelay, writeStore } from './storage';

export interface ApplicationFilters {
  search?: string;
  type?: ApplicationType | 'all';
  status?: ReviewStatus | 'all';
  decision?: Decision | 'all';
  includeArchived?: boolean;
}

const KEY = 'applications';

const getAll = (): Application[] => readStore<Application[]>(KEY, SEED_APPLICATIONS);

export const applicationsService = {
  async list(filters: ApplicationFilters = {}): Promise<Application[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return getAll()
        .filter((item) => (filters.includeArchived ? true : !item.archived))
        .filter((item) => (!filters.type || filters.type === 'all' ? true : item.type === filters.type))
        .filter((item) => (!filters.status || filters.status === 'all' ? true : item.status === filters.status))
        .filter((item) =>
          !filters.decision || filters.decision === 'all' ? true : item.decision === filters.decision
        )
        .filter((item) => {
          if (!q) return true;
          return (
            item.id.toLowerCase().includes(q) ||
            item.applicant.name.toLowerCase().includes(q) ||
            item.applicant.email.toLowerCase().includes(q) ||
            item.opportunityTitle.toLowerCase().includes(q)
          );
        })
        .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    });
  },

  async get(id: string): Promise<Application | null> {
    return withDelay(() => getAll().find((item) => item.id === id) ?? null);
  },

  async create(
    data: Omit<Application, 'id' | 'notes' | 'timeline' | 'submittedAt' | 'archived'>
  ): Promise<Application> {
    return withDelay(() => {
      const list = getAll();
      const actor = getStoredAdminUser();
      const num = String(list.length + 1).padStart(3, '0');
      const id = `APP-2027-${num}`;
      const now = new Date().toISOString();
      const created: Application = {
        ...data,
        id,
        notes: [],
        timeline: [
          {
            id: makeId('tl'),
            label: data.source === 'admin' ? 'Added by admin' : 'Application Submitted',
            at: now,
            detail:
              data.source === 'admin'
                ? `Entered manually by ${actor?.name ?? 'Admin'}.`
                : 'Submitted via website.',
          },
        ],
        submittedAt: now,
        archived: false,
      };
      writeStore(KEY, [created, ...list]);
      logActivity(
        data.source === 'admin' ? 'Added application manually' : 'Created application',
        'Application',
        `${created.id} (${created.applicant.name})`
      );
      return created;
    });
  },

  async update(id: string, patch: Partial<Application>): Promise<Application> {
    return withDelay(() => {
      const list = getAll();
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) throw new Error('Application not found.');
      const current = list[idx];
      const actor = getStoredAdminUser();
      const nextTimeline = [...current.timeline];
      const now = new Date().toISOString();

      if (patch.status && patch.status !== current.status) {
        nextTimeline.push({
          id: makeId('tl'),
          label: `Status: ${patch.status}`,
          at: now,
          detail: `Updated by ${actor?.name ?? 'Staff'}.`,
        });
      }
      if (patch.decision && patch.decision !== current.decision) {
        nextTimeline.push({
          id: makeId('tl'),
          label: `Decision: ${patch.decision}`,
          at: now,
          detail: `Recorded by ${actor?.name ?? 'Staff'}.`,
        });
      }
      if (patch.reviewerId && patch.reviewerId !== current.reviewerId) {
        nextTimeline.push({
          id: makeId('tl'),
          label: 'Reviewer assigned',
          at: now,
          detail: `Updated by ${actor?.name ?? 'Staff'}.`,
        });
      }

      const updated: Application = { ...current, ...patch, timeline: nextTimeline };
      list[idx] = updated;
      writeStore(KEY, list);
      logActivity('Updated application', 'Application', `${updated.id} (${updated.applicant.name})`);
      return updated;
    });
  },

  async addNote(id: string, text: string, visible: boolean): Promise<Application> {
    return withDelay(() => {
      const list = getAll();
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) throw new Error('Application not found.');
      const actor = getStoredAdminUser();
      const note: ApplicationNote = {
        id: makeId('note'),
        text: text.trim(),
        author: actor?.name ?? 'Staff',
        at: new Date().toISOString(),
        visible,
      };
      const updated: Application = {
        ...list[idx],
        notes: [note, ...list[idx].notes],
        timeline: [
          ...list[idx].timeline,
          {
            id: makeId('tl'),
            label: visible ? 'Note sent to applicant' : 'Internal note added',
            at: note.at,
            detail: note.author,
          },
        ],
      };
      list[idx] = updated;
      writeStore(KEY, list);
      logActivity(
        visible ? 'Added visible note' : 'Added internal note',
        'Application',
        `${updated.id} (${updated.applicant.name})`
      );
      return updated;
    });
  },

  async bulkUpdate(
    ids: string[],
    patch: Partial<Pick<Application, 'status' | 'reviewerId' | 'archived'>>
  ): Promise<number> {
    return withDelay(() => {
      const idSet = new Set(ids);
      const list = getAll();
      let count = 0;
      const next = list.map((item) => {
        if (!idSet.has(item.id)) return item;
        count += 1;
        return { ...item, ...patch };
      });
      writeStore(KEY, next);
      logActivity(
        patch.archived ? 'Archived applications (bulk)' : 'Updated applications (bulk)',
        'Application',
        `${count} record(s)`
      );
      return count;
    });
  },

  async archive(id: string): Promise<Application> {
    return this.update(id, { archived: true });
  },
};
