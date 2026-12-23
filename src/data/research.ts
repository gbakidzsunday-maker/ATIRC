export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  image: string;
  imageClassName?: string;
  focusAreas: string[];
  cohortWindow: string;
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'agrictech',
    title: 'AgricTech',
    description:
      'Develop technology-driven solutions that improve farming, agricultural productivity and sustainability.',
    image: '/assets/about/story-1.png',
    imageClassName: 'object-center',
    focusAreas: ['Smart Irrigation', 'Post-Harvest Tech', 'Soil Sensing'],
    cohortWindow: 'Open — Q1 2027 Cohort',
  },
  {
    id: 'healthtech',
    title: 'HealthTech',
    description:
      'Advance accessible diagnostics, digital health records, and community-centered care systems across Nigeria.',
    image: '/assets/careers/apply-portrait.png',
    imageClassName: 'object-top',
    focusAreas: ['Telemedicine', 'Primary Care Triage', 'Health Data'],
    cohortWindow: 'Open — Q1 2027 Cohort',
  },
  {
    id: 'ai-data',
    title: 'AI & Data Systems',
    description:
      'Build practical machine learning models, open local datasets, and decision-support tools for real-world impact.',
    image: '/assets/about/story-3.png',
    imageClassName: 'object-right',
    focusAreas: ['Applied ML', 'Open Datasets', 'Automation'],
    cohortWindow: 'Open — Q1 2027 Cohort',
  },
  {
    id: 'edtech',
    title: 'EdTech & Digital Learning',
    description:
      'Design inclusive learning platforms, assessment tools, and interactive digital experiences for modern classrooms.',
    image: '/assets/about/story-2.png',
    imageClassName: 'object-top',
    focusAreas: ['Adaptive Learning', 'Labs & Simulations', 'Accessibility'],
    cohortWindow: 'Open — Q1 2027 Cohort',
  },
  {
    id: 'clean-energy',
    title: 'Clean Energy & Climate',
    description:
      'Research solar micro-grids, energy efficiency systems, and climate-resilient solutions for local communities.',
    image: '/assets/about/val-cowork.png',
    imageClassName: 'object-center',
    focusAreas: ['Micro-Grids', 'Smart Metering', 'Sustainability'],
    cohortWindow: 'Open — Q2 2027 Cohort',
  },
  {
    id: 'software-innovation',
    title: 'Software & Embedded Systems',
    description:
      'Prototype scalable web, mobile, and hardware-connected systems engineered for dependable everyday use.',
    image: '/assets/about/val-pair-laptop.png',
    imageClassName: 'object-top',
    focusAreas: ['IoT Hardware', 'Cloud Platforms', 'Civic Tech'],
    cohortWindow: 'Open — Q1 2027 Cohort',
  },
];
