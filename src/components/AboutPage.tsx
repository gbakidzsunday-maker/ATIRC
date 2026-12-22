import React, { useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Briefcase,
  Lightbulb,
  Play,
  Users,
  X,
} from 'lucide-react';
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
    copy: 'To advance practical technology, research, and innovation across Africa by delivering accessible learning programmes, venture incubation, applied research, and expert consultancy that create lasting real-world impact.',
  },
  {
    key: 'vision',
    label: 'Vision',
    copy: 'To become a leading African centre where people, ideas, and technology converge to build globally competitive solutions, empower the next generation of innovators, and accelerate sustainable development.',
  },
  {
    key: 'purpose',
    label: 'Our Purpose',
    copy: 'We exist to transform Africa’s untapped potential into real-world impact by equipping young people with the skills, opportunities, and support they need to become tech leaders. Through research, mentorship, and incubation, we aim to provide a platform where innovation flourishes, and African youth can contribute to solving global challenges and building sustainable tech solutions.',
  },
];

const CORE_VALUES = [
  {
    id: 'accessibility',
    label: 'ACCESSIBILITY',
    labelClass: 'text-[#e0242c]',
    heading: 'Creating opportunities for everyone.',
    body: 'We make learning, resources and opportunities accessible across Africa.',
    icon: Accessibility,
    active: true,
  },
  {
    id: 'innovation',
    label: 'INNOVATION',
    labelClass: 'text-[#2563eb]',
    heading: 'Encouraging ideas that make a difference.',
    body: 'We use creative thinking and technology to develop practical solutions to real-world challenges.',
    icon: Lightbulb,
    active: false,
  },
  {
    id: 'professionalism',
    label: 'PROFESSIONALISM',
    labelClass: 'text-[#d97706]',
    heading: 'Maintaining high standards in all we do.',
    body: 'We uphold responsibility, excellence and professionalism in all we do.',
    icon: Briefcase,
    active: false,
  },
  {
    id: 'collaboration',
    label: 'COLLABORATION',
    labelClass: 'text-[#15803d]',
    heading: 'Achieving more through shared ideas.',
    body: 'We bring people, institutions and organisations together to exchange knowledge, share perspectives and work towards solutions that create lasting impact.',
    icon: Boxes,
    active: false,
  },
  {
    id: 'empowerment',
    label: 'EMPOWERMENT',
    labelClass: 'text-[#242424]',
    heading: 'Equipping people to reach their potential.',
    body: 'We equip people with the skills and resources to pursue opportunities and make an impact.',
    icon: Users,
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
  ],
  team: [
    {
      id: 'tm-1',
      name: 'Lasisi Quadri',
      role: '(Founder/Director ATIRC)',
      image: '/assets/about/team-lasisi.png',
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
  ],
};

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activePurpose, setActivePurpose] = useState<PurposeKey>('purpose');
  const [teamGroup, setTeamGroup] = useState<TeamGroup>('advisory');
  const [teamIndex, setTeamIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  const currentPurpose =
    PURPOSE_ITEMS.find((item) => item.key === activePurpose) ?? PURPOSE_ITEMS[2];

  const members = TEAM_DATA[teamGroup];
  const count = members.length;
  const prevIdx = (teamIndex - 1 + count) % count;
  const nextIdx = (teamIndex + 1) % count;

  const handleGroupChange = (group: TeamGroup) => {
    setTeamGroup(group);
    setTeamIndex(0);
  };

  const handlePrevMember = () => setTeamIndex((i) => (i - 1 + count) % count);
  const handleNextMember = () => setTeamIndex((i) => (i + 1) % count);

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
        className="relative w-full min-h-[380px] sm:min-h-[430px] lg:min-h-[470px] bg-deep-red-900 text-white overflow-hidden flex items-center py-14 sm:py-16 lg:py-[72px] px-4 sm:px-6 md:px-10"
      >
        <img
          src="/assets/aistudio/image_36ecdd08.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(45,8,8,0.22)_0%,rgba(28,4,4,0.52)_58%,rgba(16,2,2,0.78)_100%)]"
        />

        <div className="relative z-10 w-full max-w-[1220px] mx-auto">
          {/* Selector headings matching Figma stack */}
          <div className="flex flex-wrap lg:flex-col items-baseline lg:items-start gap-x-6 gap-y-1 mb-5 sm:mb-6">
            {PURPOSE_ITEMS.filter((item) => item.key !== activePurpose).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActivePurpose(item.key)}
                className="font-sans font-semibold text-[22px] sm:text-[28px] lg:text-[34px] leading-[1.2] text-white/40 hover:text-white/80 transition-colors cursor-pointer text-left"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="w-full h-px bg-white/45 mb-6 sm:mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 sm:gap-8 lg:gap-14 items-start">
            <h2 className="font-sans font-semibold text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.15] text-white">
              {currentPurpose.label}
            </h2>
            <p className="font-sans font-normal text-[14.5px] sm:text-[16px] leading-[24px] sm:leading-[27px] text-white/95 max-w-[580px]">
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

                    {/* Circular icon node */}
                    <span
                      className={`relative z-10 w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] shrink-0 flex items-center justify-center rounded-full ${
                        val.active
                          ? 'bg-atirc-red text-white shadow-[0_8px_20px_rgba(243,33,43,0.28)]'
                          : 'bg-white border border-[#e5e7eb] text-charcoal rounded-[12px] shadow-[0_2px_8px_rgba(16,24,40,0.04)]'
                      }`}
                    >
                      <Icon className="w-[20px] h-[20px]" strokeWidth={1.75} aria-hidden="true" />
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

        {/* 3-card Carousel cropped nicely at edges on desktop */}
        <div className="w-full overflow-hidden">
          <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-7 px-4 md:px-0">
            {[
              { member: members[prevIdx], position: 'left' as const },
              { member: members[teamIndex], position: 'center' as const },
              { member: members[nextIdx], position: 'right' as const },
            ].map(({ member, position }) => {
              const isCenter = position === 'center';
              return (
                <article
                  key={`${teamGroup}-${position}-${member.id}`}
                  onClick={() => {
                    if (position === 'left') handlePrevMember();
                    if (position === 'right') handleNextMember();
                  }}
                  className={`relative shrink-0 rounded-[18px] sm:rounded-[22px] overflow-hidden bg-white shadow-[0_14px_38px_rgba(19,3,4,0.1)] transition-all duration-300 ${
                    isCenter
                      ? 'w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px] aspect-[288/345]'
                      : 'hidden md:block w-[290px] lg:w-[320px] aspect-[266/318] opacity-90 hover:opacity-100 cursor-pointer'
                  }`}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className={`w-full h-full object-cover object-top ${
                      isCenter && member.isColor ? '' : 'grayscale'
                    }`}
                  />

                  {isCenter && (
                    <div className="absolute inset-x-3.5 sm:inset-x-4 bottom-3.5 sm:bottom-4 bg-white rounded-[10px] sm:rounded-[12px] px-4 py-3 text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                      <h3 className="font-display font-bold text-[17px] sm:text-[19px] leading-[24px] text-charcoal">
                        {member.name}
                      </h3>
                      <p className="font-sans font-normal text-[11.5px] sm:text-[12.5px] leading-[17px] text-muted-text mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Dots + Arrows */}
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 mt-8 sm:mt-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {members.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`Show team member ${idx + 1}`}
                onClick={() => setTeamIndex(idx)}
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
                onClick={() => onNavigate('#footer')}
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#140507]/75 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setVideoOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="ATIRC overview video"
            className="relative w-full max-w-[820px] rounded-[16px] overflow-hidden bg-[#130304] shadow-[0_24px_72px_rgba(0,0,0,0.45)]"
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/9] w-full flex flex-col items-center justify-center text-center px-6">
              <img
                src="/assets/about/hero-video.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div className="relative z-10 max-w-[420px]">
                <span className="inline-flex items-center justify-center w-14 h-10 rounded-[10px] bg-atirc-red text-white mb-4">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </span>
                <h3 className="font-display font-bold text-[22px] sm:text-[26px] text-white mb-2">
                  ATIRC Overview Video
                </h3>
                <p className="font-sans text-[14px] leading-[22px] text-white/85">
                  The overview video will play here once the media link is connected.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
