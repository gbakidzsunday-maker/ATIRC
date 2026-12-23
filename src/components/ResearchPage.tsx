import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { RESEARCH_AREAS, ResearchArea } from '../data/research';
import { AuthenticatedUser } from './AuthModal';

interface ResearchPageProps {
  currentUser?: AuthenticatedUser | null;
  onNavigate: (href: string) => void;
}

interface ApplicationFormState {
  fullName: string;
  email: string;
  organization: string;
  projectTitle: string;
  summary: string;
  supportingLink: string;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({
  currentUser = null,
  onNavigate,
}) => {
  const [selectedArea, setSelectedArea] = useState<ResearchArea | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState<ApplicationFormState>({
    fullName: '',
    email: '',
    organization: '',
    projectTitle: '',
    summary: '',
    supportingLink: '',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArea(null);
        setSubmittedRefId(null);
        setFormError('');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenApplication = (area: ResearchArea) => {
    setSelectedArea(area);
    setSubmittedRefId(null);
    setFormError('');
    setForm({
      fullName: currentUser?.name ?? '',
      email: currentUser?.email ?? '',
      organization: '',
      projectTitle: '',
      summary: '',
      supportingLink: '',
    });
  };

  const handleCloseModal = () => {
    setSelectedArea(null);
    setSubmittedRefId(null);
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.projectTitle.trim() ||
      !form.summary.trim()
    ) {
      setFormError('Please complete all required fields before submitting.');
      return;
    }
    setFormError('');
    const suffix = String(Math.floor(100 + Math.random() * 900));
    setSubmittedRefId(`APP-2026-${suffix}`);
  };

  return (
    <div className="w-full bg-white">
      {/* Wave-Pattern Hero Header */}
      <section className="relative w-full overflow-hidden -mt-[68px] sm:-mt-[88px] pt-[112px] sm:pt-[148px] pb-12 sm:pb-16 bg-white border-b border-[#f2f4f7]">
        <img
          src="/assets/aistudio/image_4f4ae0b3.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-100"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-sans text-[13.5px] sm:text-[14px] text-[#667085]"
          >
            <button
              type="button"
              onClick={() => onNavigate('#what-we-do')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              What We Do
            </button>
            <span className="text-[#98a2b3]" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#101828]">Research</span>
          </nav>

          {/* Hero Copy */}
          <div className="mt-7 sm:mt-9 max-w-[740px]">
            <h1 className="font-display font-bold text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.15] tracking-[-0.02em] text-[#101828]">
              Turning{' '}
              <span className="italic font-normal text-[#f31f27]">Ideas</span> Into
              Innovation
            </h1>
            <p className="mt-3.5 font-sans text-[15.5px] sm:text-[17px] leading-[1.6] text-[#344054] max-w-[650px]">
              We support individuals, startups and emerging innovators with the guidance,
              resources and opportunities they need to develop ideas into practical
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <h2 className="font-display font-normal text-[30px] sm:text-[36px] leading-[1.2] tracking-[-0.015em] text-[#101828]">
          Research Areas
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {RESEARCH_AREAS.map((area) => (
            <article
              key={area.id}
              className="group relative rounded-[16px] overflow-hidden bg-[#101828] aspect-[4/4.3] min-h-[340px] sm:min-h-[460px] flex flex-col justify-end shadow-[0_6px_24px_rgba(16,24,40,0.06)]"
            >
              <img
                src={area.image}
                alt={area.title}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${area.imageClassName ?? 'object-center'}`}
              />

              {/* Rich bottom black gradient scrim for sharp legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/68 via-[36%] to-transparent"
              />

              <div className="relative z-10 p-5 sm:p-8 flex flex-col items-start gap-2.5 sm:gap-3">
                <h3 className="font-display font-bold text-[24px] sm:text-[30px] leading-[1.2] text-white">
                  {area.title}
                </h3>
                <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.55] text-white/90 max-w-[430px]">
                  {area.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenApplication(area)}
                  className="mt-2 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[8px] border border-white/35 bg-black/35 backdrop-blur-[4px] hover:bg-[#f31f27] hover:border-[#f31f27] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  <span>Apply Research</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Application Modal */}
      {selectedArea && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-apply-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101828]/55 backdrop-blur-[2px]"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-[600px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white border border-[#eaecf0] shadow-[0_24px_64px_rgba(16,24,40,0.24)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-[#f2f4f7] flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#cf1c25]">
                  Research Application
                </p>
                <h2
                  id="research-apply-title"
                  className="mt-1 font-display font-bold text-[22px] sm:text-[25px] leading-[1.2] text-[#101828]"
                >
                  {selectedArea.title}
                </h2>
                <p className="mt-1 font-sans text-[13.5px] text-[#667085]">
                  {selectedArea.cohortWindow}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close application form"
                onClick={handleCloseModal}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submittedRefId ? (
              <div className="p-6 sm:p-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#ecfdf3] border border-[#bbf7d0] text-[#16a34a] flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display font-bold text-[22px] text-[#101828]">
                  Proposal Submitted
                </h3>
                <p className="mt-2 font-sans text-[14.5px] leading-[22px] text-[#475467] max-w-[420px] mx-auto">
                  Your research application for{' '}
                  <strong className="font-semibold text-[#101828]">
                    {selectedArea.title}
                  </strong>{' '}
                  has been received under reference{' '}
                  <strong className="font-semibold text-[#101828] tabular-nums">
                    {submittedRefId}
                  </strong>
                  .
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseModal();
                      onNavigate('#track-application');
                    }}
                    className="px-5 py-2.5 rounded-[8px] bg-[#801719] hover:bg-[#661214] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
                  >
                    Track Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedArea.focusAreas.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-[#fcf8f9] border border-[#f2d6d8] font-sans text-[12px] font-medium text-[#801719]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {formError && (
                  <p className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 font-sans text-[13.5px] text-[#b42318]">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Full Name <span className="text-[#f31f27]">*</span>
                    </span>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Email Address <span className="text-[#f31f27]">*</span>
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Institution / Organization
                  </span>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, organization: e.target.value }))
                    }
                    placeholder="University, startup, or independent"
                    className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Research Project Title <span className="text-[#f31f27]">*</span>
                  </span>
                  <input
                    type="text"
                    value={form.projectTitle}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, projectTitle: e.target.value }))
                    }
                    placeholder="e.g. Low-Cost Solar Cold Storage for Rural Farmers"
                    className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Proposal Summary <span className="text-[#f31f27]">*</span>
                  </span>
                  <textarea
                    rows={4}
                    value={form.summary}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, summary: e.target.value }))
                    }
                    placeholder="Briefly describe the problem, proposed approach, and expected impact..."
                    className="mt-1.5 w-full rounded-[8px] border border-[#d0d5dd] px-3.5 py-2.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] resize-y"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Supporting Document / Portfolio Link (optional)
                  </span>
                  <input
                    type="url"
                    value={form.supportingLink}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, supportingLink: e.target.value }))
                    }
                    placeholder="https://..."
                    className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                  />
                </label>

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-[#f2f4f7]">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[14px] font-semibold text-white transition-colors cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
