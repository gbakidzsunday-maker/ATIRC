export type CourseCategoryId =
  | 'animation-games'
  | 'cyber-security'
  | 'software-dev'
  | 'project-management'
  | 'computer-networking'
  | 'uiux-graphic-design'
  | 'devops-cicd'
  | 'ai-ml-ds'
  | 'data-analytics'
  | 'iot-robotics';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advance' | 'Expert';
export type CourseType = 'Hybrid' | 'Remote' | 'Onsite';
export type CourseDurationBucket = '1-4 Weeks' | '3-6 Months' | '6-12 Months';

export interface CourseCategory {
  id: CourseCategoryId;
  label: string;
  shortLabel: string;
  levelsLabel: string;
}

export interface CourseItem {
  id: string;
  title: string;
  categoryId: CourseCategoryId;
  categoryLabel: string;
  description: string;
  duration: string;
  durationBucket: CourseDurationBucket;
  level: CourseLevel;
  levelsSummary: string;
  type: CourseType;
  price: number;
  originalPrice?: number;
  popular: boolean;
  featured: boolean;
  image: string;
  imageClassName?: string;
  instructor: string;
  cohortStart: string;
  highlights: string[];
  syllabus: string[];
}

export interface LearnerFeedback {
  id: string;
  name: string;
  subtitle: string;
  quote: string;
  image: string;
  imageClassName?: string;
}

export interface LearningFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: 'animation-games',
    label: 'Animation/ Games Development',
    shortLabel: 'Animation/Games Dev..',
    levelsLabel: '3 Levels',
  },
  {
    id: 'cyber-security',
    label: 'Cyber Security',
    shortLabel: 'Cyber Security',
    levelsLabel: '3 Levels',
  },
  {
    id: 'software-dev',
    label: 'Software Development (Full Stack Development)',
    shortLabel: 'Software Development',
    levelsLabel: '3 Levels',
  },
  {
    id: 'project-management',
    label: 'Project Management',
    shortLabel: 'Project Management',
    levelsLabel: '3 Levels',
  },
  {
    id: 'computer-networking',
    label: 'Computer Networking',
    shortLabel: 'Computer Networking',
    levelsLabel: '3 Levels',
  },
  {
    id: 'uiux-graphic-design',
    label: 'UI/UX + Graphic Design',
    shortLabel: 'UI/UX + Graphic Design',
    levelsLabel: '3 Levels',
  },
  {
    id: 'devops-cicd',
    label: 'DevOP/CI & CD',
    shortLabel: 'DevOP/CI & CD',
    levelsLabel: '3 Levels',
  },
  {
    id: 'ai-ml-ds',
    label: 'Artificial Intelligence/ Machine Learning/Data Science',
    shortLabel: 'AI / ML / Data Science',
    levelsLabel: '3 Levels',
  },
  {
    id: 'data-analytics',
    label: 'Data Analytics/Big Data',
    shortLabel: 'Data Analytics',
    levelsLabel: '3 Levels',
  },
  {
    id: 'iot-robotics',
    label: 'IOT/Robotics',
    shortLabel: 'IOT / Robotics',
    levelsLabel: '3 Levels',
  },
];

export const COURSE_LEVELS: CourseLevel[] = [
  'Beginner',
  'Intermediate',
  'Advance',
  'Expert',
];

export const COURSE_TYPES: CourseType[] = ['Hybrid', 'Remote', 'Onsite'];

export const COURSE_DURATION_BUCKETS: CourseDurationBucket[] = [
  '6-12 Months',
  '3-6 Months',
  '1-4 Weeks',
];

export const COURSES: CourseItem[] = [
  // Featured 6 + 14 more = 20 distinct courses (2 per category)
  {
    id: 'crs-uiux-foundations',
    title: 'UI/UX Design & Brand Graphics',
    categoryId: 'uiux-graphic-design',
    categoryLabel: 'UI/UX Design + Graphics Design',
    description:
      'Design intuitive user interfaces, design systems, and crisp visual identities.',
    duration: '2 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Intermediate',
    levelsSummary: 'Intermediate',
    type: 'Hybrid',
    price: 180000,
    originalPrice: 210000,
    popular: true,
    featured: true,
    image: '/assets/about/val-review.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
    instructor: 'Tobi Adeyemi',
    cohortStart: 'Next Cohort: Feb 2026',
    highlights: [
      'Build complete Figma prototypes and reusable component libraries',
      'Translate user research into wireframes and testable flows',
      'Create cohesive visual identities and marketing collateral',
      'Receive portfolio critique from practising product designers',
    ],
    syllabus: [
      'Module 1: Design Thinking, UX Research & Information Architecture',
      'Module 2: Visual Hierarchy, Colour Systems & Typography',
      'Module 3: Interactive Prototyping & Design Systems in Figma',
      'Module 4: Capstone Case Study & Portfolio Presentation',
    ],
  },
  {
    id: 'crs-ai-applied',
    title: 'Applied Artificial Intelligence & ML',
    categoryId: 'ai-ml-ds',
    categoryLabel: 'AI / ML / Data Science',
    description:
      'Build and evaluate practical machine learning models for African industries.',
    duration: '4 Months',
    durationBucket: '3-6 Months',
    level: 'Advance',
    levelsSummary: '3 Levels',
    type: 'Hybrid',
    price: 250000,
    originalPrice: 290000,
    popular: true,
    featured: true,
    image: '/assets/about/val-coder.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
    instructor: 'Dr. Ibrahim Suleiman',
    cohortStart: 'Next Cohort: Mar 2026',
    highlights: [
      'Train supervised and unsupervised models with Python & scikit-learn',
      'Evaluate fairness, bias, and real-world deployment trade-offs',
      'Work with agricultural, healthcare, and civic datasets',
      'Deploy an API-backed inference service end to end',
    ],
    syllabus: [
      'Module 1: Python Data Stack & Statistical Foundations',
      'Module 2: Supervised Learning, Feature Engineering & Tuning',
      'Module 3: Neural Networks, NLP & Computer Vision Basics',
      'Module 4: Model Deployment & Capstone Evaluation',
    ],
  },
  {
    id: 'crs-data-viz',
    title: 'Data Analytics & Business Intelligence',
    categoryId: 'data-analytics',
    categoryLabel: 'Data Analytics / Big Data',
    description:
      'Turn raw spreadsheets and SQL databases into clear executive dashboards.',
    duration: '3 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: '3 Levels',
    type: 'Remote',
    price: 140000,
    originalPrice: 175000,
    popular: true,
    featured: true,
    image: '/assets/about/story-2.png',
    instructor: 'Ngozi Okafor',
    cohortStart: 'Next Cohort: Feb 2026',
    highlights: [
      'Query relational databases confidently using SQL',
      'Clean, transform, and model messy real-world datasets',
      'Design clear KPI dashboards in Power BI and Looker Studio',
      'Present actionable recommendations to non-technical stakeholders',
    ],
    syllabus: [
      'Module 1: Analytical Thinking & Spreadsheet Automation',
      'Module 2: SQL Querying, Joins & Window Functions',
      'Module 3: Data Storytelling & Interactive Dashboards',
      'Module 4: Industry Analytics Capstone Project',
    ],
  },
  {
    id: 'crs-product-pm',
    title: 'Agile Project & Product Management',
    categoryId: 'project-management',
    categoryLabel: 'Project Management',
    description:
      'Lead cross-functional delivery using Scrum, roadmapping, and risk controls.',
    duration: '2 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: '3 Levels',
    type: 'Onsite',
    price: 120000,
    originalPrice: 150000,
    popular: false,
    featured: true,
    image: '/assets/about/val-cowork.png',
    instructor: 'Chinedu Eze',
    cohortStart: 'Next Cohort: Mar 2026',
    highlights: [
      'Plan sprint backlogs, milestones, and stakeholder reviews',
      'Track delivery health, budgets, and scope changes',
      'Facilitate retrospectives and effective team communication',
      'Prepare a complete project charter and risk register',
    ],
    syllabus: [
      'Module 1: Project Lifecycle & Stakeholder Alignment',
      'Module 2: Agile, Scrum & Kanban Delivery Practices',
      'Module 3: Budgeting, Risk Management & Reporting',
      'Module 4: Simulation Sprint & Capstone Defence',
    ],
  },
  {
    id: 'crs-devops-cicd',
    title: 'DevOps Engineering & CI/CD Pipelines',
    categoryId: 'devops-cicd',
    categoryLabel: 'DevOP / CI & CD',
    description:
      'Automate builds, containers, cloud infrastructure, and production monitoring.',
    duration: '6 Months',
    durationBucket: '3-6 Months',
    level: 'Advance',
    levelsSummary: '3 Levels',
    type: 'Remote',
    price: 220000,
    originalPrice: 260000,
    popular: true,
    featured: true,
    image: '/assets/about/story-3.png',
    instructor: 'Kemi Balogun',
    cohortStart: 'Next Cohort: Apr 2026',
    highlights: [
      'Containerise web services with Docker and orchestrate deployments',
      'Build automated test and release workflows with GitHub Actions',
      'Provision repeatable cloud infrastructure with Terraform',
      'Set up logging, alerting, and zero-downtime rollbacks',
    ],
    syllabus: [
      'Module 1: Linux Administration, Git Workflows & Scripting',
      'Module 2: Docker Containers & Automated CI Pipelines',
      'Module 3: Infrastructure as Code & Cloud Networking',
      'Module 4: Observability, Security Scanning & Production Ops',
    ],
  },
  {
    id: 'crs-cyber-intro',
    title: 'Introduction to Cybersecurity Defence',
    categoryId: 'cyber-security',
    categoryLabel: 'Cyber Security',
    description:
      'Master network hardening, threat analysis, and incident response basics.',
    duration: '4 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: '3 Levels',
    type: 'Hybrid',
    price: 180000,
    originalPrice: 210000,
    popular: true,
    featured: true,
    image: '/assets/about/val-pair-laptop.png',
    instructor: 'Yusuf Abdullahi',
    cohortStart: 'Next Cohort: Feb 2026',
    highlights: [
      'Identify common vulnerabilities across web and office networks',
      'Configure firewalls, access controls, and secure authentication',
      'Practise log analysis and incident triage in guided labs',
      'Understand compliance expectations for African organisations',
    ],
    syllabus: [
      'Module 1: Security Fundamentals & Threat Landscape',
      'Module 2: Network Security, Firewalls & VPNs',
      'Module 3: Vulnerability Assessment & Ethical Testing Intro',
      'Module 4: Incident Response & Security Policy Workshop',
    ],
  },
  {
    id: 'crs-cyber-soc',
    title: 'SOC Operations & Threat Hunting',
    categoryId: 'cyber-security',
    categoryLabel: 'Cyber Security',
    description:
      'Deep-dive into SIEM monitoring, detection rules, and forensic workflows.',
    duration: '8 Months',
    durationBucket: '6-12 Months',
    level: 'Expert',
    levelsSummary: 'Expert',
    type: 'Hybrid',
    price: 320000,
    popular: false,
    featured: false,
    image: '/assets/about/story-1.png',
    instructor: 'Yusuf Abdullahi',
    cohortStart: 'Next Cohort: May 2026',
    highlights: [
      'Author correlation alerts and investigate live security events',
      'Analyse packet captures and endpoint telemetry',
      'Run tabletop breach simulations with remediation reports',
      'Earn mentorship for SOC Tier-1 and Tier-2 roles',
    ],
    syllabus: [
      'Module 1: Security Operations Architecture & SIEM Setup',
      'Module 2: Log Correlation & Threat Intelligence Feeds',
      'Module 3: Endpoint Forensics & Malware Triage',
      'Module 4: Live Blue-Team Defence Exercise',
    ],
  },
  {
    id: 'crs-anim-3d',
    title: '3D Animation & Character Modelling',
    categoryId: 'animation-games',
    categoryLabel: 'Animation / Games Dev',
    description:
      'Model, rig, texture, and animate expressive characters for film and games.',
    duration: '4 Months',
    durationBucket: '3-6 Months',
    level: 'Beginner',
    levelsSummary: 'Beginner',
    type: 'Onsite',
    price: 180000,
    originalPrice: 210000,
    popular: true,
    featured: false,
    image: '/assets/about/val-community.png',
    instructor: 'Damilola Fashola',
    cohortStart: 'Next Cohort: Mar 2026',
    highlights: [
      'Learn hard-surface and organic sculpting workflows in Blender',
      'Build clean character rigs ready for storytelling',
      'Apply lighting, shading, and camera framing techniques',
      'Render a short animated showreel piece',
    ],
    syllabus: [
      'Module 1: 3D Workspace, Topology & Hard-Surface Modelling',
      'Module 2: Sculpting, UV Unwrapping & PBR Texturing',
      'Module 3: Character Rigging & Keyframe Animation',
      'Module 4: Lighting, Rendering & Showreel Assembly',
    ],
  },
  {
    id: 'crs-games-unity',
    title: 'Game Development with Unity & C#',
    categoryId: 'animation-games',
    categoryLabel: 'Animation / Games Dev',
    description:
      'Create interactive 2D and 3D games from core mechanics to mobile release.',
    duration: '6 Months',
    durationBucket: '3-6 Months',
    level: 'Intermediate',
    levelsSummary: 'Intermediate',
    type: 'Hybrid',
    price: 210000,
    popular: false,
    featured: false,
    image: '/assets/about/val-cowork.png',
    instructor: 'Damilola Fashola',
    cohortStart: 'Next Cohort: Apr 2026',
    highlights: [
      'Script gameplay loops, physics, and AI behaviours in C#',
      'Build responsive HUDs, audio cues, and level transitions',
      'Profile performance for mobile and desktop targets',
      'Publish a playable demo portfolio build',
    ],
    syllabus: [
      'Module 1: Unity Engine Foundations & C# Scripting',
      'Module 2: 2D/3D Physics, Collision & Level Design',
      'Module 3: UI, Sound Design & Enemy State Machines',
      'Module 4: Playtesting, Optimisation & Release Build',
    ],
  },
  {
    id: 'crs-fullstack-web',
    title: 'Full Stack Web Development',
    categoryId: 'software-dev',
    categoryLabel: 'Software Development',
    description:
      'Build modern TypeScript, React, Node.js, and PostgreSQL web applications.',
    duration: '9 Months',
    durationBucket: '6-12 Months',
    level: 'Intermediate',
    levelsSummary: 'Intermediate',
    type: 'Hybrid',
    price: 280000,
    originalPrice: 320000,
    popular: true,
    featured: false,
    image: '/assets/about/story-1.png',
    instructor: 'Seyi Ogunleye',
    cohortStart: 'Next Cohort: Feb 2026',
    highlights: [
      'Craft accessible, responsive React & TypeScript interfaces',
      'Design secure REST APIs with Express and PostgreSQL',
      'Implement authentication, validation, and automated tests',
      'Ship a full-stack capstone application to production',
    ],
    syllabus: [
      'Module 1: Modern HTML, CSS, JavaScript & TypeScript',
      'Module 2: React State, Routing & Component Architecture',
      'Module 3: Node.js APIs, Relational Databases & Security',
      'Module 4: Testing, Cloud Deployment & Team Capstone',
    ],
  },
  {
    id: 'crs-software-intro',
    title: 'Coding Foundations for Beginners',
    categoryId: 'software-dev',
    categoryLabel: 'Software Development',
    description:
      'Start programming from scratch with guided web exercises and mentorship.',
    duration: '3 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: 'Beginner',
    type: 'Remote',
    price: 0,
    popular: true,
    featured: false,
    image: '/assets/about/val-pair-laptop.png',
    instructor: 'Seyi Ogunleye',
    cohortStart: 'Open Enrolment',
    highlights: [
      'Understand variables, logic, loops, and functions clearly',
      'Build and style your first interactive web page',
      'Use Git and GitHub to track your learning progress',
      'Prepare smoothly for the Full Stack track',
    ],
    syllabus: [
      'Module 1: How the Web Works & HTML Structure',
      'Module 2: Responsive Styling with Modern CSS',
      'Module 3: JavaScript Logic & DOM Interaction',
      'Module 4: Mini Portfolio Page Launch',
    ],
  },
  {
    id: 'crs-pm-digital',
    title: 'Digital Programme Delivery & Governance',
    categoryId: 'project-management',
    categoryLabel: 'Project Management',
    description:
      'Manage multi-team technology initiatives for public and private institutions.',
    duration: '5 Months',
    durationBucket: '3-6 Months',
    level: 'Advance',
    levelsSummary: 'Advance',
    type: 'Remote',
    price: 195000,
    popular: false,
    featured: false,
    image: '/assets/about/val-community.png',
    instructor: 'Chinedu Eze',
    cohortStart: 'Next Cohort: May 2026',
    highlights: [
      'Align programme roadmaps with institutional KPIs',
      'Lead vendor procurement and SLA tracking effectively',
      'Establish executive dashboards and governance cadences',
      'Manage organisational change and user adoption',
    ],
    syllabus: [
      'Module 1: Programme Strategy & Benefits Realisation',
      'Module 2: Vendor Management, Contracts & Compliance',
      'Module 3: Executive Governance & Escalation Playbooks',
      'Module 4: Change Management & Handover Readiness',
    ],
  },
  {
    id: 'crs-net-ccna',
    title: 'Enterprise Computer Networking',
    categoryId: 'computer-networking',
    categoryLabel: 'Computer Networking',
    description:
      'Configure routers, switches, VLANs, and resilient campus network topologies.',
    duration: '4 Months',
    durationBucket: '3-6 Months',
    level: 'Intermediate',
    levelsSummary: 'Intermediate',
    type: 'Onsite',
    price: 165000,
    originalPrice: 195000,
    popular: false,
    featured: false,
    image: '/assets/about/story-3.png',
    instructor: 'Engr. Femi Adesina',
    cohortStart: 'Next Cohort: Mar 2026',
    highlights: [
      'Design IPv4/IPv6 addressing schemes and subnetting plans',
      'Configure VLANs, trunking, and dynamic routing protocols',
      'Troubleshoot connectivity faults using Packet Tracer & real gear',
      'Apply core wireless and branch security best practices',
    ],
    syllabus: [
      'Module 1: OSI Model, Cabling & IP Addressing',
      'Module 2: Switching, VLANs & Spanning Tree',
      'Module 3: Routing, NAT, DHCP & DNS Services',
      'Module 4: Network Troubleshooting & Lab Practicum',
    ],
  },
  {
    id: 'crs-net-wireless',
    title: 'Campus Wi-Fi & Network Administration',
    categoryId: 'computer-networking',
    categoryLabel: 'Computer Networking',
    description:
      'Plan, secure, and monitor reliable wireless networks at institutional scale.',
    duration: '2 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: 'Beginner',
    type: 'Onsite',
    price: 0,
    popular: false,
    featured: false,
    image: '/assets/about/story-2.png',
    instructor: 'Engr. Femi Adesina',
    cohortStart: 'Open Enrolment',
    highlights: [
      'Survey signal coverage and eliminate dead zones',
      'Segment guest, staff, and lab traffic safely',
      'Monitor uptime and diagnose bandwidth bottlenecks',
      'Document maintenance routines for IT teams',
    ],
    syllabus: [
      'Module 1: Wi-Fi Standards & Site Survey Basics',
      'Module 2: Access Point Placement & Channel Planning',
      'Module 3: Authentication, Captive Portals & Safety',
      'Module 4: Ongoing Monitoring & Health Checks',
    ],
  },
  {
    id: 'crs-design-systems',
    title: 'Design Systems & Product Strategy',
    categoryId: 'uiux-graphic-design',
    categoryLabel: 'UI/UX Design + Graphics Design',
    description:
      'Scale multi-brand Figma libraries, accessibility standards, and UX metrics.',
    duration: '4 Months',
    durationBucket: '3-6 Months',
    level: 'Expert',
    levelsSummary: 'Expert',
    type: 'Remote',
    price: 240000,
    popular: false,
    featured: false,
    image: '/assets/about/val-review.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
    instructor: 'Tobi Adeyemi',
    cohortStart: 'Next Cohort: May 2026',
    highlights: [
      'Architect design tokens synced with engineering repos',
      'Audit interfaces against WCAG accessibility criteria',
      'Facilitate cross-functional design critiques and handoffs',
      'Measure usability impact with product experiments',
    ],
    syllabus: [
      'Module 1: Token Taxonomy & Multi-Brand Foundations',
      'Module 2: Advanced Component APIs & Documentation',
      'Module 3: Accessibility, Testing & Governance',
      'Module 4: Cross-Team Rollout & Case Study',
    ],
  },
  {
    id: 'crs-devops-k8s',
    title: 'Cloud Architecture & Kubernetes',
    categoryId: 'devops-cicd',
    categoryLabel: 'DevOP / CI & CD',
    description:
      'Operate resilient multi-service clusters with automated scaling and failover.',
    duration: '8 Months',
    durationBucket: '6-12 Months',
    level: 'Expert',
    levelsSummary: 'Expert',
    type: 'Remote',
    price: 340000,
    popular: false,
    featured: false,
    image: '/assets/about/val-coder.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
    instructor: 'Kemi Balogun',
    cohortStart: 'Next Cohort: Jun 2026',
    highlights: [
      'Design highly available workloads across cloud regions',
      'Manage deployments, ingress, and secrets in Kubernetes',
      'Implement SLOs, tracing, and chaos resilience checks',
      'Control cloud spending with right-sizing and autoscaling',
    ],
    syllabus: [
      'Module 1: Kubernetes Core Objects & Cluster Security',
      'Module 2: Helm Charts, GitOps & Progressive Delivery',
      'Module 3: Service Mesh, Telemetry & Incident Drills',
      'Module 4: Multi-Environment Capstone Architecture',
    ],
  },
  {
    id: 'crs-ds-python',
    title: 'Data Science Foundations with Python',
    categoryId: 'ai-ml-ds',
    categoryLabel: 'AI / ML / Data Science',
    description:
      'Analyse datasets, uncover patterns, and build clear predictive notebooks.',
    duration: '3 Weeks',
    durationBucket: '1-4 Weeks',
    level: 'Beginner',
    levelsSummary: 'Beginner',
    type: 'Remote',
    price: 0,
    popular: true,
    featured: false,
    image: '/assets/about/story-2.png',
    instructor: 'Dr. Ibrahim Suleiman',
    cohortStart: 'Open Enrolment',
    highlights: [
      'Write clean analytical workflows with Pandas and NumPy',
      'Visualise distributions and trends with Matplotlib',
      'Build your first baseline regression and classifier',
      'Communicate findings clearly in Jupyter notebooks',
    ],
    syllabus: [
      'Module 1: Python Essentials for Analysis',
      'Module 2: Exploratory Data Analysis & Visualisation',
      'Module 3: Intro to Predictive Modelling',
      'Module 4: Guided Research Notebook Project',
    ],
  },
  {
    id: 'crs-bigdata-eng',
    title: 'Big Data Pipelines & Warehouse Engineering',
    categoryId: 'data-analytics',
    categoryLabel: 'Data Analytics / Big Data',
    description:
      'Build reliable ETL pipelines, data lakes, and analytics warehouses at scale.',
    duration: '7 Months',
    durationBucket: '6-12 Months',
    level: 'Advance',
    levelsSummary: 'Advance',
    type: 'Hybrid',
    price: 270000,
    popular: false,
    featured: false,
    image: '/assets/about/story-1.png',
    instructor: 'Ngozi Okafor',
    cohortStart: 'Next Cohort: Apr 2026',
    highlights: [
      'Design dimensional data models for fast reporting',
      'Orchestrate scheduled pipelines with modern tooling',
      'Validate data quality, lineage, and schema evolution',
      'Deliver a streaming-to-warehouse capstone pipeline',
    ],
    syllabus: [
      'Module 1: Distributed Storage & Batch Processing Basics',
      'Module 2: Dimensional Modelling & SQL Warehouses',
      'Module 3: Pipeline Orchestration & Quality Checks',
      'Module 4: End-to-End Analytics Platform Project',
    ],
  },
  {
    id: 'crs-iot-sensors',
    title: 'IoT Systems & Smart Agriculture Labs',
    categoryId: 'iot-robotics',
    categoryLabel: 'IOT / Robotics',
    description:
      'Connect microcontrollers, soil sensors, and cloud dashboards for real-world monitoring.',
    duration: '4 Months',
    durationBucket: '3-6 Months',
    level: 'Intermediate',
    levelsSummary: 'Intermediate',
    type: 'Onsite',
    price: 185000,
    originalPrice: 220000,
    popular: true,
    featured: false,
    image: '/assets/about/story-3.png',
    instructor: 'Engr. Taiwo Alabi',
    cohortStart: 'Next Cohort: Mar 2026',
    highlights: [
      'Wire ESP32 and Arduino nodes to environmental sensors',
      'Stream telemetry reliably via MQTT to web dashboards',
      'Power field deployments efficiently with solar packs',
      'Prototype a smart farm or campus monitoring solution',
    ],
    syllabus: [
      'Module 1: Electronics, Sensors & Microcontroller Setup',
      'Module 2: Wireless Connectivity & MQTT Messaging',
      'Module 3: Cloud Telemetry Storage & Alerting',
      'Module 4: Field Deployment Prototype & Demo Day',
    ],
  },
  {
    id: 'crs-robotics-intro',
    title: 'Robotics Prototyping & Automation',
    categoryId: 'iot-robotics',
    categoryLabel: 'IOT / Robotics',
    description:
      'Assemble, programme, and test autonomous robots in our Abeokuta maker lab.',
    duration: '7 Months',
    durationBucket: '6-12 Months',
    level: 'Advance',
    levelsSummary: 'Advance',
    type: 'Onsite',
    price: 260000,
    popular: false,
    featured: false,
    image: '/assets/about/val-community.png',
    instructor: 'Engr. Taiwo Alabi',
    cohortStart: 'Next Cohort: May 2026',
    highlights: [
      'Integrate motors, encoders, and distance sensors safely',
      'Code navigation logic and PID control loops',
      'Fabricate custom mounts with CAD and 3D printing',
      'Present an autonomous robot at cohort demo day',
    ],
    syllabus: [
      'Module 1: Actuators, Power Systems & Control Basics',
      'Module 2: Embedded Programming & Sensor Fusion',
      'Module 3: Autonomous Navigation & Obstacle Avoidance',
      'Module 4: Full Robotics Build & Live Testing',
    ],
  },
];

export const LEARNER_FEEDBACKS: LearnerFeedback[] = [
  {
    id: 'fb-1',
    name: 'Aisha Mohammed',
    subtitle: 'Former Student - Introduction to Cybersecurity',
    quote:
      'The training at ATIRC gave me practical skills and a better understanding of my field. The instructors were supportive, and I had the opportunity to apply what I learned to real-world tasks. It was a valuable experience that has helped me grow both personally and professionally.',
    image: '/assets/about/val-woman-blue.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-2',
    name: 'Seyi Adeola',
    subtitle: 'Former Student - UI/UX Design & Brand Graphics',
    quote:
      'From wireframes to polished design systems, every week felt hands-on and structured. By the end of the cohort I had three strong case studies ready to share with hiring managers.',
    image: '/assets/careers/apply-portrait.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-3',
    name: 'Emeka Nwachukwu',
    subtitle: 'Former Student - Data Analytics & Business Intelligence',
    quote:
      'Learning SQL and dashboard storytelling with realistic Nigerian datasets changed how I approach reporting at work. My team now relies on the automated dashboards I built in class.',
    image: '/assets/about/team-lasisi-full.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-4',
    name: 'Zainab Bello',
    subtitle: 'Former Student - Applied Artificial Intelligence & ML',
    quote:
      'The mentors broke complex concepts down into clear, repeatable steps. Building and deploying a working model during my capstone gave me confidence to pursue research fellowships.',
    image: '/assets/login-portrait.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-5',
    name: 'Tunde Bakare',
    subtitle: 'Former Student - Full Stack Web Development',
    quote:
      'Shipping real projects with code reviews and team sprints felt just like working in a modern engineering team. I landed my first junior developer role two months after graduating.',
    image: '/assets/about/team-bw.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-6',
    name: 'Grace Olatunji',
    subtitle: 'Former Student - Agile Project & Product Management',
    quote:
      'I walked in as a coordinator and left knowing how to run sprint planning, manage stakeholders, and keep complex deliveries on track without burning out the team.',
    image: '/assets/about/val-woman-blue.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-7',
    name: 'Musa Danjuma',
    subtitle: 'Former Student - IoT Systems & Smart Agriculture Labs',
    quote:
      'Seeing live soil moisture readings flow from a solar-powered sensor straight to a dashboard was unforgettable. ATIRC bridges theory and real hardware better than anywhere else.',
    image: '/assets/about/team-lasisi-full.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-8',
    name: 'Chidinma Okafor',
    subtitle: 'Former Student - DevOps Engineering & CI/CD Pipelines',
    quote:
      'The guided labs on Docker, CI pipelines, and monitoring helped me automate deployments at my company within weeks of finishing the programme.',
    image: '/assets/careers/apply-portrait.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fb-9',
    name: 'Abdulrahman Yusuf',
    subtitle: 'Former Student - Enterprise Computer Networking',
    quote:
      'Hands-on switching and routing labs gave me practical troubleshooting muscle memory. I passed my certification exam on the first attempt.',
    image: '/assets/about/team-bw.png',
    imageClassName: 'object-top',
  },
];

export const LEARNING_FAQS: LearningFaqItem[] = [
  {
    id: 'learn-faq-1',
    question: 'Who can enrol in ATIRC courses?',
    answer:
      'Our courses are open to individuals interested in developing their knowledge and skills. Specific eligibility requirements may vary depending on the course.',
  },
  {
    id: 'learn-faq-2',
    question: 'How do I register for a course?',
    answer:
      'Browse our available courses, open any course card to review its syllabus and cohort dates, and click Enrol Now to reserve your spot and receive next steps by email.',
  },
  {
    id: 'learn-faq-3',
    question: 'Do I need an account to enrol?',
    answer:
      'You can explore all courses freely without an account. Creating or logging into an ATIRC account lets you track your application status and access learning resources.',
  },
  {
    id: 'learn-faq-4',
    question: 'How much does a course cost?',
    answer:
      'Tuition varies by track, level, and duration. We offer both free foundational workshops and paid intensive cohorts—use the Price filter in All Courses to browse options that fit your budget.',
  },
  {
    id: 'learn-faq-5',
    question: 'How can I get help if I have a problem?',
    answer:
      'Reach our learner support team anytime through the Contact Support button beside these FAQs, or email us with your course name and enquiry reference for fast assistance.',
  },
];

export const formatNaira = (amount: number): string => {
  if (amount <= 0) return 'Free';
  return `₦${amount.toLocaleString('en-NG')}`;
};

export interface CourseDetailMeta {
  aboutParagraphs: string[];
  audience: string[];
  skills: string[];
  daysLeftLabel?: string;
}

const CATEGORY_DETAIL_META: Record<
  CourseCategoryId,
  { about: string[]; audience: string[]; skills: string[] }
> = {
  'cyber-security': {
    about: [
      'Cybersecurity is essential in a world where people and organisations rely on digital technology every day. This course introduces you to the practical fundamentals of protecting digital systems, networks and sensitive information.',
      'Through guided lessons and hands-on lab scenarios, you will understand common cyber threats, apply core security practices and build the confidence needed to keep organisations safe online.',
    ],
    audience: [
      'Beginners interested in cybersecurity.',
      'Students looking to explore technology careers.',
      'Professionals who want to improve their digital security knowledge.',
      'Anyone interested in understanding online safety.',
    ],
    skills: [
      'Threat Analysis',
      'Network Hardening',
      'Incident Response',
      'Firewall Setup',
      'Risk Assessment',
      'Access Control',
      'Log Monitoring',
    ],
  },
  'uiux-graphic-design': {
    about: [
      'Great digital products combine thoughtful user experience with clear visual communication. This course guides you through research, wireframing, typography and scalable design systems in Figma.',
      'Through practical critiques and studio exercises, you will craft crisp interfaces and visual identities ready to present in a professional portfolio.',
    ],
    audience: [
      'Aspiring UI/UX and graphic designers.',
      'Creatives transitioning from print or visual media into digital products.',
      'Developers and founders who want sharper product design instincts.',
      'Students building a design portfolio for internships or freelance work.',
    ],
    skills: [
      'User Research',
      'Wireframing',
      'Figma Prototyping',
      'Design Systems',
      'Visual Hierarchy',
      'Brand Identity',
      'Usability Testing',
    ],
  },
  'software-dev': {
    about: [
      'Modern software powers everything from local commerce to national digital infrastructure. This track builds solid engineering fundamentals with real-world tools and team workflows.',
      'You will write clean code, design reliable APIs and ship working projects backed by peer reviews and mentor feedback.',
    ],
    audience: [
      'Beginners eager to start a career in software engineering.',
      'University and polytechnic students building practical coding projects.',
      'Self-taught developers wanting structured full-stack mentorship.',
      'Professionals automating workflows or pivoting into tech.',
    ],
    skills: [
      'TypeScript',
      'React UI',
      'REST APIs',
      'Database Design',
      'Git Workflows',
      'Testing & QA',
      'Cloud Deployment',
    ],
  },
  'ai-ml-ds': {
    about: [
      'Artificial intelligence and data science are reshaping agriculture, healthcare, finance and education across Africa. This course turns mathematical foundations into practical applied modelling.',
      'Working with realistic datasets, you will train, evaluate and deploy models responsibly while communicating clear findings to stakeholders.',
    ],
    audience: [
      'Analysts and developers curious about machine learning.',
      'Researchers seeking practical Python modelling workflows.',
      'Students pursuing careers in AI and data science.',
      'Product leads evaluating intelligent features for their teams.',
    ],
    skills: [
      'Python Data Stack',
      'Feature Engineering',
      'Model Evaluation',
      'Supervised Learning',
      'Data Visualisation',
      'Responsible AI',
      'API Deployment',
    ],
  },
  'data-analytics': {
    about: [
      'Organisations make stronger decisions when raw data becomes clear, trustworthy insight. This course teaches you how to query, clean, model and visualise data effectively.',
      'Using realistic business cases, you will deliver executive-ready dashboards and concise recommendations that drive measurable outcomes.',
    ],
    audience: [
      'Beginners looking to break into data analytics.',
      'Business, operations and finance staff working with spreadsheets.',
      'Researchers organising surveys and programme metrics.',
      'Managers who want to turn KPIs into clearer decisions.',
    ],
    skills: [
      'SQL Querying',
      'Data Cleaning',
      'Power BI',
      'KPI Modelling',
      'Data Storytelling',
      'ETL Basics',
      'Dashboard Design',
    ],
  },
  'project-management': {
    about: [
      'Strong delivery leadership turns promising ideas into finished products and programmes. This course covers Agile, Scrum, roadmapping, risk management and stakeholder alignment.',
      'Through realistic sprint simulations, you will practise balancing scope, quality, timelines and team communication with clarity.',
    ],
    audience: [
      'Aspiring project managers and Scrum Masters.',
      'Team leads coordinating cross-functional deliveries.',
      'Founders managing product roadmaps and client timelines.',
      'Public and private sector officers overseeing digital initiatives.',
    ],
    skills: [
      'Agile & Scrum',
      'Sprint Planning',
      'Risk Controls',
      'Roadmapping',
      'Stakeholder Alignment',
      'Budget Tracking',
      'Delivery Reporting',
    ],
  },
  'computer-networking': {
    about: [
      'Dependable connectivity underpins every modern campus, lab and enterprise. This course builds hands-on fluency across routing, switching, subnetting and wireless administration.',
      'Using structured lab exercises, you will design, configure and troubleshoot resilient networks ready for real institutional environments.',
    ],
    audience: [
      'IT support technicians growing into network roles.',
      'Students preparing for networking certifications.',
      'Campus and enterprise administrators managing local infrastructure.',
      'Career switchers drawn to hands-on hardware and connectivity.',
    ],
    skills: [
      'IP Subnetting',
      'VLAN Configuration',
      'Dynamic Routing',
      'Wi-Fi Planning',
      'Network Security',
      'Diagnostics',
      'Topology Design',
    ],
  },
  'devops-cicd': {
    about: [
      'Modern engineering teams ship faster and safer with automation, containers and observability. This course walks you through repeatable CI/CD pipelines and resilient cloud infrastructure.',
      'You will build, scan, deploy and monitor real services end to end so you are prepared for production environments.',
    ],
    audience: [
      'Software developers expanding into cloud and operations.',
      'System administrators adopting automation and containers.',
      'Technical leads standardising team release workflows.',
      'Engineers pursuing SRE or DevOps careers.',
    ],
    skills: [
      'Linux & Scripting',
      'Docker Containers',
      'CI/CD Pipelines',
      'Infrastructure as Code',
      'Kubernetes',
      'Observability',
      'Security Scanning',
    ],
  },
  'animation-games': {
    about: [
      'Interactive media and animation blend storytelling, art direction and technical craft. This track takes you from foundational 3D modelling or scripting to playable prototypes and reels.',
      'With studio feedback along the way, you will learn repeatable production pipelines used by creative and game studios.',
    ],
    audience: [
      'Aspiring 3D artists, animators and indie game developers.',
      'Storytellers eager to bring African characters and worlds to life.',
      'Programmers curious about real-time physics and gameplay logic.',
      'Students building a visual showreel or playable demo.',
    ],
    skills: [
      '3D Modelling',
      'Character Rigging',
      'Lighting & Shading',
      'Game Logic',
      'Unity & C#',
      'Level Design',
      'Showreel Craft',
    ],
  },
  'iot-robotics': {
    about: [
      'Connected devices and robotics solve tangible problems across agriculture, utilities and manufacturing. This lab-driven programme links electronics, sensors and cloud dashboards.',
      'Working directly with microcontrollers and field hardware, you will prototype and demo practical automation solutions.',
    ],
    audience: [
      'Engineering and computer science students.',
      'Makers and hardware enthusiasts exploring smart systems.',
      'AgricTech and industrial innovators building field monitors.',
      'Educators launching campus robotics or IoT labs.',
    ],
    skills: [
      'Microcontrollers',
      'Sensor Wiring',
      'MQTT Telemetry',
      'Embedded Coding',
      'Solar Power Basics',
      'CAD Prototyping',
      'Robotics Control',
    ],
  },
};

export const getCourseDetailMeta = (course: CourseItem): CourseDetailMeta => {
  const base = CATEGORY_DETAIL_META[course.categoryId];
  return {
    aboutParagraphs: [
      course.description + ' ' + base.about[0],
      base.about[1],
    ],
    audience: base.audience,
    skills: base.skills,
    daysLeftLabel:
      course.originalPrice && course.price > 0
        ? '2 days left at this price!'
        : course.price <= 0
          ? 'Open enrolment — start anytime'
          : undefined,
  };
};
