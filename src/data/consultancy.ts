export interface ConsultancyService {
  id: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  engagementModel: string;
  typicalTimeline: string;
  image: string;
  imageClassName?: string;
}

export const CONSULTANCY_SERVICES: ConsultancyService[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Consulting',
    summary: 'Safeguard critical systems, data, and institutional trust.',
    description:
      'We evaluate your security posture, identify vulnerabilities across applications and infrastructure, and implement practical controls that align with global compliance standards.',
    deliverables: [
      'Vulnerability & risk assessment report',
      'Network, web, and cloud security hardening plan',
      'Incident response playbook & team readiness',
      'Data protection & compliance advisory',
    ],
    engagementModel: 'Fixed-scope audit or ongoing advisory retainer',
    typicalTimeline: '3–8 weeks',
    image: '/assets/about/val-coder.png',
    imageClassName: 'object-center origin-left scale-[1.12]',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing Solutions',
    summary: 'Modernise infrastructure for resilience, speed, and scale.',
    description:
      'From migration readiness to cost-optimised multi-cloud architecture, our engineers help organisations transition workloads smoothly with minimal downtime.',
    deliverables: [
      'Cloud readiness & total cost analysis',
      'Architecture design & workload migration',
      'CI/CD automation & observability setup',
      'Backup, disaster recovery & governance',
    ],
    engagementModel: 'Project delivery or managed transition',
    typicalTimeline: '4–12 weeks',
    image: '/assets/about/story-3.png',
    imageClassName: 'object-right',
  },
  {
    id: 'data-analytics',
    title: 'Data Management and Analytics Consulting',
    summary: 'Turn scattered operational records into decisive insight.',
    description:
      'We design reliable data pipelines, unified reporting dashboards, and governance frameworks so leadership teams can make evidence-based decisions with confidence.',
    deliverables: [
      'Data architecture & warehouse blueprint',
      'ETL pipelines & automated quality checks',
      'Executive BI dashboards & KPI scorecards',
      'Data governance & privacy policies',
    ],
    engagementModel: 'Discovery sprint + implementation',
    typicalTimeline: '4–10 weeks',
    image: '/assets/about/val-pair-laptop.png',
    imageClassName: 'object-center',
  },
  {
    id: 'it-project-management',
    title: 'IT Project Management Consulting',
    summary: 'Deliver complex technology initiatives on time and on budget.',
    description:
      'Our certified delivery leads bring structured planning, stakeholder alignment, and risk visibility to software rollouts, digital transformations, and vendor engagements.',
    deliverables: [
      'Implementation roadmap & milestone plan',
      'Agile sprint governance & reporting cadence',
      'Vendor selection & RFP technical oversight',
      'Change management & rollout enablement',
    ],
    engagementModel: 'Dedicated PM lead or PMO advisory',
    typicalTimeline: '6–24 weeks',
    image: '/assets/about/val-review.png',
    imageClassName: 'object-top origin-left scale-[1.12]',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    summary: 'Purpose-built platforms shaped around your workflows.',
    description:
      'We architect, design, and build dependable web, mobile, and internal enterprise software — engineered for performance, accessibility, and long-term maintainability.',
    deliverables: [
      'Product discovery & UX prototyping',
      'Full-stack web & mobile application delivery',
      'API integration with existing enterprise tools',
      'QA testing, documentation & team handover',
    ],
    engagementModel: 'Milestone-based build or dedicated squad',
    typicalTimeline: '6–16 weeks',
    image: '/assets/about/val-cowork.png',
    imageClassName: 'object-center',
  },
  {
    id: 'it-outsourcing',
    title: 'IT Outsourcing',
    summary: 'Extend your engineering capacity with trusted specialists.',
    description:
      'Access vetted software engineers, support analysts, cloud administrators, and product designers embedded seamlessly into your organisation to keep operations moving smoothly.',
    deliverables: [
      'Rapid specialist matching & onboarding',
      'Flexible full-time or fractional staffing',
      'Service-level tracking & technical supervision',
      'Continuous knowledge transfer & continuity',
    ],
    engagementModel: 'Monthly dedicated team or staff augmentation',
    typicalTimeline: 'Ongoing (3-month minimum)',
    image: '/assets/about/story-2.png',
    imageClassName: 'object-top',
  },
];
