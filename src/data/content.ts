export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#who-we-are' },
  {
    label: 'What We Do',
    href: '#what-we-do',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Learning', href: '#pathway-learning' },
      { label: 'Incubation', href: '#pathway-incubation' },
      { label: 'Research', href: '#pathway-research' },
      { label: 'Consulting', href: '#pathway-consulting' },
    ],
  },
  { label: 'Resources', href: '#faq' },
  { label: 'Careers', href: '#footer' },
  { label: 'Gallery', href: '#photo-strip' },
  { label: 'News & Events', href: '#latest-updates' },
  { label: 'Contact', href: '#footer' },
];

export interface ImpactStat {
  number: string;
  label: string;
}

// Rendered as the five items documented from Figma.
export const IMPACT_STATS: ImpactStat[] = [
  { number: '30+', label: 'Research Completed' },
  { number: '250M+', label: 'People Impacted' },
  { number: '250M+', label: 'People Impacted' },
  { number: '6,000+', label: 'People Trained' },
  { number: '6,000+', label: 'People Trained' },
];

export type PathwayId = 'learning' | 'incubation' | 'research' | 'consulting';

export interface PathwayItem {
  id: PathwayId;
  tabLabel: string;
  label: string;
  heading: string;
  body: string;
  buttonLabel: string;
  textSide: 'left' | 'right';
}

export const PATHWAY_TABS: { id: PathwayId; label: string }[] = [
  { id: 'learning', label: 'Learning' },
  { id: 'incubation', label: 'Incubation' },
  { id: 'research', label: 'Research' },
  { id: 'consulting', label: 'Consulting' },
];

// Preserves the exact order, casing, and numbering from the documentation.
export const PATHWAY_CARDS: PathwayItem[] = [
  {
    id: 'learning',
    tabLabel: 'Learning',
    label: '01. Learning',
    heading: 'Build skills for the future.',
    body: 'We provide practical learning opportunities that equip people with the knowledge and skills to solve problems and grow their careers.',
    buttonLabel: 'Explore Our Pathways',
    textSide: 'left',
  },
  {
    id: 'incubation',
    tabLabel: 'Incubation',
    label: '02. Incubation',
    heading: 'Turn ideas into reality.',
    body: 'We support innovators and entrepreneurs with guidance, resources and opportunities to develop their ideas into viable solutions and businesses.',
    buttonLabel: 'Discover Incubation',
    textSide: 'right',
  },
  {
    id: 'research',
    tabLabel: 'Research',
    label: '03. Research',
    heading: 'Discover knowledge. Create solutions.',
    body: 'We conduct research that explores real challenges, generates new knowledge and supports practical solutions.',
    buttonLabel: 'Explore Our Research',
    textSide: 'left',
  },
  {
    id: 'consulting',
    tabLabel: 'Consulting',
    label: '04. Consultancy',
    heading: 'Expertise that drives progress.',
    body: 'We work with organisations and institutions to provide expert advice, technical support and solutions to their challenges.',
    buttonLabel: 'Explore Our Consultancy',
    textSide: 'right',
  },
];

export interface NewsCardItem {
  id: string;
  meta: string;
  title: string;
  excerpt: string;
  badge: string;
  featured?: boolean;
  tone: 'dark' | 'crimson' | 'warm';
}

export const NEWS_CARDS: NewsCardItem[] = [
  {
    id: 'mapoly-mou',
    meta: 'PARTNERSHIPS • 20 Jan 2022',
    title: 'MAPOLY and ATIRC: a new chapter for African innovation',
    excerpt:
      'A landmark MoU sets the foundation for a new technology incubation and research hub.',
    badge: 'Research',
    featured: true,
    tone: 'dark',
  },
  {
    id: 'appointment-announcement',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'ATIRC Appoints HRM Oba (Prof) Saka Adelola Matemil...',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce the ...',
    badge: 'Announcement',
    tone: 'crimson',
  },
  {
    id: 'appointment-event',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'ATIRC Appoints HRM Oba (Prof) Saka Adelola Matemil...',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce the ...',
    badge: 'Event',
    tone: 'warm',
  },
];

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  quote: string;
}

const PLACEHOLDER_QUOTE =
  'Lorem ipsum dolor sit amet consectetur. Dolor aliquam tortor risus pellentesque. Tempus elit orci nunc purus augue. Dictum leo lectus aliquam adipiscing mauris hendrerit nec viverra non. Sit purus scelerisque mauris ultricies ac.';

// Nine slides matching the nine pagination dots in the design.
export const TESTIMONIALS: TestimonialItem[] = [
  { id: 0, name: 'Dazzle Healer', role: 'Student', quote: PLACEHOLDER_QUOTE },
  { id: 1, name: 'Dazzle Healer', role: 'NGO', quote: PLACEHOLDER_QUOTE },
  { id: 2, name: 'Dazzle Healer', role: 'Contractor', quote: PLACEHOLDER_QUOTE },
  { id: 3, name: 'Dazzle Healer', role: 'Student', quote: PLACEHOLDER_QUOTE },
  { id: 4, name: 'Dazzle Healer', role: 'NGO', quote: PLACEHOLDER_QUOTE },
  { id: 5, name: 'Dazzle Healer', role: 'Contractor', quote: PLACEHOLDER_QUOTE },
  { id: 6, name: 'Dazzle Healer', role: 'Student', quote: PLACEHOLDER_QUOTE },
  { id: 7, name: 'Dazzle Healer', role: 'NGO', quote: PLACEHOLDER_QUOTE },
  { id: 8, name: 'Dazzle Healer', role: 'Contractor', quote: PLACEHOLDER_QUOTE },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// Only Q1 has a written answer in the documentation; Q2–Q5 intentionally omit unauthored copy.
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is ATIRC?',
    answer:
      'ATIRC is a centre focused on learning, research, incubation and consultancy, helping people develop skills, grow ideas and create practical solutions.',
  },
  {
    id: 'faq-2',
    question: 'What does ATIRC do?',
    answer: '',
  },
  {
    id: 'faq-3',
    question: 'How can my organisation work with ATIRC?',
    answer: '',
  },
  {
    id: 'faq-4',
    question: 'How can I apply for a programme?',
    answer: '',
  },
  {
    id: 'faq-5',
    question: 'Does ATIRC support startups and entrepreneurs?',
    answer: '',
  },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: 'About ATIRC', href: '#who-we-are' },
    { label: 'What We Do', href: '#what-we-do' },
    { label: 'News & insights', href: '#latest-updates' },
    { label: 'FAQs', href: '#faq' },
  ],
  getInvolved: [
    { label: 'Learn with us', href: '#pathway-learning' },
    { label: 'Build with us', href: '#pathway-incubation' },
    { label: 'Partner with us', href: '#pathway-research' },
    { label: 'Contact our team', href: '#footer' },
  ],
  findUs: [
    'Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria',
    '+234 904 598 3176',
    'atirc.org.ng',
  ],
};
