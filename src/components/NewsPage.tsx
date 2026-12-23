import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { EyebrowChip } from './EyebrowChip';
import {
  ArticleSection,
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  NEWS_HIGHLIGHTS,
  NewsArticle,
  NewsCategory,
  NewsHighlight,
  UPCOMING_EVENTS,
  UpcomingEvent,
} from '../data/news';

const ITEMS_PER_PAGE = 4;

interface NewsPageProps {
  onNavigate?: (href: string) => void;
}

interface DetailItem {
  kind: 'news' | 'event';
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  image: string;
  imageCaption: string;
  sections: ArticleSection[];
  closingQuote?: string;
  event?: UpcomingEvent;
}

const fromHighlight = (h: NewsHighlight): DetailItem => ({
  kind: 'news',
  id: h.id,
  title: h.title,
  subtitle: h.subtitle,
  author: h.author,
  date: h.date,
  image: h.image,
  imageCaption: h.imageCaption,
  sections: h.sections,
  closingQuote: h.closingQuote,
});

const fromArticle = (a: NewsArticle): DetailItem => ({
  kind: 'news',
  id: a.id,
  title: a.title,
  subtitle: a.excerpt,
  author: a.author,
  date: a.date,
  image: a.image,
  imageCaption: `Image: ${a.title}`,
  sections: [
    {
      heading: a.badge === 'Announcement' ? 'Official Announcement' : 'Overview',
      paragraphs: a.body,
    },
    {
      heading: 'Looking Ahead',
      paragraphs: [
        'ATIRC continues to connect students, researchers, entrepreneurs, and institutions to share knowledge, build practical skills, and develop lasting solutions across Africa.',
      ],
    },
  ],
  closingQuote: 'The future of African innovation depends on what we build together.',
});

const fromEvent = (event: UpcomingEvent): DetailItem => ({
  kind: 'event',
  id: event.id,
  title: event.title,
  subtitle: event.description,
  author: 'ATIRC Events',
  date: `${event.dayNumber} ${event.monthYear}`,
  image: event.image,
  imageCaption: `Image: ${event.venue}`,
  sections: [
    {
      heading: 'About This Event',
      paragraphs: [event.description],
    },
    {
      heading: 'What to Expect',
      paragraphs: event.highlights,
    },
  ],
  closingQuote: 'Join our community of builders, researchers, and mentors at ATIRC.',
  event,
});

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigate }) => {
  const [highlightTab, setHighlightTab] = useState<'news' | 'events'>('news');
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('All Updates');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [detailView, setDetailView] = useState<DetailItem | null>(null);
  const [registerEvent, setRegisterEvent] = useState<UpcomingEvent | null>(null);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  const [copiedLink, setCopiedLink] = useState(false);
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const eventsTrackRef = useRef<HTMLDivElement>(null);
  const eventCardRefs = useRef<(HTMLElement | null)[]>([]);

  const activeHighlight = NEWS_HIGHLIGHTS.news;

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === 'All Updates' || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.badge.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));

  const paginatedArticles = useMemo(() => {
    const safePage = Math.min(currentPage, totalPages);
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArticles, currentPage, totalPages]);

  const openDetail = (item: DetailItem) => {
    setCopiedLink(false);
    setDetailView(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = (tab?: 'news' | 'events') => {
    setDetailView(null);
    if (tab) setHighlightTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: NewsCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (!registerEvent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRegisterEvent(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [registerEvent]);

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#news`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const openRegisterModal = (event: UpcomingEvent) => {
    setRegError('');
    setRegSuccess(false);
    setRegisterEvent(event);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setRegError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(regEmail.trim())) {
      setRegError('Please enter a valid email address.');
      return;
    }
    setRegError('');
    setRegSuccess(true);
  };

  const focusEventCard = (index: number) => {
    const track = eventsTrackRef.current;
    const card = eventCardRefs.current[index];
    if (!track || !card) return;
    setActiveEventIndex(index);
    track.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
  };

  // Shared Event Registration Modal JSX
  const registerModal = registerEvent && (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[6px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setRegisterEvent(null);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-register-title"
        className="relative w-full max-w-[480px] rounded-[16px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(19,3,4,0.28)]"
      >
        <button
          type="button"
          onClick={() => setRegisterEvent(null)}
          aria-label="Close registration modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#f2f4f7] text-[#667085] hover:text-[#101828] flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {regSuccess ? (
          <div className="py-4 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#e9fcf1] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-7 h-7 text-[#0b8a3e]" aria-hidden="true" />
            </div>
            <h2
              id="event-register-title"
              className="font-sans font-bold text-[22px] text-[#101828] mb-2"
            >
              Seat Reserved!
            </h2>
            <p className="font-sans text-[14.5px] leading-[22px] text-[#667085] mb-6 max-w-[360px]">
              Thanks, <span className="font-medium text-[#101828]">{regName.trim()}</span>.
              We&apos;ve noted your registration for{' '}
              <span className="font-medium text-[#101828]">{registerEvent.title}</span>.
            </p>
            <button
              type="button"
              onClick={() => setRegisterEvent(null)}
              className="w-full h-[46px] rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] text-white font-sans font-semibold text-[15px] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="font-sans font-semibold text-[12px] uppercase tracking-[0.06em] text-[#cf1c25] mb-1.5">
              Event Registration
            </p>
            <h2
              id="event-register-title"
              className="font-sans font-bold text-[21px] leading-[28px] text-[#101828] pr-6 mb-1.5"
            >
              {registerEvent.title}
            </h2>
            <p className="font-sans text-[13px] text-[#667085] mb-6">
              {registerEvent.dayName}, {registerEvent.dayNumber} {registerEvent.monthYear} •{' '}
              {registerEvent.venue}
            </p>

            <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="event-reg-name"
                  className="block font-sans font-medium text-[13.5px] text-[#344054] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="event-reg-name"
                  type="text"
                  value={regName}
                  onChange={(e) => {
                    setRegName(e.target.value);
                    if (regError) setRegError('');
                  }}
                  placeholder="Enter your full name"
                  className="w-full h-[44px] px-3.5 rounded-[8px] border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea]"
                />
              </div>
              <div>
                <label
                  htmlFor="event-reg-email"
                  className="block font-sans font-medium text-[13.5px] text-[#344054] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="event-reg-email"
                  type="email"
                  value={regEmail}
                  onChange={(e) => {
                    setRegEmail(e.target.value);
                    if (regError) setRegError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full h-[44px] px-3.5 rounded-[8px] border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea]"
                />
              </div>
              <div>
                <label
                  htmlFor="event-reg-phone"
                  className="block font-sans font-medium text-[13.5px] text-[#344054] mb-1.5"
                >
                  Phone Number (optional)
                </label>
                <input
                  id="event-reg-phone"
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+234 000 000 0000"
                  className="w-full h-[44px] px-3.5 rounded-[8px] border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea]"
                />
              </div>

              {regError && (
                <p role="alert" className="font-sans text-[12.5px] text-[#d92d20]">
                  {regError}
                </p>
              )}

              <button
                type="submit"
                className="mt-1 w-full h-[46px] rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] text-white font-sans font-semibold text-[15px] transition-colors cursor-pointer"
              >
                Confirm Registration
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );

  // FULL-PAGE EDITORIAL NEWS / EVENT DETAILS VIEW (matches uploaded screenshot!)
  if (detailView) {
    const isEvent = detailView.kind === 'event' && Boolean(detailView.event);

    return (
      <div className="w-full bg-white">
        {/* Top Breadcrumb below floating navbar */}
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-10 pb-8 sm:pb-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13.5px]">
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('#home') : closeDetail('news'))}
              className="text-[#98a2b3] hover:text-[#101828] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#d0d5dd]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => closeDetail(isEvent ? 'events' : 'news')}
              className="text-[#98a2b3] hover:text-[#101828] transition-colors cursor-pointer"
            >
              {isEvent ? 'Events' : 'News'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#d0d5dd]" aria-hidden="true" />
            <span className="font-medium text-[#101828]">
              {isEvent ? 'Event Details' : 'News Details'}
            </span>
          </nav>
        </div>

        {/* Centered Narrow Editorial Column */}
        <article className="w-full max-w-[780px] mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
          <h1 className="font-sans font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.18] tracking-[-0.02em] text-[#101828]">
            {detailView.title}
          </h1>

          <p className="mt-3.5 sm:mt-4 font-sans italic text-[15px] sm:text-[16.5px] leading-[24px] sm:leading-[26px] text-[#344054]">
            {detailView.subtitle}
          </p>

          {/* Meta & Share Row */}
          <div className="mt-6 sm:mt-7 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 font-sans text-[13.5px] text-[#344054]">
              <span className="font-medium text-[#101828]">{detailView.author}</span>
              <span className="text-[#667085]">{detailView.date}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-medium text-[#475467] hover:text-[#cf1c25] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16a34a]" aria-hidden="true" />
                  <span className="text-[#16a34a]">Link copied</span>
                </>
              ) : (
                <>
                  <span>Share</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {/* Rounded Hero Image */}
          <figure className="w-full">
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-[14px] overflow-hidden bg-[#1a0909]">
              <img
                src={detailView.image}
                alt={detailView.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-center font-sans text-[12.5px] text-[#667085] underline underline-offset-4 decoration-[#d0d5dd]">
              {detailView.imageCaption}
            </figcaption>
          </figure>

          {/* Event Quick Metadata Strip (only when viewing an Event) */}
          {isEvent && detailView.event && (
            <div className="mt-8 p-4 sm:p-5 rounded-[12px] bg-[#fafafa] border border-[#eaecf0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#344054]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#cf1c25] shrink-0" aria-hidden="true" />
                  <span>
                    {detailView.event.dayName}, {detailView.event.dayNumber}{' '}
                    {detailView.event.monthYear}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#cf1c25] shrink-0" aria-hidden="true" />
                  <span>{detailView.event.time}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#cf1c25] shrink-0" aria-hidden="true" />
                  <span>{detailView.event.venue}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => openRegisterModal(detailView.event!)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] text-white font-sans font-semibold text-[13.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Register Now
              </button>
            </div>
          )}

          {/* Editorial Sections */}
          <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-9">
            {detailView.sections.map((section, idx) => (
              <section key={section.heading}>
                <h2
                  className={
                    idx === 3
                      ? 'font-sans font-normal text-[21px] sm:text-[23px] leading-[1.3] text-[#101828] mb-3'
                      : idx === 4
                        ? 'font-sans font-bold text-[17px] sm:text-[18.5px] leading-[1.35] text-[#101828] mb-3'
                        : 'font-sans font-bold text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.01em] text-[#101828] mb-3.5'
                  }
                >
                  {section.heading}
                </h2>
                <div className="space-y-4 font-sans text-[15px] leading-[25px] text-[#344054]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            {detailView.closingQuote && (
              <p className="pt-2 font-sans font-bold italic text-[17px] sm:text-[19px] leading-[28px] text-[#101828]">
                {detailView.closingQuote}
              </p>
            )}
          </div>
        </article>

        {registerModal}
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      {/* Hero Banner with Wave Pattern behind Floating Navbar */}
      <section className="relative w-full -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[156px] lg:pt-[172px] pb-16 sm:pb-24 bg-[#fefafa] overflow-hidden border-b border-[#f5eaea]">
        <img
          src="/assets/aistudio/image_4f4ae0b3.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-95"
        />

        <div className="relative z-10 w-full max-w-[780px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          <EyebrowChip
            surface="white"
            className="mb-5 sm:mb-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
          >
            LATEST NEWS &amp; EVENTS
          </EyebrowChip>
          <h1 className="font-display font-normal text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.18] tracking-[-0.02em] text-[#101828] mb-3.5 sm:mb-4">
            What&apos;s Happening at{' '}
            <strong className="font-bold text-[#cf1c25]">ATIRC</strong>?
          </h1>
          <p className="max-w-[560px] font-sans font-normal text-[15px] sm:text-[17px] leading-[24px] sm:leading-[26px] text-[#475467]">
            Stay up to date with our latest activities, announcements, events and stories
            from across the centre.
          </p>
        </div>
      </section>

      {/* News Highlight / Upcoming Events Section */}
      <section className="w-full pt-14 sm:pt-16 lg:pt-20 pb-10 sm:pb-14 overflow-x-clip">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-7">
            <h2 className="font-display font-normal text-[28px] sm:text-[34px] leading-[1.2] tracking-[-0.015em] text-[#101828]">
              {highlightTab === 'events' ? 'Upcoming Events' : 'News Highlight'}
            </h2>

            {/* News / Events segmented toggle */}
            <div
              role="tablist"
              aria-label="Highlight type"
              className="inline-flex items-center p-1 rounded-[8px] bg-[#fff1f1] border border-[#fce2e2]"
            >
                {(['news', 'events'] as const).map((tab) => {
                  const active = highlightTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHighlightTab(tab)}
                      className={`px-5 sm:px-7 py-2 rounded-[6px] font-sans text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#f3212b] text-white shadow-[0_2px_8px_rgba(243,33,43,0.28)]'
                          : 'text-[#475467] hover:text-[#101828]'
                      }`}
                    >
                      {tab === 'news' ? 'News' : 'Events'}
                    </button>
                  );
                })}
              </div>
          </div>
        </div>

        {/* NEWS: Single full-width Featured Banner Card */}
        {highlightTab === 'news' ? (
          <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10">
            <article className="relative w-full min-h-[370px] sm:min-h-[430px] lg:min-h-[470px] rounded-[16px] overflow-hidden bg-[#1a0909] flex flex-col justify-between p-6 sm:p-10 lg:p-12 shadow-[0_18px_46px_rgba(19,3,4,0.12)]">
              <img
                src={activeHighlight.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(95deg, rgba(20,6,6,0.90) 0%, rgba(20,6,6,0.68) 48%, rgba(20,6,6,0.24) 100%), linear-gradient(180deg, rgba(20,6,6,0.32) 0%, rgba(20,6,6,0.18) 50%, rgba(20,6,6,0.72) 100%)',
                }}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <p className="font-sans font-semibold text-[11.5px] sm:text-[12.5px] leading-[18px] tracking-[0.06em] uppercase text-white/95">
                  {activeHighlight.eyebrow} <span className="mx-1.5 opacity-80">•</span>{' '}
                  {activeHighlight.date}
                </p>
                <span className="inline-flex items-center px-3 py-1 rounded-[6px] bg-white text-[#344054] font-sans font-medium text-[12px] leading-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
                  {activeHighlight.badge}
                </span>
              </div>

              <div className="relative z-10 max-w-[540px] pt-16 sm:pt-20">
                <h3 className="font-sans font-bold text-[25px] sm:text-[34px] lg:text-[38px] leading-[1.16] tracking-[-0.02em] text-white mb-3.5">
                  {activeHighlight.title}
                </h3>
                <p className="font-sans font-normal text-[14px] sm:text-[15.5px] leading-[1.55] text-white/85 mb-6 sm:mb-7">
                  {activeHighlight.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => openDetail(fromHighlight(activeHighlight))}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] active:bg-[#a9161e] text-white font-sans font-semibold text-[14.5px] leading-[20px] shadow-[0_6px_18px_rgba(243,33,43,0.32)] transition-colors cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        ) : (
          /* EVENTS: Horizontal peek carousel */
          <div className="w-full max-w-[1440px] mx-auto pl-4 sm:pl-6 md:pl-10 lg:pl-[max(2.5rem,calc((100%-1220px)/2+2.5rem))]">
            <div
              ref={eventsTrackRef}
              className="relative flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pr-4 sm:pr-8 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {UPCOMING_EVENTS.map((event, idx) => (
                <article
                  key={event.id}
                  ref={(el) => {
                    eventCardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    if (activeEventIndex !== idx) {
                      focusEventCard(idx);
                    }
                  }}
                  onFocusCapture={() => {
                    if (activeEventIndex !== idx) {
                      focusEventCard(idx);
                    }
                  }}
                  className={`relative shrink-0 snap-start w-[88vw] sm:w-[82vw] md:w-[78vw] lg:w-[860px] xl:w-[960px] min-h-[370px] sm:min-h-[420px] lg:min-h-[455px] rounded-[16px] overflow-hidden bg-[#1a0909] flex flex-col justify-between p-6 sm:p-9 lg:p-11 shadow-[0_18px_46px_rgba(19,3,4,0.12)] transition-transform duration-300 ${
                    activeEventIndex === idx ? 'opacity-100' : 'opacity-90 hover:opacity-100 cursor-pointer'
                  }`}
                >
                  <img
                    src={event.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(95deg, rgba(20,6,6,0.90) 0%, rgba(20,6,6,0.62) 52%, rgba(20,6,6,0.22) 100%), linear-gradient(180deg, rgba(20,6,6,0.26) 0%, rgba(20,6,6,0.16) 45%, rgba(20,6,6,0.78) 100%)',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-[6px] bg-[#6e1a1c]/90 backdrop-blur-sm border border-white/15 font-sans font-medium text-[12px] leading-[16px] text-white">
                      {event.tag}
                    </span>
                  </div>

                  <div className="relative z-10 pt-14 sm:pt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="max-w-[540px]">
                      <h3 className="font-sans font-bold text-[24px] sm:text-[32px] lg:text-[38px] leading-[1.16] tracking-[-0.02em] text-white mb-3.5">
                        {event.title}
                      </h3>
                      <p className="inline-flex items-center gap-2 font-sans text-[13.5px] sm:text-[14.5px] text-white/90 mb-6 sm:mb-7">
                        <MapPin className="w-4 h-4 shrink-0 text-white/85" aria-hidden="true" />
                        <span>Venue: {event.venue}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openDetail(fromEvent(event))}
                          className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] active:bg-[#a9161e] text-white font-sans font-semibold text-[14px] sm:text-[14.5px] leading-[20px] shadow-[0_6px_18px_rgba(243,33,43,0.32)] transition-colors cursor-pointer"
                        >
                          View Event Details
                        </button>
                        <button
                          type="button"
                          onClick={() => openRegisterModal(event)}
                          className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-white hover:bg-[#f9fafb] active:bg-[#eaecf0] text-[#101828] font-sans font-semibold text-[14px] sm:text-[14.5px] leading-[20px] transition-colors cursor-pointer"
                        >
                          Register
                        </button>
                      </div>
                    </div>

                    <div className="self-start sm:self-end shrink-0 rounded-[12px] bg-white/20 backdrop-blur-md border border-white/25 px-5 py-3.5 sm:px-6 sm:py-4 min-w-[110px] sm:min-w-[126px] text-center text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)]">
                      <p className="font-sans text-[12.5px] sm:text-[13.5px] font-normal text-white/90">
                        {event.dayName}
                      </p>
                      <p className="font-sans text-[38px] sm:text-[46px] leading-[1.08] font-bold tracking-[-0.02em] my-0.5 tabular-nums">
                        {event.dayNumber}
                      </p>
                      <p className="font-sans text-[12.5px] sm:text-[13.5px] font-normal text-white/90 whitespace-nowrap">
                        {event.monthYear}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Latest News & Updates Grid */}
      <section className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-10 sm:pt-14 pb-20 sm:pb-28">
        <div>
          <h2 className="font-sans font-bold text-[26px] sm:text-[32px] leading-[1.2] tracking-[-0.015em] text-[#101828] mb-2">
            Latest News &amp; Updates
          </h2>
          <p className="font-sans font-normal text-[14.5px] sm:text-[15.5px] leading-[23px] text-[#667085]">
            Explore the latest happenings, announcements and developments from across ATIRC.
          </p>
        </div>

        {/* Filter Pills + Search Bar Row */}
        <div className="mt-6 sm:mt-7 mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter news categories"
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {NEWS_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 sm:px-5 py-2 rounded-[6px] font-sans text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f3212b] text-white border border-[#f3212b] shadow-[0_2px_8px_rgba(243,33,43,0.22)]'
                      : 'bg-white text-[#344054] border border-[#e4e7ec] hover:border-[#cf1c25]/50 hover:text-[#cf1c25]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[320px] xl:w-[340px] shrink-0">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search for anything....."
              aria-label="Search news and updates"
              className="w-full h-[40px] pl-4 pr-10 rounded-[6px] bg-white border border-[#e4e7ec] font-sans text-[13.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
            />
            <Search
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-[#344054]"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 2-Column Horizontal Cards Grid or Empty State */}
        {paginatedArticles.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {paginatedArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => openDetail(fromArticle(article))}
                className="group text-left bg-white rounded-[12px] border border-[#eaecf0] overflow-hidden flex flex-col sm:flex-row min-h-[208px] hover:shadow-[0_14px_34px_rgba(19,3,4,0.08)] transition-shadow duration-200 cursor-pointer"
              >
                <div className="w-full sm:w-[205px] md:w-[230px] lg:w-[195px] xl:w-[225px] h-[190px] sm:h-auto shrink-0 overflow-hidden bg-[#f2f4f7]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between min-w-0">
                  <div>
                    <p className="font-sans font-semibold text-[12.5px] leading-[18px] text-[#cf1c25] mb-1.5">
                      {article.meta}
                    </p>
                    <h3 className="font-sans font-semibold text-[16.5px] sm:text-[17.5px] leading-[24px] text-[#101828] line-clamp-2 group-hover:text-[#cf1c25] transition-colors mb-1.5">
                      {article.title}
                    </h3>
                    <p className="font-sans font-normal text-[13.5px] leading-[20px] text-[#667085] line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] font-sans font-medium text-[12px] leading-[18px] text-[#475467]">
                      {article.badge}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-[14px] border border-[#eaecf0] bg-[#fafafa] px-6 py-14 text-center">
            <p className="font-sans font-semibold text-[16px] text-[#101828] mb-1.5">
              No updates match &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <p className="font-sans text-[14px] text-[#667085] mb-5">
              Try a different keyword or reset the category filter to browse all updates.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Updates');
                setCurrentPage(1);
              }}
              className="inline-flex items-center px-5 py-2.5 rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] text-white font-sans font-semibold text-[13.5px] transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <nav
            aria-label="News pagination"
            className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center sm:justify-end gap-1.5 sm:gap-2"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="w-9 h-9 rounded-[6px] inline-flex items-center justify-center text-[#344054] hover:bg-[#f2f4f7] disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const page = idx + 1;
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`w-9 h-9 rounded-[6px] font-sans text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#f3212b] text-white shadow-[0_2px_8px_rgba(243,33,43,0.25)]'
                      : 'text-[#344054] hover:bg-[#f2f4f7]'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="w-9 h-9 rounded-[6px] inline-flex items-center justify-center text-[#344054] hover:bg-[#f2f4f7] disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>

      {registerModal}
    </div>
  );
};
