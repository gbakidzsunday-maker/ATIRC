export interface JobListing {
  id: string;
  title: string;
  department: string;
  employmentType: 'Full-Time' | 'Hybrid' | 'Internship' | 'Part-Time' | 'Contract';
  location: string;
  deadline: string;
  postedAgo: string;
  aboutRole: string[];
  requirements: string[];
}

export interface CoreValueBullet {
  title: string;
  bullets: string[];
}

export const DEFAULT_ABOUT_ROLE: string[] = [
  'Build solid, secure, performant and scalable APIs to serve our front-end platforms',
  'Optimize existing codes to improve performance and efficiency',
  'Collaborate with Product, QA and UI team to deliver features and improvements',
  'Implement best practices in code quality, security and data protection',
];

export const DEFAULT_REQUIREMENTS: string[] = [
  'Plan design efforts with PMs',
  'Deliver design concepts and solutions to meet business needs and its intended audience, in varying degrees of fidelity and detail',
  'Translate research, business requirements and business flow diagrams into user flows, wireframes, visual design mockups and/or functional prototypes',
  'Plan and participate in foundational user research and analysis, including translation of user insights into product implications and new ideas',
  'Participate in projects with very broadly defined concepts, and sometimes on narrowly defined, tactical deliverables',
  'Run design presentations and workshops to facilitate discussion on design feedback and alignment',
  'Manage stakeholders on design progress',
  'Work across remote cross-functional teams to bring concepts from ideation to execution',
  'Create design processes for respective work streams where necessary and actively shape the interdisciplinary collaboration along the process',
  'Proactively identify tasks, workflows and anticipate implications to improve the overall product experience',
  'Work closely with other designers to expand product pattern library, asset libraries and design system',
  'Prepare clear and detailed design specifications for developers',
  'Partner with developers to ensure designs are properly implemented',
];

export const JOB_VALUES: CoreValueBullet[] = [
  {
    title: 'Make It Happen',
    bullets: [
      'We strive to deliver results with the highest impact and are committed to following through. We continuously optimise through collaboration to achieve the best collective outcomes.',
    ],
  },
  {
    title: 'Be Proactive',
    bullets: [
      'We seize the initiative and are always looking for continual improvement, for ourselves, our team and the cities we serve. We relish the chance for action even if it leads us outside of our normal scope.',
    ],
  },
  {
    title: 'Trust Facts Over Opinions',
    bullets: [
      'Our decisions are evidence-based. We assess situations fairly, wherever possible using reason and logic rather than unverified opinions.',
    ],
  },
  {
    title: 'Stay Curious',
    bullets: [
      'We ask questions, challenge assumptions, learn from mistakes and are ready to leave behind what we thought we knew.',
    ],
  },
  {
    title: 'Do More With Less',
    bullets: [
      'We understand that both time and resources are finite. We balance our priorities and think strategically about how we can maximise our impact and the return on investment.',
      'If you are passionate about making a real-time impact and want the opportunity to play an instrumental part in our growth story, we want you riding for our team!',
    ],
  },
];

export const JOBS_PER_PAGE = 6;

const baseJob = (
  id: string,
  title: string,
  department: string,
  employmentType: JobListing['employmentType'],
  location = 'Ogun, Abeokuta State',
  deadline = 'January 13th, 2027',
  postedAgo = '2 days ago'
): JobListing => ({
  id,
  title,
  department,
  employmentType,
  location,
  deadline,
  postedAgo,
  aboutRole: DEFAULT_ABOUT_ROLE,
  requirements: DEFAULT_REQUIREMENTS,
});

export const CAREER_JOBS: JobListing[] = [
  // Page 1 — matches Figma listing verbatim
  baseJob('job-1', 'Jr. UI/UX Designer', 'Design', 'Full-Time'),
  baseJob('job-2', 'Jr. UI/UX Designer', 'Design', 'Hybrid'),
  baseJob('job-3', 'Jr. UI/UX Designer', 'Design', 'Internship'),
  baseJob('job-4', 'Jr. UI/UX Designer', 'Design', 'Internship'),
  baseJob('job-5', 'Lead Graphic Designer', 'Design', 'Full-Time'),
  baseJob('job-6', 'Lead Graphic Designer', 'Design', 'Full-Time'),

  // Page 2
  baseJob('job-7', 'Senior Product Designer', 'Design', 'Full-Time', 'Ogun, Abeokuta State', 'February 10th, 2027', '1 day ago'),
  baseJob('job-8', 'Frontend Software Engineer', 'Engineering', 'Full-Time', 'Ogun, Abeokuta State', 'February 15th, 2027', '3 days ago'),
  baseJob('job-9', 'Backend API Engineer', 'Engineering', 'Hybrid', 'Lagos / Hybrid', 'February 20th, 2027', '4 days ago'),
  baseJob('job-10', 'Research Fellow (AI & Policy)', 'Research', 'Contract', 'Ogun, Abeokuta State', 'February 24th, 2027', '5 days ago'),
  baseJob('job-11', 'Community Programmes Associate', 'Programmes', 'Full-Time', 'Ogun, Abeokuta State', 'March 1st, 2027', '1 week ago'),
  baseJob('job-12', 'Data Analytics Intern', 'Research', 'Internship', 'Ogun, Abeokuta State', 'March 5th, 2027', '1 week ago'),

  // Page 3
  baseJob('job-13', 'Motion Graphics Designer', 'Design', 'Contract', 'Remote', 'March 12th, 2027', '2 days ago'),
  baseJob('job-14', 'Incubation Programme Lead', 'Incubation', 'Full-Time', 'Ogun, Abeokuta State', 'March 15th, 2027', '3 days ago'),
  baseJob('job-15', 'Technical Curriculum Writer', 'Learning', 'Hybrid', 'Ogun, Abeokuta State', 'March 18th, 2027', '5 days ago'),
  baseJob('job-16', 'Brand & Content Strategist', 'Communications', 'Full-Time', 'Lagos / Hybrid', 'March 22nd, 2027', '6 days ago'),
  baseJob('job-17', 'Software Engineering Intern', 'Engineering', 'Internship', 'Ogun, Abeokuta State', 'March 25th, 2027', '1 week ago'),
  baseJob('job-18', 'Operations Coordinator', 'Operations', 'Full-Time', 'Ogun, Abeokuta State', 'March 30th, 2027', '1 week ago'),

  // Page 4
  baseJob('job-19', 'UX Researcher', 'Design', 'Hybrid', 'Ogun, Abeokuta State', 'April 4th, 2027', '2 days ago'),
  baseJob('job-20', 'Cloud & DevOps Engineer', 'Engineering', 'Full-Time', 'Remote', 'April 9th, 2027', '4 days ago'),
  baseJob('job-21', 'Partnerships & Grants Manager', 'Growth', 'Full-Time', 'Lagos / Hybrid', 'April 12th, 2027', '5 days ago'),
  baseJob('job-22', 'Learning Experience Designer', 'Learning', 'Full-Time', 'Ogun, Abeokuta State', 'April 18th, 2027', '1 week ago'),
  baseJob('job-23', 'QA Automation Engineer', 'Engineering', 'Hybrid', 'Ogun, Abeokuta State', 'April 22nd, 2027', '1 week ago'),
  baseJob('job-24', 'Social Media Intern', 'Communications', 'Internship', 'Ogun, Abeokuta State', 'April 26th, 2027', '2 weeks ago'),

  // Page 5
  baseJob('job-25', 'Venture Advisory Analyst', 'Consultancy', 'Full-Time', 'Lagos / Hybrid', 'May 2nd, 2027', '3 days ago'),
  baseJob('job-26', 'Policy Research Intern', 'Research', 'Internship', 'Ogun, Abeokuta State', 'May 6th, 2027', '4 days ago'),
  baseJob('job-27', 'Event Production Lead', 'Operations', 'Contract', 'Ogun, Abeokuta State', 'May 10th, 2027', '5 days ago'),
  baseJob('job-28', 'Full-Stack Developer', 'Engineering', 'Full-Time', 'Ogun, Abeokuta State', 'May 14th, 2027', '1 week ago'),
  baseJob('job-29', 'Finance & Admin Officer', 'Operations', 'Full-Time', 'Ogun, Abeokuta State', 'May 18th, 2027', '1 week ago'),
  baseJob('job-30', 'Design Systems Intern', 'Design', 'Internship', 'Remote', 'May 22nd, 2027', '2 weeks ago'),
];

export const INTERNSHIP_DEFAULT_JOB = baseJob(
  'internship-general',
  'ATIRC Internship Programme',
  'Design / Programmes',
  'Internship',
  'Ogun, Abeokuta State',
  'January 13th, 2027',
  '2 days ago'
);

export const QUALIFICATION_OPTIONS = [
  'High School / SSCE',
  'OND / National Diploma',
  'HND / Higher National Diploma',
  'B.Sc / B.A / Bachelor’s Degree',
  'M.Sc / M.A / Master’s Degree',
  'Ph.D / Doctorate',
  'Other',
];
