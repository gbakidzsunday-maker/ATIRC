import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { EyebrowChip } from './EyebrowChip';
import { FaqSection } from './FaqSection';

interface AboutPageProps {
  onNavigate: (href: string) => void;
}

type PurposeKey = 'mission' | 'vision' | 'purpose';
type TeamGroup = 'advisory' | 'team';

const PURPOSE_ITEMS: { key: PurposeKey; label: string; copy: string }[] = [
  {
    key: 'mission',
    label: 'Mission',
    copy: 'Our mission is to empower Africa’s young innovators by providing them with the knowledge, resources, and mentorship needed to excel in the rapidly evolving tech landscape. We aim to foster creativity, collaboration, and entrepreneurship through cutting-edge training programs and research initiatives, enabling youth to drive technological advancement and make meaningful contributions to the global market.',
  },
  {
    key: 'vision',
    label: 'Vision',
    copy: 'Our vision is to become Africa’s leading EdTech, technology research, and incubation hub—where the brightest minds come together to shape the future of technology. We envision a thriving ecosystem where African youth lead innovation in AI, robotics, cybersecurity, biotechnology, and other emerging fields, contributing to a globally competitive digital economy',
  },
  {
    key: 'purpose',
    label: 'Our Purpose',
    copy: 'We exist to transform Africa’s untapped potential into real-world impact by equipping young people with the skills, opportunities, and support they need to become tech leaders. Through research, mentorship, and incubation, we aim to provide a platform where innovation flourishes, and African youth can contribute to solving global challenges and building sustainable tech solutions.',
  },
];

const AccessibilityIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="5.5" r="2" />
    <path d="M5.5 8.8L9.6 10.2H14.4L18.5 8.8" />
    <path d="M10.1 10.2V19.6" />
    <path d="M13.9 10.2V19.6" />
    <path d="M10.1 14.3H13.9" />
  </svg>
);

const InnovationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8.6 14.6a6.1 6.1 0 1 1 6.8 0c-.6.4-.9.9-.9 1.6H9.5c0-.7-.3-1.2-.9-1.6Z" />
    <circle cx="12" cy="10" r="1.75" />
    <path d="M12 11.75V16.2" />
    <path d="M9.4 18.4h5.2" />
    <path d="M10.5 20.6h3" />
  </svg>
);

const ProfessionalismIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8 7.5V5.7A1.7 1.7 0 0 1 9.7 4h2.6A1.7 1.7 0 0 1 14 5.7v1.8" />
    <rect x="2.8" y="7.5" width="16.4" height="11.8" rx="2.3" />
    <path d="M6.8 7.5v11.8" />
    <path d="M15.2 7.5v5.3" />
    <path
      d="M17.4 11.8l3.7 1.35v3.1c0 2.35-1.6 4.1-3.7 4.75-2.1-.65-3.7-2.4-3.7-4.75v-3.1l3.7-1.35Z"
      fill="#FFFFFF"
    />
  </svg>
);

const CollaborationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {/* Bottom-left cube */}
    <path d="M7.9 10.6L11.9 12.9V17.4L7.9 19.7L3.9 17.4V12.9L7.9 10.6Z" fill="#FFFFFF" />
    <path d="M3.9 12.9L7.9 15.2L11.9 12.9" />
    <path d="M7.9 15.2V19.7" />
    {/* Bottom-right cube */}
    <path d="M16.1 10.6L20.1 12.9V17.4L16.1 19.7L12.1 17.4V12.9L16.1 10.6Z" fill="#FFFFFF" />
    <path d="M12.1 12.9L16.1 15.2L20.1 12.9" />
    <path d="M16.1 15.2V19.7" />
    {/* Top centered cube */}
    <path d="M12 2.9L16 5.2V9.7L12 12L8 9.7V5.2L12 2.9Z" fill="#FFFFFF" />
    <path d="M8 5.2L12 7.5L16 5.2" />
    <path d="M12 7.5V12" />
  </svg>
);

const EmpowermentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="7.2" r="2.2" />
    <circle cx="6.2" cy="9.2" r="1.65" />
    <circle cx="17.8" cy="9.2" r="1.65" />
    <path d="M7.6 17.4a4.5 4.5 0 0 1 8.8 0" />
    <path d="M13.6 19.8a4.2 4.2 0 0 1 8.4 0H13.6Z" fill="#FFFFFF" />
    <path d="M17.8 19.8L16.4 17.8" />
    <circle cx="17.8" cy="19.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const CORE_VALUES = [
  {
    id: 'accessibility',
    label: 'ACCESSIBILITY',
    labelClass: 'text-[#e0242c]',
    borderClass: '',
    heading: 'Creating opportunities for everyone.',
    body: 'We make learning, resources and opportunities accessible across Africa.',
    icon: AccessibilityIcon,
    active: true,
  },
  {
    id: 'innovation',
    label: 'INNOVATION',
    labelClass: 'text-[#2563eb]',
    borderClass: 'border-[#cddbe8]',
    heading: 'Encouraging ideas that make a difference.',
    body: 'We use creative thinking and technology to develop practical solutions to real-world challenges.',
    icon: InnovationIcon,
    active: false,
  },
  {
    id: 'professionalism',
    label: 'PROFESSIONALISM',
    labelClass: 'text-[#d97706]',
    borderClass: 'border-[#e3d7cb]',
    heading: 'Maintaining high standards in all we do.',
    body: 'We uphold responsibility, excellence and professionalism in all we do.',
    icon: ProfessionalismIcon,
    active: false,
  },
  {
    id: 'collaboration',
    label: 'COLLABORATION',
    labelClass: 'text-[#15803d]',
    borderClass: 'border-[#cbe2d2]',
    heading: 'Achieving more through shared ideas.',
    body: 'We bring people, institutions and organisations together to exchange knowledge, share perspectives and work towards solutions that create lasting impact.',
    icon: CollaborationIcon,
    active: false,
  },
  {
    id: 'empowerment',
    label: 'EMPOWERMENT',
    labelClass: 'text-[#242424]',
    borderClass: 'border-[#cdd6e0]',
    heading: 'Equipping people to reach their potential.',
    body: 'We equip people with the skills and resources to pursue opportunities and make an impact.',
    icon: EmpowermentIcon,
    active: false,
  },
];

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  isColor: boolean;
}

interface SocialIconDef {
  id: 'linkedin' | 'x' | 'instagram';
  label: string;
  render: (variant: 'overlay' | 'badge') => React.ReactNode;
}

const SOCIAL_ICONS: SocialIconDef[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    render: (variant) =>
      variant === 'badge' ? (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] sm:w-[16px] sm:h-[16px] fill-current" aria-hidden="true">
          <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM8.5 17.5H6V9.75H8.5V17.5ZM7.25 8.7C6.45 8.7 5.8 8.05 5.8 7.25C5.8 6.45 6.45 5.8 7.25 5.8C8.05 5.8 8.7 6.45 8.7 7.25C8.7 8.05 8.05 8.7 7.25 8.7ZM18 17.5H15.5V13.4C15.5 12.42 15.48 11.16 14.13 11.16C12.76 11.16 12.55 12.23 12.55 13.33V17.5H10.05V9.75H12.45V10.81H12.48C12.81 10.18 13.63 9.52 14.84 9.52C17.36 9.52 18 11.18 18 13.34V17.5Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.27 8.22 13.35 9.21 12.88 9.93V8.5H9.5C9.55 9.48 9.5 19.5 9.5 19.5H12.88V13.36C12.88 13.02 12.91 12.69 13.01 12.45C13.28 11.78 13.89 11.09 14.92 11.09C16.25 11.09 17.06 12.1 17.06 13.59V19.5H20.44V13.02Z" />
        </svg>
      ),
  },
  {
    id: 'x',
    label: 'X',
    render: (variant) => (
      <svg
        viewBox="0 0 24 24"
        className={variant === 'badge' ? 'w-[14px] h-[14px] sm:w-[15px] sm:h-[15px] fill-current' : 'w-[16px] h-[16px] fill-current'}
        aria-hidden="true"
      >
        <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    render: (variant) => (
      <svg
        viewBox="0 0 24 24"
        className={variant === 'badge' ? 'w-[15px] h-[15px] sm:w-[16px] sm:h-[16px] fill-none stroke-current' : 'w-[17px] h-[17px] fill-none stroke-current'}
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const TEAM_DATA: Record<TeamGroup, TeamMember[]> = {
  advisory: [
    {
      id: 'adv-1',
      name: 'Lasisi Quadri',
      role: '(Founder/Director ATIRC)',
      image: '/assets/about/team-lasisi.png',
      isColor: true,
    },
    {
      id: 'adv-2',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'adv-3',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'adv-4',
      name: 'Lasisi Quadri',
      role: '(Founder/Director ATIRC)',
      image: '/assets/about/team-lasisi.png',
      isColor: true,
    },
    {
      id: 'adv-5',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'adv-6',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'adv-7',
      name: 'Lasisi Quadri',
      role: '(Founder/Director ATIRC)',
      image: '/assets/about/team-lasisi.png',
      isColor: true,
    },
    {
      id: 'adv-8',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'adv-9',
      name: 'Advisory Member',
      role: '(ATIRC Advisory Council)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
  ],
  team: [
    {
      id: 'tm-1',
      name: 'Lasisi Quadri',
      role: '(Founder/Director ATIRC)',
      image: '/assets/about/team-lasisi-full.png',
      isColor: true,
    },
    {
      id: 'tm-2',
      name: 'Core Team Member',
      role: '(ATIRC Programmes)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'tm-3',
      name: 'Core Team Member',
      role: '(ATIRC Research)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'tm-4',
      name: 'Core Team Member',
      role: '(ATIRC Operations)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
    {
      id: 'tm-5',
      name: 'Core Team Member',
      role: '(ATIRC Partnerships)',
      image: '/assets/about/team-bw.png',
      isColor: false,
    },
  ],
};

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activePurpose, setActivePurpose] = useState<PurposeKey>('purpose');
  const [teamGroup, setTeamGroup] = useState<TeamGroup>('advisory');
  const [teamIndex, setTeamIndex] = useState(0);
  const [socialOverlayOpen, setSocialOverlayOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const currentPurpose =
    PURPOSE_ITEMS.find((item) => item.key === activePurpose) ?? PURPOSE_ITEMS[2];

  const members = TEAM_DATA[teamGroup];
  const count = members.length;
  const prev2Idx = (teamIndex - 2 + count) % count;
  const prevIdx = (teamIndex - 1 + count) % count;
  const nextIdx = (teamIndex + 1) % count;
  const next2Idx = (teamIndex + 2) % count;

  const handleGroupChange = (group: TeamGroup) => {
    setTeamGroup(group);
    setTeamIndex(0);
    setSocialOverlayOpen(false);
  };

  const handlePrevMember = () => {
    setTeamIndex((i) => (i - 1 + count) % count);
    setSocialOverlayOpen(false);
  };

  const handleNextMember = () => {
    setTeamIndex((i) => (i + 1) % count);
    setSocialOverlayOpen(false);
  };

  return (
    <div className="w-full bg-page text-charcoal">
      {/* 1. About Hero + Video Showcase */}
      <section
        id="about-hero"
        className="relative w-full -mt-[68px] sm:-mt-[88px] pt-[112px] sm:pt-[148px] lg:pt-[164px] pb-14 sm:pb-20 lg:pb-[96px] overflow-hidden bg-[linear-gradient(180deg,#fffdfd_0%,#ffffff_55%,#faf1f3_100%)]"
      >
        {/* Giant faint rose watermark echoing the Figma ATIRC backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-[-14px] sm:bottom-[-24px] lg:bottom-[-36px] flex justify-center overflow-hidden"
        >
          <span className="font-sans font-extrabold tracking-[-0.04em] leading-none text-[26vw] sm:text-[24vw] lg:text-[310px] text-[#f3212b]/[0.055] whitespace-nowrap">
            ATIRC
          </span>
        </div>

        <div className="relative z-10 w-full max-w-[1020px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col items-center text-center">
          <p className="font-sans text-[12px] sm:text-[13px] leading-[18px] text-muted-text mb-4 sm:mb-5">
            About / <span className="font-semibold text-charcoal">Who We Are</span>
          </p>

          <h1 className="font-display font-normal text-[32px] sm:text-[48px] lg:text-[60px] leading-[1.12] lg:leading-[1.14] tracking-[-0.025em] text-headline mb-4 sm:mb-5 max-w-[780px]">
            Advancing Technology
            <br />
            Through <span className="italic text-atirc-red">People</span> and{' '}
            <span className="italic text-atirc-red">Ideas.</span>
          </h1>

          <p className="max-w-[560px] font-sans font-normal text-[14px] sm:text-[16px] leading-[22px] sm:leading-[25px] text-charcoal/85 mb-8 sm:mb-11">
            ATIRC brings people, technology and ideas together to develop skills, advance
            research and create solutions that make a difference.
          </p>

          {/* Rounded video showcase card */}
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label="Play ATIRC overview video"
            className="group relative w-full max-w-[820px] aspect-[690/320] rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-[0_20px_54px_rgba(19,3,4,0.16)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-red"
          >
            <img
              src="/assets/about/hero-video.png"
              alt="ATIRC innovators collaborating in a studio control room"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-[56px] h-[38px] sm:w-[68px] sm:h-[46px] rounded-[10px] sm:rounded-[12px] bg-[#f3212b] group-hover:bg-[#d91f26] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-0.5" />
            </span>
          </button>
        </div>
      </section>

      {/* 2. Our Story */}
      <section
        id="our-story"
        className="w-full bg-page py-16 sm:py-20 lg:py-[96px] px-4 sm:px-6 md:px-10"
      >
        <div className="w-full max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="font-display font-normal text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.2] text-charcoal mb-5 sm:mb-6">
              Our Story
            </h2>
            <div className="space-y-4 sm:space-y-5 font-sans font-normal text-[14.5px] sm:text-[15.5px] leading-[24px] sm:leading-[26px] text-charcoal/85">
              <p>
                The{' '}
                <strong className="font-semibold text-charcoal">
                  Advanced Technological Incubation and Research Centre (ATIRC)
                </strong>{' '}
                is focused on advancing technology, research and innovation through
                practical learning, collaboration and the development of ideas.
              </p>
              <p>
                We create opportunities for people to build relevant skills, explore new
                possibilities, develop innovative solutions and apply knowledge to
                real-world challenges.
              </p>
              <p>
                Through learning, incubation, research and consultancy, we work with
                individuals, institutions and organisations to support technological growth
                and contribute to development across Africa.
              </p>
            </div>
          </div>

          {/* 3-photo rounded collage */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="grid grid-cols-[1.46fr_1fr] gap-3 sm:gap-4">
              <div className="aspect-[228/153] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/story-1.png"
                  alt="ATIRC team members smiling together with laptops"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[155/153] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/story-2.png"
                  alt="Colleagues collaborating around a workspace"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div className="aspect-[393/186] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
              <img
                src="/assets/about/story-3.png"
                alt="Researcher inspecting servers with a laptop"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission / Vision / Our Purpose Interactive Band */}
      <section
        id="purpose"
        className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[660px] bg-deep-red-900 text-white overflow-hidden flex items-center py-14 sm:py-20 lg:py-[88px] px-5 sm:px-8 md:px-12 lg:px-16"
      >
        <img
          src="/assets/aistudio/image_7d4880bc.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-[1.03] origin-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(24,6,6,0.18)_0%,rgba(16,2,2,0.08)_55%,rgba(12,1,1,0)_100%)]"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto flex flex-col justify-center">
          {/* Inactive states rotated cyclically above the full-width hairline divider */}
          {(() => {
            const activeIndex = PURPOSE_ITEMS.findIndex((item) => item.key === activePurpose);
            const stacked = [
              PURPOSE_ITEMS[(activeIndex + 1) % PURPOSE_ITEMS.length],
              PURPOSE_ITEMS[(activeIndex + 2) % PURPOSE_ITEMS.length],
            ];
            return (
              <>
                <div className="flex flex-col items-start gap-1 sm:gap-2 mb-5 sm:mb-7">
                  {stacked.map((item, idx) => {
                    const isClosest = idx === stacked.length - 1;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setActivePurpose(item.key)}
                        className={`font-sans font-semibold text-[28px] sm:text-[38px] lg:text-[46px] xl:text-[52px] leading-[1.15] tracking-[-0.015em] transition-opacity cursor-pointer text-left ${
                          isClosest
                            ? 'text-white opacity-55 hover:opacity-85'
                            : 'text-white opacity-25 hover:opacity-70'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <div className="w-full h-px bg-white/55 mb-7 sm:mb-10" />
              </>
            );
          })()}

          {/* Active statement split row */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 sm:gap-8 lg:gap-16 items-start">
            <h2 className="font-sans font-semibold text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[60px] leading-[1.1] tracking-[-0.02em] text-white">
              <button
                type="button"
                onClick={() => {
                  const idx = PURPOSE_ITEMS.findIndex((i) => i.key === activePurpose);
                  setActivePurpose(PURPOSE_ITEMS[(idx + 1) % PURPOSE_ITEMS.length].key);
                }}
                className="text-left cursor-pointer hover:opacity-90 transition-opacity"
              >
                {currentPurpose.label}
              </button>
            </h2>
            <p className="font-sans font-normal text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.6] text-white/95 max-w-[540px] lg:justify-self-end">
              {currentPurpose.copy}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Our Core Values + Masonry Photo Grid */}
      <section
        id="core-values"
        className="w-full bg-white py-16 sm:py-20 lg:py-[104px] px-4 sm:px-6 md:px-10"
      >
        <div className="w-full max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] gap-12 lg:gap-16 items-start">
          {/* Left Timeline */}
          <div>
            <h2 className="font-display font-normal text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] text-charcoal mb-3 sm:mb-4">
              Our core values
            </h2>
            <p className="font-sans font-normal text-[14px] sm:text-[15.5px] leading-[23px] sm:leading-[25px] text-charcoal/80 mb-8 sm:mb-10 max-w-[460px]">
              Our values shape how we work, learn, collaborate and create opportunities.
              They guide our commitment to making technology, knowledge and innovation more
              accessible and meaningful.
            </p>

            <div className="relative">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                const isLast = idx === CORE_VALUES.length - 1;
                return (
                  <div
                    key={val.id}
                    className={`relative flex items-start gap-4 sm:gap-5 ${
                      isLast ? '' : 'pb-7 sm:pb-9'
                    }`}
                  >
                    {/* Vertical dashed connector line */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[22px] sm:left-[24px] top-[48px] bottom-0 border-l border-dashed border-[#d9d9dc]"
                      />
                    )}

                    {/* Icon node matching Figma red circle + tinted-border rounded squares */}
                    <span
                      className={`relative z-10 w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] shrink-0 flex items-center justify-center ${
                        val.active
                          ? 'rounded-full bg-atirc-red text-white shadow-[0_8px_20px_rgba(243,33,43,0.28)]'
                          : `rounded-[10px] bg-white border ${val.borderClass} text-[#18181b] shadow-[0_2px_8px_rgba(16,24,40,0.03)]`
                      }`}
                    >
                      <Icon className="w-[22px] h-[22px]" />
                    </span>

                    <div className="pt-0.5 min-w-0">
                      <p
                        className={`font-sans font-bold text-[10px] sm:text-[11px] leading-[15px] tracking-[0.06em] uppercase mb-1 ${val.labelClass}`}
                      >
                        {val.label}
                      </p>
                      <h3 className="font-sans font-bold text-[17px] sm:text-[19px] leading-[24px] sm:leading-[26px] text-charcoal mb-1.5">
                        {val.heading}
                      </h3>
                      <p className="font-sans font-normal text-[13.5px] sm:text-[14.5px] leading-[21px] sm:leading-[22px] text-muted-text max-w-[380px]">
                        {val.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 2-column Staggered Masonry Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 items-start">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="aspect-[180/238] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-cowork.png"
                  alt="Teams collaborating around laptops"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[180/238] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-pair-laptop.png"
                  alt="Two innovators reviewing work together on a laptop"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[180/170] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-community.png"
                  alt="Smiling ATIRC community member"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 mt-6 sm:mt-10">
              <div className="aspect-[180/165] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-woman-blue.png"
                  alt="Woman smiling during a collaborative session"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="aspect-[195/238] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-review.png"
                  alt="Researchers discussing project results on a laptop"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[190/236] rounded-[12px] sm:rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(19,3,4,0.08)]">
                <img
                  src="/assets/about/val-coder.png"
                  alt="Software engineer working across multiple monitors"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ATIRC Team Carousel */}
      <section
        id="team"
        className="w-full bg-page py-16 sm:py-20 lg:py-[104px] overflow-hidden"
      >
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10">
          {/* Split header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <EyebrowChip surface="white" className="mb-4 sm:mb-5 rounded-[6px]">
                ATIRC TEAM
              </EyebrowChip>
              <h2 className="font-display font-normal text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.15] text-charcoal">
                Meet the people
                <br />
                <span className="text-atirc-red">behind ATIRC</span>
              </h2>
            </div>

            <p className="max-w-[440px] font-sans font-normal text-[14.5px] sm:text-[16px] leading-[23px] sm:leading-[25px] text-charcoal/85">
              Meet the dedicated people driving ATIRC’s vision forward. From our core team
              to our advisory members, each brings valuable experience, expertise and
              guidance to our work.
            </p>
          </div>

          {/* Segmented Advisory / Team toggle */}
          <div
            role="tablist"
            aria-label="Team group"
            className="inline-flex items-center gap-1 p-1.5 rounded-[10px] bg-white border border-border-subtle/60 shadow-[0_6px_20px_rgba(19,3,4,0.05)] mb-10 sm:mb-12"
          >
            {(['advisory', 'team'] as TeamGroup[]).map((group) => {
              const active = teamGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleGroupChange(group)}
                  className={`px-7 sm:px-9 py-2 rounded-[6px] font-display text-[13px] sm:text-[14px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8b1419] text-white font-semibold shadow-sm'
                      : 'text-charcoal/80 hover:bg-page'
                  }`}
                >
                  {group === 'advisory' ? 'Advisory' : 'Team'}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-card Carousel cropped cleanly at edges on desktop matching Figma */}
        <div className="w-full overflow-hidden">
          <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-7 px-4 md:px-0">
            {[
              { member: members[prev2Idx], position: 'farLeft' as const },
              { member: members[prevIdx], position: 'left' as const },
              { member: members[teamIndex], position: 'center' as const },
              { member: members[nextIdx], position: 'right' as const },
              { member: members[next2Idx], position: 'farRight' as const },
            ].map(({ member, position }) => {
              const isCenter = position === 'center';
              const isFar = position === 'farLeft' || position === 'farRight';
              const isLeftSide = position === 'left' || position === 'farLeft';
              const isTeamMode = teamGroup === 'team';

              return (
                <div
                  key={`${teamGroup}-${position}-${member.id}`}
                  className={`flex flex-col items-center shrink-0 ${
                    isCenter
                      ? 'w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px]'
                      : isFar
                        ? 'hidden xl:flex w-[290px] lg:w-[320px]'
                        : 'hidden md:flex w-[290px] lg:w-[320px]'
                  }`}
                >
                  <article
                    onClick={() => {
                      if (isCenter) {
                        if (!isTeamMode) {
                          setSocialOverlayOpen((open) => !open);
                        }
                      } else if (isLeftSide) {
                        handlePrevMember();
                      } else {
                        handleNextMember();
                      }
                    }}
                    className={`group relative w-full rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-[0_14px_38px_rgba(19,3,4,0.1)] transition-all duration-300 cursor-pointer ${
                      isTeamMode && isCenter ? 'bg-[#230101]' : 'bg-white'
                    } ${
                      isCenter
                        ? 'aspect-[288/345]'
                        : isFar
                          ? 'aspect-[266/318] opacity-85 hover:opacity-100'
                          : 'aspect-[266/318] opacity-90 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className={`w-full object-cover object-top transition-all duration-300 ${
                        isTeamMode && isCenter && member.isColor ? 'h-[85%]' : 'h-full'
                      } ${
                        isCenter && member.isColor ? '' : 'grayscale'
                      } ${
                        isCenter && !isTeamMode
                          ? socialOverlayOpen
                            ? 'blur-[10px] scale-[1.06]'
                            : 'group-hover:blur-[10px] group-hover:scale-[1.06] group-focus-within:blur-[10px] group-focus-within:scale-[1.06]'
                          : ''
                      }`}
                    />

                    {/* Advisory mode: floating white name card + hover/tap Social Handles overlay */}
                    {isCenter && !isTeamMode && (
                      <>
                        <div
                          className={`absolute inset-x-3.5 sm:inset-x-4 bottom-3.5 sm:bottom-4 bg-white rounded-[10px] sm:rounded-[12px] px-4 py-3 text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-opacity duration-300 ${
                            socialOverlayOpen
                              ? 'opacity-0 pointer-events-none'
                              : 'opacity-100 group-hover:opacity-0 group-focus-within:opacity-0'
                          }`}
                        >
                          <h3 className="font-display font-bold text-[17px] sm:text-[19px] leading-[24px] text-charcoal">
                            {member.name}
                          </h3>
                          <p className="font-sans font-normal text-[11.5px] sm:text-[12.5px] leading-[17px] text-muted-text mt-0.5">
                            {member.role}
                          </p>
                        </div>

                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center text-white px-6 transition-opacity duration-300 bg-[linear-gradient(180deg,rgba(45,12,12,0.18)_0%,rgba(28,6,6,0.58)_52%,rgba(16,2,2,0.92)_85%,rgba(14,2,2,0.97)_100%)] ${
                            socialOverlayOpen
                              ? 'opacity-100 pointer-events-auto'
                              : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                          }`}
                        >
                          <p className="font-sans font-medium text-[12px] sm:text-[13px] leading-[18px] text-white/90 mb-4 tracking-[0.01em]">
                            Social Handles:
                          </p>
                          <div className="flex items-center justify-center gap-3.5">
                            {SOCIAL_ICONS.map((icon) => (
                              <a
                                key={icon.id}
                                href="#team"
                                aria-label={`${member.name} on ${icon.label}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                }}
                                className="w-[42px] h-[42px] sm:w-[44px] sm:h-[44px] rounded-full border border-white/60 bg-white/5 hover:bg-white text-white hover:text-[#130304] flex items-center justify-center transition-colors"
                              >
                                {icon.render('overlay')}
                              </a>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Team mode: subtle bottom maroon gradient + always-visible circular frosted social icons */}
                    {isCenter && isTeamMode && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-[linear-gradient(180deg,rgba(35,1,1,0)_0%,rgba(68,26,18,0.22)_34%,rgba(42,8,6,0.82)_66%,#230101_84%,#230101_100%)]"
                        />
                        <div className="absolute inset-x-0 bottom-4 sm:bottom-5 flex items-center justify-center gap-3 sm:gap-3.5 z-10">
                          {SOCIAL_ICONS.map((icon) => (
                            <a
                              key={icon.id}
                              href="#team"
                              aria-label={`${member.name} on ${icon.label}`}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/45 bg-white/15 hover:bg-white/28 backdrop-blur-[4px] text-white flex items-center justify-center transition-all hover:scale-105 shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
                            >
                              {icon.render('badge')}
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                  </article>

                  {/* Team mode: member name below every card, role under center card */}
                  {isTeamMode && (
                    <div className="mt-3.5 sm:mt-4 text-center min-h-[48px] px-2">
                      <h3
                        className={`font-display font-bold leading-[24px] transition-colors ${
                          isCenter
                            ? 'text-[17px] sm:text-[19px] text-charcoal'
                            : 'text-[15px] sm:text-[16px] text-charcoal/85'
                        }`}
                      >
                        {member.name}
                      </h3>
                      {isCenter && (
                        <p className="font-sans font-normal text-[12px] sm:text-[13px] leading-[18px] text-muted-text mt-0.5">
                          {member.role}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots + Arrows */}
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {members.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`Show team member ${idx + 1}`}
                onClick={() => {
                  setTeamIndex(idx);
                  setSocialOverlayOpen(false);
                }}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors cursor-pointer ${
                  idx === teamIndex ? 'bg-atirc-red' : 'bg-[#d9c9cc] hover:bg-[#b89fa4]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrevMember}
              aria-label="Previous team member"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-[6px] bg-[#f8e4e6] hover:bg-[#f2d0d4] text-[#8b1419] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={handleNextMember}
              aria-label="Next team member"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-[6px] bg-[#4c0b0e] hover:bg-[#360709] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Careers at ATIRC Banner */}
      <section
        id="careers"
        className="w-full bg-white"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-[43.4%_56.6%]">
          {/* Left pedestal graphic */}
          <div className="relative bg-[#eccdb9] aspect-[1248/1220] lg:aspect-auto lg:min-h-[440px] xl:min-h-[560px] 2xl:min-h-[610px] overflow-hidden">
            <img
              src="/assets/about/careers-pillars.png"
              alt="Stepping pillars representing career growth at ATIRC"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Right Seigaiha red wave CTA panel */}
          <div className="relative overflow-hidden bg-[#a2282c] border-t-[8px] lg:border-t-0 lg:border-l-[10px] xl:border-l-[11px] border-[#390f01] px-6 py-12 sm:px-12 sm:py-16 lg:px-[52px] xl:px-[68px] lg:py-[72px] flex flex-col justify-center items-start text-white">
            <img
              src="/assets/aistudio/image_1dcd9413.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-[1.06]"
            />

            <div className="relative z-10 w-full max-w-[660px]">
              <EyebrowChip
                surface="white"
                className="mb-6 sm:mb-8 rounded-[6px] px-4 sm:px-5 py-2 sm:py-2.5 shadow-[0_6px_18px_rgba(19,3,4,0.14)]"
              >
                CAREERS AT ATIRC
              </EyebrowChip>

              <h2 className="font-display font-bold text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[56px] leading-[1.12] tracking-[-0.015em] text-white mb-4 sm:mb-5">
                Build Your Career.
                <br />
                Make an Impact.
              </h2>

              <p className="font-sans font-normal text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.55] text-white/92 mb-8 sm:mb-10 max-w-[620px]">
                Explore opportunities to grow your skills, contribute your ideas and be
                part of work that drives innovation and development.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('#careers')}
                className="inline-flex items-center justify-center rounded-[8px] bg-[#400b0c] hover:bg-[#2d0708] active:bg-[#1e0405] px-7 sm:px-8 py-3.5 sm:py-4 font-sans font-semibold text-[15px] sm:text-[16px] leading-[22px] text-white shadow-[0_8px_22px_rgba(19,3,4,0.22)] transition-colors cursor-pointer"
              >
                Explore Career Opportunities
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Reused Got Questions? FAQ Section */}
      <FaqSection onContactSupport={() => onNavigate('#footer')} />

      {/* Lightweight Video Preview Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3d3938]/76 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setVideoOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="ATIRC overview video"
            className="relative w-full max-w-[920px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-3 sm:mb-4">
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video preview"
                className="inline-flex items-center gap-2 min-h-[40px] px-1 text-white hover:opacity-80 transition-opacity font-sans font-semibold text-[12px] tracking-[0.08em] uppercase cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#130304] shadow-[0_28px_80px_rgba(0,0,0,0.42)] flex flex-col items-center justify-center text-center px-6">
              <img
                src="/assets/about/hero-video.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
              />
              <div className="relative z-10 max-w-[420px]">
                <span className="inline-flex items-center justify-center w-16 h-12 rounded-[10px] bg-atirc-red text-white mb-4 shadow-[0_8px_24px_rgba(243,33,43,0.4)]">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </span>
                <p className="font-sans text-[14px] leading-[22px] text-white/90">
                  The overview video will play here once the media link is connected.
                </p>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7 text-left">
                <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] leading-snug text-white">
                  ATIRC Overview Video
                </h3>
                <p className="mt-1.5 font-sans text-[13px] sm:text-[14px] text-white/90">
                  Nov 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
