export type ResourceCategory =
  | 'All'
  | 'Research Paper'
  | 'Research Report'
  | 'Case Studies'
  | 'Plan'
  | 'File'
  | 'Others';

export interface ResourceTag {
  label: string;
  tone: 'crimson' | 'blue' | 'indigo' | 'amber' | 'sky';
}

export interface ResourceItem {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  fullDate: string;
  category: Exclude<ResourceCategory, 'All'>;
  ctaLabel: string;
  tags: ResourceTag[];
  excerpt: string;
  image: string;
  imageClassName?: string;
  featured?: boolean;
  lead: string;
  introduction: string[];
  firstFigure: {
    src: string;
    caption: string;
    imageClassName?: string;
  };
  quote: {
    text: string;
    author: string;
  };
  bodyParagraphs: string[];
  softwareAndTools: string[];
  otherResourcesIntro: string;
  otherResourcesLinks: string[];
  secondFigure: {
    src: string;
    caption: string;
    imageClassName?: string;
  };
  afterFigureParagraphs: string[];
  conclusion: string[];
}

export interface AppNotification {
  id: string;
  prefix: string;
  highlight: string;
  suffix: string;
  timeAgo: string;
  read: boolean;
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All',
  'Research Paper',
  'Research Report',
  'Case Studies',
  'Plan',
  'File',
  'Others',
];

const DEFAULT_ARTICLE_BODY = {
  lead:
    'Applied technology and collaborative research are reshaping how institutions, entrepreneurs, and communities across Africa solve complex problems. This publication outlines practical frameworks, real-world evidence, and actionable guidance for teams building resilient solutions.',
  introduction: [
    'Across agriculture, digital services, education, and local industry, teams increasingly rely on structured research before scaling new tools. By pairing field insights with disciplined evaluation, organizations avoid costly assumptions and deliver solutions adapted to local realities.',
    'Drawing from ATIRC working sessions, partner pilots, and open benchmarks, this guide highlights how multi-disciplinary teams design practical workflows, validate early prototypes, and document outcomes that others can build upon.',
  ],
  firstFigure: {
    src: '/assets/about/val-cowork.png',
    caption: 'Image courtesy of ATIRC Research Commons',
  },
  quote: {
    text: '“In a world shaped by rapid innovation, the strongest technologies are those built with patience, grounded evidence, and a clear understanding of the people they serve.”',
    author: 'Olivia Rhye, Research Lead',
  },
  bodyParagraphs: [
    'Modern research teams balance technical rigor with speed of iteration. Rather than separating policy discussions from engineering delivery, ATIRC encourages joint reviews where researchers, practitioners, and learners examine usability, reliability, and long-term sustainability side by side.',
    'Data stewardship and accessible documentation remain central to repeatable progress. Standardizing datasets, recording clear assumptions, and publishing transparent methodology notes enable partner universities and founders to replicate findings without duplicating effort.',
    'When communities gain access to well-structured tools and open learning materials, regional innovation accelerates dramatically. Small pilots evolve into durable ventures, curricula stay current with industry practice, and talent retains ownership over the solutions they create.',
  ],
  softwareAndTools: [
    'Our teams rely on accessible, collaborative tooling across data collection, prototyping, documentation, and peer review—ensuring every cohort can reproduce analyses and contribute updates cleanly across distributed campuses.',
  ],
  otherResourcesIntro:
    'Explore companion templates, cohort field notes, and evaluation checklists prepared by ATIRC researchers and programme mentors:',
  otherResourcesLinks: [
    'Field Evaluation & Data Stewardship Checklist',
    'Applied Prototyping & Cohort Sprint Playbook',
    'Sustainability & Impact Measurement Framework',
  ],
  secondFigure: {
    src: '/assets/about/val-pair-laptop.png',
    caption: 'Image courtesy of ATIRC Innovation Lab',
  },
  afterFigureParagraphs: [
    'Translating research into dependable outcomes requires steady collaboration across academia, industry, and public institutions. Open feedback loops ensure that technical prototypes evolve smoothly into services ready for broad adoption.',
    'As ATIRC expands its publication archive, members can bookmark key frameworks, revisit cohort retrospectives, and contribute peer-reviewed case notes that strengthen the shared knowledge base across Africa.',
  ],
  conclusion: [
    'Lasting innovation grows out of clear thinking, shared standards, and consistent execution. When teams document what works—and what needs refinement—every subsequent project starts from stronger ground.',
    'Use the frameworks and companion references in this guide to structure your next research sprint, incubation proposal, or community pilot. Our advisors remain available through ATIRC support channels to assist with methodology reviews and partner collaborations.',
    'Together, practical learning and applied research turn emerging ideas into measurable progress for organizations and communities across the region.',
  ],
};

export const RECENT_RESOURCES: ResourceItem[] = [
  {
    id: 'sustainable-agriculture-paper',
    title: 'Technology and the Future of Sustainable Agriculture....',
    subtitle:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: 'Monday 24th January, 2027',
    category: 'Research Paper',
    ctaLabel: 'Read Paper',
    tags: [
      { label: 'Product', tone: 'sky' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/val-community.png',
    featured: true,
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'sustainable-agriculture-case-study',
    title: 'Technology and the Future of Sustainable Agriculture....',
    subtitle:
      'Lessons from practical incubation pilots combining field data, agritech sensors, and collaborative mentoring.',
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    fullDate: 'Monday 24th January, 2027',
    category: 'Case Studies',
    ctaLabel: 'View Case Study',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'Mental models and practical field lessons from deploying resilient technologies with partner communities.',
    image: '/assets/about/val-review.png',
    imageClassName: 'origin-left scale-[1.1]',
    featured: true,
    ...DEFAULT_ARTICLE_BODY,
  },
];

export const ALL_RESOURCES: ResourceItem[] = [
  {
    id: 'future-ai-africa-1',
    title: 'The Future of Artificial Intelligence in Africa',
    subtitle:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '20 Jan 2022',
    category: 'Research Paper',
    ctaLabel: 'Read Paper',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/signup-panel.jpg',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'pm-mental-models-1',
    title: 'PM mental models',
    subtitle:
      'Mental models are simple expressions of complex processes or relationships.',
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    fullDate: '16 Jan 2022',
    category: 'Case Studies',
    ctaLabel: 'View Case Study',
    tags: [
      { label: 'Product', tone: 'sky' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt: 'Mental models are simple expressions of complex processes or relationships.',
    image: '/assets/about/val-cowork.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'future-ai-africa-2',
    title: 'The Future of Artificial Intelligence in Africa',
    subtitle:
      'Exploring research readiness, compute infrastructure, and practical AI literacy programmes.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '17 Jan 2022',
    category: 'Research Report',
    ctaLabel: 'Read Report',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/val-coder.png',
    imageClassName: 'origin-left scale-[1.1]',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'applied-research-field-notes',
    title: 'Applied Research Field Notes for Startups',
    subtitle:
      'Practical frameworks for turning early user interviews into durable product roadmaps.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '17 Jan 2022',
    category: 'Research Report',
    ctaLabel: 'Read Report',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/val-review.png',
    imageClassName: 'origin-left scale-[1.1]',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'pm-mental-models-2',
    title: 'PM mental models',
    subtitle:
      'Structured problem-solving methods used by ATIRC incubation cohorts during discovery weeks.',
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    fullDate: '16 Jan 2022',
    category: 'Case Studies',
    ctaLabel: 'View Case Study',
    tags: [
      { label: 'Product', tone: 'sky' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt: 'Mental models are simple expressions of complex processes or relationships.',
    image: '/assets/about/val-pair-laptop.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'innovation-ecosystem-blueprint',
    title: 'Building Resilient Innovation Hubs',
    subtitle:
      'How universities and research centres align mentorship, funding, and industry demand.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '17 Jan 2022',
    category: 'Plan',
    ctaLabel: 'View Plan',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
      { label: 'Product', tone: 'sky' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/story-3.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'cohort-handbook-file',
    title: 'Incubation Cohort Operations Handbook',
    subtitle:
      'Reference handbook detailing milestones, review cadences, and demo-day readiness.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '17 Jan 2022',
    category: 'File',
    ctaLabel: 'View File',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/hero-video.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'pm-mental-models-3',
    title: 'PM mental models',
    subtitle:
      'Visual systems thinking and rapid prototyping exercises for emerging technology teams.',
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    fullDate: '16 Jan 2022',
    category: 'Case Studies',
    ctaLabel: 'View Case Study',
    tags: [
      { label: 'Product', tone: 'sky' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt: 'Mental models are simple expressions of complex processes or relationships.',
    image: '/assets/about/val-community.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'future-ai-africa-3',
    title: 'The Future of Artificial Intelligence in Africa',
    subtitle:
      'Practical steps for integrating applied AI safely inside public and educational workflows.',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    fullDate: '17 Jan 2022',
    category: 'Others',
    ctaLabel: 'View Resource',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'An overview of how AI is shaping industries, creating opportunities and addressing challenges across Africa.',
    image: '/assets/about/val-woman-blue.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  // Page 2 items (ensures working pagination & accurate Case Studies = 4, File = 2 counts)
  {
    id: 'digital-skills-roadmap',
    title: 'Digital Skills Transformation Roadmap',
    subtitle:
      'Annual training plan aligning technical bootcamps with employer needs across West Africa.',
    author: 'Ngozi Adeyemi',
    date: '12 Jan 2022',
    fullDate: '12 Jan 2022',
    category: 'Plan',
    ctaLabel: 'View Plan',
    tags: [
      { label: 'Product', tone: 'sky' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt:
      'A multi-quarter curriculum plan connecting practical workshops with industry placements.',
    image: '/assets/careers/apply-portrait.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'research-ethics-template',
    title: 'Research Ethics & Consent Template Pack',
    subtitle:
      'Editable compliance documents for community surveys, lab pilots, and open data studies.',
    author: 'Tunde Bakare',
    date: '10 Jan 2022',
    fullDate: '10 Jan 2022',
    category: 'File',
    ctaLabel: 'View File',
    tags: [
      { label: 'Research', tone: 'indigo' },
      { label: 'Leadership', tone: 'crimson' },
    ],
    excerpt:
      'Standard templates helping researchers safeguard participant privacy and documentation.',
    image: '/assets/contact-portrait.jpg',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'campus-energy-case-study',
    title: 'Smart Campus Energy Monitoring Study',
    subtitle:
      'Evaluating low-cost telemetry sensors across academic buildings to cut peak usage.',
    author: 'Chidi Okafor',
    date: '08 Jan 2022',
    fullDate: '08 Jan 2022',
    category: 'Case Studies',
    ctaLabel: 'View Case Study',
    tags: [
      { label: 'Technology', tone: 'blue' },
      { label: 'Research', tone: 'indigo' },
    ],
    excerpt:
      'Measured outcomes from a six-month collaborative pilot between engineers and campus facilities.',
    image: '/assets/about/story-1.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'regional-agritech-paper',
    title: 'Open Data Systems for Agritech Supply Chains',
    subtitle:
      'Architecture patterns for connecting rural cooperatives with real-time market pricing.',
    author: 'Amina Yusuf',
    date: '05 Jan 2022',
    fullDate: '05 Jan 2022',
    category: 'Research Paper',
    ctaLabel: 'Read Paper',
    tags: [
      { label: 'Research', tone: 'indigo' },
      { label: 'Technology', tone: 'blue' },
    ],
    excerpt:
      'Technical analysis of offline-first data syncing for smallholder cooperative networks.',
    image: '/assets/about/story-2.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'annual-impact-brief',
    title: 'ATIRC Quarterly Research Brief',
    subtitle:
      'Summary of completed research milestones, cohort showcases, and institutional partnerships.',
    author: 'Alec Whitten',
    date: '03 Jan 2022',
    fullDate: '03 Jan 2022',
    category: 'Research Report',
    ctaLabel: 'Read Report',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Frameworks', tone: 'amber' },
    ],
    excerpt:
      'Key highlights and lessons documented across ATIRC learning and incubation programmes.',
    image: '/assets/about/team-bw.png',
    ...DEFAULT_ARTICLE_BODY,
  },
  {
    id: 'mentorship-guide-others',
    title: 'Peer Mentorship & Review Companion',
    subtitle:
      'Practical tips for facilitators running weekly office hours and founder retrospectives.',
    author: 'Demi Wilkinson',
    date: '02 Jan 2022',
    fullDate: '02 Jan 2022',
    category: 'Others',
    ctaLabel: 'View Resource',
    tags: [
      { label: 'Leadership', tone: 'crimson' },
      { label: 'Product', tone: 'sky' },
    ],
    excerpt:
      'Guidance for mentors helping emerging builders turn weekly feedback into tangible milestones.',
    image: '/assets/about/val-cowork.png',
    ...DEFAULT_ARTICLE_BODY,
  },
];

export const getCategoryCount = (category: ResourceCategory): number => {
  if (category === 'All') return ALL_RESOURCES.length;
  return ALL_RESOURCES.filter((item) => item.category === category).length;
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    prefix: 'Your application for the ',
    highlight: 'ATIRC Incubation Programme',
    suffix: ' has been received.',
    timeAgo: '5 mins ago',
    read: false,
  },
  {
    id: 'notif-2',
    prefix: 'Your application for the ',
    highlight: 'ATIRC Incubation Programme',
    suffix: ' has been received.',
    timeAgo: '5 mins ago',
    read: false,
  },
  {
    id: 'notif-3',
    prefix: 'Your application for the ',
    highlight: 'ATIRC Incubation Programme',
    suffix: ' has been received.',
    timeAgo: '5 mins ago',
    read: false,
  },
  {
    id: 'notif-4',
    prefix: 'Your application for the ',
    highlight: 'ATIRC Incubation Programme',
    suffix: ' has been received.',
    timeAgo: '5 mins ago',
    read: false,
  },
];
