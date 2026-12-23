export type GalleryCategory =
  | 'All Photos'
  | 'Workshops'
  | 'Research Labs'
  | 'Incubation'
  | 'Community'
  | 'People'
  | 'Videos';

export type GalleryMediaType = 'image' | 'video';

export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'All Photos' | 'Videos'>;
  mediaType?: GalleryMediaType;
  videoUrl?: string;
  duration?: string;
  date: string;
  location: string;
  photographer: string;
  image: string;
  alt: string;
  objectPosition?: string;
  trimRightEdge?: boolean;
  featured?: boolean;
  span?: 'wide' | 'tall' | 'standard';
}

export interface GalleryAlbum {
  id: string;
  category: Exclude<GalleryCategory, 'All Photos'>;
  title: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  objectPosition?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Photos',
  'Workshops',
  'Research Labs',
  'Incubation',
  'Community',
  'People',
  'Videos',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-team-collaboration',
    title: 'ATIRC Core Team Strategy Session',
    description:
      'Product leads, engineers, and programme coordinators reviewing curriculum milestones and upcoming incubation cohort prototypes.',
    category: 'Incubation',
    date: 'Feb 2026',
    location: 'ATIRC Main Studio, Abeokuta',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/story-1.png',
    alt: 'Four ATIRC team members smiling and collaborating around a laptop',
    objectPosition: 'center top',
    featured: true,
    span: 'wide',
  },
  {
    id: 'gal-boardroom-dialogue',
    title: 'Founder & Mentor Roundtable',
    description:
      'Founders and technical advisors aligning on pilot milestones, partner readiness, and institutional research outcomes.',
    category: 'Workshops',
    date: 'Jan 2026',
    location: 'Executive Briefing Room',
    photographer: 'ATIRC Media Desk',
    image: '/assets/signup-panel.jpg',
    alt: 'Two professionals discussing strategy beside a laptop in a briefing room',
    objectPosition: 'center 30%',
    span: 'standard',
  },
  {
    id: 'gal-research-server-lab',
    title: 'Applied Systems & Data Infrastructure Lab',
    description:
      'A research fellow inspecting live server racks and running benchmark diagnostics during an applied systems testing cycle.',
    category: 'Research Labs',
    date: 'Nov 2025',
    location: 'ATIRC Research Lab, MAPOLY',
    photographer: 'ATIRC Research Team',
    image: '/assets/about/story-3.png',
    alt: 'Research engineer standing beside server racks holding a laptop',
    objectPosition: 'center top',
    span: 'standard',
  },
  {
    id: 'gal-portrait-window',
    title: 'Focused Build Hours at the Hub',
    description:
      'Natural morning light across the fellowship workspace as product designers and researchers prepare project deliverables.',
    category: 'People',
    date: 'Oct 2025',
    location: 'Fellowship Floor, Abeokuta',
    photographer: 'ATIRC Editorial',
    image: '/assets/careers/apply-portrait.png',
    alt: 'Team member working intently at her laptop near tall glass office windows',
    objectPosition: 'center 25%',
    span: 'tall',
  },
  {
    id: 'gal-community-wall',
    title: 'Community Meets Unity',
    description:
      'Inside the ATIRC commons where learners, founders, and mentors connect across cohorts to exchange ideas and feedback.',
    category: 'Community',
    date: 'Sep 2025',
    location: 'Community Lounge',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/val-community.png',
    alt: 'Smiling ATIRC community member standing beneath a wall sign reading Community Meets Unity',
    objectPosition: 'center top',
    span: 'standard',
  },
  {
    id: 'gal-pair-review',
    title: 'Pair Prototyping & Design Critique',
    description:
      'Two builders walking through interface flows and usability feedback ahead of a weekend cohort demo.',
    category: 'Workshops',
    date: 'Aug 2025',
    location: 'Design Studio',
    photographer: 'ATIRC Editorial',
    image: '/assets/about/val-pair-laptop.png',
    alt: 'Two collaborators reviewing product wireframes side by side on a laptop and tablet',
    objectPosition: 'center top',
    span: 'standard',
  },
  {
    id: 'gal-leadership-portrait',
    title: 'Leadership & Research Direction',
    description:
      'Guiding ATIRC’s mission to connect academic rigour with hands-on technical entrepreneurship across Ogun State and beyond.',
    category: 'People',
    date: 'Jul 2025',
    location: 'ATIRC Headquarters',
    photographer: 'ATIRC Editorial',
    image: '/assets/about/team-lasisi-full.png',
    alt: 'Portrait of an ATIRC leader with arms folded against a warm neutral wall',
    objectPosition: 'center top',
    span: 'standard',
  },
  {
    id: 'gal-coworking-sprint',
    title: 'Cohort Hackathon & Co-Working Table',
    description:
      'Cross-disciplinary student and mentor teams collaborating deeply during an intensive problem-solving sprint.',
    category: 'Workshops',
    date: 'May 2025',
    location: 'Innovation Commons',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/val-cowork.png',
    alt: 'Group of innovators working together on laptops around a shared wooden table',
    objectPosition: 'center center',
    span: 'standard',
  },
  {
    id: 'gal-engineering-desk',
    title: 'Late-Evening Systems Engineering',
    description:
      'Full-stack developers testing deployments and monitoring live application logs inside the technical lab.',
    category: 'Research Labs',
    date: 'Apr 2025',
    location: 'Software Engineering Bay',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/val-coder.png',
    alt: 'Software developer working across dual monitors and a laptop at night',
    objectPosition: 'left center',
    trimRightEdge: true,
    span: 'standard',
  },
  {
    id: 'gal-mentorship-checkin',
    title: 'One-on-One Incubation Check-In',
    description:
      'Mentors reviewing product traction and technical roadmaps with an early-stage venture team between milestone pitches.',
    category: 'Incubation',
    date: 'Mar 2025',
    location: 'Incubation Wing',
    photographer: 'ATIRC Editorial',
    image: '/assets/about/val-review.png',
    alt: 'Two colleagues reviewing progress on a laptop during a mentoring session',
    objectPosition: 'left 25%',
    trimRightEdge: true,
    span: 'standard',
  },
  {
    id: 'gal-team-briefing',
    title: 'Cross-Team Project Planning',
    description:
      'Consultancy and programme officers coordinating documentation, partner deliverables, and student support schedules.',
    category: 'Community',
    date: 'Jan 2025',
    location: 'Operations Office',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/story-2.png',
    alt: 'Three office colleagues collaborating around laptops and project files',
    objectPosition: 'center 25%',
    span: 'standard',
  },
  {
    id: 'gal-founder-spotlight',
    title: 'Voices from the ATIRC Community',
    description:
      'Capturing the warmth, curiosity, and optimism of the people building technology solutions from Abeokuta.',
    category: 'Community',
    date: 'Dec 2024',
    location: 'ATIRC Hub, Abeokuta',
    photographer: 'ATIRC Editorial',
    image: '/assets/contact-portrait.jpg',
    alt: 'Smiling member of the ATIRC community wearing glasses in a bright interior',
    objectPosition: 'center 20%',
    span: 'tall',
  },
  {
    id: 'gal-overview-video',
    title: 'ATIRC Overview Video',
    description:
      'A behind-the-scenes look at how learning, applied research, and venture incubation come together inside ATIRC.',
    category: 'Community',
    mediaType: 'video',
    duration: '2:45',
    date: 'Nov 2024',
    location: 'ATIRC Media Studio, Abeokuta',
    photographer: 'ATIRC Media Desk',
    image: '/assets/about/hero-video.png',
    alt: 'ATIRC production team collaborating inside a media control room',
    objectPosition: 'center center',
    span: 'wide',
  },
];

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'album-research',
    category: 'Research Labs',
    title: 'Research & Labs',
    description: 'Inside our data infrastructure bays, systems engineering desks, and testing sprints.',
    coverImage: '/assets/about/story-3.png',
    coverAlt: 'Research engineer standing beside server racks',
    objectPosition: 'center top',
  },
  {
    id: 'album-workshops',
    category: 'Workshops',
    title: 'Workshops & Sprints',
    description: 'Hands-on mentoring sessions, design critiques, and collaborative learning cohorts.',
    coverImage: '/assets/about/val-cowork.png',
    coverAlt: 'Innovators collaborating around a wooden table with laptops',
    objectPosition: 'center center',
  },
  {
    id: 'album-community',
    category: 'Community',
    title: 'Community & Stories',
    description: 'Everyday moments of connection, optimism, and shared purpose across the centre.',
    coverImage: '/assets/about/val-community.png',
    coverAlt: 'Smiling community member below Community Meets Unity sign',
    objectPosition: 'center top',
  },
];
