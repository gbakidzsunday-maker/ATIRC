import { SEED_GALLERY, SEED_NEWS, SEED_RESOURCES } from '../mocks/seed';
import { GalleryItem, NewsPost, PublishState, ResourceDoc } from '../types';
import { logActivity, makeId, readStore, withDelay, writeStore } from './storage';

export const newsService = {
  async list(filters: { search?: string; state?: PublishState | 'all' } = {}): Promise<NewsPost[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return readStore<NewsPost[]>('news', SEED_NEWS)
        .filter((p) => (!filters.state || filters.state === 'all' ? true : p.state === filters.state))
        .filter((p) => (!q ? true : p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    });
  },
  async get(id: string): Promise<NewsPost | null> {
    return withDelay(() => readStore<NewsPost[]>('news', SEED_NEWS).find((p) => p.id === id) ?? null);
  },
  async create(data: Omit<NewsPost, 'id' | 'updatedAt'>): Promise<NewsPost> {
    return withDelay(() => {
      const list = readStore<NewsPost[]>('news', SEED_NEWS);
      const created: NewsPost = { ...data, id: makeId('news'), updatedAt: new Date().toISOString() };
      writeStore('news', [created, ...list]);
      logActivity(`Created ${data.kind}`, 'News', created.title);
      return created;
    });
  },
  async update(id: string, patch: Partial<NewsPost>): Promise<NewsPost> {
    return withDelay(() => {
      const list = readStore<NewsPost[]>('news', SEED_NEWS);
      const idx = list.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error('Post not found.');
      const updated = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
      list[idx] = updated;
      writeStore('news', list);
      logActivity('Updated post', 'News', updated.title);
      return updated;
    });
  },
  async archive(id: string): Promise<NewsPost> {
    return this.update(id, { state: 'archived' });
  },
};

export const galleryService = {
  async list(filters: { search?: string; album?: string } = {}): Promise<GalleryItem[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return readStore<GalleryItem[]>('gallery', SEED_GALLERY)
        .filter((g) => g.state !== 'archived')
        .filter((g) => (!filters.album || filters.album === 'all' ? true : g.album === filters.album))
        .filter((g) => (!q ? true : g.caption.toLowerCase().includes(q) || g.alt.toLowerCase().includes(q)))
        .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
    });
  },
  async create(data: Omit<GalleryItem, 'id' | 'uploadedAt'>): Promise<GalleryItem> {
    return withDelay(() => {
      const list = readStore<GalleryItem[]>('gallery', SEED_GALLERY);
      const created: GalleryItem = { ...data, id: makeId('gal'), uploadedAt: new Date().toISOString() };
      writeStore('gallery', [created, ...list]);
      logActivity('Uploaded gallery photo', 'Gallery', created.caption);
      return created;
    });
  },
  async update(id: string, patch: Partial<GalleryItem>): Promise<GalleryItem> {
    return withDelay(() => {
      const list = readStore<GalleryItem[]>('gallery', SEED_GALLERY);
      const idx = list.findIndex((g) => g.id === id);
      if (idx === -1) throw new Error('Photo not found.');
      const updated = { ...list[idx], ...patch };
      list[idx] = updated;
      writeStore('gallery', list);
      logActivity('Updated gallery photo', 'Gallery', updated.caption);
      return updated;
    });
  },
  async archive(id: string): Promise<GalleryItem> {
    return this.update(id, { state: 'archived' });
  },
};

export const resourcesService = {
  async list(filters: { search?: string; state?: PublishState | 'all' } = {}): Promise<ResourceDoc[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return readStore<ResourceDoc[]>('resources', SEED_RESOURCES)
        .filter((r) => (!filters.state || filters.state === 'all' ? true : r.state === filters.state))
        .filter((r) => (!q ? true : r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    });
  },
  async create(data: Omit<ResourceDoc, 'id' | 'updatedAt'>): Promise<ResourceDoc> {
    return withDelay(() => {
      const list = readStore<ResourceDoc[]>('resources', SEED_RESOURCES);
      const created: ResourceDoc = { ...data, id: makeId('res'), updatedAt: new Date().toISOString() };
      writeStore('resources', [created, ...list]);
      logActivity('Added resource', 'Resource', created.title);
      return created;
    });
  },
  async update(id: string, patch: Partial<ResourceDoc>): Promise<ResourceDoc> {
    return withDelay(() => {
      const list = readStore<ResourceDoc[]>('resources', SEED_RESOURCES);
      const idx = list.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error('Resource not found.');
      const updated = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
      list[idx] = updated;
      writeStore('resources', list);
      logActivity('Updated resource', 'Resource', updated.title);
      return updated;
    });
  },
  async archive(id: string): Promise<ResourceDoc> {
    return this.update(id, { state: 'archived' });
  },
};
