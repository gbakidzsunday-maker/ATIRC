import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  FileText,
  Paperclip,
  X,
} from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import { AuthenticatedUser } from './AuthModal';
import {
  COUNTRIES,
  INCUBATION_AREAS,
  INCUBATION_STAGES,
  NIGERIAN_STATES,
} from '../data/incubation';

interface IncubationPageProps {
  currentUser?: AuthenticatedUser | null;
  onNavigate: (href: string) => void;
}

type IncubationView = 'areas' | 'apply';
type ApplicationStep = 1 | 2;

const MAX_LOGO_BYTES = 1 * 1024 * 1024;
const MAX_DECK_BYTES = 10 * 1024 * 1024;

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const splitName = (fullName?: string): { firstName: string; lastName: string } => {
  if (!fullName) return { firstName: '', lastName: '' };
  const parts = fullName.trim().split(/\s+/);
  return {
    firstName: parts[0] ?? '',
    lastName: parts.slice(1).join(' '),
  };
};

export const IncubationPage: React.FC<IncubationPageProps> = ({
  currentUser = null,
  onNavigate,
}) => {
  const [view, setView] = useState<IncubationView>('areas');
  const [step, setStep] = useState<ApplicationStep>(1);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  // Step 1 fields
  const [ventureName, setVentureName] = useState('');
  const [categoryId, setCategoryId] = useState(INCUBATION_AREAS[0].id);
  const [stage, setStage] = useState('');
  const [description, setDescription] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [deckFile, setDeckFile] = useState<File | null>(null);
  const [logoError, setLogoError] = useState('');
  const [deckError, setDeckError] = useState('');

  // Step 2 fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [stateRegion, setStateRegion] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formError, setFormError] = useState('');

  const logoInputRef = useRef<HTMLInputElement>(null);
  const deckInputRef = useRef<HTMLInputElement>(null);

  const selectedArea = useMemo(
    () =>
      INCUBATION_AREAS.find((area) => area.id === categoryId) ?? INCUBATION_AREAS[0],
    [categoryId]
  );

  const openApplicationForm = (areaId: string) => {
    const prefill = splitName(currentUser?.name);
    setCategoryId(areaId);
    setStep(1);
    setSubmittedRefId(null);
    setFormError('');
    setLogoError('');
    setDeckError('');
    if (currentUser) {
      setFirstName((prev) => prev || prefill.firstName);
      setLastName((prev) => prev || prefill.lastName);
      setEmail((prev) => prev || currentUser.email);
      setPhone((prev) => prev || currentUser.phone || '');
    }
    setView('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToAreas = () => {
    setView('areas');
    setStep(1);
    setSubmittedRefId(null);
    setFormError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    e.target.value = '';
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isValidExt =
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg');
    if (!isValidExt) {
      setLogoError('Please upload a PNG or JPG image.');
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setLogoError('Image must be 1MB or smaller.');
      return;
    }
    setLogoError('');
    setLogoFile(file);
  };

  const handleDeckChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    e.target.value = '';
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isValidExt =
      lowerName.endsWith('.pdf') ||
      lowerName.endsWith('.doc') ||
      lowerName.endsWith('.docx');
    if (!isValidExt) {
      setDeckError('Please upload a PDF, DOC, or DOCX file.');
      return;
    }
    if (file.size > MAX_DECK_BYTES) {
      setDeckError('Pitch deck must be 10MB or smaller.');
      return;
    }
    setDeckError('');
    setDeckFile(file);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ventureName.trim()) {
      setFormError('Please enter the name of your venture or project.');
      return;
    }
    if (!categoryId) {
      setFormError('Please select an incubation category.');
      return;
    }
    if (!stage) {
      setFormError('Please select your current stage.');
      return;
    }
    if (!description.trim()) {
      setFormError('Please share a brief description of your idea or startup.');
      return;
    }
    setFormError('');
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !country ||
      !stateRegion.trim()
    ) {
      setFormError('Please fill in all required applicant details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!currentUser) {
      if (password.length < 6) {
        setFormError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setFormError('Passwords do not match. Please re-enter them.');
        return;
      }
    }

    setFormError('');
    const suffix = String(Math.floor(100 + Math.random() * 900));
    setSubmittedRefId(`INC-2026-${suffix}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFormAndReturn = () => {
    setVentureName('');
    setStage('');
    setDescription('');
    setLogoFile(null);
    setDeckFile(null);
    setPassword('');
    setConfirmPassword('');
    setSubmittedRefId(null);
    setFormError('');
    setLogoError('');
    setDeckError('');
    setStep(1);
    setView('areas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'areas') {
    return (
      <div className="w-full bg-white">
        {/* Wave-Pattern Hero Header */}
        <section className="relative w-full overflow-hidden -mt-[68px] sm:-mt-[88px] pt-[112px] sm:pt-[148px] pb-12 sm:pb-16 bg-white border-b border-[#f2f4f7]">
          <img
            src="/assets/media/image_4f4ae0b3.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-100"
          />

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-sans text-[13.5px] sm:text-[14px] text-[#667085]"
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
              <span className="font-semibold text-[#101828]">Incubation</span>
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

        {/* Incubation Areas Grid */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <h2 className="font-display font-normal text-[30px] sm:text-[36px] leading-[1.2] tracking-[-0.015em] text-[#101828]">
            Incubation Areas
          </h2>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INCUBATION_AREAS.map((area) => (
              <article
                key={area.id}
                onClick={() => openApplicationForm(area.id)}
                className="group relative rounded-[14px] overflow-hidden bg-[#101828] aspect-[4/4.3] min-h-[340px] sm:min-h-[460px] flex flex-col justify-end shadow-[0_6px_24px_rgba(16,24,40,0.06)] cursor-pointer"
              >
                <img
                  src={area.image}
                  alt={area.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${area.imageClassName ?? 'object-center'}`}
                />

                {/* Bottom dark gradient scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/72 via-[38%] to-transparent"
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
                    onClick={(e) => {
                      e.stopPropagation();
                      openApplicationForm(area.id);
                    }}
                    className="mt-2 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[8px] border border-white/35 bg-black/35 backdrop-blur-[4px] hover:bg-[#f31f27] hover:border-[#f31f27] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
                  >
                    <span>Apply for Incubation</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      {/* Centered Wave-Pattern Hero */}
      <section className="relative w-full overflow-hidden -mt-[68px] sm:-mt-[88px] pt-[112px] sm:pt-[152px] pb-12 sm:pb-16 bg-white border-b border-[#f2f4f7]">
        <img
          src="/assets/media/image_4f4ae0b3.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-100"
        />

        <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 font-sans text-[13px] sm:text-[14px] text-[#667085]"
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
            <button
              type="button"
              onClick={backToAreas}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              Incubation
            </button>
            <span className="text-[#98a2b3]" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#101828]">
              Incubation Application Form
            </span>
          </nav>

          <h1 className="mt-6 sm:mt-8 font-display font-bold text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.15] tracking-[-0.015em] text-[#101828] uppercase">
            ATIRC INCUBATION PROGRAMME
          </h1>
          <p className="mt-3.5 font-sans text-[15px] sm:text-[16.5px] leading-[1.6] text-[#344054] max-w-[660px] mx-auto">
            Have an idea or startup you&apos;d like to develop? Apply to the ATIRC
            Incubation Programme for an opportunity to grow your idea, access support and
            develop solutions to real-world challenges.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        {submittedRefId ? (
          <div className="max-w-[640px] mx-auto rounded-[16px] border border-[#eaecf0] bg-white p-7 sm:p-10 text-center shadow-[0_12px_36px_rgba(16,24,40,0.06)]">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#ecfdf3] border border-[#bbf7d0] text-[#16a34a] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display font-bold text-[26px] sm:text-[30px] leading-[1.2] text-[#101828]">
              Application Submitted
            </h2>
            <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-[#475467]">
              Thank you for applying to the ATIRC Incubation Programme. Your venture{' '}
              <strong className="font-semibold text-[#101828]">{ventureName}</strong>{' '}
              under{' '}
              <strong className="font-semibold text-[#101828]">
                {selectedArea.title}
              </strong>{' '}
              has been received.
            </p>

            <div className="mt-6 rounded-[12px] border border-[#eaecf0] bg-[#f9fafb] p-4 sm:p-5 text-left space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                <span className="font-sans text-[#667085]">Reference ID</span>
                <span className="font-sans font-semibold text-[#101828] tabular-nums">
                  {submittedRefId}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                <span className="font-sans text-[#667085]">Incubation Category</span>
                <span className="font-sans font-medium text-[#101828]">
                  {selectedArea.title}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                <span className="font-sans text-[#667085]">Current Stage</span>
                <span className="font-sans font-medium text-[#101828]">{stage}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                <span className="font-sans text-[#667085]">Confirmation Sent To</span>
                <span className="font-sans font-medium text-[#101828] break-all">
                  {email}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFormAndReturn}
                className="w-full sm:w-auto px-6 py-3 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14.5px] font-medium text-[#344054] transition-colors cursor-pointer"
              >
                Back to Incubation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#track-application')}
                className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[14.5px] font-semibold text-white transition-colors cursor-pointer"
              >
                Track Application
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-12 xl:gap-16 items-start">
            {/* Left Column: 2-Step Application Form */}
            <div className="min-w-0">
              {/* Step Header */}
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                  Kindly fill the form below
                </h2>
                <span className="font-sans text-[13.5px] sm:text-[14px] text-[#475467] whitespace-nowrap shrink-0">
                  Step{' '}
                  <strong className="font-semibold text-[#f31f27]">{step}</strong> of 2
                </span>
              </div>

              {/* 2-Segment Progress Bar */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (step === 2) {
                      setFormError('');
                      setStep(1);
                    }
                  }}
                  className={`text-left group ${step === 2 ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div className="h-[3px] w-full rounded-full bg-[#f31f27] transition-colors" />
                  <span
                    className={`mt-2.5 block font-sans text-[13.5px] sm:text-[14px] transition-colors ${
                      step === 1
                        ? 'font-semibold text-[#101828]'
                        : 'font-medium text-[#f31f27] group-hover:underline'
                    }`}
                  >
                    Incubation Details
                  </span>
                </button>

                <div>
                  <div
                    className={`h-[3px] w-full rounded-full transition-colors ${
                      step === 2 ? 'bg-[#f31f27]' : 'bg-[#f5d5d7]'
                    }`}
                  />
                  <span
                    className={`mt-2.5 block font-sans text-[13.5px] sm:text-[14px] transition-colors ${
                      step === 2
                        ? 'font-semibold text-[#101828]'
                        : 'font-normal text-[#667085]'
                    }`}
                  >
                    Applicant Details
                  </span>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mt-6 rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-4 py-3 font-sans text-[14px] text-[#b42318]"
                >
                  {formError}
                </div>
              )}

              {step === 1 ? (
                <form onSubmit={handleNextStep} className="mt-8 sm:mt-10 space-y-8">
                  {/* Section 1: Idea Details */}
                  <div>
                    <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                      1. Tell Us About Your Incubation Idea
                    </h3>

                    <div className="mt-5 space-y-5">
                      <label className="block">
                        <span className="font-sans text-[14px] font-medium text-[#344054]">
                          Venture / Project Name
                        </span>
                        <input
                          type="text"
                          value={ventureName}
                          onChange={(e) => setVentureName(e.target.value)}
                          placeholder="Enter the name of your idea or startup."
                          className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                        />
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Incubation Category
                          </span>
                          <div className="relative mt-1.5">
                            <select
                              value={categoryId}
                              onChange={(e) => setCategoryId(e.target.value)}
                              className="w-full h-[46px] appearance-none rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-10 font-sans text-[14.5px] text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow cursor-pointer"
                            >
                              {INCUBATION_AREAS.map((area) => (
                                <option key={area.id} value={area.id}>
                                  {area.title}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]"
                            />
                          </div>
                        </label>

                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Current Stage
                          </span>
                          <div className="relative mt-1.5">
                            <select
                              value={stage}
                              onChange={(e) => setStage(e.target.value)}
                              className={`w-full h-[46px] appearance-none rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-10 font-sans text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow cursor-pointer ${
                                stage ? 'text-[#101828]' : 'text-[#98a2b3]'
                              }`}
                            >
                              <option value="">Select your current stage</option>
                              {INCUBATION_STAGES.map((option) => (
                                <option
                                  key={option}
                                  value={option}
                                  className="text-[#101828]"
                                >
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]"
                            />
                          </div>
                        </label>
                      </div>

                      <label className="block">
                        <span className="font-sans text-[14px] font-medium text-[#344054]">
                          Brief Description
                        </span>
                        <textarea
                          rows={5}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Tell us what your idea or business is about."
                          className="mt-1.5 w-full rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 py-3 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow resize-y"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Section 2: Supporting Documents */}
                  <div className="pt-8 border-t border-[#eaecf0]">
                    <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                      2. Upload Supporting Documents
                    </h3>

                    <div className="mt-5 space-y-6">
                      {/* Venture Image / Logo */}
                      <div>
                        <span className="block font-sans text-[14px] font-medium text-[#344054]">
                          Upload Venture Image / Logo
                        </span>
                        <input
                          ref={logoInputRef}
                          type="file"
                          accept=".png,.jpg,.jpeg"
                          onChange={handleLogoChange}
                          className="sr-only"
                        />

                        {logoFile ? (
                          <div className="mt-2 flex items-center justify-between gap-3 rounded-[8px] border border-[#d0d5dd] bg-[#f9fafb] px-4 py-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <FileText
                                className="w-5 h-5 text-[#f31f27] shrink-0"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="font-sans text-[14px] font-medium text-[#101828] truncate">
                                  {logoFile.name}
                                </p>
                                <p className="font-sans text-[12px] text-[#667085]">
                                  {formatFileSize(logoFile.size)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              aria-label="Remove venture image"
                              onClick={() => setLogoFile(null)}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#667085] hover:bg-[#eaecf0] hover:text-[#101828] transition-colors cursor-pointer shrink-0"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => logoInputRef.current?.click()}
                            className="mt-2 w-full h-[54px] rounded-[8px] border border-dashed border-[#d0d5dd] bg-white hover:border-[#f31f27] hover:bg-[#fff8f8] flex items-center justify-center gap-2 font-sans text-[14.5px] font-medium text-[#344054] transition-colors cursor-pointer"
                          >
                            <Paperclip
                              className="w-4 h-4 text-[#475467]"
                              aria-hidden="true"
                            />
                            <span>Attach Document</span>
                          </button>
                        )}
                        <p className="mt-2 font-sans text-[12.5px] text-[#667085]">
                          Max size: 1MB | Allowed formats: PNG, JPG
                        </p>
                        {logoError && (
                          <p className="mt-1 font-sans text-[12.5px] text-[#b42318]">
                            {logoError}
                          </p>
                        )}
                      </div>

                      {/* Startup Pitch Deck */}
                      <div>
                        <span className="block font-sans text-[14px] font-medium text-[#344054]">
                          Startup Pitch Deck
                        </span>
                        <input
                          ref={deckInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleDeckChange}
                          className="sr-only"
                        />

                        {deckFile ? (
                          <div className="mt-2 flex items-center justify-between gap-3 rounded-[8px] border border-[#d0d5dd] bg-[#f9fafb] px-4 py-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <FileText
                                className="w-5 h-5 text-[#f31f27] shrink-0"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="font-sans text-[14px] font-medium text-[#101828] truncate">
                                  {deckFile.name}
                                </p>
                                <p className="font-sans text-[12px] text-[#667085]">
                                  {formatFileSize(deckFile.size)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              aria-label="Remove pitch deck"
                              onClick={() => setDeckFile(null)}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#667085] hover:bg-[#eaecf0] hover:text-[#101828] transition-colors cursor-pointer shrink-0"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => deckInputRef.current?.click()}
                            className="mt-2 w-full h-[54px] rounded-[8px] border border-dashed border-[#d0d5dd] bg-white hover:border-[#f31f27] hover:bg-[#fff8f8] flex items-center justify-center gap-2 font-sans text-[14.5px] font-medium text-[#344054] transition-colors cursor-pointer"
                          >
                            <Paperclip
                              className="w-4 h-4 text-[#475467]"
                              aria-hidden="true"
                            />
                            <span>Attach Document</span>
                          </button>
                        )}
                        <p className="mt-2 font-sans text-[12.5px] text-[#667085]">
                          Max size: 10MB | Allowed formats: PDF, DOC, DOCX
                        </p>
                        {deckError && (
                          <p className="mt-1 font-sans text-[12.5px] text-[#b42318]">
                            {deckError}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Next CTA */}
                  <button
                    type="submit"
                    className="w-full h-[50px] rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[15px] font-semibold text-white transition-colors cursor-pointer shadow-[0_4px_12px_rgba(243,31,39,0.2)]"
                  >
                    Next
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleSubmitApplication}
                  className="mt-8 sm:mt-10 space-y-8"
                >
                  {/* Section 1: Applicant Details */}
                  <div>
                    <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                      1. Let&apos;s Get to Know You
                    </h3>

                    <div className="mt-5 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            First Name
                          </span>
                          <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Enter your first name"
                            className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                          />
                        </label>

                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Last Name
                          </span>
                          <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Enter your last name"
                            className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Email Address
                          </span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                          />
                        </label>

                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Phone Number
                          </span>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+234 800 000 0000"
                            className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Country
                          </span>
                          <div className="relative mt-1.5">
                            <select
                              value={country}
                              onChange={(e) => {
                                setCountry(e.target.value);
                                setStateRegion('');
                              }}
                              className="w-full h-[46px] appearance-none rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-10 font-sans text-[14.5px] text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow cursor-pointer"
                            >
                              {COUNTRIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]"
                            />
                          </div>
                        </label>

                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            State
                          </span>
                          {country === 'Nigeria' ? (
                            <div className="relative mt-1.5">
                              <select
                                value={stateRegion}
                                onChange={(e) => setStateRegion(e.target.value)}
                                className={`w-full h-[46px] appearance-none rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-10 font-sans text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow cursor-pointer ${
                                  stateRegion ? 'text-[#101828]' : 'text-[#98a2b3]'
                                }`}
                              >
                                <option value="">Select</option>
                                {NIGERIAN_STATES.map((st) => (
                                  <option
                                    key={st}
                                    value={st}
                                    className="text-[#101828]"
                                  >
                                    {st}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown
                                aria-hidden="true"
                                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]"
                              />
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={stateRegion}
                              onChange={(e) => setStateRegion(e.target.value)}
                              placeholder="Enter your state or region"
                              className="mt-1.5 w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                            />
                          )}
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Password or Signed-in Notice */}
                  <div className="pt-8 border-t border-[#eaecf0]">
                    <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                      {currentUser ? '2. Account Verification' : '2. Create Password'}
                    </h3>

                    {currentUser ? (
                      <div className="mt-4 flex items-start gap-3 rounded-[10px] border border-[#bbf7d0] bg-[#ecfdf3] px-4 py-3.5">
                        <CheckCircle2
                          className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="font-sans text-[14px] leading-[20px] text-[#166534]">
                          Signed in as{' '}
                          <strong className="font-semibold">{currentUser.name}</strong> (
                          {currentUser.email}). This application will be linked directly
                          to your ATIRC account.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-5 space-y-5">
                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Password
                          </span>
                          <div className="relative mt-1.5">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-11 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                            />
                            <button
                              type="button"
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                              onClick={() => setShowPassword((prev) => !prev)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
                            >
                              {showPassword ? (
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </label>

                        <label className="block">
                          <span className="font-sans text-[14px] font-medium text-[#344054]">
                            Confirm Password
                          </span>
                          <div className="relative mt-1.5">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white pl-3.5 pr-11 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] transition-shadow"
                            />
                            <button
                              type="button"
                              aria-label={
                                showConfirmPassword
                                  ? 'Hide confirm password'
                                  : 'Show confirm password'
                              }
                              onClick={() => setShowConfirmPassword((prev) => !prev)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setFormError('');
                        setStep(1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="sm:w-[140px] h-[50px] rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] inline-flex items-center justify-center gap-2 font-sans text-[14.5px] font-medium text-[#344054] transition-colors cursor-pointer shrink-0"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="flex-1 h-[50px] rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[15px] font-semibold text-white transition-colors cursor-pointer shadow-[0_4px_12px_rgba(243,31,39,0.2)]"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Sticky Selected-Area Preview Card */}
            <aside className="lg:sticky lg:top-[112px]">
              <div className="relative rounded-[14px] overflow-hidden bg-[#101828] aspect-[4/4.6] sm:aspect-[4/4.4] min-h-[380px] sm:min-h-[450px] flex flex-col justify-between shadow-[0_14px_38px_rgba(16,24,40,0.12)]">
                <img
                  key={selectedArea.id}
                  src={selectedArea.image}
                  alt={selectedArea.title}
                  className={`absolute inset-0 w-full h-full object-cover blur-[3px] scale-[1.08] transition-all duration-300 ${selectedArea.imageClassName ?? 'object-center'}`}
                />

                {/* Soft scrim matching frosted editorial card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 via-[48%] to-black/15"
                />

                {/* Top-left white ATIRC logo badge */}
                <div className="relative z-10 p-6 sm:p-7">
                  <div className="inline-flex items-center rounded-[6px] bg-white px-3 py-1.5 shadow-[0_4px_12px_rgba(16,24,40,0.14)]">
                    <AtircLogo variant="dark" className="w-[82px] h-[22px]" />
                  </div>
                </div>

                {/* Bottom Selected Area Title & Description */}
                <div className="relative z-10 p-6 sm:p-7">
                  <h3 className="font-display font-bold text-[28px] sm:text-[32px] leading-[1.15] text-white">
                    {selectedArea.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[14.5px] leading-[1.55] text-white/92">
                    {selectedArea.description}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
