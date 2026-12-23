import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Search,
} from 'lucide-react';
import {
  ALL_RESOURCES,
  RECENT_RESOURCES,
  RESOURCE_CATEGORIES,
  ResourceCategory,
  ResourceItem,
  ResourceTag,
  getCategoryCount,
} from '../data/resources';
import { FaqSection } from './FaqSection';

interface ResourcesPageProps {
  onNavigate: (href: string) => void;
  initialSearchQuery?: string;
}

const ITEMS_PER_PAGE = 9;

const TAG_STYLES: Record<ResourceTag['tone'], string> = {
  crimson: 'bg-[#fef3f2] text-[#b42318]',
  blue: 'bg-[#f0f9ff] text-[#026aa2]',
  sky: 'bg-[#eff8ff] text-[#175cd3]',
  indigo: 'bg-[#eef4ff] text-[#3538cd]',
  amber: 'bg-[#fff6ed] text-[#c4320a]',
};

const XLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const TagBadges: React.FC<{ tags: ResourceTag[]; centered?: boolean }> = ({ tags, centered }) => (
  <div className={`flex flex-wrap items-center gap-2 ${centered ? 'justify-center' : ''}`}>
    {tags.map((tag) => (
      <span
        key={tag.label}
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-sans text-[12px] font-medium leading-[18px] ${TAG_STYLES[tag.tone]}`}
      >
        {tag.label}
      </span>
    ))}
  </div>
);

const getPaginationTokens = (total: number, current: number): Array<number | '...'> => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  if (current <= 3 || current >= total - 2) {
    return [1, 2, 3, '...', total - 2, total - 1, total];
  }
  return [1, '...', current - 1, current, current + 1, '...', total];
};

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  onNavigate,
  initialSearchQuery = '',
}) => {
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>('All');
  const [searchInput, setSearchInput] = useState(initialSearchQuery);
  const [appliedQuery, setAppliedQuery] = useState(initialSearchQuery);
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);

  const filteredResources = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    return ALL_RESOURCES.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.label.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, appliedQuery]);

  const isUnfilteredAll = activeCategory === 'All' && !appliedQuery.trim();
  const baseTotalPages = Math.max(1, Math.ceil(filteredResources.length / ITEMS_PER_PAGE));
  const totalPages = isUnfilteredAll ? Math.max(10, baseTotalPages) : baseTotalPages;
  const safePage = Math.min(currentPage, totalPages);
  const paginationTokens = useMemo(
    () => getPaginationTokens(totalPages, safePage),
    [totalPages, safePage]
  );

  const paginatedResources = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    if (isUnfilteredAll && filteredResources.length >= ITEMS_PER_PAGE) {
      return Array.from(
        { length: ITEMS_PER_PAGE },
        (_, i) => filteredResources[(start + i) % filteredResources.length]
      );
    }
    return filteredResources.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredResources, isUnfilteredAll, safePage]);

  const handleOpenResource = (item: ResourceItem) => {
    setSelectedResource(item);
    setCopiedLink(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedResource(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: ResourceCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
    setCurrentPage(1);
    const el = document.getElementById('all-resources-section');
    if (el && searchInput.trim()) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setAppliedQuery('');
    setActiveCategory('All');
    setCurrentPage(1);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still confirm action visually.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  if (selectedResource) {
    const detailTitle =
      selectedResource.id === 'sustainable-agriculture-paper' ||
      selectedResource.id === 'sustainable-agriculture-case-study'
        ? 'Technology and the Future of Sustainable Agriculture'
        : selectedResource.title;

    return (
      <article className="w-full bg-white -mt-[68px] sm:-mt-[88px] pt-[98px] sm:pt-[124px] pb-16 sm:pb-24">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10 sm:mb-14">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-[13.5px] sm:text-[14px] text-[#667085]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('#home')}
                  className="hover:text-[#101828] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" />
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleBackToList}
                  className="hover:text-[#101828] transition-colors cursor-pointer"
                >
                  Resources
                </button>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" />
              </li>
              <li className="font-medium text-[#101828]" aria-current="page">
                Details
              </li>
            </ol>
          </nav>

          {/* Centered Article Header */}
          <header className="max-w-[820px] mx-auto text-center">
            <p className="font-sans text-[13.5px] sm:text-[14px] font-semibold text-[#b42318]">
              Published {selectedResource.fullDate.replace(/^Monday\s+/i, '')}
            </p>
            <h1 className="mt-3 font-sans font-bold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.14] tracking-[-0.025em] text-[#101828]">
              {detailTitle}
            </h1>
            <p className="mt-4 sm:mt-5 font-sans text-[15.5px] sm:text-[18px] leading-[25px] sm:leading-[28px] text-[#475467] max-w-[680px] mx-auto">
              {selectedResource.subtitle}
            </p>
            <div className="mt-6">
              <TagBadges tags={selectedResource.tags} centered />
            </div>
          </header>

          {/* Large Rounded Hero Image */}
          <div className="mt-10 sm:mt-14 max-w-[1160px] mx-auto rounded-[12px] overflow-hidden bg-[#f2f4f7] aspect-[16/9] max-h-[540px]">
            <img
              src={selectedResource.image}
              alt={detailTitle}
              className={`w-full h-full object-cover ${selectedResource.imageClassName ?? ''}`}
            />
          </div>

          {/* Editorial Body Column */}
          <div className="max-w-[720px] mx-auto mt-12 sm:mt-16 font-sans text-[#475467]">
            <p className="text-[17px] sm:text-[18px] leading-[28px] sm:leading-[30px] text-[#475467] pb-8 border-b border-[#eaecf0]">
              {selectedResource.lead}
            </p>

            <section className="mt-8 sm:mt-10 space-y-5">
              <h2 className="text-[22px] sm:text-[26px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#101828]">
                Introduction
              </h2>
              {selectedResource.introduction.map((para, idx) => (
                <p key={idx} className="text-[15.5px] sm:text-[16.5px] leading-[26px] sm:leading-[28px]">
                  {para}
                </p>
              ))}
            </section>

            {/* First Inline Figure */}
            <figure className="my-10">
              <div className="rounded-[12px] overflow-hidden bg-[#f2f4f7] aspect-[16/10]">
                <img
                  src={selectedResource.firstFigure.src}
                  alt={selectedResource.firstFigure.caption}
                  className={`w-full h-full object-cover ${selectedResource.firstFigure.imageClassName ?? ''}`}
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-[#667085]">
                {selectedResource.firstFigure.caption}
              </figcaption>
            </figure>

            {/* Pull Quote */}
            <blockquote className="my-10 border-l-2 border-[#cf1c25] pl-5 sm:pl-6 py-1">
              <p className="text-[19px] sm:text-[22px] font-medium italic leading-[30px] sm:leading-[34px] text-[#101828]">
                {selectedResource.quote.text}
              </p>
              <footer className="mt-4 text-[14px] font-normal text-[#667085]">
                — {selectedResource.quote.author}
              </footer>
            </blockquote>

            <div className="space-y-5">
              {selectedResource.bodyParagraphs.map((para, idx) => (
                <p key={idx} className="text-[15.5px] sm:text-[16.5px] leading-[26px] sm:leading-[28px]">
                  {para}
                </p>
              ))}
            </div>

            <section className="mt-10 space-y-4">
              <h2 className="text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-[#101828]">
                Software and tools
              </h2>
              {selectedResource.softwareAndTools.map((para, idx) => (
                <p key={idx} className="text-[15.5px] sm:text-[16.5px] leading-[26px] sm:leading-[28px]">
                  {para}
                </p>
              ))}
            </section>

            <section className="mt-10 space-y-4">
              <h2 className="text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-[#101828]">
                Other resources
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[26px] sm:leading-[28px]">
                {selectedResource.otherResourcesIntro}
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-[15.5px] sm:text-[16.5px] leading-[26px]">
                {selectedResource.otherResourcesLinks.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={handleBackToList}
                      className="text-[#475467] hover:text-[#cf1c25] underline underline-offset-4 transition-colors cursor-pointer text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ol>
            </section>

            {/* Second Inline Figure */}
            <figure className="my-10">
              <div className="rounded-[12px] overflow-hidden bg-[#f2f4f7] aspect-[16/10]">
                <img
                  src={selectedResource.secondFigure.src}
                  alt={selectedResource.secondFigure.caption}
                  className={`w-full h-full object-cover ${selectedResource.secondFigure.imageClassName ?? ''}`}
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-[#667085]">
                {selectedResource.secondFigure.caption}
              </figcaption>
            </figure>

            <div className="space-y-5">
              {selectedResource.afterFigureParagraphs.map((para, idx) => (
                <p key={idx} className="text-[15.5px] sm:text-[16.5px] leading-[26px] sm:leading-[28px]">
                  {para}
                </p>
              ))}
            </div>

            {/* Conclusion Card */}
            <section className="mt-10 rounded-[16px] bg-[#f9fafb] border border-[#f2f4f7] p-6 sm:p-8 space-y-4">
              <h2 className="text-[22px] sm:text-[24px] font-semibold text-[#101828]">
                Conclusion
              </h2>
              {selectedResource.conclusion.map((para, idx) => (
                <p key={idx} className="text-[15px] sm:text-[16px] leading-[25px] sm:leading-[26px] text-[#475467]">
                  {para}
                </p>
              ))}
            </section>

            {/* Bottom Author + Share Bar */}
            <div className="mt-12 pt-6 border-t border-[#eaecf0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/about/team-lasisi-full.png"
                  alt="ATIRC Admin"
                  className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                />
                <div className="leading-tight">
                  <p className="font-sans text-[14px] font-semibold text-[#101828]">ADMIN</p>
                  <p className="font-sans text-[13px] text-[#667085]">ATIRC</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 h-10 px-3.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[13.5px] font-semibold text-[#344054] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#079455]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#667085]" aria-hidden="true" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://x.com/intent/tweet?text=${encodeURIComponent(detailTitle)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] text-[#667085] hover:text-[#101828] transition-colors"
                >
                  <XLogoIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/sharer/sharer.php"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Facebook"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] text-[#667085] hover:text-[#101828] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/sharing/share-offsite/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] text-[#667085] hover:text-[#101828] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="w-full bg-white">
      {/* Wave-Pattern Hero Header */}
      <section className="relative w-full overflow-hidden -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[152px] pb-12 sm:pb-16 sm:min-h-[476px] flex flex-col justify-end bg-white border-b border-[#f2f4f7]">
        <img
          src="/assets/aistudio/image_4f4ae0b3.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-100"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-sans font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.15] tracking-[-0.025em] text-[#101828]">
            Resources Center
          </h1>
          <p className="mt-3 sm:mt-4 font-sans text-[15px] sm:text-[17px] leading-[24px] sm:leading-[26px] text-[#475467] max-w-[600px]">
            Explore useful materials, research publications, news and stories from ATIRC. Find
            information that helps you learn, stay informed and discover new opportunities.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[620px]"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#667085]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (e.target.value === '' && appliedQuery !== '') {
                    setAppliedQuery('');
                    setCurrentPage(1);
                  }
                }}
                placeholder="Search Resources"
                aria-label="Search Resources"
                className="w-full h-[46px] sm:h-[48px] pl-10 pr-4 rounded-[8px] border border-[#d0d5dd] bg-white font-sans text-[14.5px] text-[#101828] placeholder:text-[#667085] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
              />
            </div>
            <button
              type="submit"
              className="h-[46px] sm:h-[48px] px-6 rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] active:bg-[#9c151a] text-white font-sans text-[14.5px] font-semibold whitespace-nowrap shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
            >
              Search Resources
            </button>
          </form>
        </div>
      </section>

      {/* Recent Resources */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-12 sm:pb-16">
        <h2 className="font-sans text-[20px] sm:text-[22px] font-semibold text-[#101828] mb-5 sm:mb-6">
          Recent Resources
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RECENT_RESOURCES.map((item) => (
            <article
              key={item.id}
              onClick={() => handleOpenResource(item)}
              className="group relative rounded-[12px] overflow-hidden min-h-[240px] sm:min-h-[268px] flex flex-col justify-between p-5 sm:p-7 cursor-pointer bg-[#1f2937]"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${item.imageClassName ?? ''}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,24,40,0.52)_0%,rgba(16,24,40,0.42)_45%,rgba(16,24,40,0.76)_100%)]"
              />

              <div className="relative z-10 flex items-center justify-between gap-3 text-[12.5px] sm:text-[13px] font-medium text-white/95">
                <span>{item.category === 'Case Studies' ? 'Case Study' : item.category}</span>
                <span className="text-right">{item.fullDate}</span>
              </div>

              <div className="relative z-10 mt-10">
                <h3 className="font-sans font-bold text-[20px] sm:text-[24px] leading-[1.28] text-white max-w-[460px]">
                  {item.title}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenResource(item);
                  }}
                  className="mt-5 inline-flex items-center justify-center h-[40px] px-5 rounded-[8px] bg-white hover:bg-[#f9fafb] text-[#101828] font-sans text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  {item.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All Resources */}
      <section
        id="all-resources-section"
        className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-6 sm:pb-8 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="font-sans text-[20px] sm:text-[22px] font-semibold text-[#101828]">
            All Resources
          </h2>
          {appliedQuery && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-sans text-[13.5px] font-medium text-[#cf1c25] hover:underline cursor-pointer"
            >
              Clear search &ldquo;{appliedQuery}&rdquo;
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Resource categories"
          className="flex items-center gap-6 overflow-x-auto border-b border-[#eaecf0] pb-px no-scrollbar"
        >
          {RESOURCE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const showCount = category === 'Case Studies' || category === 'File';
            const count = showCount ? getCategoryCount(category) : 0;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`relative inline-flex items-center gap-2 pb-3 font-sans text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#cf1c25]'
                    : 'text-[#667085] hover:text-[#101828]'
                }`}
              >
                <span>{category}</span>
                {showCount && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-[4px] text-[12px] font-medium tabular-nums ${
                      isActive
                        ? 'bg-[#fee9ea] text-[#cf1c25]'
                        : 'bg-[#f2f4f7] text-[#344054]'
                    }`}
                  >
                    {count}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#cf1c25] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Resource Card Grid */}
        {paginatedResources.length > 0 ? (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-12">
            {paginatedResources.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col cursor-pointer"
                onClick={() => handleOpenResource(item)}
              >
                <div className="w-full aspect-[16/10] rounded-[8px] overflow-hidden bg-[#f2f4f7] mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${item.imageClassName ?? ''}`}
                  />
                </div>

                <p className="font-sans text-[13px] font-semibold leading-[20px] text-[#b42318]">
                  {item.author} • {item.date}
                </p>

                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="font-sans font-semibold text-[19px] sm:text-[20px] leading-[1.35] text-[#101828] group-hover:text-[#cf1c25] transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#101828] group-hover:text-[#cf1c25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 mb-4 font-sans text-[14px] sm:text-[14.5px] leading-[22px] text-[#475467] line-clamp-2 flex-1">
                  {item.excerpt}
                </p>

                <TagBadges tags={item.tags} />
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-[12px] border border-[#eaecf0] bg-[#f9fafb] p-10 text-center">
            <h3 className="font-sans text-[18px] font-semibold text-[#101828]">
              No matching resources found
            </h3>
            <p className="mt-2 font-sans text-[14.5px] text-[#667085]">
              Try searching with a different keyword or switching categories.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center justify-center h-[42px] px-5 rounded-[8px] bg-[#cf1c25] hover:bg-[#b5171f] text-white font-sans text-[14px] font-semibold cursor-pointer transition-colors"
            >
              Show All Resources
            </button>
          </div>
        )}

        {/* Pagination Bar */}
        {filteredResources.length > 0 && (
          <nav
            aria-label="Resources pagination"
            className="mt-12 sm:mt-14 pt-5 border-t border-[#eaecf0] flex items-center justify-between gap-2 sm:gap-4"
          >
            <button
              type="button"
              aria-label="Previous page"
              disabled={safePage === 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                document.getElementById('all-resources-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center sm:justify-start gap-2 w-9 h-9 sm:w-auto sm:h-auto rounded-[8px] font-sans text-[14px] font-medium text-[#344054] hover:text-[#101828] hover:bg-[#f9fafb] sm:hover:bg-transparent disabled:text-[#667085] disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-1 min-w-0">
              {paginationTokens.map((token, idx) => {
                if (token === '...') {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-6 h-8 sm:w-10 sm:h-10 font-sans text-[13px] sm:text-[14px] font-medium text-[#101828] select-none"
                    >
                      ...
                    </span>
                  );
                }
                const isActive = token === safePage;
                return (
                  <button
                    key={token}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setCurrentPage(token);
                      document
                        .getElementById('all-resources-section')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-[8px] font-sans text-[13px] sm:text-[14px] font-medium tabular-nums transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#fff1f1] text-[#b42318]'
                        : 'text-[#101828] hover:bg-[#f9fafb]'
                    }`}
                  >
                    {token}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next page"
              disabled={safePage === totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                document.getElementById('all-resources-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center sm:justify-end gap-2 w-9 h-9 sm:w-auto sm:h-auto rounded-[8px] font-sans text-[14px] font-medium text-[#344054] hover:text-[#101828] hover:bg-[#f9fafb] sm:hover:bg-transparent disabled:text-[#667085] disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>

      {/* Shared FAQ Section */}
      <div className="w-full bg-[#fcf8f9]">
        <FaqSection chipSurface="tint" onContactSupport={() => onNavigate('#contact')} />
      </div>
    </div>
  );
};
