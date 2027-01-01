import {
  AboutPageContent,
  ActivityLogEntry,
  AdminCourse,
  AdminSettings,
  AdminUser,
  Application,
  BroadcastNotification,
  ContactMessage,
  Enrolment,
  GalleryItem,
  LegalPage,
  NewsPost,
  Opportunity,
  PlatformUser,
  ResourceDoc,
  SiteHomeContent,
  Subscriber,
} from '../types';

const daysFromNowIso = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

const daysAgoIso = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString();
};

export const SEED_STAFF: AdminUser[] = [
  {
    id: 'staff-1',
    name: 'Dr. Adebayo Lasisi',
    email: 'admin@atirc.org.ng',
    role: 'super_admin',
    title: 'Director & Super Admin',
    avatar: '/assets/about/team-lasisi-full.png',
    active: true,
    lastActive: daysAgoIso(0),
    invitedAt: daysAgoIso(180),
  },
  {
    id: 'staff-2',
    name: 'Zainab Okafor',
    email: 'editor@atirc.org.ng',
    role: 'editor',
    title: 'Head of Content & Programmes',
    avatar: '/assets/about/val-woman-blue.png',
    active: true,
    lastActive: daysAgoIso(1),
    invitedAt: daysAgoIso(120),
  },
  {
    id: 'staff-3',
    name: 'Tunde Balogun',
    email: 'reviewer@atirc.org.ng',
    role: 'reviewer',
    title: 'Applications Reviewer',
    avatar: '/assets/about/team-bw.png',
    active: true,
    lastActive: daysAgoIso(0),
    invitedAt: daysAgoIso(95),
  },
  {
    id: 'staff-4',
    name: 'Chidinma Nwosu',
    email: 'chidinma@atirc.org.ng',
    role: 'reviewer',
    title: 'Incubation Panel Reviewer',
    active: false,
    lastActive: daysAgoIso(40),
    invitedAt: daysAgoIso(210),
  },
];

export const SEED_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    type: 'Incubation',
    title: 'AgricTech Incubation Programme',
    summary:
      'Support early-stage agricultural ventures building practical solutions for African farmers.',
    description:
      'A 16-week hands-on incubation cohort offering mentorship, lab access, pilot introductions, and investor readiness workshops for startups transforming food systems across Nigeria.',
    requirements: [
      'Early-stage prototype or validated concept in agriculture or food systems',
      'At least one full-time founder committed to the cohort',
      'Clear plan for measurable community or farmer impact',
    ],
    location: 'Abeokuta, Ogun State (Hybrid)',
    deadline: daysFromNowIso(4),
    slots: 12,
    image: '/assets/about/story-1.png',
    imageAlt: 'ATIRC team collaborating around a laptop',
    state: 'published',
    updatedAt: daysAgoIso(2),
  },
  {
    id: 'opp-2',
    type: 'Research',
    title: 'Applied AI & Soil Sensing Research Call',
    summary:
      'Collaborative research grants for low-cost sensing and applied machine learning.',
    description:
      'Researchers, postgraduate fellows, and engineering teams are invited to propose field-ready models and open datasets addressing local agricultural and climate challenges.',
    requirements: [
      'Written concept note (max 5 pages)',
      'Defined methodology and evaluation metrics',
      'Commitment to publishing open documentation',
    ],
    location: 'ATIRC Research Lab, Abeokuta',
    deadline: daysFromNowIso(6),
    slots: 6,
    image: '/assets/about/story-3.png',
    imageAlt: 'Research team discussing data models',
    state: 'published',
    updatedAt: daysAgoIso(3),
  },
  {
    id: 'opp-3',
    type: 'Job Application',
    title: 'Frontend Software Engineer',
    department: 'Engineering',
    employmentType: 'Full-Time',
    summary:
      'Build accessible web applications powering ATIRC learning, research, and venture platforms.',
    description:
      'Join our engineering team to ship crisp, reliable React and TypeScript interfaces for students, founders, and partner institutions.',
    requirements: [
      '2+ years building production React and TypeScript apps',
      'Strong command of responsive CSS and accessibility',
      'Experience integrating REST APIs and automated testing',
    ],
    location: 'Ogun, Abeokuta State',
    deadline: daysFromNowIso(28),
    slots: 2,
    image: '/assets/about/val-coder.png',
    imageAlt: 'Software engineer coding on a laptop',
    state: 'published',
    updatedAt: daysAgoIso(5),
  },
  {
    id: 'opp-4',
    type: 'Internship',
    title: 'Digital Innovation Internship',
    department: 'Programmes',
    employmentType: 'Internship',
    summary:
      'Six-month paid internship supporting full-stack prototypes and workshop facilitation.',
    description:
      'Work directly alongside ATIRC engineers, researchers, and designers on real community software projects and lab demos.',
    requirements: [
      'Current student or recent graduate in a relevant field',
      'Portfolio or GitHub link showing 2+ projects',
      'Curiosity and willingness to collaborate on-site',
    ],
    location: 'On-site (Moshood Abiola Polytechnic)',
    deadline: daysFromNowIso(5),
    slots: 8,
    image: '/assets/about/val-pair-laptop.png',
    imageAlt: 'Two interns pairing on a laptop',
    state: 'published',
    updatedAt: daysAgoIso(1),
  },
  {
    id: 'opp-5',
    type: 'Consultancy',
    title: 'Enterprise Digital Transformation Advisory',
    summary:
      'End-to-end technology audits, workflow automation, and data strategy for partner organisations.',
    description:
      'ATIRC advisory specialists partner with ministries, universities, and private organisations to modernise legacy systems and upskill internal teams.',
    requirements: [
      'Project brief outlining scope and target timeline',
      'Designated institutional sponsor or lead contact',
    ],
    location: 'Nigeria / Remote',
    deadline: daysFromNowIso(60),
    slots: 10,
    image: '/assets/contact-portrait.jpg',
    imageAlt: 'Advisory specialist ready to support partner teams',
    state: 'published',
    updatedAt: daysAgoIso(7),
  },
  {
    id: 'opp-6',
    type: 'Job Application',
    title: 'Lead Graphic Designer',
    department: 'Design',
    employmentType: 'Hybrid',
    summary: 'Shape ATIRC brand systems across web, print, and event experiences.',
    description:
      'Lead visual storytelling for research publications, incubation cohorts, and campus events.',
    requirements: [
      '4+ years of brand and editorial design experience',
      'Fluency in Figma and Adobe Creative Suite',
    ],
    location: 'Ogun / Lagos (Hybrid)',
    deadline: daysFromNowIso(35),
    slots: 1,
    image: '/assets/about/story-2.png',
    imageAlt: 'Design session at ATIRC',
    state: 'draft',
    updatedAt: daysAgoIso(4),
  },
];

export const SEED_APPLICATIONS: Application[] = [
  {
    id: 'APP-2027-001',
    type: 'Incubation',
    opportunityId: 'opp-1',
    opportunityTitle: 'AgricTech Incubation Programme',
    applicant: {
      name: 'Ibrahim Musa',
      email: 'ibrahim.musa@example.com',
      phone: '+234 803 441 2019',
    },
    answers: {
      'Venture Name': 'AgroSense Solar Dryers',
      'Current Stage': 'Prototype / MVP',
      'Brief Description':
        'Solar-powered grain drying units designed to cut post-harvest losses for smallholder cooperatives across Ogun State.',
    },
    files: [
      { name: 'AgroSense_Pitch_Deck.pdf', url: '#', size: 2840120, type: 'application/pdf' },
      { name: 'Cooperative_LOI.docx', url: '#', size: 421800, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
    ],
    status: 'New',
    decision: 'Pending',
    source: 'website',
    notes: [
      {
        id: 'n-1',
        text: 'Strong pilot traction mentioned in pitch deck. Worth scheduling technical verification.',
        author: 'Tunde Balogun',
        at: daysAgoIso(1),
        visible: false,
      },
    ],
    timeline: [
      {
        id: 't-1',
        label: 'Application Submitted',
        at: daysAgoIso(2),
        detail: 'Submitted via ATIRC website incubation form.',
      },
    ],
    submittedAt: daysAgoIso(2),
    archived: false,
  },
  {
    id: 'APP-2027-002',
    type: 'Research',
    opportunityId: 'opp-2',
    opportunityTitle: 'Applied AI & Soil Sensing Research Call',
    applicant: {
      name: 'Dr. Grace Adeyemi',
      email: 'grace.adeyemi@example.com',
      phone: '+234 802 119 4832',
    },
    answers: {
      Institution: 'Federal University of Agriculture, Abeokuta',
      'Proposal Summary':
        'Low-cost LoRaWAN soil moisture arrays paired with offline forecasting for cassava and maize clusters.',
    },
    files: [
      { name: 'SoilSensing_Concept_Note.pdf', url: '#', size: 1920450, type: 'application/pdf' },
    ],
    status: 'Under Review',
    decision: 'Pending',
    source: 'website',
    reviewerId: 'staff-3',
    notes: [
      {
        id: 'n-2',
        text: 'We have received your concept note and assigned it to the research committee.',
        author: 'Tunde Balogun',
        at: daysAgoIso(2),
        visible: true,
      },
    ],
    timeline: [
      { id: 't-2', label: 'Application Submitted', at: daysAgoIso(4), detail: 'Received via website.' },
      { id: 't-3', label: 'Under Review', at: daysAgoIso(2), detail: 'Assigned to Tunde Balogun.' },
    ],
    submittedAt: daysAgoIso(4),
    archived: false,
  },
  {
    id: 'APP-2027-003',
    type: 'Job Application',
    opportunityId: 'opp-3',
    opportunityTitle: 'Frontend Software Engineer',
    applicant: {
      name: 'Kemi Ogunleye',
      email: 'kemi.ogunleye@example.com',
      phone: '+234 809 552 8810',
    },
    answers: {
      Portfolio: 'https://github.com/kemi-demo',
      'Years of Experience': '3 years',
      'Cover Note': 'Passionate about building fast, accessible educational tools in React.',
    },
    files: [{ name: 'Kemi_Ogunleye_CV.pdf', url: '#', size: 612040, type: 'application/pdf' }],
    status: 'Reviewed',
    decision: 'Accepted',
    source: 'website',
    reviewerId: 'staff-1',
    notes: [
      {
        id: 'n-3',
        text: 'Congratulations! You have been shortlisted for the final onboarding conversation.',
        author: 'Dr. Adebayo Lasisi',
        at: daysAgoIso(1),
        visible: true,
      },
    ],
    timeline: [
      { id: 't-4', label: 'Application Submitted', at: daysAgoIso(6), detail: 'Received via Careers portal.' },
      { id: 't-5', label: 'Under Review', at: daysAgoIso(4), detail: 'Portfolio reviewed by engineering lead.' },
      { id: 't-6', label: 'Decision: Accepted', at: daysAgoIso(1), detail: 'Approved by Dr. Adebayo Lasisi.' },
    ],
    submittedAt: daysAgoIso(6),
    archived: false,
  },
  {
    id: 'APP-2027-004',
    type: 'Internship',
    opportunityId: 'opp-4',
    opportunityTitle: 'Digital Innovation Internship',
    applicant: {
      name: 'Samuel Ojo',
      email: 'samuel.ojo@example.com',
      phone: '+234 816 220 9931',
    },
    answers: {
      Department: 'Computer Science, MAPOLY',
      'GitHub Profile': 'https://github.com/samuelojo-dev',
    },
    files: [{ name: 'Samuel_Ojo_Resume.pdf', url: '#', size: 382400, type: 'application/pdf' }],
    status: 'New',
    decision: 'Pending',
    source: 'website',
    notes: [],
    timeline: [
      { id: 't-7', label: 'Application Submitted', at: daysAgoIso(1), detail: 'Submitted online.' },
    ],
    submittedAt: daysAgoIso(1),
    archived: false,
  },
  {
    id: 'APP-2027-005',
    type: 'Consultancy',
    opportunityId: 'opp-5',
    opportunityTitle: 'Enterprise Digital Transformation Advisory',
    applicant: {
      name: 'Ngozi Eze',
      email: 'ngozi.eze@example.com',
      phone: '+234 805 701 3349',
    },
    answers: {
      Organisation: 'Ogun Cooperative Bank',
      'Scope Summary': 'Digitising branch onboarding forms and staff reporting workflows.',
      Timeline: 'Q2 2027',
    },
    files: [{ name: 'Advisory_RFP_Brief.pdf', url: '#', size: 1204000, type: 'application/pdf' }],
    status: 'Under Review',
    decision: 'Pending',
    source: 'admin',
    reviewerId: 'staff-1',
    notes: [
      {
        id: 'n-4',
        text: 'Logged manually following the executive briefing call on Tuesday.',
        author: 'Dr. Adebayo Lasisi',
        at: daysAgoIso(3),
        visible: false,
      },
    ],
    timeline: [
      { id: 't-8', label: 'Added by admin', at: daysAgoIso(3), detail: 'Entered manually by Dr. Adebayo Lasisi.' },
    ],
    submittedAt: daysAgoIso(3),
    archived: false,
  },
  {
    id: 'APP-2027-006',
    type: 'Incubation',
    opportunityId: 'opp-1',
    opportunityTitle: 'AgricTech Incubation Programme',
    applicant: {
      name: 'Sadiq Abdullahi',
      email: 'sadiq.a@example.com',
      phone: '+234 812 908 1122',
    },
    answers: {
      'Venture Name': 'Kano ColdBox',
      'Current Stage': 'Idea Stage',
      'Brief Description': 'Affordable insulated crates for fresh tomato transport.',
    },
    files: [],
    status: 'Reviewed',
    decision: 'Declined',
    source: 'website',
    reviewerId: 'staff-3',
    notes: [
      {
        id: 'n-5',
        text: 'Encouraged to re-apply once pilot prototype data is ready.',
        author: 'Tunde Balogun',
        at: daysAgoIso(5),
        visible: true,
      },
    ],
    timeline: [
      { id: 't-9', label: 'Application Submitted', at: daysAgoIso(12), detail: 'Received via website.' },
      { id: 't-10', label: 'Decision: Declined', at: daysAgoIso(5), detail: 'Reviewed by incubation panel.' },
    ],
    submittedAt: daysAgoIso(12),
    archived: false,
  },
];

export const SEED_COURSES: AdminCourse[] = [
  {
    id: 'crs-1',
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Software Development',
    description:
      'Master modern React, TypeScript, Node.js, and PostgreSQL by shipping real production projects.',
    duration: '12 Weeks',
    level: 'Intermediate',
    type: 'Hybrid',
    price: 180000,
    originalPrice: 210000,
    instructor: 'Engr. Oluwaseun Ade',
    cohortStart: daysFromNowIso(21),
    highlights: [
      'Live studio coding sessions twice weekly',
      'Dedicated capstone code review by ATIRC engineers',
      'Certificate of completion and career prep',
    ],
    syllabus: [
      'Foundations of TypeScript and modern HTML/CSS',
      'Component architecture with React 19',
      'REST API design and persistence',
      'Deployment, testing, and capstone demo day',
    ],
    image: '/assets/about/val-coder.png',
    imageAlt: 'Developer writing full-stack code',
    popular: true,
    featured: true,
    state: 'published',
    updatedAt: daysAgoIso(2),
  },
  {
    id: 'crs-2',
    title: 'UI/UX & Graphic Design Studio',
    category: 'UI/UX + Graphic Design',
    description:
      'Design intuitive digital products, visual identities, and interactive Figma prototypes.',
    duration: '8 Weeks',
    level: 'Beginner',
    type: 'Onsite',
    price: 120000,
    originalPrice: 150000,
    instructor: 'Amina Bello',
    cohortStart: daysFromNowIso(14),
    highlights: [
      'Hands-on Figma design system workshops',
      'Real client brief critique sessions',
    ],
    syllabus: [
      'Design principles, hierarchy, and colour',
      'User research and wireframing',
      'High-fidelity prototyping and handoff',
    ],
    image: '/assets/about/val-pair-laptop.png',
    imageAlt: 'Designers collaborating on a prototype',
    popular: true,
    featured: true,
    state: 'published',
    updatedAt: daysAgoIso(4),
  },
  {
    id: 'crs-3',
    title: 'Data Analytics & Decision Intelligence',
    category: 'Data Analytics',
    description:
      'Turn raw spreadsheets and operational data into clear visual stories and executive dashboards.',
    duration: '6 Weeks',
    level: 'Beginner',
    type: 'Remote',
    price: 0,
    instructor: 'Dr. Fatima Sani',
    cohortStart: daysFromNowIso(30),
    highlights: ['Open scholarship cohort', 'Real African public datasets'],
    syllabus: [
      'Data cleaning and exploratory analysis',
      'SQL queries and dashboard design',
      'Presenting insights to stakeholders',
    ],
    image: '/assets/about/val-community.png',
    imageAlt: 'Community data workshop session',
    popular: false,
    featured: true,
    state: 'published',
    updatedAt: daysAgoIso(6),
  },
];

export const SEED_ENROLMENTS: Enrolment[] = [
  {
    id: 'ENR-2027-01',
    courseId: 'crs-1',
    courseTitle: 'Full-Stack Web Development Bootcamp',
    learnerName: 'Aisha Mohammed',
    learnerEmail: 'aisha.m@example.com',
    learnerPhone: '+234 803 771 9042',
    enrolledAt: daysAgoIso(1),
    amount: 180000,
    paymentState: 'Paid',
  },
  {
    id: 'ENR-2027-02',
    courseId: 'crs-2',
    courseTitle: 'UI/UX & Graphic Design Studio',
    learnerName: 'David Olatunji',
    learnerEmail: 'david.o@example.com',
    learnerPhone: '+234 806 332 1044',
    enrolledAt: daysAgoIso(2),
    amount: 120000,
    paymentState: 'Unpaid',
  },
  {
    id: 'ENR-2027-03',
    courseId: 'crs-3',
    courseTitle: 'Data Analytics & Decision Intelligence',
    learnerName: 'Grace Okonkwo',
    learnerEmail: 'grace.okonkwo@example.com',
    learnerPhone: '+234 814 550 2291',
    enrolledAt: daysAgoIso(3),
    amount: 0,
    paymentState: 'Free',
  },
  {
    id: 'ENR-2027-04',
    courseId: 'crs-1',
    courseTitle: 'Full-Stack Web Development Bootcamp',
    learnerName: 'Yusuf Ibrahim',
    learnerEmail: 'yusuf.i@example.com',
    learnerPhone: '+234 809 112 4401',
    enrolledAt: daysAgoIso(5),
    amount: 180000,
    paymentState: 'Paid',
  },
];

export const SEED_NEWS: NewsPost[] = [
  {
    id: 'news-1',
    kind: 'news',
    title: 'MAPOLY and ATIRC announce expanded 2027 innovation partnership',
    category: 'Announcements',
    coverImage: '/assets/about/story-1.png',
    coverAlt: 'ATIRC and MAPOLY partners collaborating',
    excerpt:
      'New studio labs, joint research grants, and expanded student internship pathways launch this quarter.',
    body: [
      { type: 'h2', text: 'Expanding practical innovation on campus' },
      {
        type: 'p',
        text: 'ATIRC and Moshood Abiola Polytechnic have renewed their commitment to equip emerging builders with modern labs, mentorship, and applied research funding.',
      },
      {
        type: 'ul',
        items: [
          'Two upgraded prototyping labs in Abeokuta',
          'Open calls for AgricTech, HealthTech, and CleanTech ventures',
          'Quarterly demo days connecting founders with regional partners',
        ],
      },
    ],
    author: 'Zainab Okafor',
    publishDate: daysFromNowIso(-2),
    state: 'published',
    updatedAt: daysAgoIso(2),
  },
  {
    id: 'news-2',
    kind: 'event',
    title: 'Building Digital Solutions for Real-World Problems',
    category: 'Events',
    coverImage: '/assets/signup-panel.jpg',
    coverAlt: 'Workshop facilitators preparing slides',
    excerpt:
      'Hands-on discovery and prototyping sprint guiding students and founders from problem framing to MVP.',
    body: [
      { type: 'h2', text: 'What to expect' },
      {
        type: 'p',
        text: 'Participants will work in small teams with ATIRC mentors to test assumptions, sketch interfaces, and pitch practical solutions.',
      },
    ],
    author: 'Zainab Okafor',
    publishDate: daysFromNowIso(-5),
    eventDate: daysFromNowIso(24),
    eventTime: '10:00 AM – 3:30 PM WAT',
    venue: 'ATIRC Centre, Abeokuta',
    state: 'published',
    updatedAt: daysAgoIso(3),
  },
  {
    id: 'news-3',
    kind: 'news',
    title: 'Q1 Cohort Learning Scholarships Open Soon',
    category: 'Learning',
    coverImage: '/assets/about/val-community.png',
    coverAlt: 'Learners collaborating during workshop',
    excerpt: 'Draft announcement covering eligibility and application dates for upcoming scholarships.',
    body: [
      {
        type: 'p',
        text: 'Draft copy pending final confirmation of scholarship seats from the programme committee.',
      },
    ],
    author: 'Zainab Okafor',
    publishDate: daysFromNowIso(10),
    state: 'draft',
    updatedAt: daysAgoIso(1),
  },
];

export const SEED_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    album: 'Incubation',
    caption: 'ATIRC Core Team Strategy Session',
    alt: 'Four ATIRC team members smiling and collaborating around a laptop',
    imageUrl: '/assets/about/story-1.png',
    size: 482000,
    uploadedAt: daysAgoIso(10),
    state: 'published',
  },
  {
    id: 'gal-2',
    album: 'Workshops',
    caption: 'Founder & Mentor Roundtable',
    alt: 'Two professionals discussing strategy beside a laptop in a briefing room',
    imageUrl: '/assets/signup-panel.jpg',
    size: 356000,
    uploadedAt: daysAgoIso(14),
    state: 'published',
  },
  {
    id: 'gal-3',
    album: 'Research Labs',
    caption: 'Embedded Prototyping Desk',
    alt: 'Engineer writing code and reviewing schematics on a laptop',
    imageUrl: '/assets/about/val-coder.png',
    size: 410000,
    uploadedAt: daysAgoIso(20),
    state: 'published',
  },
  {
    id: 'gal-4',
    album: 'Community',
    caption: 'Annual Open Demo Day',
    alt: 'Community members gathered during an ATIRC demo presentation',
    imageUrl: '/assets/about/val-community.png',
    size: 512000,
    uploadedAt: daysAgoIso(28),
    state: 'published',
  },
];

export const SEED_RESOURCES: ResourceDoc[] = [
  {
    id: 'res-1',
    title: 'State of Applied Tech Innovation in Ogun State 2026',
    category: 'Research Report',
    description:
      'Annual benchmark study surveying 180 founders, educators, and technical leaders across Southwest Nigeria.',
    fileName: 'ATIRC_Innovation_Report_2026.pdf',
    fileSize: 4210000,
    fileUrl: '#',
    author: 'ATIRC Research Unit',
    state: 'published',
    updatedAt: daysAgoIso(8),
  },
  {
    id: 'res-2',
    title: 'Smallholder Cold-Chain Pilot Case Study',
    category: 'Case Studies',
    description:
      'Measured outcomes from a six-month solar storage trial supporting three farming cooperatives.',
    externalUrl: 'https://atirc.org.ng',
    author: 'Dr. Adebayo Lasisi',
    state: 'published',
    updatedAt: daysAgoIso(16),
  },
];

const INITIAL_ABOUT_DATA: Omit<AboutPageContent, 'versions'> = {
  headline: 'African ingenuity. Global possibility.',
  subheadline:
    'ATIRC brings together learning, research, incubation and consultancy to turn bold ideas into measurable progress.',
  storyTitle: 'Our Story',
  storyBody:
    'Founded in Abeokuta in partnership with academic and industry leaders, ATIRC equips young innovators with the labs, mentors, and practical frameworks needed to solve real community challenges.',
  storyImage: '/assets/about/story-1.png',
  mission:
    'To empower people, startups, and institutions with practical skills, applied research, and collaborative innovation.',
  vision:
    'A thriving ecosystem where homegrown African technology shapes resilient local and global communities.',
  purpose:
    'Bridge the gap between theory and execution so every promising idea has a clear path from concept to real-world impact.',
  values: [
    { id: 'v-1', title: 'Make It Happen', description: 'Follow through with discipline and focus on outcomes.' },
    { id: 'v-2', title: 'Stay Curious', description: 'Ask sharp questions and test every assumption.' },
    { id: 'v-3', title: 'Trust Facts', description: 'Ground decisions in evidence and field research.' },
  ],
  advisoryBoard: [
    {
      id: 'adv-1',
      name: 'Prof. Akinola Ogunremi',
      role: 'Chair, Research Advisory',
      bio: 'Leads applied engineering research initiatives across West Africa.',
      image: '/assets/about/team-bw.png',
    },
  ],
  coreTeam: [
    {
      id: 'tm-1',
      name: 'Dr. Adebayo Lasisi',
      role: 'Director',
      bio: 'Oversees research strategy, institutional partnerships, and incubation cohorts.',
      image: '/assets/about/team-lasisi-full.png',
    },
    {
      id: 'tm-2',
      name: 'Zainab Okafor',
      role: 'Head of Programmes',
      bio: 'Leads curriculum design, community workshops, and storytelling.',
      image: '/assets/about/val-woman-blue.png',
    },
  ],
  state: 'published',
  updatedAt: daysAgoIso(10),
};

export const SEED_ABOUT: AboutPageContent = {
  ...INITIAL_ABOUT_DATA,
  versions: [
    {
      id: 'about-v1',
      savedAt: daysAgoIso(10),
      author: 'Dr. Adebayo Lasisi',
      summary: 'Published 2027 mission and team updates',
      data: INITIAL_ABOUT_DATA,
    },
  ],
};

export const SEED_LEGAL_PAGES: LegalPage[] = [
  {
    id: 'legal-privacy',
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    summary: 'How ATIRC collects, stores, and protects applicant and learner information.',
    blocks: [
      { type: 'h2', text: 'Information we collect' },
      {
        type: 'p',
        text: 'We collect contact details, application responses, and supporting documents submitted through ATIRC forms solely to evaluate programmes and communicate updates.',
      },
      { type: 'h2', text: 'Your rights' },
      {
        type: 'ul',
        items: [
          'Request a copy of personal records stored on your account',
          'Update incorrect contact information at any time',
          'Request permanent deletion by contacting support',
        ],
      },
    ],
    lastUpdated: daysFromNowIso(-15),
    requireFreshAcceptance: false,
    state: 'published',
    versions: [
      {
        id: 'priv-v1',
        savedAt: daysAgoIso(15),
        author: 'Dr. Adebayo Lasisi',
        summary: 'Initial 2027 privacy policy publication',
        data: {
          title: 'Privacy Policy',
          summary: 'How ATIRC collects, stores, and protects applicant and learner information.',
          blocks: [
            { type: 'h2', text: 'Information we collect' },
            {
              type: 'p',
              text: 'We collect contact details, application responses, and supporting documents submitted through ATIRC forms solely to evaluate programmes and communicate updates.',
            },
          ],
          lastUpdated: daysFromNowIso(-15),
        },
      },
    ],
  },
  {
    id: 'legal-terms',
    slug: 'terms-of-use',
    title: 'Terms of Use',
    summary: 'Rules governing access to ATIRC courses, hubs, and digital resources.',
    blocks: [
      { type: 'h2', text: 'Acceptable use' },
      {
        type: 'p',
        text: 'Members agree to respect intellectual property, uphold academic integrity, and use shared lab facilities responsibly.',
      },
    ],
    lastUpdated: daysFromNowIso(-22),
    requireFreshAcceptance: false,
    state: 'published',
    versions: [],
  },
  {
    id: 'legal-cookie',
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    summary: 'Details on essential browser storage used for sign-in and preferences.',
    blocks: [
      {
        type: 'p',
        text: 'ATIRC uses minimal essential storage to keep you signed in and remember your interface preferences.',
      },
    ],
    lastUpdated: daysFromNowIso(-30),
    requireFreshAcceptance: false,
    state: 'draft',
    versions: [],
  },
];

export const SEED_SITE_HOME: SiteHomeContent = {
  announcementEnabled: true,
  announcementText: 'Discover the latest opportunities, research and activities at ATIRC.',
  announcementLinkText: "Explore what's new",
  announcementLinkUrl: '#news',
  testimonials: [
    {
      id: 'tes-1',
      name: 'Aisha Mohammed',
      role: 'Product Design Cohort Alumni',
      quote:
        'ATIRC gave me the mentorship and hands-on projects to transition into a confident product designer.',
      avatar: '/assets/careers/apply-portrait.png',
      published: true,
    },
    {
      id: 'tes-2',
      name: 'Chinedu Okafor',
      role: 'Incubation Founder',
      quote:
        'Within four months inside the incubation studio, we went from sketches on paper to our first paying cooperative pilot.',
      avatar: '/assets/about/team-lasisi-full.png',
      published: true,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Who can apply to ATIRC programmes?',
      answer:
        'Students, graduates, researchers, early-stage founders, and organisations across Africa are welcome to apply.',
      published: true,
    },
    {
      id: 'faq-2',
      question: 'How long does application review take?',
      answer:
        'Most submissions receive an initial status update within 7–14 business days.',
      published: true,
    },
  ],
  contact: {
    email: 'hello@atirc.org.ng',
    phone: '+234 904 598 3176',
    address: 'Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria',
    hours: 'Mon – Fri, 9:00 AM – 5:00 PM WAT',
  },
  social: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  updatedAt: daysAgoIso(3),
};

export const SEED_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    senderName: 'Babatunde Ade',
    senderEmail: 'babatunde.ade@example.com',
    senderPhone: '+234 803 111 4020',
    subject: 'Corporate team training enquiry',
    body: 'Hello ATIRC team, we would like to request a custom 6-week data analytics bootcamp for 25 staff members in Q2 2027.',
    receivedAt: daysAgoIso(0),
    state: 'unread',
  },
  {
    id: 'msg-2',
    senderName: 'Hauwa Bello',
    senderEmail: 'hauwa.bello@example.com',
    subject: 'Question about AgricTech cohort schedule',
    body: 'Will selected founders need to be in Abeokuta full-time or is remote participation supported?',
    receivedAt: daysAgoIso(1),
    state: 'unread',
  },
  {
    id: 'msg-3',
    senderName: 'Victor Adebisi',
    senderEmail: 'victor.a@example.com',
    subject: 'Partnership follow-up',
    body: 'Thank you for hosting our delegation last week. Looking forward to signing the MOU.',
    receivedAt: daysAgoIso(5),
    state: 'read',
  },
];

export const SEED_SUBSCRIBERS: Subscriber[] = [
  { id: 'sub-1', email: 'amaka.n@example.com', name: 'Amaka N.', subscribedAt: daysAgoIso(1), source: 'Footer newsletter', archived: false },
  { id: 'sub-2', email: 'femi.olabisi@example.com', name: 'Femi Olabisi', subscribedAt: daysAgoIso(4), source: 'Footer newsletter', archived: false },
  { id: 'sub-3', email: 'sadiq.tech@example.com', subscribedAt: daysAgoIso(9), source: 'Learning page', archived: false },
  { id: 'sub-4', email: 'linda.eze@example.com', name: 'Linda Eze', subscribedAt: daysAgoIso(14), source: 'Footer newsletter', archived: false },
];

export const SEED_NOTIFICATIONS: BroadcastNotification[] = [
  {
    id: 'notif-1',
    title: 'AgricTech Cohort Deadline Reminder',
    message: 'Applications for the 2027 AgricTech Incubation Programme close in 4 days.',
    link: '#incubation',
    audience: 'all',
    sentBy: 'Zainab Okafor',
    sentAt: daysAgoIso(2),
  },
];

export const SEED_PLATFORM_USERS: PlatformUser[] = [
  {
    id: 'usr-1',
    name: 'Ibrahim Musa',
    email: 'ibrahim.musa@example.com',
    phone: '+234 803 441 2019',
    joinedAt: daysAgoIso(45),
    lastLogin: daysAgoIso(1),
    status: 'active',
  },
  {
    id: 'usr-2',
    name: 'Kemi Ogunleye',
    email: 'kemi.ogunleye@example.com',
    phone: '+234 809 552 8810',
    joinedAt: daysAgoIso(30),
    lastLogin: daysAgoIso(0),
    status: 'active',
    avatar: '/assets/careers/apply-portrait.png',
  },
  {
    id: 'usr-3',
    name: 'Aisha Mohammed',
    email: 'aisha.m@example.com',
    phone: '+234 803 771 9042',
    joinedAt: daysAgoIso(62),
    lastLogin: daysAgoIso(2),
    status: 'active',
    avatar: '/assets/about/val-woman-blue.png',
  },
  {
    id: 'usr-4',
    name: 'David Olatunji',
    email: 'david.o@example.com',
    phone: '+234 806 332 1044',
    joinedAt: daysAgoIso(19),
    lastLogin: daysAgoIso(8),
    status: 'disabled',
  },
];

export const SEED_ACTIVITY_LOG: ActivityLogEntry[] = [
  {
    id: 'act-1',
    actorName: 'Dr. Adebayo Lasisi',
    actorRole: 'super_admin',
    action: 'Accepted application',
    targetType: 'Application',
    targetLabel: 'APP-2027-003 (Kemi Ogunleye)',
    at: daysAgoIso(1),
  },
  {
    id: 'act-2',
    actorName: 'Zainab Okafor',
    actorRole: 'editor',
    action: 'Published news post',
    targetType: 'News',
    targetLabel: 'MAPOLY and ATIRC announce expanded 2027 innovation partnership',
    at: daysAgoIso(2),
  },
  {
    id: 'act-3',
    actorName: 'Tunde Balogun',
    actorRole: 'reviewer',
    action: 'Added visible note',
    targetType: 'Application',
    targetLabel: 'APP-2027-002 (Dr. Grace Adeyemi)',
    at: daysAgoIso(2),
  },
  {
    id: 'act-4',
    actorName: 'Dr. Adebayo Lasisi',
    actorRole: 'super_admin',
    action: 'Added application manually',
    targetType: 'Application',
    targetLabel: 'APP-2027-005 (Ngozi Eze)',
    at: daysAgoIso(3),
  },
];

export const SEED_SETTINGS: AdminSettings = {
  organisationName: 'ATIRC (Applied Technology, Innovation & Research Centre)',
  supportEmail: 'hello@atirc.org.ng',
  websiteUrl: 'https://atirc.org.ng',
  address: 'Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria',
  timezone: 'Africa/Lagos',
  notifyNewApplications: true,
  notifyNewMessages: true,
  simulateErrors: false,
};
