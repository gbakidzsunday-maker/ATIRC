export type NewsCategory =
  | 'All Updates'
  | 'News'
  | 'Announcements'
  | 'Learning'
  | 'Events'
  | 'Others';

export interface NewsArticle {
  id: string;
  author: string;
  date: string;
  meta: string;
  title: string;
  excerpt: string;
  category: Exclude<NewsCategory, 'All Updates'>;
  badge: string;
  image: string;
  body: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsHighlight {
  id: string;
  type: 'news' | 'events';
  eyebrow: string;
  author: string;
  date: string;
  badge: string;
  title: string;
  subtitle: string;
  excerpt: string;
  image: string;
  imageCaption: string;
  sections: ArticleSection[];
  closingQuote: string;
  body: string[];
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All Updates',
  'News',
  'Announcements',
  'Learning',
  'Events',
  'Others',
];

export interface UpcomingEvent {
  id: string;
  tag: string;
  title: string;
  venue: string;
  dayName: string;
  dayNumber: string;
  monthYear: string;
  time: string;
  image: string;
  description: string;
  highlights: string[];
}

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'event-digital-solutions',
    tag: 'Workshop',
    title: 'Building Digital Solutions for Real-World Problems',
    venue: 'ATIRC Centre, Nigeria',
    dayName: 'Sunday',
    dayNumber: '10',
    monthYear: 'Mar, 2027',
    time: '10:00 AM – 3:30 PM WAT',
    image: '/assets/signup-panel.jpg',
    description:
      'A practical, hands-on workshop guiding students, developers, and early-stage founders from identifying high-impact local problems to prototyping and validating functional digital products.',
    highlights: [
      'Structured problem-discovery and user-interview sprints',
      'Live prototyping session with ATIRC engineers and product mentors',
      'Team pitch feedback and next-step pathways into incubation',
    ],
  },
  {
    id: 'event-mapoly-innovation',
    tag: 'Workshop',
    title: 'MAPOLY and ATIRC: a new chapter for African innovation',
    venue: 'ATIRC Centre, Nigeria',
    dayName: 'Thursday',
    dayNumber: '22',
    monthYear: 'Apr, 2027',
    time: '11:00 AM – 4:00 PM WAT',
    image: '/assets/about/story-1.png',
    description:
      'Celebrate the next phase of the MAPOLY and ATIRC collaboration with research showcases, live venture demos, and breakout panels on building resilient innovation hubs across Africa.',
    highlights: [
      'Keynote sessions from academic and industry research leaders',
      'Showcase of active student and startup incubation prototypes',
      'Open networking mixer for mentors, founders, and partners',
    ],
  },
  {
    id: 'event-applied-research',
    tag: 'Bootcamp',
    title: 'Applied Data & AI Research Bootcamp',
    venue: 'ATIRC Research Lab, Abeokuta',
    dayName: 'Saturday',
    dayNumber: '08',
    monthYear: 'May, 2027',
    time: '9:30 AM – 2:30 PM WAT',
    image: '/assets/about/story-3.png',
    description:
      'Build practical foundations in data cleaning, reproducible experimentation, and communicating research outcomes for real-world institutional and community projects.',
    highlights: [
      'Guided lab exercises using real-world African datasets',
      'Peer review clinics with ATIRC research fellows',
      'Certificate of participation upon capstone completion',
    ],
  },
];

export const NEWS_HIGHLIGHTS: Record<'news' | 'events', NewsHighlight> = {
  news: {
    id: 'highlight-mapoly-mou',
    type: 'news',
    eyebrow: 'PARTNERSHIPS',
    author: 'John Doe',
    date: 'Jan 13, 2025',
    badge: 'Announcement',
    title: 'MAPOLY and ATIRC: a new chapter for African innovation',
    subtitle:
      'The collaboration marks an opportunity to strengthen innovation, expand learning opportunities and support the development of practical solutions to challenges across Africa.',
    excerpt:
      'A landmark MoU sets the foundation for a new technology incubation and research hub.',
    image: '/assets/signup-panel.jpg',
    imageCaption: 'Image: Description',
    sections: [
      {
        heading: 'A Partnership With a Shared Vision',
        paragraphs: [
          'Innovation plays an important role in shaping Africa’s future. From technology and education to research and entrepreneurship, there is a growing need for institutions to work together, share knowledge and create solutions that address real challenges. The collaboration between Moshood Abiola Polytechnic (MAPOLY) and the Advanced Technological Incubation and Research Centre (ATIRC) represents an opportunity to strengthen this shared vision and create new possibilities for innovation.',
        ],
      },
      {
        heading: 'Bringing Education and Innovation Together',
        paragraphs: [
          'By connecting academic knowledge with practical innovation, the collaboration creates room for stronger relationships between education, research and industry.',
          'It also highlights the importance of giving students, researchers and emerging innovators opportunities to explore ideas, develop relevant skills and apply their knowledge beyond the classroom.',
        ],
      },
      {
        heading: 'Creating Opportunities for Young Innovators',
        paragraphs: [
          'Africa’s next generation of innovators needs more than ideas. They need access to guidance, practical experience, supportive environments and opportunities to turn their ideas into solutions.',
          'Through collaboration between institutions, young people can benefit from shared expertise, exposure to new possibilities and stronger pathways for developing their skills and innovations.',
        ],
      },
      {
        heading: 'So what’s happening?',
        paragraphs: [
          'Research becomes more valuable when its findings can be applied to real-world challenges. Working together creates opportunities to encourage knowledge exchange, explore new research areas and support the development of solutions that respond to the needs of communities, industries and institutions.',
        ],
      },
      {
        heading: 'Looking Ahead: A Future Built on Collaboration',
        paragraphs: [
          'The partnership between MAPOLY and ATIRC reflects the importance of collaboration in advancing Africa’s innovation landscape.',
          'As both institutions explore opportunities to work together, the focus remains on creating an environment where knowledge is shared, ideas are developed and innovation can make a meaningful difference.',
        ],
      },
    ],
    closingQuote: 'The future of African innovation depends on what we build together.',
    body: [
      'Moshood Abiola Polytechnic (MAPOLY) and the Advanced Technological Incubation and Research Center (ATIRC) have signed a landmark Memorandum of Understanding to accelerate applied technology research, venture incubation, and hands-on digital skills development.',
    ],
  },
  events: {
    id: 'highlight-innovation-summit',
    type: 'events',
    eyebrow: 'ANNUAL EVENT',
    author: 'ATIRC Events Team',
    date: 'Mar 14, 2025',
    badge: 'Event',
    title: 'ATIRC Innovation & Research Open Day 2025',
    subtitle:
      'Join learners, founders, researchers, and industry partners for live demos, keynote talks, and hands-on workshops.',
    excerpt:
      'Join learners, founders, researchers, and industry partners for live demos, keynote talks, and hands-on workshops.',
    image: '/assets/about/story-1.png',
    imageCaption: 'Image: ATIRC collaborative team reviewing project prototypes',
    sections: [
      {
        heading: 'About the Event',
        paragraphs: [
          'ATIRC opens its doors to students, educators, startups, and ecosystem partners for a full day of live technology demonstrations, research showcases, and interactive workshops.',
          'Attendees will meet incubating founders, explore ongoing applied research projects, and discover upcoming fellowships, bootcamps, and consultancy collaborations across learning and innovation tracks.',
        ],
      },
    ],
    closingQuote: 'Come ready to connect, learn, and build what comes next with ATIRC.',
    body: [
      'Registration is open to the public. Come ready to connect, learn, and explore opportunities to build what comes next with ATIRC.',
    ],
  },
};

const BASE_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'ATIRC Appoints HRM Oba (Prof) Saka Adelola Matemilola as Patron',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce the appointment of HRM Oba (Prof) Saka Adelola Matemilola.',
    category: 'Announcements',
    badge: 'Announcement',
    image: '/assets/about/story-1.png',
    body: [
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce the formal appointment of HRM Oba (Prof) Saka Adelola Matemilola as Patron of the centre.',
      'This appointment reflects ATIRC’s commitment to strong institutional leadership, academic excellence, and deep community alignment across Ogun State and Nigeria’s broader innovation ecosystem.',
      'Together with our advisory board and partners, ATIRC will continue expanding access to research, mentorship, and practical entrepreneurship programmes for emerging talent.',
    ],
  },
  {
    id: 'news-02',
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'ATIRC Hosts Annual Technology & Research Open House',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce our upcoming open house connecting founders and learners.',
    category: 'Events',
    badge: 'Event',
    image: '/assets/about/story-3.png',
    body: [
      'Our annual open house welcomes prospective fellows, researchers, and partner organizations into the heart of ATIRC’s labs and incubation studios.',
      'Sessions cover practical software engineering, applied research methodologies, product validation, and pathways for joining upcoming cohorts.',
    ],
  },
  {
    id: 'news-03',
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'Applications Open for Applied Product & Engineering Cohort',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce a new hands-on learning track for ambitious builders.',
    category: 'Learning',
    badge: 'Learning',
    image: '/assets/about/val-community.png',
    body: [
      'ATIRC’s next learning cohort equips participants with practical skills across product design, full-stack development, and applied problem solving.',
      'Learners collaborate in small teams on real-world briefs supported by experienced mentors from academia and industry.',
    ],
  },
  {
    id: 'news-04',
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    meta: 'Phoenix Baker • 19 Jan 2022',
    title: 'Community Highlights: Building Local Solutions with Global Standards',
    excerpt:
      'The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce new community stories from our growing alumni network.',
    category: 'Others',
    badge: 'Others',
    image: '/assets/about/val-pair-laptop.png',
    body: [
      'Across cohorts and partner initiatives, ATIRC alumni continue to build tools that improve education, commerce, agriculture, and civic engagement.',
      'We highlight standout stories each month to celebrate thoughtful engineering, collaborative research, and measurable impact.',
    ],
  },
  {
    id: 'news-05',
    author: 'Amina Yusuf',
    date: '12 Feb 2022',
    meta: 'Amina Yusuf • 12 Feb 2022',
    title: 'ATIRC Launches Collaborative Research Lab for Emerging Tech',
    excerpt:
      'New shared workspace and mentorship support give researchers the tools to turn early concepts into tested prototypes.',
    category: 'News',
    badge: 'News',
    image: '/assets/about/val-review.png',
    body: [
      'The new collaborative research lab bridges academic inquiry and practical product engineering under one roof.',
      'Research teams can apply for workspace access, peer review clinics, and technical consultancy hours throughout the year.',
    ],
  },
  {
    id: 'news-06',
    author: 'Tunde Adeyemi',
    date: '28 Feb 2022',
    meta: 'Tunde Adeyemi • 28 Feb 2022',
    title: 'Startup Incubation Demo Day Brings Investors to Abeokuta',
    excerpt:
      'Twelve early-stage teams presented working prototypes built during the winter incubation sprint to local and regional partners.',
    category: 'Events',
    badge: 'Event',
    image: '/assets/signup-panel.jpg',
    body: [
      'Twelve teams graduated from the incubation sprint with live demos spanning education technology, fintech infrastructure, and logistics.',
      'Founders received feedback from mentors, industry operators, and prospective pilot partners.',
    ],
  },
  {
    id: 'news-07',
    author: 'Chidinma Okafor',
    date: '09 Mar 2022',
    meta: 'Chidinma Okafor • 09 Mar 2022',
    title: 'Mentorship Call: Industry Experts Invited to Guide Fellows',
    excerpt:
      'ATIRC welcomes experienced engineers, designers, and researchers to mentor the next wave of African innovators.',
    category: 'Announcements',
    badge: 'Announcement',
    image: '/assets/careers/apply-portrait.png',
    body: [
      'Our mentorship programme connects practitioners with early-career fellows for bi-weekly project reviews and career guidance.',
      'Interested mentors across engineering, research, design, and venture strategy are encouraged to reach out via the contact section.',
    ],
  },
  {
    id: 'news-08',
    author: 'David Ogunleye',
    date: '21 Mar 2022',
    meta: 'David Ogunleye • 21 Mar 2022',
    title: 'Practical Data Research Bootcamp Wraps Up First Module',
    excerpt:
      'Participants completed hands-on training in data cleaning, exploratory analysis, and reproducible research reporting.',
    category: 'Learning',
    badge: 'Learning',
    image: '/assets/about/val-cowork.png',
    body: [
      'More than eighty learners finished the foundational module of ATIRC’s data research bootcamp with real-world capstone notebooks.',
      'Module two focuses on applied visualization, research communication, and presenting findings to decision makers.',
    ],
  },
  {
    id: 'news-09',
    author: 'Phoenix Baker',
    date: '04 Apr 2022',
    meta: 'Phoenix Baker • 04 Apr 2022',
    title: 'Expanding Consultancy Partnerships with Public Institutions',
    excerpt:
      'ATIRC strengthens advisory support for organizations seeking modern digital workflows and evidence-based strategy.',
    category: 'News',
    badge: 'News',
    image: '/assets/about/story-2.png',
    body: [
      'Our consultancy desk works alongside educational institutions, NGOs, and growing enterprises to modernize digital systems and training pipelines.',
      'Each engagement pairs applied research insights with hands-on implementation guidance.',
    ],
  },
  {
    id: 'news-10',
    author: 'Zainab Bello',
    date: '16 Apr 2022',
    meta: 'Zainab Bello • 16 Apr 2022',
    title: 'Design Thinking Workshop Empowers Student Founders',
    excerpt:
      'Teams spent a weekend interviewing users, sketching prototypes, and testing early assumptions before writing code.',
    category: 'Learning',
    badge: 'Learning',
    image: '/assets/about/val-woman-blue.png',
    body: [
      'The weekend workshop introduced human-centered design practices tailored to local market realities.',
      'Participants walked away with validated problem statements and clickable wireframes ready for pilot feedback.',
    ],
  },
  {
    id: 'news-11',
    author: 'Kolawole Ibrahim',
    date: '02 May 2022',
    meta: 'Kolawole Ibrahim • 02 May 2022',
    title: 'ATIRC Community Meetup: Celebrating Women in Applied Research',
    excerpt:
      'An evening panel spotlighting researchers and product leaders shaping inclusive technology across the continent.',
    category: 'Events',
    badge: 'Event',
    image: '/assets/about/story-1.png',
    body: [
      'Panelists shared candid stories about navigating research careers, securing grants, and building supportive peer networks.',
      'Attendees formed lasting mentor-mentee matches across university departments and startup teams.',
    ],
  },
  {
    id: 'news-12',
    author: 'Phoenix Baker',
    date: '19 May 2022',
    meta: 'Phoenix Baker • 19 May 2022',
    title: 'Updated Fellowship Guidelines for the Upcoming Academic Cycle',
    excerpt:
      'Review eligibility criteria, submission timelines, and evaluation rubrics before applying for ATIRC fellowships.',
    category: 'Announcements',
    badge: 'Announcement',
    image: '/assets/about/story-3.png',
    body: [
      'We have streamlined the fellowship application process to give candidates clearer milestones and faster review updates.',
      'Applicants can prepare a concise project summary, CV, and supporting portfolio link ahead of the deadline.',
    ],
  },
  {
    id: 'news-13',
    author: 'Amina Yusuf',
    date: '01 Jun 2022',
    meta: 'Amina Yusuf • 01 Jun 2022',
    title: 'Behind the Scenes: How Our Research Teams Test Field Ideas',
    excerpt:
      'From initial hypothesis to pilot deployment, explore the iterative workflow driving applied projects at ATIRC.',
    category: 'Others',
    badge: 'Others',
    image: '/assets/about/val-pair-laptop.png',
    body: [
      'Every project begins with clearly defined community needs and measurable evaluation criteria.',
      'Short feedback loops allow researchers and engineers to refine solutions quickly alongside real users.',
    ],
  },
  {
    id: 'news-14',
    author: 'David Ogunleye',
    date: '14 Jun 2022',
    meta: 'David Ogunleye • 14 Jun 2022',
    title: 'New Cloud Infrastructure Grants Available for Incubated Teams',
    excerpt:
      'Selected startups and research labs can now access technical credits to host and scale pilot applications.',
    category: 'News',
    badge: 'News',
    image: '/assets/about/val-review.png',
    body: [
      'Early-stage teams often face steep infrastructure costs while validating promising products.',
      'ATIRC’s partner grant programme lowers that barrier so builders can focus on user research and reliability.',
    ],
  },
  {
    id: 'news-15',
    author: 'Chidinma Okafor',
    date: '29 Jun 2022',
    meta: 'Chidinma Okafor • 29 Jun 2022',
    title: 'Product Management Clinic: From Idea to First 100 Users',
    excerpt:
      'Join our interactive learning session covering discovery interviews, prioritization, and launch readiness.',
    category: 'Learning',
    badge: 'Learning',
    image: '/assets/about/val-community.png',
    body: [
      'This practical clinic walks early founders through building lean roadmaps and measuring early adoption.',
      'Attendees bring live product challenges for direct coaching from ATIRC mentors.',
    ],
  },
  {
    id: 'news-16',
    author: 'Tunde Adeyemi',
    date: '15 Jul 2022',
    meta: 'Tunde Adeyemi • 15 Jul 2022',
    title: 'Summer Research Symposium Call for Posters and Demos',
    excerpt:
      'Students and independent researchers are invited to submit concise abstracts for our mid-year symposium.',
    category: 'Events',
    badge: 'Event',
    image: '/assets/signup-panel.jpg',
    body: [
      'The mid-year symposium celebrates applied innovation across software, clean energy, civic tech, and education.',
      'Accepted presenters receive coaching on poster storytelling and live demo pacing.',
    ],
  },
  {
    id: 'news-17',
    author: 'Phoenix Baker',
    date: '03 Aug 2022',
    meta: 'Phoenix Baker • 03 Aug 2022',
    title: 'ATIRC Advisory Board Welcomes Three New Technology Leaders',
    excerpt:
      'Strengthening strategic direction across incubation, applied research, and continental partnerships.',
    category: 'Announcements',
    badge: 'Announcement',
    image: '/assets/careers/apply-portrait.png',
    body: [
      'Three accomplished leaders across engineering, venture incubation, and academic research have joined ATIRC’s advisory board.',
      'Their experience helps guide programme quality and long-term sustainability.',
    ],
  },
  {
    id: 'news-18',
    author: 'Zainab Bello',
    date: '18 Aug 2022',
    meta: 'Zainab Bello • 18 Aug 2022',
    title: 'Alumni Spotlight: Scaling Campus Tools into Regional Ventures',
    excerpt:
      'How two graduates turned a final-year research project into a widely used student collaboration service.',
    category: 'News',
    badge: 'News',
    image: '/assets/about/story-2.png',
    body: [
      'Starting with a simple campus scheduling prototype, the founders validated demand with over five hundred students inside six weeks.',
      'Through ATIRC’s incubation mentorship, they refined onboarding and expanded to three neighbouring institutions.',
    ],
  },
  {
    id: 'news-19',
    author: 'Kolawole Ibrahim',
    date: '07 Sep 2022',
    meta: 'Kolawole Ibrahim • 07 Sep 2022',
    title: 'Open Documentation Guide Released for Community Projects',
    excerpt:
      'Templates and best practices to help student teams document architecture, experiments, and handovers clearly.',
    category: 'Others',
    badge: 'Others',
    image: '/assets/about/val-cowork.png',
    body: [
      'Clear documentation ensures research prototypes remain usable across cohorts and academic terms.',
      'Our open guide covers README structure, experiment logs, and lightweight design review notes.',
    ],
  },
  {
    id: 'news-20',
    author: 'Phoenix Baker',
    date: '22 Sep 2022',
    meta: 'Phoenix Baker • 22 Sep 2022',
    title: 'Autumn Learning & Incubation Tracks Now Accepting Interest',
    excerpt:
      'Register early interest to receive application reminders, info-session dates, and preparation guides.',
    category: 'Learning',
    badge: 'Learning',
    image: '/assets/about/story-1.png',
    body: [
      'Prospective learners and early-stage founders can sign up for updates ahead of the autumn cohort launch.',
      'Early registrants receive syllabus previews and invitations to our virtual Q&A session.',
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = BASE_ARTICLES;
