import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Link2,
  MapPin,
  Paperclip,
  X,
} from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import {
  CAREER_JOBS,
  INTERNSHIP_DEFAULT_JOB,
  JOB_VALUES,
  JOBS_PER_PAGE,
  JobListing,
  QUALIFICATION_OPTIONS,
} from '../data/careers';

export type CareersView = 'list' | 'detail' | 'apply';

interface CareersPageProps {
  view: CareersView;
  onViewChange: (view: CareersView) => void;
  onNavigate: (href: string) => void;
}

interface ApplicationFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  linkedin: string;
  applicationType: string;
  jobPosition: string;
  qualification: string;
  yearsExperience: string;
  portfolioUrl: string;
  resumeName: string;
  motivation: string;
  password: string;
  confirmPassword: string;
  agreed: boolean;
}

const TOTAL_PAGES = Math.ceil(CAREER_JOBS.length / JOBS_PER_PAGE);

const NigeriaFlag: React.FC = () => (
  <svg
    viewBox="0 0 21 14"
    className="w-[18px] h-[12px] rounded-[2px] shrink-0 overflow-hidden"
    aria-hidden="true"
  >
    <rect width="7" height="14" x="0" y="0" fill="#008751" />
    <rect width="7" height="14" x="7" y="0" fill="#ffffff" />
    <rect width="7" height="14" x="14" y="0" fill="#008751" />
  </svg>
);

const SuccessSealBadge: React.FC = () => (
  <svg
    viewBox="0 0 88 88"
    className="w-[72px] h-[72px] sm:w-[78px] sm:h-[78px] mx-auto"
    aria-hidden="true"
  >
    {/* Soft outer scalloped halo */}
    <path
      d="M44 4.5l7.1 4.2 8.2-.4 4.4 7 7.6 3.1.8 8.2 5.6 6-2.7 7.8 2.7 7.8-5.6 6-.8 8.2-7.6 3.1-4.4 7-8.2-.4L44 83.5l-7.1-4.2-8.2.4-4.4-7-7.6-3.1-.8-8.2-5.6-6 2.7-7.8-2.7-7.8 5.6-6 .8-8.2 7.6-3.1 4.4-7 8.2.4L44 4.5z"
      fill="#dcf4df"
    />
    {/* Crisp green scalloped seal */}
    <path
      d="M44 12l5.8 3.5 6.8-.3 3.6 5.8 6.3 2.6.7 6.8 4.6 5-2.2 6.6 2.2 6.6-4.6 5-.7 6.8-6.3 2.6-3.6 5.8-6.8-.3L44 76l-5.8-3.5-6.8.3-3.6-5.8-6.3-2.6-.7-6.8-4.6-5 2.2-6.6-2.2-6.6 4.6-5 .7-6.8 6.3-2.6 3.6-5.8 6.8.3L44 12z"
      fill="#2d9e41"
    />
    <path
      d="M33.5 44.5l7 7 14-14.5"
      fill="none"
      stroke="#ffffff"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const createInitialForm = (job: JobListing): ApplicationFormState => ({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  linkedin: '',
  applicationType: job.employmentType,
  jobPosition: job.title,
  qualification: '',
  yearsExperience: '0',
  portfolioUrl: '',
  resumeName: '',
  motivation: '',
  password: '',
  confirmPassword: '',
  agreed: false,
});

export const CareersPage: React.FC<CareersPageProps> = ({
  view,
  onViewChange,
  onNavigate,
}) => {
  const [page, setPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<JobListing>(CAREER_JOBS[6]);
  const [applyStep, setApplyStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<ApplicationFormState>(() =>
    createInitialForm(INTERNSHIP_DEFAULT_JOB)
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitModal, setSubmitModal] = useState<'closed' | 'success' | 'redirecting'>('closed');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  useEffect(() => {
    if (submitModal !== 'redirecting') return;
    const timer = window.setTimeout(() => {
      setSubmitModal('closed');
      setSubmittedNotice(
        `Application received for ${form.jobPosition || 'your selected role'}. Check ${form.email || 'your email'} for updates.`
      );
      onViewChange('list');
      setApplyStep(1);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [submitModal, form.jobPosition, form.email, onViewChange]);

  const startIndex = (page - 1) * JOBS_PER_PAGE;
  const visibleJobs = CAREER_JOBS.slice(startIndex, startIndex + JOBS_PER_PAGE);

  const openJobDetail = (job: JobListing) => {
    setSelectedJob(job);
    setCopiedLink(false);
    onViewChange('detail');
  };

  const openApplication = (job: JobListing) => {
    setSelectedJob(job);
    setForm(createInitialForm(job));
    setFormError(null);
    setApplyStep(1);
    setSubmitModal('closed');
    onViewChange('apply');
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (applyStep === 1) {
      if (!form.firstName.trim() || !form.lastName.trim()) {
        setFormError('Please enter your first and last name to continue.');
        return;
      }
      if (!form.email.trim() || !form.email.includes('@')) {
        setFormError('Please enter a valid email address.');
        return;
      }
      setApplyStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (applyStep === 2) {
      if (!form.applicationType.trim() || !form.jobPosition.trim()) {
        setFormError('Please specify the application type and job position.');
        return;
      }
      setApplyStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (form.password.length < 6) {
      setFormError('Please create a password with at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }
    if (!form.agreed) {
      setFormError("Please agree to ATIRC's Terms of Use and Privacy Policy to submit.");
      return;
    }

    setSubmitModal('success');
  };

  /* -------------------------------------------------------------------------- */
  /* VIEW 3: Standalone 3-Step Careers Application Form (Frames 2–6)            */
  /* -------------------------------------------------------------------------- */
  if (view === 'apply') {
    const progressItems = [
      { step: 1 as const, label: 'Personal Details' },
      { step: 2 as const, label: 'Application Details' },
      { step: 3 as const, label: 'Account Setup' },
    ];

    return (
      <div className="min-h-screen w-full bg-white text-charcoal">
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-14 pt-6 sm:pt-8 pb-16 sm:pb-24">
          {/* Top standalone logo bar */}
          <div className="flex items-center justify-between gap-4 mb-10 sm:mb-12">
            <button
              type="button"
              onClick={() => onViewChange('list')}
              className="inline-flex items-center cursor-pointer"
              aria-label="Back to ATIRC Careers"
            >
              <AtircLogo variant="dark" className="w-[108px] sm:w-[122px] h-[30px] sm:h-[34px]" />
            </button>

            <button
              type="button"
              onClick={() => onViewChange('list')}
              className="inline-flex items-center gap-1.5 font-sans font-medium text-[13px] sm:text-[14px] text-muted-text hover:text-deep-red transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Careers</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(380px,46%)] gap-10 lg:gap-16 xl:gap-20 items-start">
            {/* Left form column */}
            <div className="w-full max-w-[600px]">
              <h1 className="font-sans font-semibold text-[24px] sm:text-[28px] leading-[1.25] tracking-[-0.02em] text-[#141416] mb-3.5">
                ATIRC Careers Application Form
              </h1>

              {/* Metadata row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] sm:text-[13px] text-[#5c5f66] font-sans mb-7">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#5c5f66]" strokeWidth={1.75} />
                  {form.applicationType || selectedJob.employmentType}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#5c5f66]" strokeWidth={1.75} />
                  {selectedJob.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#5c5f66]" strokeWidth={1.75} />
                  {selectedJob.postedAgo}
                </span>
              </div>

              {/* 3-segment progress bar */}
              <div className="border-t border-[#eceef0] pt-5 mb-7">
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {progressItems.map((item) => {
                    const isCompleted = applyStep > item.step;
                    const isCurrent = applyStep === item.step;
                    return (
                      <div key={item.step} className="min-w-0">
                        <div
                          className={`h-[3px] w-full rounded-full mb-2.5 transition-colors ${
                            isCompleted ? 'bg-[#f3212b]' : 'bg-[#f1f2f4]'
                          }`}
                        />
                        <span
                          className={`block font-sans text-[11.5px] sm:text-[12.5px] truncate transition-colors ${
                            isCompleted
                              ? 'text-[#f3212b] font-medium'
                              : isCurrent
                                ? 'text-[#141416] font-semibold'
                                : 'text-[#8b8e96] font-normal'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step heading */}
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="font-sans font-semibold text-[15px] sm:text-[16px] text-[#141416]">
                  {applyStep === 1
                    ? 'Tell Us About Yourself'
                    : applyStep === 2
                      ? 'Application Details'
                      : 'Set Up Your Account'}
                </h2>
                <span className="font-sans text-[12.5px] text-[#5c5f66] shrink-0">
                  Step <span className="text-[#f3212b] font-semibold">{applyStep}</span> of 3
                </span>
              </div>

              <form onSubmit={handleNextStep} className="space-y-4 sm:space-y-5" noValidate>
                {applyStep === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="app-first-name"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          First Name
                        </label>
                        <input
                          id="app-first-name"
                          type="text"
                          value={form.firstName}
                          onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                          placeholder="Enter your first name"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="app-last-name"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Last Name
                        </label>
                        <input
                          id="app-last-name"
                          type="text"
                          value={form.lastName}
                          onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                          placeholder="Enter your last name"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="app-email"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="app-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="Enter your email address"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="app-phone"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <div className="flex items-center rounded-[6px] border border-[#e2e4e7] focus-within:border-[#f3212b] transition-colors overflow-hidden">
                          <span className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white border-r border-[#e2e4e7] font-sans text-[12.5px] font-medium text-[#2c2e33] shrink-0">
                            <NigeriaFlag />
                            +234
                          </span>
                          <input
                            id="app-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                            placeholder="000 - 000 - 000"
                            className="w-full min-w-0 px-3 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="app-linkedin"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        LinkedIn Profile
                      </label>
                      <input
                        id="app-linkedin"
                        type="url"
                        value={form.linkedin}
                        onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))}
                        placeholder="Link"
                        className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                      />
                    </div>
                  </>
                )}

                {applyStep === 2 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="app-type"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Application Type
                        </label>
                        <input
                          id="app-type"
                          type="text"
                          value={form.applicationType}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, applicationType: e.target.value }))
                          }
                          placeholder="e.g. Internship, Full-Time"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="app-position"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Job Position
                        </label>
                        <input
                          id="app-position"
                          type="text"
                          value={form.jobPosition}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, jobPosition: e.target.value }))
                          }
                          placeholder="Enter desired role"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="app-qual"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Highest Qualification
                        </label>
                        <select
                          id="app-qual"
                          value={form.qualification}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, qualification: e.target.value }))
                          }
                          className={`w-full rounded-[6px] border border-[#e2e4e7] bg-white px-3.5 py-2.5 font-sans text-[13.5px] focus:border-[#f3212b] focus:outline-none transition-colors ${
                            form.qualification ? 'text-charcoal' : 'text-[#a2a5ac]'
                          }`}
                        >
                          <option value="">Select</option>
                          {QUALIFICATION_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="text-charcoal">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="app-exp"
                          className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                        >
                          Years of Experience
                        </label>
                        <input
                          id="app-exp"
                          type="number"
                          min="0"
                          max="40"
                          value={form.yearsExperience}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, yearsExperience: e.target.value }))
                          }
                          placeholder="0"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="app-portfolio"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        Portfolio URL
                      </label>
                      <input
                        id="app-portfolio"
                        type="url"
                        value={form.portfolioUrl}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, portfolioUrl: e.target.value }))
                        }
                        placeholder="Link"
                        className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <span className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5">
                        Upload CV / Resume
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setForm((f) => ({ ...f, resumeName: file ? file.name : '' }));
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full rounded-[6px] border border-dashed border-[#c9cdd4] hover:border-[#f3212b] hover:bg-[#fff8f8] px-4 py-3.5 flex items-center justify-center gap-2 font-sans text-[13px] font-medium text-[#2c2e33] transition-colors cursor-pointer"
                      >
                        <Paperclip className="w-4 h-4 text-[#4a4d55]" />
                        <span className="truncate">
                          {form.resumeName ? form.resumeName : 'Attach Document'}
                        </span>
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="app-motivation"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        Why are you interested in this role?
                      </label>
                      <textarea
                        id="app-motivation"
                        rows={4}
                        value={form.motivation}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, motivation: e.target.value }))
                        }
                        placeholder="Share briefly why you would like to join ATIRC..."
                        className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors resize-y"
                      />
                    </div>
                  </>
                )}

                {applyStep === 3 && (
                  <>
                    <div>
                      <label
                        htmlFor="app-account-email"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="app-account-email"
                        type="email"
                        readOnly
                        value={form.email}
                        className="w-full rounded-[6px] border border-[#e2e4e7] bg-[#e9eaec] px-3.5 py-2.5 font-sans text-[13.5px] text-[#3b3d42] cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="app-password"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="app-password"
                          type={showPassword ? 'text' : 'password'}
                          value={form.password}
                          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                          placeholder="••••••••"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 pr-10 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8e96] hover:text-charcoal cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="app-confirm-password"
                        className="block font-sans text-[12.5px] font-medium text-[#3b3d42] mb-1.5"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          id="app-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={form.confirmPassword}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, confirmPassword: e.target.value }))
                          }
                          placeholder="••••••••"
                          className="w-full rounded-[6px] border border-[#e2e4e7] px-3.5 py-2.5 pr-10 font-sans text-[13.5px] text-charcoal placeholder:text-[#a2a5ac] focus:border-[#f3212b] focus:outline-none transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((v) => !v)}
                          aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8e96] hover:text-charcoal cursor-pointer"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={form.agreed}
                        onChange={(e) => setForm((f) => ({ ...f, agreed: e.target.checked }))}
                        className="mt-0.5 w-4 h-4 rounded border-[#d0d3d9] accent-[#f3212b] cursor-pointer"
                      />
                      <span className="font-sans text-[12.5px] leading-[18px] text-[#3b3d42]">
                        I agree to ATIRC’s{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('#footer')}
                          className="text-[#f3212b] hover:underline font-medium cursor-pointer"
                        >
                          Terms of Use
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('#footer')}
                          className="text-[#f3212b] hover:underline font-medium cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                        .
                      </span>
                    </label>
                  </>
                )}

                {formError && (
                  <p role="alert" className="font-sans text-[13px] text-[#cf141d] bg-[#fff1f2] border border-[#fecdd3] rounded-[6px] px-3.5 py-2.5">
                    {formError}
                  </p>
                )}

                {/* Form footer actions */}
                <div className="pt-4 border-t border-[#f0f1f3]">
                  {applyStep === 2 ? (
                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setFormError(null);
                          setApplyStep(1);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#e2e4e7] bg-white hover:bg-page px-6 py-3 font-sans font-medium text-[14px] text-charcoal transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Go Back</span>
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-[6px] bg-[#f3212b] hover:bg-[#d81922] px-12 sm:px-16 py-3 font-sans font-semibold text-[14px] text-white transition-colors cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full rounded-[6px] bg-[#f3212b] hover:bg-[#d81922] py-3.5 font-sans font-semibold text-[14.5px] text-white transition-colors cursor-pointer"
                    >
                      {applyStep === 3 ? 'Submit Application' : 'Next'}
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right editorial portrait panel matching Frames 2–4 */}
            <aside className="relative rounded-[16px] overflow-hidden bg-[#1d0304] aspect-[4/5] sm:aspect-[5/5] lg:aspect-auto lg:min-h-[680px] xl:min-h-[720px] shadow-[0_18px_48px_rgba(19,3,4,0.12)]">
              <img
                src="/assets/careers/apply-portrait.png"
                alt="Woman working on a laptop in a bright office"
                className="absolute inset-0 w-full h-[80%] object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(29,3,4,0)_34%,rgba(29,3,4,0.45)_54%,rgba(29,3,4,0.92)_73%,#1d0304_82%,#1d0304_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 text-white z-10">
                <h2 className="font-display font-bold text-[28px] sm:text-[34px] xl:text-[38px] leading-[1.15] tracking-[-0.015em] text-white mb-3">
                  Start Your Career Journey
                  <br />
                  With Us
                </h2>
                <p className="font-sans font-normal text-[13.5px] sm:text-[14.5px] leading-[1.58] text-white/85 max-w-[460px]">
                  Looking to gain practical experience and develop your professional skills?
                  Apply for an internship at ATIRC and get the opportunity to learn, collaborate
                  and contribute to meaningful projects.
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* Success Modal (Frame 5) */}
        {submitModal === 'success' && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1c1012]/45 backdrop-blur-[5px]"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setSubmitModal('closed');
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="application-success-title"
              className="relative w-full max-w-[500px] rounded-[14px] bg-white px-7 sm:px-10 py-10 sm:py-12 text-center shadow-[0_24px_64px_rgba(19,3,4,0.22)]"
            >
              <button
                type="button"
                onClick={() => setSubmitModal('closed')}
                aria-label="Close confirmation modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#5c5f66] hover:bg-page hover:text-charcoal transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <SuccessSealBadge />

              <h3
                id="application-success-title"
                className="font-sans font-bold text-[20px] sm:text-[22px] text-[#141416] mt-5 mb-2.5"
              >
                Application Submitted Successfully!
              </h3>

              <p className="font-sans text-[13px] sm:text-[13.5px] leading-[1.55] text-[#5c5f66] max-w-[380px] mx-auto mb-7">
                Your account has been created and your application has been received. You can
                now access your ATIRC dashboard to keep track of your application.
              </p>

              <button
                type="button"
                onClick={() => setSubmitModal('redirecting')}
                className="w-full rounded-[6px] bg-[#cf141d] hover:bg-[#ad1018] py-3.5 font-sans font-semibold text-[14px] text-white transition-colors cursor-pointer"
              >
                Track Application
              </button>
            </div>
          </div>
        )}

        {/* Redirecting Overlay (Frame 6) */}
        {submitModal === 'redirecting' && (
          <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#1c1012]/50 backdrop-blur-[6px] text-white"
          >
            <div className="w-16 h-16 rounded-full border-[4px] border-white/30 border-t-white animate-spin" />
            <p className="font-sans font-medium text-[15px] text-white">
              Redirecting to Dashboard...
            </p>
          </div>
        )}
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* VIEW 2: Job Details View (Frame 1)                                         */
  /* -------------------------------------------------------------------------- */
  if (view === 'detail') {
    return (
      <div className="w-full bg-white text-charcoal">
        {/* Breadcrumb bar */}
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-5 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-sans text-[12.5px] sm:text-[13px]">
            <button
              type="button"
              onClick={() => onNavigate('#home')}
              className="text-[#92959c] hover:text-deep-red transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#c0c3c9]" />
            <button
              type="button"
              onClick={() => onViewChange('list')}
              className="text-[#92959c] hover:text-deep-red transition-colors cursor-pointer"
            >
              Career
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#c0c3c9]" />
            <span className="text-[#141416] font-medium">Job Details</span>
          </nav>
        </div>

        {/* Subtle Seigaiha wave header band */}
        <section className="relative w-full overflow-hidden border-y border-[#f0ecea] bg-[#faf7f5] py-12 sm:py-16">
          <img
            src="/assets/aistudio/image_1dcd9413.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center grayscale opacity-[0.06]"
          />
          <div className="relative z-10 max-w-[780px] mx-auto px-4 text-center">
            <img
              src="/assets/careers/role-thumb.png"
              alt="ATIRC team"
              className="w-[52px] h-[52px] rounded-[8px] object-cover mx-auto mb-5 shadow-[0_6px_18px_rgba(19,3,4,0.08)]"
            />
            <h1 className="font-sans font-bold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] text-[#141416] mb-2.5">
              {selectedJob.title}
            </h1>
            <p className="font-sans font-semibold text-[14.5px] sm:text-[15.5px] text-[#222429] mb-2">
              {selectedJob.department} - {selectedJob.employmentType}
            </p>
            <p className="inline-flex items-center justify-center gap-1.5 font-sans text-[13.5px] text-[#5c5f66]">
              <MapPin className="w-4 h-4 text-[#e1252e]" strokeWidth={1.85} />
              {selectedJob.location}
            </p>
          </div>
        </section>

        {/* Job description + Sticky Apply/Share card */}
        <section className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-10 lg:gap-14 items-start">
            {/* Left content column */}
            <div className="space-y-10 max-w-[720px]">
              <div>
                <h2 className="font-sans font-bold text-[19px] sm:text-[21px] text-[#141416] mb-4">
                  About the role
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] sm:text-[14px] leading-[1.65] text-[#4a4d55]">
                  {selectedJob.aboutRole.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-sans font-bold text-[19px] sm:text-[21px] text-[#141416] mb-4">
                  What you will need
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] sm:text-[14px] leading-[1.65] text-[#4a4d55]">
                  {selectedJob.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-sans font-bold text-[19px] sm:text-[21px] text-[#141416] mb-5">
                  Our Values
                </h2>
                <div className="space-y-5">
                  {JOB_VALUES.map((val) => (
                    <div key={val.title}>
                      <h3 className="font-sans font-bold text-[13.5px] sm:text-[14px] text-[#141416] mb-1.5">
                        {val.title}
                      </h3>
                      <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] sm:text-[14px] leading-[1.65] text-[#4a4d55]">
                        {val.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Apply & Share card */}
            <aside className="lg:sticky lg:top-[108px] rounded-[12px] border border-[#eceef0] bg-white p-6 shadow-[0_8px_28px_rgba(19,3,4,0.04)] text-center">
              <button
                type="button"
                onClick={() => openApplication(selectedJob)}
                className="w-full rounded-[6px] bg-[#7f1619] hover:bg-[#641013] py-3 font-sans font-semibold text-[14px] text-white transition-colors cursor-pointer mb-6"
              >
                Apply Now
              </button>

              <p className="font-sans font-bold text-[15px] text-[#141416] mb-4">
                Share This Job
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy job link"
                  title="Copy link"
                  className="w-10 h-10 rounded-full bg-[#f0f1f3] hover:bg-[#e3e5e8] text-[#222429] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-4 h-4 text-[#2d9e41]" />
                  ) : (
                    <Link2 className="w-4 h-4" />
                  )}
                </button>

                <a
                  href={`https://www.instagram.com/`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Instagram"
                  className="w-10 h-10 rounded-full bg-[#e1306c] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="3.8" />
                    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${selectedJob.title} at ATIRC`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Twitter"
                  className="w-10 h-10 rounded-full bg-[#1da1f2] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                    <path d="M21.5 6.6C20.8 6.9 20.05 7.12 19.26 7.22C20.07 6.73 20.69 5.96 20.98 5.05C20.22 5.5 19.38 5.82 18.49 6C17.77 5.23 16.75 4.75 15.62 4.75C13.45 4.75 11.69 6.51 11.69 8.68C11.69 8.99 11.72 9.29 11.79 9.58C8.52 9.42 5.63 7.85 3.69 5.47C3.35 6.05 3.16 6.73 3.16 7.45C3.16 8.81 3.85 10.02 4.91 10.72C4.27 10.7 3.66 10.52 3.13 10.23V10.28C3.13 12.18 4.49 13.77 6.29 14.13C5.96 14.22 5.61 14.27 5.25 14.27C5 14.27 4.75 14.25 4.51 14.2C5.01 15.76 6.46 16.9 8.18 16.93C6.84 17.98 5.14 18.61 3.3 18.61C2.98 18.61 2.67 18.59 2.36 18.55C4.1 19.67 6.17 20.32 8.39 20.32C15.61 20.32 19.56 14.34 19.56 9.15C19.56 8.98 19.56 8.81 19.55 8.64C20.32 8.09 20.98 7.39 21.5 6.6Z" />
                  </svg>
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-10 h-10 rounded-full bg-[#0a66c2] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-current" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.27 8.22 13.35 9.21 12.88 9.93V8.5H9.5C9.55 9.48 9.5 19.5 9.5 19.5H12.88V13.36C12.88 13.02 12.91 12.69 13.01 12.45C13.28 11.78 13.89 11.09 14.92 11.09C16.25 11.09 17.06 12.1 17.06 13.59V19.5H20.44V13.02Z" />
                  </svg>
                </a>
              </div>

              {copiedLink && (
                <p className="font-sans text-[12px] text-[#2d9e41] mt-3">
                  Job link copied to clipboard
                </p>
              )}
            </aside>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* VIEW 1: Careers Listing Page (Frame 0)                                     */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="w-full bg-white text-charcoal">
      {/* Hero Banner with pillars photo + Seigaiha overlay + dark maroon fade */}
      <section className="relative w-full -mt-[68px] sm:-mt-[88px] pt-[128px] sm:pt-[162px] lg:pt-[182px] pb-16 sm:pb-20 lg:pb-[92px] overflow-hidden bg-[#1e0f10]">
        <img
          src="/assets/careers/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(242,220,206,0.16)_0%,rgba(218,194,180,0.22)_24%,rgba(128,104,98,0.44)_50%,rgba(62,40,39,0.78)_78%,rgba(30,15,16,0.96)_100%)]"
        />
        <img
          src="/assets/aistudio/image_1dcd9413.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center grayscale opacity-[0.42] mix-blend-overlay scale-[1.08]"
        />

        <div className="relative z-10 max-w-[820px] mx-auto px-4 sm:px-6 text-center text-white">
          <h1 className="font-display font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.15] tracking-[-0.015em] text-white mb-4">
            Grow Your{' '}
            <span className="inline-block bg-[#f3212b] text-white px-2.5 sm:px-3.5 py-0.5 leading-[1.05]">
              Career
            </span>{' '}
            at ATIRC
          </h1>

          <p className="font-sans font-normal text-[14.5px] sm:text-[16px] leading-[1.58] text-white/90 max-w-[540px] mx-auto mb-8">
            Whether you’re starting your career or bringing your experience, explore
            opportunities to learn, contribute and be part of the ATIRC team.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('open-positions')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center justify-center rounded-[6px] bg-[#cf141d] hover:bg-[#b01018] px-6 sm:px-7 py-3 font-sans font-semibold text-[13.5px] sm:text-[14px] text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-colors cursor-pointer"
            >
              Explore Open Positions
            </button>
            <button
              type="button"
              onClick={() => openApplication(INTERNSHIP_DEFAULT_JOB)}
              className="inline-flex items-center justify-center rounded-[6px] bg-white hover:bg-page px-6 sm:px-7 py-3 font-sans font-semibold text-[13.5px] sm:text-[14px] text-charcoal shadow-[0_8px_20px_rgba(0,0,0,0.16)] transition-colors cursor-pointer"
            >
              Apply for Internship
            </button>
          </div>
        </div>
      </section>

      {/* Open Positions Listing */}
      <section
        id="open-positions"
        className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 py-14 sm:py-20"
      >
        {submittedNotice && (
          <div className="mb-8 flex items-center justify-between gap-4 rounded-[10px] border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-[#166534] font-sans text-[13.5px]">
            <span>{submittedNotice}</span>
            <button
              type="button"
              onClick={() => setSubmittedNotice(null)}
              aria-label="Dismiss confirmation"
              className="text-[#166534] hover:opacity-75 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.2] text-[#141416] mb-7 sm:mb-9">
          Explore Open Positions
        </h2>

        <div className="space-y-4 sm:space-y-5">
          {visibleJobs.map((job) => (
            <article
              key={job.id}
              onClick={() => openJobDetail(job)}
              className="group rounded-[10px] border border-[#eceef0] hover:border-[#dfc7cb] bg-white hover:shadow-[0_10px_28px_rgba(19,3,4,0.06)] transition-all p-5 sm:p-6 cursor-pointer"
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <img
                  src="/assets/careers/role-thumb.png"
                  alt=""
                  aria-hidden="true"
                  className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-[8px] object-cover shrink-0 border border-[#f0f1f3]"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-sans font-bold text-[16px] sm:text-[18px] leading-[1.3] text-[#141416] group-hover:text-deep-red transition-colors mb-3">
                    {job.title}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
                    <div>
                      <p className="font-sans font-semibold text-[12px] text-[#222429]">
                        Department
                      </p>
                      <p className="font-sans text-[12.5px] sm:text-[13px] text-[#6a6d75] mt-0.5">
                        {job.department}
                      </p>
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-[12px] text-[#222429]">
                        Employment Type
                      </p>
                      <p className="font-sans text-[12.5px] sm:text-[13px] text-[#6a6d75] mt-0.5">
                        {job.employmentType}
                      </p>
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-[12px] text-[#222429]">
                        Location
                      </p>
                      <p className="font-sans text-[12.5px] sm:text-[13px] text-[#6a6d75] mt-0.5">
                        {job.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#f1f2f4] flex flex-wrap items-center justify-between gap-3">
                <p className="font-sans text-[12px] sm:text-[12.5px] text-[#6a6d75]">
                  Application Deadline:{' '}
                  <span className="font-semibold text-[#141416]">{job.deadline}</span>
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openJobDetail(job);
                  }}
                  className="inline-flex items-center gap-2 font-sans font-semibold text-[12.5px] sm:text-[13px] text-[#cf141d] hover:text-[#9c0f16] transition-colors cursor-pointer"
                >
                  <span className="underline underline-offset-4">View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <nav
          aria-label="Job listings pagination"
          className="mt-9 sm:mt-11 flex items-center gap-1.5 sm:gap-2"
        >
          <button
            type="button"
            disabled={page === 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              document
                .getElementById('open-positions')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            aria-label="Previous page"
            className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[#5c5f66] hover:bg-page disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: TOTAL_PAGES }, (_, idx) => {
            const p = idx + 1;
            const active = p === page;
            return (
              <button
                key={p}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setPage(p);
                  document
                    .getElementById('open-positions')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`w-8 h-8 rounded-[6px] font-sans text-[13px] font-medium flex items-center justify-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#f3212b] text-white shadow-sm'
                    : 'text-[#3b3d42] hover:bg-page'
                }`}
              >
                {p}
              </button>
            );
          })}

          <button
            type="button"
            disabled={page === TOTAL_PAGES}
            onClick={() => {
              setPage((p) => Math.min(TOTAL_PAGES, p + 1));
              document
                .getElementById('open-positions')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            aria-label="Next page"
            className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[#5c5f66] hover:bg-page disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      </section>
    </div>
  );
};
