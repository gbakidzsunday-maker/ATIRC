export interface IncubationArea {
  id: string;
  title: string;
  description: string;
  image: string;
  imageClassName?: string;
}

export const INCUBATION_AREAS: IncubationArea[] = [
  {
    id: 'agrictech',
    title: 'AgricTech',
    description:
      'Develop technology-driven solutions that improve farming, agricultural productivity and sustainability.',
    image: '/assets/about/story-1.png',
    imageClassName: 'object-center',
  },
  {
    id: 'healthtech',
    title: 'HealthTech',
    description:
      'Launch digital diagnostics, telemedicine tools and care-delivery ventures built for African communities.',
    image: '/assets/about/val-community.png',
    imageClassName: 'object-top',
  },
  {
    id: 'edtech',
    title: 'EdTech & Future Skills',
    description:
      'Build inclusive learning platforms, hands-on training tools and classroom innovations for emerging talent.',
    image: '/assets/about/story-2.png',
    imageClassName: 'object-top',
  },
  {
    id: 'fintech',
    title: 'FinTech & Digital Commerce',
    description:
      'Create accessible payments, credit and merchant solutions that power everyday businesses across markets.',
    image: '/assets/about/val-pair-laptop.png',
    imageClassName: 'object-top',
  },
  {
    id: 'cleantech',
    title: 'CleanTech & Energy',
    description:
      'Scale renewable energy systems, climate resilience hardware and sustainable resource management startups.',
    image: '/assets/about/val-cowork.png',
    imageClassName: 'object-center',
  },
  {
    id: 'civictech-ai',
    title: 'CivicTech & AI Solutions',
    description:
      'Turn applied artificial intelligence and open data into practical products for public and enterprise challenges.',
    image: '/assets/about/val-coder.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
  },
];

export const INCUBATION_STAGES: string[] = [
  'Idea Stage',
  'Concept / Research',
  'Prototype / MVP',
  'Early Traction',
  'Growth Stage',
];

export const COUNTRIES: string[] = [
  'Nigeria',
  'Ghana',
  'Kenya',
  'South Africa',
  'Egypt',
  'Other',
];

export const NIGERIAN_STATES: string[] = [
  'Abia',
  'Abuja (FCT)',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];
