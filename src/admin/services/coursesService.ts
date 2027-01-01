import { SEED_COURSES, SEED_ENROLMENTS } from '../mocks/seed';
import { AdminCourse, Enrolment, PublishState } from '../types';
import { logActivity, makeId, readStore, withDelay, writeStore } from './storage';

const COURSES_KEY = 'courses';
const ENROL_KEY = 'enrolments';

const getCourses = (): AdminCourse[] => readStore<AdminCourse[]>(COURSES_KEY, SEED_COURSES);
const getEnrolments = (): Enrolment[] => readStore<Enrolment[]>(ENROL_KEY, SEED_ENROLMENTS);

export const coursesService = {
  async list(filters: { search?: string; state?: PublishState | 'all' } = {}): Promise<AdminCourse[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return getCourses()
        .filter((c) => (!filters.state || filters.state === 'all' ? true : c.state === filters.state))
        .filter((c) =>
          !q
            ? true
            : c.title.toLowerCase().includes(q) ||
              c.category.toLowerCase().includes(q) ||
              c.instructor.toLowerCase().includes(q)
        );
    });
  },

  async get(id: string): Promise<AdminCourse | null> {
    return withDelay(() => getCourses().find((c) => c.id === id) ?? null);
  },

  async create(data: Omit<AdminCourse, 'id' | 'updatedAt'>): Promise<AdminCourse> {
    return withDelay(() => {
      const list = getCourses();
      const created: AdminCourse = {
        ...data,
        id: makeId('crs'),
        updatedAt: new Date().toISOString(),
      };
      writeStore(COURSES_KEY, [created, ...list]);
      logActivity('Created course', 'Course', created.title);
      return created;
    });
  },

  async update(id: string, patch: Partial<AdminCourse>): Promise<AdminCourse> {
    return withDelay(() => {
      const list = getCourses();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) throw new Error('Course not found.');
      const updated: AdminCourse = {
        ...list[idx],
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeStore(COURSES_KEY, list);
      logActivity('Updated course', 'Course', updated.title);
      return updated;
    });
  },

  async archive(id: string): Promise<AdminCourse> {
    return this.update(id, { state: 'archived' });
  },

  async listEnrolments(filters: { search?: string; paymentState?: string } = {}): Promise<Enrolment[]> {
    return withDelay(() => {
      const q = (filters.search ?? '').trim().toLowerCase();
      return getEnrolments()
        .filter((e) =>
          !filters.paymentState || filters.paymentState === 'all'
            ? true
            : e.paymentState === filters.paymentState
        )
        .filter((e) =>
          !q
            ? true
            : e.learnerName.toLowerCase().includes(q) ||
              e.learnerEmail.toLowerCase().includes(q) ||
              e.courseTitle.toLowerCase().includes(q)
        )
        .sort((a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime());
    });
  },

  async updateEnrolmentPayment(id: string, paymentState: Enrolment['paymentState']): Promise<Enrolment> {
    return withDelay(() => {
      const list = getEnrolments();
      const idx = list.findIndex((e) => e.id === id);
      if (idx === -1) throw new Error('Enrolment not found.');
      const updated = { ...list[idx], paymentState };
      list[idx] = updated;
      writeStore(ENROL_KEY, list);
      logActivity(`Updated payment state to ${paymentState}`, 'Enrolment', updated.learnerName);
      return updated;
    });
  },
};
