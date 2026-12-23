import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Layers,
  X,
} from 'lucide-react';
import { AtircMark } from './AtircLogo';
import { TestimonialsSection } from './TestimonialsSection';
import { FaqSection } from './FaqSection';
import { CONSULTANCY_SERVICES, ConsultancyService } from '../data/consultancy';
import { AuthenticatedUser } from './AuthModal';

interface ConsultancyPageProps {
  currentUser?: AuthenticatedUser | null;
  onNavigate: (href: string) => void;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  organization: string;
  serviceTitle: string;
  message: string;
}

export const ConsultancyPage: React.FC<ConsultancyPageProps> = ({
  currentUser = null,
  onNavigate,
}) => {
  const [activeService, setActiveService] = useState<ConsultancyService | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryRef, setInquiryRef] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    organization: '',
    serviceTitle: CONSULTANCY_SERVICES[0].title,
    message: '',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
        setInquiryOpen(false);
        setInquiryRef(null);
        setFormError('');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const openInquiryModal = (serviceTitle?: string) => {
    setActiveService(null);
    setInquiryRef(null);
    setFormError('');
    setForm({
      fullName: currentUser?.name ?? '',
      email: currentUser?.email ?? '',
      organization: '',
      serviceTitle: serviceTitle ?? CONSULTANCY_SERVICES[0].title,
      message: '',
    });
    setInquiryOpen(true);
  };

  const closeAllModals = () => {
    setActiveService(null);
    setInquiryOpen(false);
    setInquiryRef(null);
    setFormError('');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email address, and project brief.');
      return;
    }
    setFormError('');
    const suffix = String(Math.floor(100 + Math.random() * 900));
    setInquiryRef(`CON-2026-${suffix}`);
  };

  const scrollToServices = () => {
    document
      .getElementById('consultancy-services')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full bg-white">
      {/* Full-bleed Dark Photographic Hero */}
      <section className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] -mt-[68px] sm:-mt-[88px] pt-[128px] sm:pt-[176px] pb-16 sm:pb-24 overflow-hidden flex items-center justify-center bg-[#180405] text-white">
        <img
          src="/assets/contact-portrait.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(24,4,5,0.72)_0%,rgba(24,4,5,0.52)_42%,rgba(16,2,3,0.88)_100%)]"
        />

        <div className="relative z-10 w-full max-w-[820px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 font-sans text-[13.5px] sm:text-[14px] text-white/80 mb-5 sm:mb-6"
          >
            <button
              type="button"
              onClick={() => onNavigate('#what-we-do')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              What We Do
            </button>
            <span className="text-white/55" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-white">Consultancy</span>
          </nav>

          <h1 className="font-display font-bold text-[36px] sm:text-[52px] lg:text-[62px] leading-[1.12] tracking-[-0.02em] text-white text-balance">
            Expertise That Moves
            <br />
            <span className="italic font-normal text-[#f31f27]">Ideas</span> Forward.
          </h1>

          <p className="mt-5 sm:mt-6 max-w-[600px] font-sans text-[15.5px] sm:text-[17.5px] leading-[1.6] text-white/90">
            We work with organisations to address challenges, develop solutions and turn
            knowledge into meaningful results.
          </p>

          <div className="mt-8 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => openInquiryModal()}
              className="inline-flex items-center justify-center h-[48px] px-7 rounded-[6px] bg-[#f31f27] hover:bg-[#cf1c25] active:bg-[#b5171f] font-sans text-[14.5px] font-semibold text-white shadow-[0_8px_24px_rgba(243,31,39,0.28)] transition-colors cursor-pointer"
            >
              Work With Us
            </button>
            <button
              type="button"
              onClick={scrollToServices}
              className="inline-flex items-center justify-center h-[48px] px-7 rounded-[6px] bg-white hover:bg-[#f9fafb] font-sans text-[14.5px] font-semibold text-[#101828] transition-colors cursor-pointer"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>

      {/* About Our Consultancy Split Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.015em] text-[#101828]">
              About Our Consultancy
            </h2>
            <p className="mt-5 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#475467]">
              At ATIRC, we bring knowledge, research and technical expertise together to
              help organisations solve problems and achieve their goals. Through our
              consultancy services, we collaborate with institutions, businesses and
              organisations to understand their needs and provide practical support that
              creates lasting value.
            </p>
            <p className="mt-4 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#475467]">
              The goal is to help businesses enhance their operational efficiencies and
              stay ahead of technological trends through customized, innovative solutions.
            </p>
          </div>

          <div className="w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-[#f2f4f7] shadow-[0_18px_46px_rgba(16,24,40,0.1)]">
            <img
              src="/assets/about/story-1.png"
              alt="ATIRC consultancy team collaborating around a laptop"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Dark Maroon Our Services Band */}
      <section
        id="consultancy-services"
        className="relative w-full bg-[#240304] text-white py-16 sm:py-20 lg:py-24 overflow-hidden scroll-mt-20"
      >
        {/* Subtle warm maroon atmospheric glow matching Figma */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 45% at 50% 0%, rgba(112,15,20,0.42) 0%, rgba(36,3,4,0) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[680px] mx-auto text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[6px] bg-white text-[#cf1c25] font-sans font-semibold text-[11.5px] sm:text-[12px] uppercase tracking-[0.06em] shadow-[0_6px_18px_rgba(0,0,0,0.18)]">
              <AtircMark className="w-4 h-4 shrink-0" color="#F3212B" />
              <span>OUR SERVICES</span>
            </span>

            <h2 className="mt-5 font-display font-bold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.015em] text-white text-balance">
              How We Can Support Your Organisation
            </h2>

            <p className="mt-3.5 font-sans text-[15px] sm:text-[16.5px] leading-[1.6] text-white/85">
              Explore our range of technology consulting services designed to help your
              organisation work smarter, stay secure and get more from technology.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CONSULTANCY_SERVICES.map((service) => (
              <article
                key={service.id}
                onClick={() => setActiveService(service)}
                className="group relative rounded-[14px] overflow-hidden bg-[#120405] border border-white/10 aspect-[4/4.2] min-h-[330px] sm:min-h-[430px] flex flex-col justify-end cursor-pointer shadow-[0_12px_34px_rgba(0,0,0,0.28)]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${service.imageClassName ?? 'object-center'}`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/68 via-[36%] to-transparent"
                />

                <div className="relative z-10 p-5 sm:p-8 flex flex-col items-start gap-4">
                  <h3 className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.22] text-white max-w-[440px]">
                    {service.title}
                  </h3>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveService(service);
                    }}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[8px] border border-white/35 bg-black/35 backdrop-blur-[4px] hover:bg-[#f31f27] hover:border-[#f31f27] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Testimonials Section */}
      <TestimonialsSection />

      {/* Shared FAQ Section */}
      <div className="w-full bg-white">
        <FaqSection onContactSupport={() => onNavigate('#contact')} />
      </div>

      {/* Service Details Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101828]/60 backdrop-blur-[2px]"
          onClick={closeAllModals}
        >
          <div
            className="w-full max-w-[600px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white border border-[#eaecf0] shadow-[0_24px_64px_rgba(16,24,40,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[200px] sm:h-[220px] w-full overflow-hidden bg-[#180405]">
              <img
                src={activeService.image}
                alt={activeService.title}
                className={`w-full h-full object-cover ${activeService.imageClassName ?? 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
              />
              <button
                type="button"
                aria-label="Close service details"
                onClick={closeAllModals}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-white/80">
                  Consultancy Service
                </p>
                <h2
                  id="service-detail-title"
                  className="mt-1 font-display font-bold text-[22px] sm:text-[26px] leading-[1.2]"
                >
                  {activeService.title}
                </h2>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <p className="font-sans text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#344054]">
                {activeService.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-[10px] border border-[#f2f4f7] bg-[#f9fafb] px-3.5 py-3 flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#cf1c25] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] text-[#667085]">Engagement Model</p>
                    <p className="font-sans text-[13.5px] font-medium text-[#101828]">
                      {activeService.engagementModel}
                    </p>
                  </div>
                </div>
                <div className="rounded-[10px] border border-[#f2f4f7] bg-[#f9fafb] px-3.5 py-3 flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#cf1c25] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] text-[#667085]">Typical Timeline</p>
                    <p className="font-sans text-[13.5px] font-medium text-[#101828]">
                      {activeService.typicalTimeline}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-sans font-semibold text-[14px] text-[#101828] mb-3">
                  Key Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-sans text-[14px] text-[#475467]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#ecfdf3] text-[#16a34a] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.4} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-[#f2f4f7] bg-[#fcfcfd] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeAllModals}
                className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => openInquiryModal(activeService.title)}
                className="px-5 py-2.5 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[14px] font-semibold text-white transition-colors cursor-pointer"
              >
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Work With Us / Consultation Request Modal */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultancy-inquiry-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101828]/60 backdrop-blur-[2px]"
          onClick={closeAllModals}
        >
          <div
            className="w-full max-w-[580px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white border border-[#eaecf0] shadow-[0_24px_64px_rgba(16,24,40,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 border-b border-[#f2f4f7] flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-[#cf1c25]">
                  Work With Us
                </p>
                <h2
                  id="consultancy-inquiry-title"
                  className="mt-1 font-display font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#101828]"
                >
                  Request a Consultation
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close consultation form"
                onClick={closeAllModals}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {inquiryRef ? (
              <div className="p-6 sm:p-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#ecfdf3] border border-[#bbf7d0] text-[#16a34a] flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display font-bold text-[22px] text-[#101828]">
                  Inquiry Received
                </h3>
                <p className="mt-2 font-sans text-[14.5px] leading-[22px] text-[#475467] max-w-[420px] mx-auto">
                  Thank you for reaching out regarding{' '}
                  <strong className="font-semibold text-[#101828]">
                    {form.serviceTitle}
                  </strong>
                  . Our advisory team will respond to{' '}
                  <strong className="font-semibold text-[#101828] break-all">
                    {form.email}
                  </strong>{' '}
                  (Ref: <span className="tabular-nums">{inquiryRef}</span>).
                </p>
                <button
                  type="button"
                  onClick={closeAllModals}
                  className="mt-6 px-6 py-2.5 rounded-[8px] bg-[#801719] hover:bg-[#661214] font-sans text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="p-5 sm:p-6 space-y-4">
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
                      placeholder="Your name"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Work Email <span className="text-[#f31f27]">*</span>
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@organisation.com"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Organisation
                  </span>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, organization: e.target.value }))
                    }
                    placeholder="Company, agency, or institution"
                    className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    Service of Interest
                  </span>
                  <select
                    value={form.serviceTitle}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, serviceTitle: e.target.value }))
                    }
                    className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14px] text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                  >
                    {CONSULTANCY_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] font-medium text-[#344054]">
                    How can we help? <span className="text-[#f31f27]">*</span>
                  </span>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell us about your challenge, goals, and preferred timeline..."
                    className="mt-1.5 w-full rounded-[8px] border border-[#d0d5dd] px-3.5 py-2.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] resize-y"
                  />
                </label>

                <div className="pt-2 border-t border-[#f2f4f7] flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeAllModals}
                    className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[14px] font-semibold text-white transition-colors cursor-pointer"
                  >
                    Send Request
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
