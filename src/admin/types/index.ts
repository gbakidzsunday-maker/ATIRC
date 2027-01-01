export type Role = 'super_admin' | 'editor' | 'reviewer';

export type PublishState = 'draft' | 'published' | 'closed' | 'archived';

export type ApplicationType =
  | 'Job Application'
  | 'Internship'
  | 'Incubation'
  | 'Research'
  | 'Consultancy';

export type ReviewStatus = 'New' | 'Under Review' | 'Reviewed';

export type Decision = 'Pending' | 'Accepted' | 'Declined';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  title: string;
  active: boolean;
  lastActive: string;
  invitedAt: string;
}

export interface ApplicationFile {
  name: string;
  url: string;
  size: number;
  type?: string;
}

export interface ApplicationNote {
  id: string;
  text: string;
  author: string;
  at: string;
  visible: boolean;
}

export interface ApplicationTimelineEntry {
  id: string;
  label: string;
  at: string;
  detail: string;
}

export interface Application {
  id: string;
  type: ApplicationType;
  opportunityId: string;
  opportunityTitle: string;
  applicant: {
    name: string;
    email: string;
    phone: string;
  };
  answers: Record<string, string>;
  files: ApplicationFile[];
  status: ReviewStatus;
  decision: Decision;
  source: 'website' | 'admin';
  reviewerId?: string;
  notes: ApplicationNote[];
  timeline: ApplicationTimelineEntry[];
  submittedAt: string;
  archived: boolean;
}

export type EmploymentType =
  | 'Full-Time'
  | 'Part-Time'
  | 'Hybrid'
  | 'Internship'
  | 'Contract';

export interface Opportunity {
  id: string;
  type: ApplicationType;
  title: string;
  summary: string;
  description: string;
  requirements: string[];
  location: string;
  deadline: string; // YYYY-MM-DD
  slots?: number;
  image?: string;
  imageAlt?: string;
  department?: string;
  employmentType?: EmploymentType;
  state: PublishState;
  updatedAt: string;
}

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advance' | 'Expert';
export type CourseType = 'Hybrid' | 'Remote' | 'Onsite';

export interface AdminCourse {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  level: CourseLevel;
  type: CourseType;
  price: number;
  originalPrice?: number;
  instructor: string;
  cohortStart: string; // YYYY-MM-DD
  highlights: string[];
  syllabus: string[];
  image?: string;
  imageAlt?: string;
  popular: boolean;
  featured: boolean;
  state: PublishState;
  updatedAt: string;
}

export type PaymentState = 'Unpaid' | 'Paid' | 'Free';

export interface Enrolment {
  id: string;
  courseId: string;
  courseTitle: string;
  learnerName: string;
  learnerEmail: string;
  learnerPhone: string;
  enrolledAt: string;
  amount: number;
  paymentState: PaymentState;
}

export type RichBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string; bold?: boolean; linkText?: string; linkUrl?: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface VersionSnapshot<T> {
  id: string;
  savedAt: string;
  author: string;
  summary: string;
  data: T;
}

export type NewsKind = 'news' | 'event';

export interface NewsPost {
  id: string;
  kind: NewsKind;
  title: string;
  category: 'News' | 'Announcements' | 'Learning' | 'Events' | 'Others';
  coverImage?: string;
  coverAlt?: string;
  excerpt: string;
  body: RichBlock[];
  author: string;
  publishDate: string; // YYYY-MM-DD
  eventDate?: string; // YYYY-MM-DD
  eventTime?: string;
  venue?: string;
  state: PublishState;
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  album: 'Workshops' | 'Research Labs' | 'Incubation' | 'Community' | 'People';
  caption: string;
  alt: string;
  imageUrl: string;
  size?: number;
  uploadedAt: string;
  state: PublishState;
}

export interface ResourceDoc {
  id: string;
  title: string;
  category: 'Research Paper' | 'Research Report' | 'Case Studies' | 'Plan' | 'File' | 'Others';
  description: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  externalUrl?: string;
  author: string;
  state: PublishState;
  updatedAt: string;
}

export interface AboutPerson {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface AboutValue {
  id: string;
  title: string;
  description: string;
}

export interface AboutPageContent {
  headline: string;
  subheadline: string;
  storyTitle: string;
  storyBody: string;
  storyImage?: string;
  mission: string;
  vision: string;
  purpose: string;
  values: AboutValue[];
  advisoryBoard: AboutPerson[];
  coreTeam: AboutPerson[];
  state: PublishState;
  updatedAt: string;
  versions: VersionSnapshot<Omit<AboutPageContent, 'versions'>>[];
}

export interface LegalPage {
  id: string;
  slug: string;
  title: string;
  summary: string;
  blocks: RichBlock[];
  lastUpdated: string; // YYYY-MM-DD
  requireFreshAcceptance: boolean;
  state: PublishState;
  versions: VersionSnapshot<{ title: string; summary: string; blocks: RichBlock[]; lastUpdated: string }>[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar?: string;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  published: boolean;
}

export interface SiteHomeContent {
  announcementEnabled: boolean;
  announcementText: string;
  announcementLinkText: string;
  announcementLinkUrl: string;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
    hours: string;
  };
  social: {
    linkedin: string;
    twitter: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  updatedAt: string;
}

export type MessageState = 'unread' | 'read' | 'archived';

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  subject: string;
  body: string;
  receivedAt: string;
  state: MessageState;
}

export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  subscribedAt: string;
  source: string;
  archived: boolean;
}

export interface BroadcastNotification {
  id: string;
  title: string;
  message: string;
  link?: string;
  audience: 'all' | 'single';
  targetUserId?: string;
  targetUserName?: string;
  sentBy: string;
  sentAt: string;
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  lastLogin: string;
  status: 'active' | 'disabled';
  avatar?: string;
}

export interface ActivityLogEntry {
  id: string;
  actorName: string;
  actorRole: Role;
  action: string;
  targetType: string;
  targetLabel: string;
  at: string;
}

export interface AdminSettings {
  organisationName: string;
  supportEmail: string;
  websiteUrl: string;
  address: string;
  timezone: string;
  notifyNewApplications: boolean;
  notifyNewMessages: boolean;
  simulateErrors: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
}
