# ATIRC Admin Frontend Documentation

Jan 1, 2027 · @perfect

## Overview and scope

This document specifies the frontend of the ATIRC admin panel, where staff manage what users send and what users see. It covers screens, design and behaviour, with no backend.

| In scope | Out of scope |
| --- | --- |
| All admin screens and components | Server, database and API code |
| Sample data behind a replaceable data layer | Real authentication and security |
| Role-based menus and buttons | Server-side permission checks |
| Forms, validation and previews | Sending email and taking payments |

⚠️ A frontend-only admin is a working prototype. Login and roles can be bypassed in the browser, so don’t put real applicant data in it.

The admin opens on the main website at `/weare/admin/secure/login`. It is still built as a **separate app**, so admin code isn’t bundled into the public pages. Changes made in the prototype won’t appear on the public site until both share a backend.

## Design system

The admin reuses the website’s colours, fonts, logo and controls, with denser spacing for tables and forms.

### Colours

| Token | Value | Use |
| --- | --- | --- |
| `atirc-red` | `#f3212b` | Primary button (top of gradient), logo |
| `atirc-red-dark` | `#c70009` | Bottom of gradient |
| `accent` | `#cf1c25` | Links, active menu item, focused field |
| `atirc-red-100` | `#fee9ea` | Active menu background, focus ring |
| `deep-red` | `#801719` | Keyboard focus outline |
| `title-dark` | `#101828` | Headings and main text |
| `label` | `#344054` | Form labels, secondary buttons |
| `muted` | `#667085` | Help text |
| `placeholder` | `#98a2b3` | Placeholders |
| `border` | `#d0d5dd` | Inputs and buttons |
| `border-light` | `#eaecf0` | Cards and table rows |
| `surface` | `#f9fafb` | Table header, hover |
| `page` | `#f9f0f2` | Login screen background |
| `success` | `#16a34a` | Published, accepted |
| `danger` | `#b42318` | Errors, destructive actions |

Copy the `@theme` block and `.atirc-btn-gradient` from `src/index.css`, then add the tokens above that it lacks.

### Type and shape

| Element | Style |
| --- | --- |
| Body, tables, forms | Inter, 14px / 20px |
| Page title | Inter 600, 24px / 32px |
| Card title | Inter 600, 18px / 26px |
| Login headline | Noto Serif (the site’s display font) |
| Inputs | 46px high, 8px radius |
| Buttons | 44px high, 8px radius, weight 600 |
| Cards and dialogs | 12px radius, 1px light border |
| Badges | Pill, weight 500 |
| Icons | `lucide-react`, 18–20px, stroke 1.8 |

Reuse `AtircLogo`, `Button`, `Badge` and the input classes from `ProfileModal`. Use red for one primary action per screen. Status badges always show a word, never colour alone.

## Tech setup and folder structure

Use the website’s stack, so one developer can work on both: React 19, TypeScript, Vite, Tailwind CSS 4 and `lucide-react`. Add `react-router-dom` for real page addresses and a working Back button.

```bash
npm create vite@latest atirc-admin -- --template react-ts
cd atirc-admin
npm install react-router-dom lucide-react tailwindcss @tailwindcss/vite @fontsource/inter @fontsource/noto-serif
```

Add the Tailwind plugin to `vite.config.ts`, as the website does.

```text
src/
  main.tsx
  routes.tsx          route table and guards
  index.css           theme tokens
  layout/             AdminLayout, Sidebar, Topbar
  components/         shared UI
  features/
    auth/  dashboard/  applications/  opportunities/
    courses/  content/  site-pages/  messages/
    users/  staff/  settings/
  services/           one file per data type
  mocks/              sample data
  types/              shared TypeScript types
  lib/                permissions, validation, dates
```

Screens call only `services/`, never `mocks/` directly. Connecting a backend later then changes the services, not the screens.

## Layout, navigation and routes

Every signed-in screen has a 260px white sidebar, a 72px top bar and a content area on `surface`. The sidebar holds the logo and menu. The top bar holds the page title, search, notifications and the account menu. Below 1024px the sidebar becomes a drawer.

| Menu group | Item | Route |
| --- | --- | --- |
| Sign in | Login | `/login` |
| Sign in | Forgot password | `/forgot-password` |
| Overview | Dashboard | `/` |
| Applications | Inbox | `/applications` |
| Applications | Detail / add by hand | `/applications/:id`, `/applications/new` |
| Programmes | Opportunities | `/opportunities`, `/opportunities/:id` |
| Programmes | Courses and enrolments | `/courses`, `/courses/:id` |
| Content | News and events | `/content/news` |
| Content | Gallery | `/content/gallery` |
| Content | Resources | `/content/resources` |
| Website | About page | `/site/about` |
| Website | Legal pages | `/site/legal` |
| Website | Testimonials, FAQ, announcement | `/site/home` |
| Communication | Messages and subscribers | `/messages`, `/subscribers` |
| Communication | Notifications | `/notifications` |
| People | Users | `/users`, `/users/:id` |
| People | Staff | `/staff` |
| System | Settings and activity log | `/settings`, `/activity` |

Signed-out visitors go to `/login` and return to the page they wanted after signing in. Unknown routes show a 404 page, and blocked ones show “You don’t have access”.

### Address on the main website

Every route in the table sits under `/weare/admin/secure`. For example, the inbox is `/weare/admin/secure/applications`.

```ts
// vite.config.ts (admin app)
export default defineConfig({
  base: '/weare/admin/secure/',
  plugins: [react(), tailwindcss()],
});

// main.tsx
<BrowserRouter basename="/weare/admin/secure">
  <App />
</BrowserRouter>
```

To deploy on the main domain:

1. Build both apps.
2. Copy the admin’s `dist/` into the website’s `dist/weare/admin/secure/`.
3. On the host, send `/weare/admin/secure/*` to the admin’s `index.html`, ahead of the website’s own fallback rule. Real files such as scripts and images must still load normally.

Without step 3, refreshing an admin page fails or shows the website’s 404. In local development, open `http://localhost:5173/weare/admin/secure/login`.

Both apps then share browser storage, so the admin saves its sign-in as `atirc_admin_user`, not the website’s `atirc_user`. Add a `noindex` tag, and don’t link to the admin from public pages.

⚠️ A hard-to-guess address is not protection. Real login and server-side role checks are still required.

## Shared components

Build these first, because nearly every screen uses them.

| Component | What it does |
| --- | --- |
| `PageHeader` | Title, short description, primary action |
| `DataTable` | Sorting, row selection, 20 rows per page, row menu |
| `FilterBar` | Search and dropdown filters, kept in the page address |
| `StatCard` | Number, label, link to the filtered list |
| `FormField` | Label, input, help text, error message |
| `RichTextEditor` | Headings, bold, lists and links only |
| `FileUpload` | Drag and drop, type and size check, preview |
| `StatusBadge` | Draft, Published, Closed, Archived, Under Review, Reviewed |
| `ConfirmDialog` | Confirms archive, delete, disable and publish |
| `PreviewPanel` | Shows content as the website will, desktop and mobile |
| `VersionHistory` | Lists past versions with restore |
| `Toast` | Short success or failure message |
| `EmptyState` | Explains an empty list and offers the next action |

Dialogs close on Escape and keep keyboard focus inside, like the website’s `AuthModal`. The rich text editor can be a small library such as Tiptap. Store structured content and never render unchecked HTML.

## Screen specifications

### Login and forgot password

A centred card on `page` with the logo, email, password, show/hide control and **Log in**. There is no sign-up, since staff accounts are created inside the admin. Failed login shows one message that doesn’t reveal which field was wrong.

### Dashboard

- Four stat cards: new applications, open opportunities, new enrolments, unread messages
- Latest ten applications and latest messages
- Opportunities closing within 7 days
- Quick actions: new opportunity, new news post, add application

### Applications inbox

- Columns: reference, applicant, type, opportunity, date, status, decision, reviewer
- Filters: type (Job, Internship, Incubation, Research, Consultancy), status, decision, date, search
- Bulk actions: assign reviewer, change status, archive, export CSV
- Detail: applicant details, answers, files, timeline, internal notes, status and decision controls
- A note is marked either internal or visible to the applicant
- **Add application**: choose the opportunity, enter details, upload files. It is labelled “Added by admin”

### Opportunities

- Create jobs, internships, incubation cohorts, research calls and consultancy services
- Common fields: title, type, summary, description, requirements, location, deadline, slots, image
- Jobs also have department and employment type (Full-Time, Part-Time, Hybrid, Internship, Contract)
- Actions: save draft, preview, publish, close, duplicate, archive

### Courses and enrolments

- Fields match the website: title, category, description, duration, level, type, price and original price in naira
- Also instructor, cohort start, highlights, syllabus, image, popular and featured
- Enrolments tab: learner, date, payment state (Unpaid, Paid, Free), CSV export
- Payment state is a sample value until payments exist

### News, gallery and resources

- List with search, status filter and **New** button
- News: title, category, cover image, body, author, publish date; events add date and venue
- Gallery: multi-image upload, album, caption and required alt text
- Resources: title, category, file or link, description

### About page

- Tabs: Headline and story, Mission / Vision / Our Purpose, Core values, Advisory board, Core team
- Edit text and images; add, reorder and remove values and people
- Save draft, preview, publish and restore an earlier version

### Legal pages and site content

- Privacy Policy, Terms of Use, Cookie Policy and new pages such as a refund policy
- Rich text, version history, automatic “Last updated” date, option to require fresh acceptance
- Testimonials, FAQ, announcement bar, contact details and social links

### Messages, subscribers and notifications

- Messages: unread, read and archived; reply opens the staff member’s email app
- Subscribers: search, remove, export CSV
- Notifications: title, message, link, audience (one user or all), preview and confirm

### Users and staff

- Users: search, view applications and enrolments, disable or re-enable, delete with typed confirmation
- Staff: invite, edit name and role, deactivate
- An admin can’t deactivate or demote their own account

### Settings and activity log

- Settings: own profile, password change, organisation details
- Activity log: who did what, to which record, and when; read only

## Data models and mock data layer

Define the data once in `types/`, starting from the website’s `src/data/` files so a backend can serve both.

```ts
type Role = 'super_admin' | 'editor' | 'reviewer';
type PublishState = 'draft' | 'published' | 'closed' | 'archived';
type ApplicationType =
  'Job Application' | 'Internship' | 'Incubation' | 'Research' | 'Consultancy';
type ReviewStatus = 'New' | 'Under Review' | 'Reviewed';
type Decision = 'Pending' | 'Accepted' | 'Declined';

interface Application {
  id: string;
  type: ApplicationType;
  opportunityId: string;
  applicant: { name: string; email: string; phone: string };
  answers: Record<string, string>;
  files: { name: string; url: string; size: number }[];
  status: ReviewStatus;
  decision: Decision;
  source: 'website' | 'admin';
  reviewerId?: string;
  notes: { text: string; author: string; at: string; visible: boolean }[];
  timeline: { label: string; at: string; detail: string }[];
  submittedAt: string;
  archived: boolean;
}

interface Opportunity {
  id: string;
  type: ApplicationType;
  title: string;
  summary: string;
  description: string;
  requirements: string[];
  location: string;
  deadline: string;
  slots?: number;
  image?: string;
  state: PublishState;
}
```

The website’s tracker has no Consultancy type and only two statuses, Under Review and Reviewed. It needs Consultancy added, and should show New as Under Review.

Each service offers the same calls, returns a Promise and saves sample data in `localStorage`.

```ts
list(filters)  get(id)  create(data)  update(id, data)  archive(id)
```

Add a short artificial delay and a way to force an error, so loading and failure screens can be tested.

## Roles and permissions

Three roles control which menu items and buttons appear.

| Area | Super admin | Content editor | Reviewer |
| --- | --- | --- | --- |
| Dashboard | Full | View | View |
| Applications | Full | None | Review, add, notes |
| Opportunities and courses | Full | Create and edit | View |
| News, gallery, resources, About | Full | Full | None |
| Legal pages | Full | Draft only | None |
| Messages and subscribers | Full | Full | None |
| Notifications | Full | Send | None |
| Users and staff | Full | None | None |
| Activity log | View | None | None |

Keep the rules in one file, `lib/permissions.ts`, and use `can(role, action)` everywhere. The backend must later enforce the same rules on every request.

## States, validation, accessibility and responsiveness

Every screen handles loading, empty, error and success, and never claims success before the save succeeds.

| State | Behaviour |
| --- | --- |
| Loading | Skeleton rows; the button shows “Saving…” and is disabled |
| Empty | `EmptyState` with a next action |
| Error | Plain message with **Try again**; typed input is kept |
| Unsaved changes | Warn before leaving the page |
| Success | Toast, then the updated record |

| Input | Rule |
| --- | --- |
| Title | Required, up to 120 characters |
| Email | Valid format |
| Deadline | In the future when publishing |
| Price | Zero or more, in naira |
| Image | JPG, PNG or WebP, up to 2 MB, alt text required |
| Document | PDF or DOCX, up to 10 MB |

Match the website’s focus outline and give every input a visible label. All actions must work by keyboard, and text needs 4.5:1 contrast. Icon buttons need an accessible name.

| Width | Layout |
| --- | --- |
| 1024px and up | Fixed sidebar, full tables |
| 640–1023px | Drawer menu, tables scroll sideways |
| Below 640px | Drawer menu, rows become cards, forms in one column |

## Build order and acceptance checklist

1. Setup, theme, layout, routing and mock login
2. Shared components
3. Applications inbox, detail, add by hand and dashboard
4. Opportunities and courses
5. News, gallery, resources, About and legal pages
6. Messages, notifications, users, staff, settings and activity log
7. Responsive and accessibility pass

The frontend is ready when:

- [ ] Colours, fonts, buttons and inputs match the website
- [ ] Every route in the table opens, and Back works
- [ ] Each role sees only its permitted menus and actions
- [ ] An opportunity can be created, previewed, published, closed and archived
- [ ] An application can be added, reviewed, noted and decided
- [ ] About and legal pages can be edited, previewed and restored
- [ ] Loading, empty and error states appear on every list
- [ ] Layout works at 375px, 768px and 1440px
- [ ] `tsc --noEmit` and `vite build` finish without errors

* [ ] `/weare/admin/secure/login` opens on the main domain, and refreshing any admin page works
