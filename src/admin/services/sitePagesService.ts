import { SEED_ABOUT, SEED_LEGAL_PAGES, SEED_SITE_HOME } from '../mocks/seed';
import { AboutPageContent, LegalPage, SiteHomeContent } from '../types';
import { getStoredAdminUser, logActivity, makeId, readStore, withDelay, writeStore } from './storage';
import { todayIso } from '../lib/dates';

export const sitePagesService = {
  async getAbout(): Promise<AboutPageContent> {
    return withDelay(() => readStore<AboutPageContent>('about', SEED_ABOUT));
  },

  async saveAbout(
    content: Omit<AboutPageContent, 'versions' | 'updatedAt'>,
    summary = 'Saved About page changes'
  ): Promise<AboutPageContent> {
    return withDelay(() => {
      const prev = readStore<AboutPageContent>('about', SEED_ABOUT);
      const actor = getStoredAdminUser();
      const now = new Date().toISOString();
      const snapshotData: Omit<AboutPageContent, 'versions'> = {
        ...content,
        updatedAt: now,
      };
      const updated: AboutPageContent = {
        ...snapshotData,
        versions: [
          {
            id: makeId('abv'),
            savedAt: now,
            author: actor?.name ?? 'Editor',
            summary,
            data: snapshotData,
          },
          ...prev.versions,
        ].slice(0, 15),
      };
      writeStore('about', updated);
      logActivity(
        content.state === 'published' ? 'Published About page' : 'Saved About draft',
        'Site Page',
        'About Page'
      );
      return updated;
    });
  },

  async listLegal(): Promise<LegalPage[]> {
    return withDelay(() => readStore<LegalPage[]>('legal', SEED_LEGAL_PAGES));
  },

  async saveLegal(page: LegalPage, summary = 'Updated legal page'): Promise<LegalPage> {
    return withDelay(() => {
      const list = readStore<LegalPage[]>('legal', SEED_LEGAL_PAGES);
      const actor = getStoredAdminUser();
      const now = new Date().toISOString();
      const nextLastUpdated = todayIso();
      const snapshot = {
        id: makeId('lgv'),
        savedAt: now,
        author: actor?.name ?? 'Admin',
        summary,
        data: {
          title: page.title,
          summary: page.summary,
          blocks: page.blocks,
          lastUpdated: nextLastUpdated,
        },
      };
      const updatedPage: LegalPage = {
        ...page,
        lastUpdated: nextLastUpdated,
        versions: [snapshot, ...page.versions].slice(0, 15),
      };
      const idx = list.findIndex((p) => p.id === page.id);
      if (idx === -1) {
        writeStore('legal', [updatedPage, ...list]);
      } else {
        list[idx] = updatedPage;
        writeStore('legal', list);
      }
      logActivity(
        updatedPage.state === 'published' ? 'Published legal page' : 'Saved legal draft',
        'Legal Page',
        updatedPage.title
      );
      return updatedPage;
    });
  },

  async getHome(): Promise<SiteHomeContent> {
    return withDelay(() => readStore<SiteHomeContent>('site_home', SEED_SITE_HOME));
  },

  async saveHome(data: Omit<SiteHomeContent, 'updatedAt'>): Promise<SiteHomeContent> {
    return withDelay(() => {
      const updated: SiteHomeContent = { ...data, updatedAt: new Date().toISOString() };
      writeStore('site_home', updated);
      logActivity('Updated home & contact settings', 'Site Page', 'Home Content');
      return updated;
    });
  },
};
