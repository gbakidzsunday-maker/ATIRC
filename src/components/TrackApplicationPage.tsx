import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ListFilter,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  APPLICATION_STATUS_OPTIONS,
  APPLICATION_TYPE_OPTIONS,
  ApplicationStatus,
  ApplicationType,
  INITIAL_APPLICATIONS,
  TrackedApplication,
} from '../data/applications';

interface TrackApplicationPageProps {
  onNavigate: (href: string) => void;
}

const ITEMS_PER_PAGE = 6;

const EmptyDocumentsIcon: React.FC = () => (
  <svg
    viewBox="0 0 120 110"
    className="w-[108px] h-[98px] mx-auto text-[#98a2b3]"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M33 27L22 30C15 32 11 39 13 46L26 91C28 98 35 102 42 100L72 91"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <rect
      x="38"
      y="10"
      width="56"
      height="74"
      rx="16"
      transform="rotate(9 38 10)"
      fill="#ffffff"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    <line
      x1="54"
      y1="38"
      x2="74"
      y2="41"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line
      x1="51"
      y1="52"
      x2="63"
      y2="54"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const STATUS_BADGE_STYLES: Record<ApplicationStatus, string> = {
  'Under Review': 'bg-[#fff7ed] text-[#d97706] border border-[#fde6c4]',
  Reviewed: 'bg-[#ecfdf3] text-[#15803d] border border-[#bbf7d0]',
};

export const TrackApplicationPage: React.FC<TrackApplicationPageProps> = ({
  onNavigate,
}) => {
  const [applications] = useState<TrackedApplication[]>(INITIAL_APPLICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | null>(null);
  const [selectedType, setSelectedType] = useState<ApplicationType | null>(null);
  const [openMenu, setOpenMenu] = useState<'status' | 'type' | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedApplication, setSelectedApplication] = useState<TrackedApplication | null>(
    null
  );

  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSelectedApplication(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const kpiStats = useMemo(() => {
    const total = applications.length;
    const underReview = applications.filter((a) => a.status === 'Under Review').length;
    const decisionReceived = applications.filter((a) => a.status === 'Reviewed').length;
    return { total, underReview, decisionReceived };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      if (selectedStatus && app.status !== selectedStatus) return false;
      if (selectedType && app.type !== selectedType) return false;
      if (!q) return true;
      return (
        app.title.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        app.type.toLowerCase().includes(q) ||
        app.status.toLowerCase().includes(q) ||
        app.dateSubmitted.toLowerCase().includes(q)
      );
    });
  }, [applications, searchQuery, selectedStatus, selectedType]);

  const isUnfilteredAll = !searchQuery.trim() && !selectedStatus && !selectedType;
  const baseTotalPages = Math.max(1, Math.ceil(filteredApplications.length / ITEMS_PER_PAGE));
  const totalPages = isUnfilteredAll ? Math.max(5, baseTotalPages) : baseTotalPages;
  const safePage = Math.min(currentPage, totalPages);

  const paginatedApplications = useMemo(() => {
    if (isUnfilteredAll && filteredApplications.length >= ITEMS_PER_PAGE) {
      const offset = ((safePage - 1) * 2) % filteredApplications.length;
      return Array.from(
        { length: ITEMS_PER_PAGE },
        (_, i) => filteredApplications[(offset + i) % filteredApplications.length]
      );
    }
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredApplications.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredApplications, isUnfilteredAll, safePage]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || selectedStatus || selectedType
  );

  const handleToggleStatus = (status: ApplicationStatus) => {
    setSelectedStatus((prev) => (prev === status ? null : status));
    setCurrentPage(1);
    setOpenMenu(null);
  };

  const handleToggleType = (type: ApplicationType) => {
    setSelectedType((prev) => (prev === type ? null : type));
    setCurrentPage(1);
    setOpenMenu(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedStatus(null);
    setSelectedType(null);
    setCurrentPage(1);
    setOpenMenu(null);
  };

  return (
    <div className="w-full bg-white">
      {/* Wave-Pattern Hero Header + Overlapping KPI Cards */}
      <section className="relative w-full -mt-[68px] sm:-mt-[88px] pt-[104px] sm:pt-[134px] pb-4 bg-white">
        {/* Background wave artwork terminating cleanly near the bottom of the KPI strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-0 h-[calc(100%-36px)] sm:h-[calc(100%-46px)] overflow-hidden bg-white"
        >
          <img
            src="/assets/aistudio/image_4f4ae0b3.png"
            alt=""
            className="w-full h-full object-cover object-center opacity-100"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-sans text-[13.5px] sm:text-[14px] text-[#667085]"
          >
            <button
              type="button"
              onClick={() => onNavigate('#home')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" aria-hidden="true" />
            <span className="font-medium text-[#101828]">Track application</span>
          </nav>

          {/* Page Heading */}
          <div className="mt-7 sm:mt-9 max-w-[700px]">
            <h1 className="font-display font-bold text-[34px] sm:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#101828]">
              My Applications
            </h1>
            <p className="mt-2.5 font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#344054]">
              View and track your applications across ATIRC programmes.
            </p>
          </div>

          {/* 3 KPI Summary Cards */}
          <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={selectedStatus === null}
              onClick={() => {
                setSelectedStatus(null);
                setSelectedType(null);
                setSearchQuery('');
                setCurrentPage(1);
                setOpenMenu(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStatus(null);
                  setSelectedType(null);
                  setSearchQuery('');
                  setCurrentPage(1);
                  setOpenMenu(null);
                }
              }}
              className={`rounded-[12px] border px-5 sm:px-6 py-5 sm:py-6 flex items-center gap-4 cursor-pointer transition-[border-color,box-shadow,background-color] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f31f27]/40 ${
                selectedStatus === null
                  ? 'border-[#f31f27] bg-[#fff9f9] ring-2 ring-[#fecaca]/70 shadow-[0_6px_18px_rgba(243,31,39,0.10)]'
                  : 'border-[#eaecf0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] hover:border-[#f31f27]/60 hover:shadow-[0_4px_14px_rgba(16,24,40,0.06)]'
              }`}
            >
              <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-[10px] bg-[#f31f27] text-white flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-sans font-normal text-[28px] sm:text-[32px] leading-[1.1] text-[#101828] tabular-nums">
                  {kpiStats.total}
                </p>
                <p className="mt-1 font-sans text-[13.5px] sm:text-[14px] text-[#475467]">
                  Total Application
                </p>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              aria-pressed={selectedStatus === 'Under Review'}
              onClick={() => {
                setSelectedStatus((prev) =>
                  prev === 'Under Review' ? null : 'Under Review'
                );
                setSelectedType(null);
                setSearchQuery('');
                setCurrentPage(1);
                setOpenMenu(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStatus((prev) =>
                    prev === 'Under Review' ? null : 'Under Review'
                  );
                  setSelectedType(null);
                  setSearchQuery('');
                  setCurrentPage(1);
                  setOpenMenu(null);
                }
              }}
              className={`rounded-[12px] border px-5 sm:px-6 py-5 sm:py-6 flex items-center gap-4 cursor-pointer transition-[border-color,box-shadow,background-color] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]/40 ${
                selectedStatus === 'Under Review'
                  ? 'border-[#f59e0b] bg-[#fffcf7] ring-2 ring-[#fde2b8]/70 shadow-[0_6px_18px_rgba(245,158,11,0.12)]'
                  : 'border-[#eaecf0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] hover:border-[#f59e0b]/60 hover:shadow-[0_4px_14px_rgba(16,24,40,0.06)]'
              }`}
            >
              <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-[10px] bg-[#fff7ed] border border-[#fde2b8] text-[#f59e0b] flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-sans font-normal text-[28px] sm:text-[32px] leading-[1.1] text-[#101828] tabular-nums">
                  {kpiStats.underReview}
                </p>
                <p className="mt-1 font-sans text-[13.5px] sm:text-[14px] text-[#475467]">
                  Under Review
                </p>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              aria-pressed={selectedStatus === 'Reviewed'}
              onClick={() => {
                setSelectedStatus((prev) => (prev === 'Reviewed' ? null : 'Reviewed'));
                setSelectedType(null);
                setSearchQuery('');
                setCurrentPage(1);
                setOpenMenu(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStatus((prev) => (prev === 'Reviewed' ? null : 'Reviewed'));
                  setSelectedType(null);
                  setSearchQuery('');
                  setCurrentPage(1);
                  setOpenMenu(null);
                }
              }}
              className={`rounded-[12px] border px-5 sm:px-6 py-5 sm:py-6 flex items-center gap-4 cursor-pointer transition-[border-color,box-shadow,background-color] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a]/40 ${
                selectedStatus === 'Reviewed'
                  ? 'border-[#16a34a] bg-[#f7fef9] ring-2 ring-[#bbf7d0]/80 shadow-[0_6px_18px_rgba(22,163,74,0.12)]'
                  : 'border-[#eaecf0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] hover:border-[#16a34a]/60 hover:shadow-[0_4px_14px_rgba(16,24,40,0.06)]'
              }`}
            >
              <div className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-[10px] bg-[#ecfdf3] border border-[#bbf7d0] text-[#16a34a] flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-sans font-normal text-[28px] sm:text-[32px] leading-[1.1] text-[#101828] tabular-nums">
                  {kpiStats.decisionReceived}
                </p>
                <p className="mt-1 font-sans text-[13.5px] sm:text-[14px] text-[#475467]">
                  Decision Received
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Applications Listing */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-16 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-normal text-[23px] sm:text-[26px] leading-[1.25] tracking-[-0.01em] text-[#101828]">
            All Applications
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-sans text-[13.5px] font-medium text-[#cf1c25] hover:text-[#801719] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Search + Filter Controls */}
        <div
          ref={controlsRef}
          className="mt-6 sm:mt-8 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4"
        >
          <div className="relative flex-1 max-w-[680px]">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search for application..."
              aria-label="Search for application"
              className="w-full h-[48px] rounded-[8px] border border-[#d0d5dd] bg-white pl-4 pr-11 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-colors"
            />
            <Search
              className="pointer-events-none w-[19px] h-[19px] text-[#101828] absolute right-4 top-1/2 -translate-y-1/2"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-3 w-full md:w-auto shrink-0">
            {/* Status Filter Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'status'}
                aria-haspopup="listbox"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'status' ? null : 'status'))
                }
                className={`w-full md:w-auto inline-flex items-center justify-center gap-2 h-[48px] px-3 sm:px-5 rounded-[8px] border font-sans text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                  selectedStatus || openMenu === 'status'
                    ? 'border-[#f31f27]/50 bg-[#fff5f5] text-[#801719]'
                    : 'border-[#d0d5dd] bg-white text-[#101828] hover:bg-[#f9fafb]'
                }`}
              >
                <ListFilter className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span className="truncate">{selectedStatus ?? 'Status'}</span>
              </button>

              {openMenu === 'status' && (
                <div
                  role="listbox"
                  aria-label="Filter by status"
                  className="absolute left-0 md:left-auto md:right-0 top-[calc(100%+8px)] w-[184px] max-w-[calc(100vw-32px)] rounded-[10px] border border-[#eaecf0] bg-white shadow-[0_14px_34px_rgba(16,24,40,0.12)] overflow-hidden divide-y divide-[#f2f4f7] z-30"
                >
                  {APPLICATION_STATUS_OPTIONS.map((status) => {
                    const active = selectedStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => handleToggleStatus(status)}
                        className={`w-full px-4 py-3 text-left font-sans text-[14px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#fff5f5] text-[#801719] font-semibold'
                            : 'text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] font-medium'
                        }`}
                      >
                        <span>{status}</span>
                        {active && <Check className="w-4 h-4 text-[#f31f27]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Type Filter Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'type'}
                aria-haspopup="listbox"
                onClick={() => setOpenMenu((prev) => (prev === 'type' ? null : 'type'))}
                className={`w-full md:w-auto inline-flex items-center justify-center gap-2 h-[48px] px-3 sm:px-5 rounded-[8px] border font-sans text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                  selectedType || openMenu === 'type'
                    ? 'border-[#f31f27]/50 bg-[#fff5f5] text-[#801719]'
                    : 'border-[#d0d5dd] bg-white text-[#101828] hover:bg-[#f9fafb]'
                }`}
              >
                <ListFilter className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span className="truncate">{selectedType ?? 'Type'}</span>
              </button>

              {openMenu === 'type' && (
                <div
                  role="listbox"
                  aria-label="Filter by type"
                  className="absolute right-0 top-[calc(100%+8px)] w-[196px] max-w-[calc(100vw-32px)] rounded-[10px] border border-[#eaecf0] bg-white shadow-[0_14px_34px_rgba(16,24,40,0.12)] overflow-hidden divide-y divide-[#f2f4f7] z-30"
                >
                  {APPLICATION_TYPE_OPTIONS.map((type) => {
                    const active = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => handleToggleType(type)}
                        className={`w-full px-4 py-3 text-left font-sans text-[14px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#fff5f5] text-[#801719] font-semibold'
                            : 'text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] font-medium'
                        }`}
                      >
                        <span>{type}</span>
                        {active && <Check className="w-4 h-4 text-[#f31f27]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Application Grid or Empty State */}
        {paginatedApplications.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {paginatedApplications.map((app) => (
                <article
                  key={app.id}
                  className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden flex flex-col hover:border-[#d0d5dd] hover:shadow-[0_6px_20px_rgba(16,24,40,0.05)] transition-[border-color,box-shadow]"
                >
                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                    <div className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] rounded-[10px] overflow-hidden bg-[#f2f4f7] shrink-0">
                      <img
                        src={app.image}
                        alt={app.title}
                        className={`w-full h-full object-cover ${app.imageClassName ?? 'object-center'}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 w-full flex flex-col gap-2">
                      <h3 className="font-sans font-bold text-[17px] sm:text-[18.5px] leading-[1.35] text-[#101828]">
                        {app.title}
                      </h3>
                      <p className="font-sans text-[14px] leading-[20px] text-[#475467]">
                        {app.typeLabel}
                      </p>
                      <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2.5">
                        <p className="font-sans text-[13px] leading-[18px] text-[#475467]">
                          <strong className="font-semibold text-[#101828]">
                            Date Submitted:
                          </strong>{' '}
                          {app.dateSubmitted}
                        </p>
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-[6px] font-sans text-[12px] font-medium leading-[16px] whitespace-nowrap ${STATUS_BADGE_STYLES[app.status]}`}
                        >
                          {app.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto px-5 sm:px-6 py-4 border-t border-[#f2f4f7] flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <span className="font-sans text-[13px] font-medium text-[#101828] tabular-nums">
                      ID: {app.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedApplication(app)}
                      className="inline-flex items-center gap-2 font-sans text-[13.5px] sm:text-[14px] font-medium text-[#f31f27] hover:text-[#b42318] transition-colors cursor-pointer group"
                    >
                      <span className="underline underline-offset-4">View Application</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#101828] group-hover:translate-x-0.5 transition-transform"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Left-aligned Pagination */}
            <nav
              aria-label="Applications pagination"
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-1.5 sm:gap-3"
            >
              <button
                type="button"
                aria-label="Previous page"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#101828] hover:bg-[#f2f4f7] disabled:opacity-45 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
                const isActive = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setCurrentPage(page)}
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] font-sans text-[14px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#f31f27] text-white'
                        : 'text-[#101828] hover:bg-[#f2f4f7]'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                aria-label="Next page"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#101828] hover:bg-[#f2f4f7] disabled:opacity-45 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </button>
            </nav>
          </>
        ) : (
          /* Empty State matching reference */
          <div className="py-16 sm:py-24 text-center max-w-[440px] mx-auto">
            <EmptyDocumentsIcon />
            <h3 className="mt-5 font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
              {hasActiveFilters ? 'No matching applications' : 'No applications yet'}
            </h3>
            <p className="mt-2 font-sans text-[14.5px] sm:text-[15px] leading-[22px] text-[#667085]">
              {hasActiveFilters
                ? 'No applications match your current search or filter selection. Try adjusting or resetting your filters.'
                : "You haven't started an application. Explore ATIRC programmes to find an opportunity that interests you."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('#what-we-do')}
                className="inline-flex items-center justify-center px-7 py-3 rounded-[8px] bg-[#801719] hover:bg-[#661214] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
              >
                Explore What We Do
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101828]/55 backdrop-blur-[2px]"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="w-full max-w-[620px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white border border-[#eaecf0] shadow-[0_24px_64px_rgba(16,24,40,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-[#f2f4f7] flex items-start gap-4">
              <div className="w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-[10px] overflow-hidden bg-[#f2f4f7] shrink-0">
                <img
                  src={selectedApplication.image}
                  alt={selectedApplication.title}
                  className={`w-full h-full object-cover ${selectedApplication.imageClassName ?? 'object-center'}`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-[12.5px] font-medium text-[#667085] tabular-nums">
                      ID: {selectedApplication.id}
                    </p>
                    <h2
                      id="application-detail-title"
                      className="mt-0.5 font-display font-bold text-[20px] sm:text-[22px] leading-[1.25] text-[#101828]"
                    >
                      {selectedApplication.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close application details"
                    onClick={() => setSelectedApplication(null)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-[6px] font-sans text-[12px] font-medium ${STATUS_BADGE_STYLES[selectedApplication.status]}`}
                  >
                    {selectedApplication.status}
                  </span>
                  <span className="font-sans text-[13px] text-[#475467]">
                    {selectedApplication.typeLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {selectedApplication.decisionSummary && (
                <div className="rounded-[10px] border border-[#bbf7d0] bg-[#ecfdf3] px-4 py-3 flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-[13px] font-semibold text-[#15803d]">
                      Decision Update
                    </p>
                    <p className="font-sans text-[13.5px] text-[#166534]">
                      {selectedApplication.decisionSummary}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
                <div className="rounded-[10px] bg-[#f9fafb] border border-[#f2f4f7] px-3.5 py-3 flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#667085] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] text-[#667085]">Date Submitted</p>
                    <p className="font-sans font-medium text-[#101828]">
                      {selectedApplication.dateSubmitted}
                    </p>
                  </div>
                </div>
                <div className="rounded-[10px] bg-[#f9fafb] border border-[#f2f4f7] px-3.5 py-3 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#667085] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] text-[#667085]">Location</p>
                    <p className="font-sans font-medium text-[#101828] truncate">
                      {selectedApplication.location}
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-2 rounded-[10px] bg-[#f9fafb] border border-[#f2f4f7] px-3.5 py-3 flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#667085] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] text-[#667085]">Review Team</p>
                    <p className="font-sans font-medium text-[#101828]">
                      {selectedApplication.reviewerTeam}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-sans font-semibold text-[14px] text-[#101828]">
                  Application Summary
                </h3>
                <p className="mt-1.5 font-sans text-[14px] leading-[22px] text-[#475467]">
                  {selectedApplication.summary}
                </p>
                <p className="mt-2 font-sans text-[13.5px] leading-[20px] text-[#667085]">
                  <strong className="font-medium text-[#344054]">Note:</strong>{' '}
                  {selectedApplication.applicantNote}
                </p>
              </div>

              {/* Status Timeline */}
              <div>
                <h3 className="font-sans font-semibold text-[14px] text-[#101828] mb-3.5">
                  Application Progress
                </h3>
                <ol className="space-y-4">
                  {selectedApplication.timeline.map((step, index) => {
                    const isLast = index === selectedApplication.timeline.length - 1;
                    return (
                      <li key={step.label} className="relative flex items-start gap-3.5">
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className={`absolute left-[11px] top-[24px] bottom-[-18px] w-[2px] ${
                              step.completed ? 'bg-[#f31f27]/35' : 'bg-[#eaecf0]'
                            }`}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={`relative z-10 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 ${
                            step.current
                              ? 'border-[#f31f27] bg-[#f31f27] text-white'
                              : step.completed
                                ? 'border-[#16a34a] bg-[#ecfdf3] text-[#16a34a]'
                                : 'border-[#d0d5dd] bg-white text-[#98a2b3]'
                          }`}
                        >
                          {step.completed ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d0d5dd]" />
                          )}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-sans text-[14px] font-semibold text-[#101828]">
                              {step.label}
                            </p>
                            <span className="font-sans text-[12px] text-[#667085]">
                              {step.date}
                            </span>
                          </div>
                          <p className="mt-0.5 font-sans text-[13px] leading-[19px] text-[#475467]">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-[#f2f4f7] bg-[#fcfcfd] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedApplication(null);
                  onNavigate('#what-we-do');
                }}
                className="px-5 py-2.5 rounded-[8px] bg-[#801719] hover:bg-[#661214] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
              >
                Explore Programmes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
