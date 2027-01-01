export type ApplicationStatus = 'Under Review' | 'Reviewed';

export type ApplicationType =
  | 'Research'
  | 'Incubation'
  | 'Internship'
  | 'Job Application'
  | 'Consultancy';

export const normalizeTrackerStatus = (
  status: ApplicationStatus | 'New'
): ApplicationStatus => (status === 'New' ? 'Under Review' : status);

export interface ApplicationTimelineStep {
  label: string;
  date: string;
  completed: boolean;
  current?: boolean;
  detail: string;
}

export interface TrackedApplication {
  id: string;
  title: string;
  type: ApplicationType;
  typeLabel: string;
  dateSubmitted: string;
  status: ApplicationStatus;
  decisionSummary?: string;
  image: string;
  imageClassName?: string;
  summary: string;
  applicantNote: string;
  location: string;
  reviewerTeam: string;
  timeline: ApplicationTimelineStep[];
}

export const APPLICATION_STATUS_OPTIONS: ApplicationStatus[] = [
  'Reviewed',
  'Under Review',
];

export const APPLICATION_TYPE_OPTIONS: ApplicationType[] = [
  'Research',
  'Incubation',
  'Internship',
  'Job Application',
  'Consultancy',
];

export const INITIAL_APPLICATIONS: TrackedApplication[] = [
  {
    id: 'APP-2026-001',
    title: 'AgricTech Incubation Programme',
    type: 'Research',
    typeLabel: 'Type: Research',
    dateSubmitted: '12 Dec 2026',
    status: 'Under Review',
    image: '/assets/about/val-community.png',
    summary:
      'Applied research proposal focused on affordable soil-moisture sensing and post-harvest cold-chain tracking for smallholder farmers in Ogun State.',
    applicantNote:
      'Prototype dataset and preliminary field interview notes were attached alongside the research concept brief.',
    location: 'Abeokuta, Ogun State (Hybrid)',
    reviewerTeam: 'ATIRC Applied Research Committee',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'Your application package and supporting brief were received.',
      },
      {
        label: 'Under Review',
        date: '14 Dec 2026',
        completed: true,
        current: true,
        detail: 'Assigned to the Applied Research Committee for technical evaluation.',
      },
      {
        label: 'Decision Received',
        date: 'Pending',
        completed: false,
        detail: 'Final admission feedback will be shared via email and your portal.',
      },
    ],
  },
  {
    id: 'APP-2026-002',
    title: 'AgricTech Incubation Programme',
    type: 'Incubation',
    typeLabel: 'Type: Incubation \u2022 Application',
    dateSubmitted: '12 Dec 2026',
    status: 'Reviewed',
    decisionSummary: 'Shortlisted for Cohort Pitch & Onboarding Interview',
    image: '/assets/about/val-cowork.png',
    summary:
      'Early-stage venture application building solar-powered grain drying units designed to cut post-harvest losses across rural cooperative clusters.',
    applicantNote:
      'Included pilot revenue projections, cooperative letter of intent, and hardware bill of materials.',
    location: 'ATIRC Innovation Hub, Abeokuta',
    reviewerTeam: 'ATIRC Venture Incubation Panel',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'Venture deck and financial summary were successfully logged.',
      },
      {
        label: 'Under Review',
        date: '13 Dec 2026',
        completed: true,
        detail: 'Evaluation completed by venture mentors and domain advisors.',
      },
      {
        label: 'Decision Received',
        date: '18 Dec 2026',
        completed: true,
        current: true,
        detail: 'Shortlisted for the cohort pitch session. Check your inbox for scheduling details.',
      },
    ],
  },
  {
    id: 'APP-2026-003',
    title: 'Digital Innovation Internship',
    type: 'Internship',
    typeLabel: 'Type: Internship',
    dateSubmitted: '12 Dec 2026',
    status: 'Reviewed',
    decisionSummary: 'Selected for Technical Assessment',
    image: '/assets/about/val-pair-laptop.png',
    summary:
      'Six-month hands-on internship supporting full-stack web tooling, data visualization dashboards, and community lab workshops.',
    applicantNote:
      'Shared GitHub portfolio showcasing two React applications and campus developer club projects.',
    location: 'On-site (Moshood Abiola Polytechnic)',
    reviewerTeam: 'ATIRC Engineering & Learning Track',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'CV and portfolio links verified by the recruitment desk.',
      },
      {
        label: 'Under Review',
        date: '13 Dec 2026',
        completed: true,
        detail: 'Portfolio reviewed by engineering leads.',
      },
      {
        label: 'Decision Received',
        date: '17 Dec 2026',
        completed: true,
        current: true,
        detail: 'Invited to complete the practical technical assessment.',
      },
    ],
  },
  {
    id: 'APP-2026-004',
    title: 'Smart Energy Systems Venture',
    type: 'Incubation',
    typeLabel: 'Type: Incubation \u2022 Application',
    dateSubmitted: '12 Dec 2026',
    status: 'Under Review',
    image: '/assets/about/hero-video.png',
    summary:
      'Micro-grid metering and prepaid pay-as-you-go software tailored for student hostels and small commercial markets.',
    applicantNote:
      'Submitted hardware schematic overview and three-month campus trial timeline.',
    location: 'ATIRC Innovation Hub, Abeokuta',
    reviewerTeam: 'ATIRC Venture Incubation Panel',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'Venture application received with technical appendix.',
      },
      {
        label: 'Under Review',
        date: '15 Dec 2026',
        completed: true,
        current: true,
        detail: 'Currently under technical and market-readiness review.',
      },
      {
        label: 'Decision Received',
        date: 'Pending',
        completed: false,
        detail: 'Notification will appear once panel scoring concludes.',
      },
    ],
  },
  {
    id: 'APP-2026-005',
    title: 'Research Associate — AI & Data',
    type: 'Job Application',
    typeLabel: 'Type: Job Application',
    dateSubmitted: '12 Dec 2026',
    status: 'Under Review',
    image: '/assets/signup-panel.jpg',
    imageClassName: 'object-top',
    summary:
      'Full-time research associate position designing open datasets, running evaluation benchmarks, and mentoring undergraduate fellows.',
    applicantNote:
      'Attached academic CV, two published working papers, and two referee contacts.',
    location: 'Abeokuta, Ogun State (Full-time)',
    reviewerTeam: 'ATIRC People & Research Hiring Team',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'Application materials logged in the hiring system.',
      },
      {
        label: 'Under Review',
        date: '15 Dec 2026',
        completed: true,
        current: true,
        detail: 'Shortlisting in progress with the Research Hiring Team.',
      },
      {
        label: 'Decision Received',
        date: 'Pending',
        completed: false,
        detail: 'Interview invitations will be sent upon completion of shortlisting.',
      },
    ],
  },
  {
    id: 'APP-2026-006',
    title: 'HealthTech Foundry Fellowship',
    type: 'Incubation',
    typeLabel: 'Type: Incubation \u2022 Application',
    dateSubmitted: '12 Dec 2026',
    status: 'Under Review',
    image: '/assets/about/val-woman-blue.png',
    imageClassName: 'object-top',
    summary:
      'Venture fellowship focused on offline-first maternal clinic triage records and SMS appointment reminders for primary healthcare centers.',
    applicantNote:
      'Included feedback summary from two community nurses and clickable UI walkthrough.',
    location: 'Abeokuta, Ogun State (Hybrid)',
    reviewerTeam: 'ATIRC Health Innovation Advisors',
    timeline: [
      {
        label: 'Application Submitted',
        date: '12 Dec 2026',
        completed: true,
        detail: 'Fellowship brief and prototype walkthrough received.',
      },
      {
        label: 'Under Review',
        date: '16 Dec 2026',
        completed: true,
        current: true,
        detail: 'Being assessed for community impact and deployment feasibility.',
      },
      {
        label: 'Decision Received',
        date: 'Pending',
        completed: false,
        detail: 'Outcome updates will be posted to your account and email.',
      },
    ],
  },
];
