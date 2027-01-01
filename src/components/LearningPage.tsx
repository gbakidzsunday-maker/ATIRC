import React, { useEffect, useMemo, useState } from 'react';
import {
  AlarmClock,
  ArrowRight,
  BookOpen,
  Bot,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  CreditCard,
  Database,
  GitBranch,
  GraduationCap,
  Info,
  LayoutGrid,
  List,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Minus,
  Network,
  Palette,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { AtircLogo, AtircMark } from './AtircLogo';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { AuthenticatedUser } from './AuthModal';
import {
  COURSE_CATEGORIES,
  COURSE_DURATION_BUCKETS,
  COURSE_LEVELS,
  COURSE_TYPES,
  COURSES,
  CourseCategoryId,
  CourseDurationBucket,
  CourseItem,
  CourseLevel,
  CourseType,
  formatNaira,
  getCourseDetailMeta,
  LEARNER_FEEDBACKS,
  LEARNING_FAQS,
} from '../data/courses';
import {
  generatePaystackReference,
  isPaystackConfigured,
  openPaystackPopup,
  recordCourseEnrolment,
  verifyPaystackTransaction,
} from '../lib/paystack';

type LearningView = 'landing' | 'catalog' | 'detail';

interface LearningPageProps {
  currentUser?: AuthenticatedUser | null;
  onNavigate: (href: string) => void;
  onRequestEnrolAuth?: (courseId: string) => void;
  autoOpenEnrolCourseId?: string | null;
  onClearAutoOpenEnrol?: () => void;
}

interface EnrolFormState {
  fullName: string;
  email: string;
  phone: string;
  experience: string;
}

const MAX_PRICE = Math.max(...COURSES.map((c) => c.price));
const COURSES_PER_PAGE = 9;

const CATEGORY_ICON_MAP: Record<
  CourseCategoryId,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  'animation-games': Bot,
  'cyber-security': ShieldCheck,
  'software-dev': Code2,
  'project-management': Box,
  'computer-networking': Network,
  'uiux-graphic-design': Palette,
  'devops-cicd': GitBranch,
  'ai-ml-ds': Sparkles,
  'data-analytics': Database,
  'iot-robotics': Box,
};

const AVATAR_STACK = [
  '/assets/about/team-lasisi-full.png',
  '/assets/careers/apply-portrait.png',
  '/assets/about/val-woman-blue.png',
  '/assets/login-portrait.png',
];

const NoCoursesIllustration: React.FC = () => (
  <div
    aria-hidden="true"
    className="mx-auto w-[112px] h-[112px] sm:w-[120px] sm:h-[120px] rounded-full bg-[#f5f6f8] flex items-center justify-center"
  >
    <svg viewBox="0 0 88 88" className="w-[70px] h-[70px]" fill="none">
      <rect
        x="22"
        y="18"
        width="40"
        height="52"
        rx="4"
        transform="rotate(-5 22 18)"
        fill="#e5e7eb"
      />
      <rect x="26" y="18" width="40" height="52" rx="4" fill="#ffffff" />
      <rect x="34" y="54" width="24" height="3.5" rx="1.75" fill="#e5e7eb" />
      <rect x="38" y="60.5" width="16" height="3" rx="1.5" fill="#e5e7eb" />
      <circle cx="46" cy="36" r="10.5" fill="#6b7280" />
      <path
        d="M42.2 32.2L49.8 39.8M49.8 32.2L42.2 39.8"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

const FacebookIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
  </svg>
);

const XBrandIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
    <path d="M18.2 2h3.3l-7.2 8.2L22.8 22h-6.6l-5.2-6.8L5 22H1.7l7.7-8.8L1.2 2H8l4.7 6.2L18.2 2Zm-1.2 18h1.8L7.1 3.9H5.2L17 20Z" />
  </svg>
);

const WhatsAppIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.5-8.4ZM12 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.1 12C2.1 6.5 6.5 2.1 12 2.1c2.6 0 5.1 1 7 2.9a9.8 9.8 0 0 1 2.9 7c0 5.5-4.4 9.9-9.9 9.9Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2.1-.8 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.2-.6-.4Z" />
  </svg>
);

const CheckboxRow: React.FC<{
  checked: boolean;
  label: string;
  count?: number;
  highlightWhenChecked?: boolean;
  onChange: () => void;
}> = ({ checked, label, count, highlightWhenChecked = true, onChange }) => (
  <label className="flex items-center justify-between gap-2 py-1 cursor-pointer group select-none">
    <span className="flex items-center gap-2.5 min-w-0">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`w-[18px] h-[18px] rounded-[5px] border flex items-center justify-center shrink-0 transition-colors ${
          checked
            ? 'bg-[#f31f27] border-[#f31f27] text-white'
            : 'bg-white border-[#c2c8d0] group-hover:border-[#801719]'
        }`}
      >
        {checked && <Check className="w-3 h-3" strokeWidth={3} />}
      </span>
      <span
        className={`font-sans text-[13.5px] leading-[19px] truncate transition-colors ${
          checked && highlightWhenChecked
            ? 'font-medium text-[#f31f27]'
            : 'text-[#344054] group-hover:text-[#101828]'
        }`}
      >
        {label}
      </span>
    </span>
    {typeof count === 'number' && (
      <span className="font-sans text-[12.5px] text-[#667085] tabular-nums shrink-0">
        ({count})
      </span>
    )}
  </label>
);

const LearningFaqSection: React.FC<{ onContactSupport: () => void }> = ({
  onContactSupport,
}) => {
  const [openId, setOpenId] = useState<string | null>(LEARNING_FAQS[0].id);

  return (
    <section
      id="faq"
      className="w-full bg-white py-16 sm:py-20 lg:py-[104px] px-4 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 mb-10 sm:mb-14">
          <div>
            <EyebrowChip
              surface="white"
              className="mb-4 sm:mb-5 rounded-[6px] uppercase tracking-[0.08em]"
            >
              FAQ
            </EyebrowChip>
            <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.15] text-charcoal">
              <span className="font-bold">Got Questions?</span>
              <br />
              <span className="font-normal text-faq-muted">We Have Answers.</span>
            </h2>
          </div>

          <p className="max-w-[460px] lg:max-w-[440px] xl:max-w-[480px] font-sans font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[24px] sm:leading-[26px] text-charcoal/85">
            Have questions about <strong className="font-bold text-charcoal">ATIRC</strong>, our
            programmes or how to get involved? Find helpful answers to some of the most common
            questions below.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 sm:gap-10 lg:gap-10 xl:gap-[56px]">
          <div className="w-full lg:flex-1 lg:min-w-0 xl:max-w-[696px] flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
            {LEARNING_FAQS.map((item) => {
              const isOpen = openId === item.id;
              const isFirst = item.id === 'learn-faq-1';
              const parts = isFirst ? item.question.split('ATIRC') : null;
              return (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-border-faq bg-white shadow-[0_6px_22px_rgba(19,3,4,0.03)] atirc-faq-ring overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className={`w-full px-4 sm:px-[28px] lg:px-[32px] flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer hover:bg-hero-panel/60 transition-colors ${
                      isOpen
                        ? 'pt-5 sm:pt-[26px] pb-3 sm:pb-3.5'
                        : 'min-h-[68px] sm:min-h-[80px] lg:min-h-[86px] py-4 sm:py-[20px]'
                    }`}
                  >
                    <span className="font-sans font-semibold text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.35] sm:leading-[27px] text-charcoal">
                      {parts ? (
                        <>
                          {parts[0]}
                          <span className="text-atirc-red-mid">ATIRC</span>
                          {parts[1]}
                        </>
                      ) : (
                        item.question
                      )}
                    </span>
                    <span className="shrink-0 text-charcoal" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="w-[16px] h-[16px]" strokeWidth={2} />
                      ) : (
                        <Plus className="w-[16px] h-[16px]" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-[28px] lg:px-[32px] pb-5 sm:pb-[26px] pt-0">
                      <p className="font-sans font-normal text-[14px] sm:text-[15.5px] leading-[22px] sm:leading-[24px] text-charcoal/80">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="relative w-full max-w-[528px] mx-auto lg:mx-0 lg:w-[41%] lg:max-w-[528px] aspect-square min-h-[310px] sm:min-h-[420px] rounded-[16px] overflow-hidden p-7 sm:p-11 lg:p-10 xl:p-12 flex flex-col justify-between shrink-0 text-white shadow-[0_18px_46px_rgba(48,5,5,0.22)]">
            <img
              src="/assets/media/image_4d0d73b7.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(19,3,4,0)_0%,rgba(19,3,4,0.12)_50%,rgba(19,3,4,0.52)_100%)]"
            />

            <div className="relative z-10 inline-flex items-center self-start bg-white rounded-[6px] px-3 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_22px_rgba(0,0,0,0.2)]">
              <AtircLogo variant="dark" className="h-[22px] sm:h-[28px]" />
            </div>

            <div className="relative z-10 mt-5 sm:mt-10">
              <h3 className="font-display font-bold text-[22px] sm:text-[26px] xl:text-[28px] leading-[28px] sm:leading-[34px] text-white mb-2 sm:mb-3">
                Still Have Questions?
              </h3>
              <p className="font-sans font-normal text-[13.5px] sm:text-[15px] leading-[20px] sm:leading-[23px] text-white/95 mb-4 sm:mb-6">
                Didn&apos;t find what you&apos;re looking for? Our team is happy to answer your
                questions and help you find the information you need.
              </p>

              <Button
                variant="white"
                onClick={onContactSupport}
                className="w-full h-[48px] sm:h-[54px] text-[15px] sm:text-[16px] font-semibold text-charcoal rounded-[8px] shadow-[0_6px_18px_rgba(0,0,0,0.2)]"
              >
                Contact Support
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

const CourseCard: React.FC<{
  course: CourseItem;
  layout?: 'grid' | 'list';
  showSummaryLevel?: boolean;
  onSelect: (course: CourseItem) => void;
}> = ({ course, layout = 'grid', showSummaryLevel = false, onSelect }) => {
  const isFree = course.price <= 0;
  const levelText = showSummaryLevel ? course.levelsSummary : course.level;

  if (layout === 'list') {
    return (
      <article
        onClick={() => onSelect(course)}
        className="group rounded-[14px] border border-[#eaecf0] bg-white hover:border-[#d0d5dd] shadow-[0_4px_16px_rgba(16,24,40,0.04)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.08)] p-3.5 sm:p-4 flex flex-col sm:flex-row gap-4 sm:gap-5 cursor-pointer transition-[border-color,box-shadow] duration-200"
      >
        <div className="relative w-full sm:w-[230px] lg:w-[260px] h-[180px] sm:h-[164px] rounded-[10px] overflow-hidden bg-[#f2f4f7] shrink-0">
          <img
            src={course.image}
            alt={course.title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${course.imageClassName ?? 'object-center'}`}
          />
          <span className="absolute top-3 left-3 max-w-[calc(100%-24px)] truncate px-2.5 py-1 rounded-[5px] bg-[#101828]/88 text-white font-sans text-[11px] font-medium backdrop-blur-sm">
            {course.categoryLabel}
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between gap-3 py-0.5">
          <div>
            <h3 className="font-display font-bold text-[19px] sm:text-[21px] leading-[1.28] text-[#101828] group-hover:text-[#801719] transition-colors">
              {course.title}
            </h3>
            <p className="mt-1.5 font-sans text-[14px] leading-[21px] text-[#475467] line-clamp-2">
              {course.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[13px] text-[#475467]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#801719] shrink-0" strokeWidth={1.9} />
                <span>{course.duration}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#801719] shrink-0" strokeWidth={1.9} />
                <span>{levelText}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#801719] shrink-0" strokeWidth={1.9} />
                <span>{course.type}</span>
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#f2f4f7] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              {course.originalPrice && !isFree && (
                <span className="font-sans text-[13px] text-[#98a2b3] line-through tabular-nums">
                  {formatNaira(course.originalPrice)}
                </span>
              )}
              <span className="font-sans font-bold text-[16px] text-[#16a34a] tabular-nums">
                {formatNaira(course.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(course);
              }}
              className="inline-flex items-center gap-1 font-sans text-[13.5px] font-semibold text-[#101828] hover:text-[#f31f27] transition-colors cursor-pointer"
            >
              <span>View More</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => onSelect(course)}
      className="group rounded-[14px] border border-[#eaecf0] bg-white hover:border-[#d0d5dd] shadow-[0_6px_22px_rgba(16,24,40,0.04)] hover:shadow-[0_14px_34px_rgba(16,24,40,0.09)] overflow-hidden flex flex-col cursor-pointer transition-[border-color,box-shadow] duration-200"
    >
      <div className="p-3 pb-0">
        <div className="relative w-full aspect-[16/10] rounded-[10px] overflow-hidden bg-[#f2f4f7]">
          <img
            src={course.image}
            alt={course.title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${course.imageClassName ?? 'object-center'}`}
          />
          <span className="absolute top-2.5 left-2.5 max-w-[calc(100%-20px)] truncate px-2.5 py-1 rounded-[5px] bg-[#101828]/88 text-white font-sans text-[11px] font-medium backdrop-blur-sm">
            {course.categoryLabel}
          </span>
        </div>
      </div>

      <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-[17.5px] sm:text-[18.5px] leading-[1.3] text-[#101828] group-hover:text-[#801719] transition-colors line-clamp-1">
            {course.title}
          </h3>
          <p className="mt-1 font-sans text-[13px] leading-[19px] text-[#667085] line-clamp-1">
            {course.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-[12.5px] text-[#475467]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#801719] shrink-0" strokeWidth={2} />
              <span>{course.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#801719] shrink-0" strokeWidth={2} />
              <span>{levelText}</span>
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#f2f4f7] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            {course.originalPrice && !isFree && (
              <span className="font-sans text-[12.5px] text-[#98a2b3] line-through tabular-nums truncate">
                {formatNaira(course.originalPrice)}
              </span>
            )}
            <span className="font-sans font-bold text-[14.5px] text-[#16a34a] tabular-nums">
              {formatNaira(course.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(course);
            }}
            className="font-sans text-[12.5px] font-semibold text-[#101828] hover:text-[#f31f27] transition-colors shrink-0 cursor-pointer"
          >
            View More
          </button>
        </div>
      </div>
    </article>
  );
};

export const LearningPage: React.FC<LearningPageProps> = ({
  currentUser = null,
  onNavigate,
  onRequestEnrolAuth,
  autoOpenEnrolCourseId = null,
  onClearAutoOpenEnrol,
}) => {
  const [view, setView] = useState<LearningView>('landing');
  const [previousView, setPreviousView] = useState<'landing' | 'catalog'>('landing');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [expandedModuleIdx, setExpandedModuleIdx] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [activeCategoryHighlight, setActiveCategoryHighlight] =
    useState<CourseCategoryId>('animation-games');

  // Search state
  const [landingSearch, setLandingSearch] = useState('');
  const [catalogSearch, setCatalogSearch] = useState('');

  // Catalog view & filters
  const [filterOpen, setFilterOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');
  const [popularOnly, setPopularOnly] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<CourseCategoryId[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<CourseLevel[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<CourseType[]>([]);
  const [priceFilterMode, setPriceFilterMode] = useState<'all' | 'paid' | 'free'>('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [selectedDurations, setSelectedDurations] = useState<CourseDurationBucket[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Accordion UI state inside Filter sidebar
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [openSections, setOpenSections] = useState({
    courses: true,
    level: true,
    type: true,
    price: true,
    duration: true,
  });

  // Feedback carousel
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  // Enrolment Form Modal (triggered after auth check on Course Details page)
  const [enrolModalCourse, setEnrolModalCourse] = useState<CourseItem | null>(null);
  const [enrolRef, setEnrolRef] = useState<string | null>(null);
  const [enrolError, setEnrolError] = useState('');
  const [enrolNotice, setEnrolNotice] = useState('');
  const [paymentChannel, setPaymentChannel] = useState<string | null>(null);
  const [paymentStage, setPaymentStage] = useState<'idle' | 'opening' | 'popup' | 'verifying'>('idle');
  const [enrolForm, setEnrolForm] = useState<EnrolFormState>({
    fullName: '',
    email: '',
    phone: '',
    experience: 'Beginner',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && paymentStage === 'idle') {
        setEnrolModalCourse(null);
        setEnrolRef(null);
        setEnrolError('');
        setEnrolNotice('');
        setPaymentChannel(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [paymentStage]);

  // Automatically open Enrolment modal after user completes "Continue to Enrolment" sign-in
  useEffect(() => {
    if (!autoOpenEnrolCourseId || !currentUser) return;
    const match = COURSES.find((c) => c.id === autoOpenEnrolCourseId);
    if (match) {
      setSelectedCourse(match);
      setView('detail');
      setEnrolModalCourse(match);
      setEnrolRef(null);
      setEnrolError('');
      setEnrolForm({
        fullName: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone ?? '',
        experience: match.level,
      });
    }
    onClearAutoOpenEnrol?.();
  }, [autoOpenEnrolCourseId, currentUser, onClearAutoOpenEnrol]);

  const featuredCourses = useMemo(
    () => COURSES.filter((c) => c.featured).slice(0, 6),
    []
  );

  // Facet counts computed from full COURSES list
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of COURSES) counts[c.categoryId] = (counts[c.categoryId] ?? 0) + 1;
    return counts;
  }, []);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of COURSES) counts[c.type] = (counts[c.type] ?? 0) + 1;
    return counts;
  }, []);

  const durationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of COURSES) counts[c.durationBucket] = (counts[c.durationBucket] ?? 0) + 1;
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (popularOnly && !course.popular) return false;
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(course.categoryId)
      ) {
        return false;
      }
      if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) {
        return false;
      }
      if (selectedTypes.length > 0 && !selectedTypes.includes(course.type)) {
        return false;
      }
      if (priceFilterMode === 'paid' && course.price <= 0) return false;
      if (priceFilterMode === 'free' && course.price > 0) return false;
      if (course.price < minPrice || course.price > maxPrice) return false;
      if (
        selectedDurations.length > 0 &&
        !selectedDurations.includes(course.durationBucket)
      ) {
        return false;
      }
      if (q) {
        const haystack =
          `${course.title} ${course.categoryLabel} ${course.description} ${course.level} ${course.type}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    catalogSearch,
    popularOnly,
    selectedCategories,
    selectedLevels,
    selectedTypes,
    priceFilterMode,
    minPrice,
    maxPrice,
    selectedDurations,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / COURSES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = filteredCourses.slice(
    (safePage - 1) * COURSES_PER_PAGE,
    safePage * COURSES_PER_PAGE
  );

  const hasActiveFilters =
    popularOnly ||
    selectedCategories.length > 0 ||
    selectedLevels.length > 0 ||
    selectedTypes.length > 0 ||
    priceFilterMode !== 'all' ||
    minPrice > 0 ||
    maxPrice < MAX_PRICE ||
    selectedDurations.length > 0 ||
    catalogSearch.trim().length > 0;

  const resetAllFilters = () => {
    setPopularOnly(false);
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSelectedTypes([]);
    setPriceFilterMode('all');
    setMinPrice(0);
    setMaxPrice(MAX_PRICE);
    setSelectedDurations([]);
    setCatalogSearch('');
    setCurrentPage(1);
  };

  const openCatalog = (opts?: {
    query?: string;
    categoryId?: CourseCategoryId;
    openFilters?: boolean;
  }) => {
    if (typeof opts?.query === 'string') setCatalogSearch(opts.query);
    if (opts?.categoryId) {
      setSelectedCategories([opts.categoryId]);
      setActiveCategoryHighlight(opts.categoryId);
    } else if (opts?.categoryId === undefined && !opts?.query) {
      setSelectedCategories([]);
    }
    if (typeof opts?.openFilters === 'boolean') setFilterOpen(opts.openFilters);
    setCurrentPage(1);
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLanding = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLandingSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openCatalog({ query: landingSearch });
  };

  const handleCatalogSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const toggleInArray = <T,>(
    current: T[],
    value: T,
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setter(current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
    setCurrentPage(1);
  };

  const openCourseDetail = (course: CourseItem) => {
    if (view === 'landing' || view === 'catalog') {
      setPreviousView(view);
    }
    setSelectedCourse(course);
    setExpandedModuleIdx(null);
    setCopiedLink(false);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollClick = (course: CourseItem) => {
    if (!currentUser && onRequestEnrolAuth) {
      onRequestEnrolAuth(course.id);
      return;
    }
    setEnrolModalCourse(course);
    setEnrolRef(null);
    setEnrolError('');
    setEnrolForm({
      fullName: currentUser?.name ?? '',
      email: currentUser?.email ?? '',
      phone: currentUser?.phone ?? '',
      experience: course.level,
    });
  };

  const closeEnrolModal = () => {
    if (paymentStage === 'opening' || paymentStage === 'verifying') return;
    setEnrolModalCourse(null);
    setEnrolRef(null);
    setEnrolError('');
    setEnrolNotice('');
    setPaymentChannel(null);
    setPaymentStage('idle');
  };

  const handleCopyCourseLink = (course: CourseItem) => {
    const url = `${window.location.origin}${window.location.pathname}#learning?course=${course.id}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {
        // Ignore clipboard errors in restricted frames.
      });
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleEnrolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrolModalCourse) return;

    const fullName = enrolForm.fullName.trim();
    const email = enrolForm.email.trim();
    const phone = enrolForm.phone.trim();

    if (!fullName || !email) {
      setEnrolError('Please enter your full name and email address to continue.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEnrolError('Please enter a valid email address for your payment receipt.');
      return;
    }

    setEnrolError('');
    setEnrolNotice('');

    // Free courses bypass Paystack checkout directly.
    if (enrolModalCourse.price <= 0) {
      const ref = generatePaystackReference();
      recordCourseEnrolment({
        id: ref,
        courseId: enrolModalCourse.id,
        courseTitle: enrolModalCourse.title,
        learnerName: fullName,
        learnerEmail: email,
        learnerPhone: phone,
        amount: 0,
        paymentState: 'Free',
      });
      setPaymentChannel(null);
      setEnrolRef(ref);
      return;
    }

    if (!isPaystackConfigured()) {
      setEnrolError(
        'Paystack checkout is not configured yet. Add VITE_PAYSTACK_PUBLIC_KEY in your environment variables (AI Studio Secrets or Vercel) to launch the Paystack payment popup.'
      );
      return;
    }

    const reference = generatePaystackReference();
    const course = enrolModalCourse;
    setPaymentStage('opening');

    try {
      await openPaystackPopup({
        email,
        fullName,
        phone,
        courseId: course.id,
        courseTitle: course.title,
        amountNaira: course.price,
        reference,
        onSuccess: (response) => {
          setPaymentStage('verifying');
          void verifyPaystackTransaction(response.reference || reference, course.price)
            .then((result) => {
              if (!result.verified) {
                setEnrolError(
                  result.error ||
                    'Payment could not be verified. Contact support with reference ' +
                      (response.reference || reference)
                );
                setPaymentStage('idle');
                return;
              }
              recordCourseEnrolment({
                id: response.reference || reference,
                courseId: course.id,
                courseTitle: course.title,
                learnerName: fullName,
                learnerEmail: email,
                learnerPhone: phone,
                amount: course.price,
                paymentState: 'Paid',
              });
              setPaymentChannel(result.channel ?? 'Paystack');
              setEnrolRef(response.reference || reference);
              setPaymentStage('idle');
            })
            .catch(() => {
              setEnrolError(
                'Payment verification failed. Contact support with reference ' +
                  (response.reference || reference)
              );
              setPaymentStage('idle');
            });
        },
        onClose: () => {
          setPaymentStage('idle');
          setEnrolNotice('Payment popup closed before completion. You can try again anytime.');
        },
      });
      setPaymentStage('popup');
    } catch (err) {
      setPaymentStage('idle');
      setEnrolError(
        err instanceof Error
          ? err.message
          : 'Could not launch Paystack checkout. Please try again.'
      );
    }
  };

  const detailMeta = selectedCourse ? getCourseDetailMeta(selectedCourse) : null;
  const discountPercent =
    selectedCourse?.originalPrice && selectedCourse.price > 0
      ? Math.round(
          ((selectedCourse.originalPrice - selectedCourse.price) /
            selectedCourse.originalPrice) *
            100
        )
      : 0;

  const activeFeedback = LEARNER_FEEDBACKS[feedbackIndex];
  const visibleCategories = showAllCategories
    ? COURSE_CATEGORIES
    : COURSE_CATEGORIES.slice(0, 3);

  const minPercent = (minPrice / MAX_PRICE) * 100;
  const maxPercent = (maxPrice / MAX_PRICE) * 100;

  return (
    <div className="w-full bg-white">
      {view === 'landing' ? (
        <>
          {/* Split Hero matching Figma reference (Frame 2087328409) */}
          <section className="relative w-full overflow-x-clip bg-white -mt-[68px] sm:-mt-[88px] pt-[98px] sm:pt-[124px]">
            {/* Right #771F02 illustrated backdrop extending behind the top nav */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-[41.6%] bg-[#771F02] overflow-hidden"
            >
              <img
                src="/assets/aistudio/image_272154ca.png"
                alt=""
                className="w-full h-full object-cover object-bottom"
              />
            </div>

            <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 lg:pt-4 pb-16 sm:pb-20 lg:pb-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-end">
                {/* Left Copy + Search */}
                <div className="lg:col-span-6 lg:self-center lg:py-20 xl:py-24">
                  <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-1.5 font-sans text-[13px] sm:text-[14px] text-[#667085] mb-4 sm:mb-5"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('#home')}
                      className="hover:text-[#101828] transition-colors cursor-pointer"
                    >
                      Home
                    </button>
                    <span aria-hidden="true">/</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('#what-we-do')}
                      className="hover:text-[#101828] transition-colors cursor-pointer"
                    >
                      What We Do
                    </button>
                    <span aria-hidden="true">/</span>
                    <span className="font-semibold text-[#101828]">Learning</span>
                  </nav>

                  <h1 className="font-display font-bold text-[38px] sm:text-[50px] lg:text-[56px] xl:text-[60px] leading-[1.08] tracking-[-0.02em] text-[#101828]">
                    Build Skills.
                    <br />
                    Create Opportunities.
                  </h1>

                  <p className="mt-4 sm:mt-5 max-w-[500px] font-sans text-[15.5px] sm:text-[17px] leading-[1.6] text-[#475467]">
                    Gain practical knowledge and skills through learning programmes designed to
                    prepare you for opportunities in technology and beyond.
                  </p>

                  <form
                    onSubmit={handleLandingSearchSubmit}
                    className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[520px]"
                  >
                    <div className="relative flex-1 min-w-0">
                      <Search
                        className="w-4.5 h-4.5 text-[#98a2b3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={landingSearch}
                        onChange={(e) => setLandingSearch(e.target.value)}
                        placeholder="Search Course"
                        aria-label="Search course"
                        className="w-full h-[50px] rounded-[8px] border border-[#d0d5dd] bg-white pl-11 pr-4 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-[50px] px-6 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] active:bg-[#b5171f] font-sans text-[14.5px] font-semibold text-white whitespace-nowrap shadow-[0_8px_22px_rgba(243,31,39,0.22)] transition-colors cursor-pointer shrink-0"
                    >
                      Search Course
                    </button>
                  </form>
                </div>

                {/* Right Cutout Portrait + Floating Stat Cards */}
                <div className="lg:col-span-6 relative flex justify-center lg:justify-end self-end">
                  <div className="relative w-full max-w-[440px] sm:max-w-[470px] lg:max-w-[540px] xl:max-w-[560px]">
                    {/* Mobile / Tablet rounded #771F02 illustrated panel behind cutout */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none lg:hidden absolute inset-x-0 top-[6%] bottom-0 rounded-[20px] bg-[#771F02] overflow-hidden shadow-[0_22px_54px_rgba(48,5,5,0.2)]"
                    >
                      <img
                        src="/assets/aistudio/image_272154ca.png"
                        alt=""
                        className="w-full h-full object-cover object-bottom"
                      />
                    </div>

                    {/* Portrait container flush with bottom edge */}
                    <div className="relative z-10 w-full flex justify-center lg:justify-center xl:justify-end overflow-hidden pt-4 lg:pt-2 lg:pr-2 xl:pr-4">
                      <img
                        src="/assets/aistudio/image_9e101866.png"
                        alt="ATIRC learner holding a laptop"
                        className="relative block w-[96%] sm:w-[92%] lg:w-[88%] xl:w-[90%] max-w-[490px] h-auto object-contain object-bottom -mb-[8%] lg:-mb-[9%] select-none pointer-events-none"
                      />
                    </div>

                    {/* Floating Stat Card 1: Upper-left dark espresso straddling #771F02 left edge */}
                    <div className="absolute z-20 top-[21%] sm:top-[22%] lg:top-[20%] left-1 sm:-left-4 lg:left-[8%] xl:left-[6%] rounded-[10px] bg-[#240702] text-white px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                      <p className="font-display font-bold text-[22px] sm:text-[26px] leading-none">
                        10+
                      </p>
                      <p className="mt-1 font-sans text-[11px] sm:text-[11.5px] text-white/85 whitespace-nowrap">
                        Available Online Courses
                      </p>
                    </div>

                    {/* Floating Stat Card 2: Middle-right white inside #771F02 panel */}
                    <div className="absolute z-20 right-2 sm:right-3 lg:right-[6%] xl:right-[4%] top-[53%] sm:top-[52%] lg:top-[50%] rounded-[10px] bg-white border border-[#eaecf0] px-4 py-3 shadow-[0_14px_34px_rgba(16,24,40,0.14)]">
                      <p className="font-display font-bold text-[22px] sm:text-[26px] leading-none text-[#101828]">
                        20+
                      </p>
                      <p className="mt-1 font-sans text-[11px] sm:text-[11.5px] text-[#475467] whitespace-nowrap">
                        Completed Cohorts
                      </p>
                    </div>

                    {/* Floating Learner Avatar Card: Bottom-left overlapping blush band below */}
                    <div className="absolute z-20 bottom-0 translate-y-[46%] sm:translate-y-[42%] lg:translate-y-[44%] left-3 sm:left-4 lg:left-[12%] xl:left-[10%] w-[calc(100%-24px)] max-w-[268px] rounded-[12px] bg-white border border-[#eaecf0] px-4 py-3 shadow-[0_14px_34px_rgba(16,24,40,0.12)]">
                      <div className="flex items-center -space-x-2">
                        {AVATAR_STACK.map((src, idx) => (
                          <img
                            key={src}
                            src={src}
                            alt=""
                            className="w-7 h-7 rounded-full object-cover object-top ring-2 ring-white"
                            style={{ zIndex: idx + 1 }}
                          />
                        ))}
                        <span className="relative z-10 inline-flex items-center justify-center h-7 px-2 rounded-full bg-[#fdeceb] text-[#f31f27] font-sans font-bold text-[10.5px] ring-2 ring-white">
                          50+
                        </span>
                      </div>
                      <p className="mt-1.5 font-sans text-[11.5px] font-medium text-[#344054]">
                        More than 50+ Learners have joined us
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Find A Course That Fits Your Goals */}
          <section className="w-full bg-[#fdf6f7] pt-24 sm:pt-28 lg:pt-28 pb-16 sm:pb-20 lg:pb-24">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
                <div>
                  <h2 className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.015em] text-[#101828]">
                    Find A Course That Fits Your Goals
                  </h2>
                  <p className="mt-2.5 max-w-[520px] font-sans text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#475467]">
                    Explore our available courses and find the right learning opportunity for
                    your interests and career goals.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openCatalog({ query: '', openFilters: false })}
                  className="self-start sm:self-auto inline-flex items-center justify-center h-[44px] px-5 rounded-[6px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[13.5px] font-semibold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(243,31,39,0.2)] transition-colors cursor-pointer shrink-0"
                >
                  View All Courses
                </button>
              </div>

              {/* 10 Category Cards (4 + 4 + 2 centered on lg) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {COURSE_CATEGORIES.map((cat, idx) => {
                  const Icon = CATEGORY_ICON_MAP[cat.id];
                  const isActive = activeCategoryHighlight === cat.id;
                  const row3SpanClass =
                    idx === 8 ? 'lg:col-span-2' : idx === 9 ? 'lg:col-span-2' : '';

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => openCatalog({ categoryId: cat.id, openFilters: true })}
                      onMouseEnter={() => setActiveCategoryHighlight(cat.id)}
                      className={`group rounded-[12px] p-6 sm:p-7 flex flex-col items-center justify-center text-center min-h-[154px] sm:min-h-[168px] border transition-[background-color,border-color,color,box-shadow,transform] duration-200 cursor-pointer ${row3SpanClass} ${
                        isActive
                          ? 'bg-[#801719] border-[#801719] text-white shadow-[0_14px_30px_rgba(128,23,25,0.24)]'
                          : 'bg-white border-[#f0e6e7] text-[#101828] hover:border-[#801719]/40 shadow-[0_4px_16px_rgba(16,24,40,0.03)]'
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-3.5 transition-colors ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-[#fef0f1] text-[#b42318]'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.85} />
                      </span>
                      <span className="font-sans font-semibold text-[14.5px] sm:text-[15.5px] leading-[1.35] max-w-[260px]">
                        {cat.label}
                      </span>
                      <span
                        className={`mt-1.5 font-sans text-[12.5px] ${
                          isActive ? 'text-white/80' : 'text-[#667085]'
                        }`}
                      >
                        {cat.levelsLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Featured Courses */}
          <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
                <div>
                  <h2 className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.015em] text-[#101828]">
                    Featured Courses
                  </h2>
                  <p className="mt-2.5 max-w-[540px] font-sans text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#475467]">
                    Explore our featured learning programmes and gain practical skills that can
                    help you grow, advance your career and create new opportunities.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openCatalog({ query: '', openFilters: false })}
                  className="self-start sm:self-auto inline-flex items-center justify-center h-[44px] px-5 rounded-[6px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[13.5px] font-semibold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(243,31,39,0.2)] transition-colors cursor-pointer shrink-0"
                >
                  View All Courses
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {featuredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    showSummaryLevel
                    onSelect={openCourseDetail}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Student Feedbacks Dark Maroon Band */}
          <section
            aria-label="Student Feedbacks"
            className="relative w-full bg-[#220304] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
          >
            <img
              src="/assets/media/image_2f364c78.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(45,6,8,0.72)_0%,rgba(34,3,4,0.82)_100%)]"
            />

            <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[6px] bg-white text-[#cf1c25] font-sans font-semibold text-[11.5px] uppercase tracking-[0.06em] shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
                  <AtircMark className="w-4 h-4 shrink-0" color="#F3212B" />
                  <span>STUDENT FEEDBACKS</span>
                </span>
                <h2 className="mt-5 font-display font-bold text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.15] text-white">
                  Hear From Our Learners
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Portrait with subtle offset crimson backing */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-2.5 translate-y-2 rounded-[20px] bg-[#9d272c]/70 border border-white/15"
                    />
                    <div className="relative w-full aspect-[4/4.3] rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.38)] bg-[#3d1113]">
                      <img
                        src={activeFeedback.image}
                        alt={activeFeedback.name}
                        className={`w-full h-full object-cover ${activeFeedback.imageClassName ?? 'object-top'}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Quote Block */}
                <div className="lg:col-span-7 max-w-[580px] mx-auto lg:mx-0 text-left">
                  <span
                    aria-hidden="true"
                    className="block font-display font-bold text-[72px] sm:text-[84px] leading-[0.7] text-white/95 mb-4 select-none"
                  >
                    &ldquo;
                  </span>
                  <p className="font-sans text-[17px] sm:text-[20px] lg:text-[21px] leading-[1.6] text-white/95">
                    {activeFeedback.quote}
                  </p>
                  <div className="mt-7">
                    <p className="font-sans font-bold text-[15.5px] sm:text-[16.5px] text-white">
                      - {activeFeedback.name}
                    </p>
                    <p className="mt-1 font-sans text-[13px] text-white/75">
                      {activeFeedback.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* 9 Pagination Dots */}
              <div
                className="mt-12 sm:mt-14 flex items-center justify-center gap-2.5"
                role="tablist"
                aria-label="Learner feedback slides"
              >
                {LEARNER_FEEDBACKS.map((fb, idx) => {
                  const isActive = idx === feedbackIndex;
                  return (
                    <button
                      key={fb.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show feedback from ${fb.name}`}
                      onClick={() => setFeedbackIndex(idx)}
                      className={`h-[10px] rounded-full transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'w-[10px] bg-[#f31f27]'
                          : 'w-[10px] bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </section>

          {/* Learning FAQ */}
          <LearningFaqSection onContactSupport={() => onNavigate('#contact')} />
        </>
      ) : view === 'detail' && selectedCourse && detailMeta ? (
        <>
          {/* Full-Page Course Details Hero matching image__5__272a6b88.png */}
          <section className="relative w-full overflow-hidden bg-white -mt-[68px] sm:-mt-[88px] pt-[98px] sm:pt-[122px]">
            {/* Light wave pattern background on left */}
            <img
              src="/assets/media/image_4f4ae0b3.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-left opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.45)_58%,rgba(255,255,255,0.1)_100%)]"
            />

            {/* Right-side Course Photo fading seamlessly into left wave pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-[44%] xl:w-[42%] overflow-hidden"
            >
              <img
                src={selectedCourse.image}
                alt=""
                className={`w-full h-full object-cover ${selectedCourse.imageClassName ?? 'object-center'}`}
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.55)_24%,rgba(255,255,255,0)_55%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,24,40,0.22)_0%,rgba(16,24,40,0.08)_100%)]" />
            </div>

            <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8 pb-10 sm:pb-14 lg:pb-16">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 font-sans text-[13px] text-[#667085] mb-8 sm:mb-10"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('#home')}
                  className="hover:text-[#101828] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onNavigate('#what-we-do')}
                  className="hover:text-[#101828] transition-colors cursor-pointer"
                >
                  What We Do
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => {
                    setView(previousView);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#101828] transition-colors cursor-pointer"
                >
                  {previousView === 'catalog' ? 'All Courses' : 'Learning'}
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3]" aria-hidden="true" />
                <span className="font-semibold text-[#101828]">
                  {selectedCourse.categoryLabel}
                </span>
              </nav>

              <div className="max-w-[640px]">
                <span className="inline-flex items-center px-3 py-1.5 rounded-[6px] bg-[#1a1a1a] text-white font-sans font-semibold text-[12px]">
                  {selectedCourse.categoryLabel}
                </span>

                <h1 className="mt-4 font-display font-bold text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.12] tracking-[-0.02em] text-[#101828]">
                  {selectedCourse.title}
                </h1>

                <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#475467]">
                  {selectedCourse.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[14px] text-[#344054]">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#cf1c25] shrink-0" strokeWidth={2} />
                    <span>{selectedCourse.duration}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap
                      className="w-4 h-4 text-[#cf1c25] shrink-0"
                      strokeWidth={2}
                    />
                    <span>{selectedCourse.level}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#cf1c25] shrink-0" strokeWidth={2} />
                    <span>{selectedCourse.type}</span>
                  </span>
                </div>
              </div>

              {/* Mobile / Tablet Cover Image */}
              <div className="mt-8 lg:hidden w-full aspect-[16/9] rounded-[14px] overflow-hidden shadow-[0_12px_32px_rgba(16,24,40,0.12)] bg-[#180405]">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  className={`w-full h-full object-cover ${selectedCourse.imageClassName ?? 'object-center'}`}
                />
              </div>
            </div>
          </section>

          {/* Course Content + Sticky Price Sidebar */}
          <section className="w-full bg-white py-10 sm:py-14 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Main Content */}
              <div className="lg:col-span-8 space-y-10 sm:space-y-12 min-w-0">
                {/* About this course */}
                <div>
                  <h2 className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.2] text-[#101828]">
                    About this course
                  </h2>
                  <div className="mt-4 space-y-4 font-sans text-[15px] sm:text-[15.5px] leading-[1.7] text-[#344054]">
                    {detailMeta.aboutParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Curriculum */}
                <div>
                  <h2 className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.2] text-[#101828]">
                    Curriculum
                  </h2>

                  <div className="mt-4 rounded-[14px] bg-[#f4f5f7] p-5 sm:p-7">
                    <h3 className="font-sans font-semibold text-[16px] text-[#344054]">
                      What You&apos;ll Learn
                    </h3>
                    <p className="mt-1 font-sans text-[14px] leading-[1.55] text-[#475467]">
                      Explore the topics covered in this course and get an idea of what your
                      learning journey will look like.
                    </p>

                    <div className="mt-5 space-y-3">
                      {selectedCourse.syllabus.map((moduleTitle, idx) => {
                        const isLast = idx === selectedCourse.syllabus.length - 1;
                        const isExpanded = expandedModuleIdx === idx;
                        const detailNote = selectedCourse.highlights[idx];

                        return (
                          <div
                            key={moduleTitle}
                            className="rounded-[10px] bg-white border border-[#eaecf0] overflow-hidden transition-shadow hover:shadow-[0_4px_12px_rgba(16,24,40,0.04)]"
                          >
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedModuleIdx((prev) => (prev === idx ? null : idx))
                              }
                              className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                            >
                              <span className="font-sans font-semibold text-[14.5px] sm:text-[15px] text-[#101828]">
                                {moduleTitle}
                              </span>
                              <span className="flex items-center gap-2 shrink-0">
                                {isLast && !isExpanded && (
                                  <span className="hidden sm:inline font-sans text-[13px] text-[#667085]">
                                    and lots more..
                                  </span>
                                )}
                                <ChevronDown
                                  className={`w-4 h-4 text-[#667085] transition-transform duration-150 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </span>
                            </button>

                            {isExpanded && detailNote && (
                              <div className="px-4 sm:px-5 pb-4 pt-0 font-sans text-[13.5px] leading-[1.6] text-[#475467] flex items-start gap-2.5">
                                <span className="mt-0.5 w-4.5 h-4.5 rounded-full bg-[#ecfdf3] text-[#16a34a] flex items-center justify-center shrink-0">
                                  <Check className="w-3 h-3" strokeWidth={2.5} />
                                </span>
                                <span>{detailNote}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Who should take this course */}
                <div>
                  <h2 className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.2] text-[#101828]">
                    Who should take this course
                  </h2>
                  <p className="mt-3 font-sans text-[15px] text-[#344054]">
                    This course is suitable for:
                  </p>
                  <ul className="mt-2.5 list-disc pl-5 space-y-2 font-sans text-[15px] leading-[1.6] text-[#344054]">
                    {detailMeta.audience.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Sticky Sidebar */}
              <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[104px]">
                {/* Price & Enroll Card */}
                <div className="rounded-[14px] border border-[#eaecf0] bg-white p-5 sm:p-6 shadow-[0_8px_28px_rgba(16,24,40,0.05)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-sans font-bold text-[28px] sm:text-[30px] leading-none text-[#f31f27] tabular-nums">
                        {formatNaira(selectedCourse.price)}
                      </span>
                      {selectedCourse.originalPrice && selectedCourse.price > 0 && (
                        <span className="font-sans text-[15px] text-[#98a2b3] line-through tabular-nums">
                          {formatNaira(selectedCourse.originalPrice)}
                        </span>
                      )}
                    </div>
                    {discountPercent > 0 && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-[5px] bg-[#f2f4f7] font-sans font-semibold text-[11.5px] text-[#344054] tabular-nums">
                        {discountPercent}% OFF
                      </span>
                    )}
                  </div>

                  {detailMeta.daysLeftLabel && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 font-sans font-medium text-[13px] text-[#ea580c]">
                      <AlarmClock className="w-4 h-4 shrink-0" strokeWidth={2} />
                      <span>{detailMeta.daysLeftLabel}</span>
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => handleEnrollClick(selectedCourse)}
                    className="mt-5 w-full h-[50px] rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] active:bg-[#b5171f] font-sans text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(243,31,39,0.22)] transition-colors cursor-pointer"
                  >
                    {selectedCourse.price > 0 ? 'Enroll & Pay with Paystack' : 'Enroll for Free'}
                  </button>

                  {selectedCourse.price > 0 && (
                    <p className="mt-2.5 flex items-center justify-center gap-1.5 font-sans text-[11.5px] font-medium text-[#667085]">
                      <Lock className="w-3.5 h-3.5 text-[#16a34a]" />
                      <span>Secured by Paystack · Card, Transfer & USSD</span>
                    </p>
                  )}

                  <p className="mt-3 font-sans text-[12px] leading-[18px] text-[#667085]">
                    <strong className="font-semibold text-[#101828]">Note:</strong>{' '}
                    {selectedCourse.price > 0
                      ? 'all courses have 30-days money-back guarantee'
                      : 'free certificate of completion included'}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#f2f4f7]">
                    <p className="font-sans font-semibold text-[13.5px] text-[#101828] mb-3">
                      Share this course:
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyCourseLink(selectedCourse)}
                        className="inline-flex items-center gap-1.5 h-[38px] px-3 rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] hover:bg-[#f2f4f7] font-sans text-[12.5px] font-medium text-[#344054] transition-colors cursor-pointer"
                      >
                        {copiedLink ? (
                          <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#475467]" />
                        )}
                        <span>{copiedLink ? 'Copied!' : 'Copy link'}</span>
                      </button>

                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          window.location.href
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Share on Facebook"
                        className="inline-flex items-center justify-center w-[38px] h-[38px] rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] hover:bg-[#f2f4f7] text-[#344054] transition-colors"
                      >
                        <FacebookIcon />
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                          `Check out ${selectedCourse.title} at ATIRC`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Share on X"
                        className="inline-flex items-center justify-center w-[38px] h-[38px] rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] hover:bg-[#f2f4f7] text-[#344054] transition-colors"
                      >
                        <XBrandIcon />
                      </a>
                      <a
                        href={`mailto:?subject=${encodeURIComponent(
                          selectedCourse.title
                        )}&body=${encodeURIComponent(selectedCourse.description)}`}
                        aria-label="Share via Email"
                        className="inline-flex items-center justify-center w-[38px] h-[38px] rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] hover:bg-[#f2f4f7] text-[#344054] transition-colors"
                      >
                        <Mail className="w-4 h-4" strokeWidth={1.85} />
                      </a>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          `${selectedCourse.title} — ${selectedCourse.description}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Share on WhatsApp"
                        className="inline-flex items-center justify-center w-[38px] h-[38px] rounded-[6px] border border-[#e4e7ec] bg-[#f9fafb] hover:bg-[#f2f4f7] text-[#344054] transition-colors"
                      >
                        <WhatsAppIcon />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Skills you'll gain */}
                <div className="rounded-[14px] border border-[#eaecf0] bg-white p-5 sm:p-6 shadow-[0_8px_28px_rgba(16,24,40,0.04)]">
                  <h3 className="font-display font-bold text-[19px] text-[#101828]">
                    Skills you&apos;ll gain
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {detailMeta.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-[7px] border border-[#d0d5dd] bg-white font-sans text-[13px] text-[#344054]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* Learning FAQ */}
          <LearningFaqSection onContactSupport={() => onNavigate('#contact')} />
        </>
      ) : (
        <>
          {/* All Courses Dark Photographic Hero */}
          <section className="relative w-full min-h-[380px] sm:min-h-[430px] lg:min-h-[470px] -mt-[68px] sm:-mt-[88px] pt-[124px] sm:pt-[158px] pb-14 sm:pb-16 overflow-hidden flex items-center justify-center bg-[#180405] text-white">
            <img
              src="/assets/about/val-community.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(24,4,5,0.72)_0%,rgba(24,4,5,0.58)_50%,rgba(16,2,3,0.88)_100%)]"
            />

            <div className="relative z-10 w-full max-w-[820px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center justify-center gap-1.5 font-sans text-[13px] sm:text-[14px] text-white/80 mb-4"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('#home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => onNavigate('#what-we-do')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  What We Do
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={openLanding}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Learning
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-white">All Courses</span>
              </nav>

              <h1 className="font-display font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.12] tracking-[-0.02em] text-white text-balance">
                Find the Right Course for You
              </h1>
              <p className="mt-3.5 max-w-[580px] font-sans text-[15px] sm:text-[17px] leading-[1.55] text-white/90">
                Explore our learning programmes, discover new interests and find courses that
                match your goals.
              </p>

              <form
                onSubmit={handleCatalogSearchSubmit}
                className="mt-7 w-full max-w-[580px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <div className="relative flex-1 min-w-0">
                  <Search
                    className="w-4.5 h-4.5 text-[#98a2b3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={catalogSearch}
                    onChange={(e) => {
                      setCatalogSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search Course"
                    aria-label="Search courses"
                    className="w-full h-[50px] rounded-[8px] border border-white/25 bg-white pl-11 pr-4 font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/40"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[50px] px-7 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] active:bg-[#b5171f] font-sans text-[14.5px] font-semibold text-white whitespace-nowrap shadow-[0_8px_22px_rgba(243,31,39,0.28)] transition-colors cursor-pointer shrink-0"
                >
                  Search Course
                </button>
              </form>
            </div>
          </section>

          {/* All Available Courses Section */}
          <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.2] text-[#101828]">
                  {catalogSearch.trim().length > 0
                    ? 'Search Result'
                    : 'All Available Courses'}
                </h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="font-sans text-[13.5px] font-medium text-[#801719] hover:text-[#f31f27] underline underline-offset-4 cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {/* Main layout: optional sticky Filter Sidebar + Course Grid */}
              <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
                {/* Filter Sidebar matching image__3__1855708e.png */}
                {filterOpen && (
                  <aside
                    aria-label="Course filters"
                    className="w-full lg:w-[272px] shrink-0 rounded-[12px] border border-[#eaecf0] bg-white shadow-[0_6px_22px_rgba(16,24,40,0.04)] p-4 sm:p-5 lg:sticky lg:top-[104px]"
                  >
                    {/* Mobile header close button */}
                    <div className="flex lg:hidden items-center justify-between pb-3 mb-3 border-b border-[#f2f4f7]">
                      <span className="font-sans font-semibold text-[15px] text-[#101828]">
                        Filter Courses
                      </span>
                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        aria-label="Close filters"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#667085] hover:bg-[#f2f4f7] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Popular Highlight Switch Bar */}
                    <div className="rounded-[10px] bg-[#eef6ff] px-3.5 py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-[7px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4" strokeWidth={2} />
                        </span>
                        <span className="font-sans font-semibold text-[14px] text-[#101828]">
                          Popular
                        </span>
                        <span
                          title="Show our most enrolled and trending courses"
                          className="text-[#667085] inline-flex items-center"
                        >
                          <Info className="w-3.5 h-3.5" strokeWidth={2} />
                        </span>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={popularOnly}
                        aria-label="Toggle popular courses only"
                        onClick={() => {
                          setPopularOnly((v) => !v);
                          setCurrentPage(1);
                        }}
                        className={`relative w-[42px] h-[24px] rounded-full transition-colors cursor-pointer shrink-0 ${
                          popularOnly ? 'bg-[#801719]' : 'bg-[#cbd5e1]'
                        }`}
                      >
                        <span
                          className={`block w-[18px] h-[18px] rounded-full bg-white shadow-sm transform transition-transform ${
                            popularOnly ? 'translate-x-[21px]' : 'translate-x-[3px]'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Courses Category Section */}
                    <div className="pt-5 mt-5 border-t border-[#f2f4f7]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSections((prev) => ({ ...prev, courses: !prev.courses }))
                        }
                        className="w-full flex items-center justify-between font-sans font-semibold text-[14.5px] text-[#101828] cursor-pointer"
                      >
                        <span>Courses</span>
                        {openSections.courses ? (
                          <ChevronUp className="w-4 h-4 text-[#475467]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#475467]" />
                        )}
                      </button>

                      {openSections.courses && (
                        <div className="mt-3 space-y-1.5">
                          <CheckboxRow
                            checked={selectedCategories.length === 0}
                            label="All"
                            onChange={() => {
                              setSelectedCategories([]);
                              setCurrentPage(1);
                            }}
                          />
                          {visibleCategories.map((cat) => (
                            <CheckboxRow
                              key={cat.id}
                              checked={selectedCategories.includes(cat.id)}
                              label={cat.shortLabel}
                              count={categoryCounts[cat.id] ?? 0}
                              onChange={() =>
                                toggleInArray(
                                  selectedCategories,
                                  cat.id,
                                  setSelectedCategories
                                )
                              }
                            />
                          ))}
                          <button
                            type="button"
                            onClick={() => setShowAllCategories((v) => !v)}
                            className="mt-2 inline-flex items-center gap-1 font-sans text-[13px] font-medium text-[#801719] hover:text-[#f31f27] cursor-pointer"
                          >
                            <span>{showAllCategories ? 'Show Less' : 'See More'}</span>
                            {showAllCategories ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* LEVEL Section */}
                    <div className="pt-5 mt-5 border-t border-[#f2f4f7]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSections((prev) => ({ ...prev, level: !prev.level }))
                        }
                        className="w-full flex items-center justify-between font-sans font-semibold text-[13px] tracking-[0.04em] text-[#101828] uppercase cursor-pointer"
                      >
                        <span>LEVEL</span>
                        {openSections.level ? (
                          <ChevronUp className="w-4 h-4 text-[#475467]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#475467]" />
                        )}
                      </button>

                      {openSections.level && (
                        <div className="mt-3 space-y-1.5">
                          <CheckboxRow
                            checked={selectedLevels.length === 0}
                            label="All"
                            onChange={() => {
                              setSelectedLevels([]);
                              setCurrentPage(1);
                            }}
                          />
                          {COURSE_LEVELS.map((lvl) => (
                            <CheckboxRow
                              key={lvl}
                              checked={selectedLevels.includes(lvl)}
                              label={lvl}
                              onChange={() =>
                                toggleInArray(selectedLevels, lvl, setSelectedLevels)
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* TYPE Section */}
                    <div className="pt-5 mt-5 border-t border-[#f2f4f7]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSections((prev) => ({ ...prev, type: !prev.type }))
                        }
                        className="w-full flex items-center justify-between font-sans font-semibold text-[13px] tracking-[0.04em] text-[#101828] uppercase cursor-pointer"
                      >
                        <span>TYPE</span>
                        {openSections.type ? (
                          <ChevronUp className="w-4 h-4 text-[#475467]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#475467]" />
                        )}
                      </button>

                      {openSections.type && (
                        <div className="mt-3 space-y-1.5">
                          <CheckboxRow
                            checked={selectedTypes.length === 0}
                            label="All"
                            count={COURSES.length}
                            onChange={() => {
                              setSelectedTypes([]);
                              setCurrentPage(1);
                            }}
                          />
                          {COURSE_TYPES.map((type) => (
                            <CheckboxRow
                              key={type}
                              checked={selectedTypes.includes(type)}
                              label={type}
                              count={typeCounts[type] ?? 0}
                              onChange={() =>
                                toggleInArray(selectedTypes, type, setSelectedTypes)
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PRICE Section */}
                    <div className="pt-5 mt-5 border-t border-[#f2f4f7]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSections((prev) => ({ ...prev, price: !prev.price }))
                        }
                        className="w-full flex items-center justify-between font-sans font-semibold text-[13px] tracking-[0.04em] text-[#101828] uppercase cursor-pointer"
                      >
                        <span>PRICE</span>
                        {openSections.price ? (
                          <ChevronUp className="w-4 h-4 text-[#475467]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#475467]" />
                        )}
                      </button>

                      {openSections.price && (
                        <div className="mt-4">
                          {/* Dual Range Slider */}
                          <div className="relative h-6 flex items-center">
                            <div className="w-full h-1.5 rounded-full bg-[#fce8e9]" />
                            <div
                              className="absolute h-1.5 rounded-full bg-[#801719]"
                              style={{
                                left: `${minPercent}%`,
                                width: `${Math.max(0, maxPercent - minPercent)}%`,
                              }}
                            />
                            <input
                              type="range"
                              min={0}
                              max={MAX_PRICE}
                              step={10000}
                              value={minPrice}
                              aria-label="Minimum price"
                              onChange={(e) => {
                                const val = Math.min(Number(e.target.value), maxPrice - 10000);
                                setMinPrice(Math.max(0, val));
                                setCurrentPage(1);
                              }}
                              className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#801719] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#801719] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow [&::-moz-range-thumb]:cursor-pointer"
                            />
                            <input
                              type="range"
                              min={0}
                              max={MAX_PRICE}
                              step={10000}
                              value={maxPrice}
                              aria-label="Maximum price"
                              onChange={(e) => {
                                const val = Math.max(Number(e.target.value), minPrice + 10000);
                                setMaxPrice(Math.min(MAX_PRICE, val));
                                setCurrentPage(1);
                              }}
                              className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#801719] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#801719] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow [&::-moz-range-thumb]:cursor-pointer"
                            />
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-2.5">
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-sans text-[12.5px] font-medium text-[#344054]">
                                ₦
                              </span>
                              <input
                                type="number"
                                min={0}
                                max={maxPrice}
                                step={10000}
                                value={minPrice === 0 ? '' : minPrice}
                                placeholder="min"
                                aria-label="Minimum price in Naira"
                                onChange={(e) => {
                                  const raw = Number(e.target.value || 0);
                                  setMinPrice(Math.max(0, Math.min(raw, maxPrice)));
                                  setCurrentPage(1);
                                }}
                                className="w-full h-[38px] rounded-[6px] border border-[#d0d5dd] pl-6 pr-2 font-sans text-[12.5px] text-[#101828] placeholder:text-[#98a2b3] tabular-nums focus:outline-none focus:border-[#801719]"
                              />
                            </div>
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-sans text-[12.5px] font-medium text-[#344054]">
                                ₦
                              </span>
                              <input
                                type="number"
                                min={minPrice}
                                max={MAX_PRICE}
                                step={10000}
                                value={maxPrice === MAX_PRICE ? '' : maxPrice}
                                placeholder="max"
                                aria-label="Maximum price in Naira"
                                onChange={(e) => {
                                  const raw =
                                    e.target.value === ''
                                      ? MAX_PRICE
                                      : Number(e.target.value);
                                  setMaxPrice(Math.min(MAX_PRICE, Math.max(raw, minPrice)));
                                  setCurrentPage(1);
                                }}
                                className="w-full h-[38px] rounded-[6px] border border-[#d0d5dd] pl-6 pr-2 font-sans text-[12.5px] text-[#101828] placeholder:text-[#98a2b3] tabular-nums focus:outline-none focus:border-[#801719]"
                              />
                            </div>
                          </div>

                          <div className="mt-3.5 space-y-1.5">
                            <CheckboxRow
                              checked={priceFilterMode === 'paid'}
                              label="Paid"
                              onChange={() => {
                                setPriceFilterMode((prev) =>
                                  prev === 'paid' ? 'all' : 'paid'
                                );
                                setCurrentPage(1);
                              }}
                            />
                            <CheckboxRow
                              checked={priceFilterMode === 'free'}
                              label="Free"
                              onChange={() => {
                                setPriceFilterMode((prev) =>
                                  prev === 'free' ? 'all' : 'free'
                                );
                                setCurrentPage(1);
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* DURATION Section (deduplicated) */}
                    <div className="pt-5 mt-5 border-t border-[#f2f4f7]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSections((prev) => ({
                            ...prev,
                            duration: !prev.duration,
                          }))
                        }
                        className="w-full flex items-center justify-between font-sans font-semibold text-[13px] tracking-[0.04em] text-[#101828] uppercase cursor-pointer"
                      >
                        <span>DURATION</span>
                        {openSections.duration ? (
                          <ChevronUp className="w-4 h-4 text-[#475467]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#475467]" />
                        )}
                      </button>

                      {openSections.duration && (
                        <div className="mt-3 space-y-1.5">
                          {COURSE_DURATION_BUCKETS.map((dur) => (
                            <CheckboxRow
                              key={dur}
                              checked={selectedDurations.includes(dur)}
                              label={dur}
                              count={durationCounts[dur] ?? 0}
                              onChange={() =>
                                toggleInArray(
                                  selectedDurations,
                                  dur,
                                  setSelectedDurations
                                )
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </aside>
                )}

                {/* Right Column: Controls Bar + Courses Grid/List */}
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <p className="font-sans text-[14.5px] text-[#475467] tabular-nums">
                      <strong className="font-bold text-[#101828]">
                        {filteredCourses.length}
                      </strong>{' '}
                      {filteredCourses.length === 1 ? 'course' : 'courses'}
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Grid view"
                        aria-pressed={layoutMode === 'grid'}
                        onClick={() => setLayoutMode('grid')}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] border transition-colors cursor-pointer ${
                          layoutMode === 'grid'
                            ? 'bg-[#fef2f2] border-[#fecaca] text-[#f31f27]'
                            : 'bg-white border-[#eaecf0] text-[#667085] hover:text-[#101828]'
                        }`}
                      >
                        <LayoutGrid className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        aria-label="List view"
                        aria-pressed={layoutMode === 'list'}
                        onClick={() => setLayoutMode('list')}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] border transition-colors cursor-pointer ${
                          layoutMode === 'list'
                            ? 'bg-[#fef2f2] border-[#fecaca] text-[#f31f27]'
                            : 'bg-white border-[#eaecf0] text-[#667085] hover:text-[#101828]'
                        }`}
                      >
                        <List className="w-4 h-4" strokeWidth={2} />
                      </button>

                      <button
                        type="button"
                        aria-expanded={filterOpen}
                        onClick={() => setFilterOpen((v) => !v)}
                        className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] border font-sans text-[13.5px] font-medium transition-colors cursor-pointer ${
                          filterOpen
                            ? 'bg-[#801719] border-[#801719] text-white'
                            : 'bg-white border-[#d0d5dd] text-[#344054] hover:border-[#801719] hover:text-[#801719]'
                        }`}
                      >
                        <SlidersHorizontal className="w-4 h-4" strokeWidth={1.9} />
                        <span>Filter By</span>
                      </button>
                    </div>
                  </div>

                  {paginatedCourses.length > 0 ? (
                    <div
                      className={
                        layoutMode === 'list'
                          ? 'flex flex-col gap-4'
                          : filterOpen
                            ? 'grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6'
                            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6'
                      }
                    >
                      {paginatedCourses.map((course) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          layout={layoutMode}
                          onSelect={openCourseDetail}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 sm:py-24 px-6 text-center">
                      <NoCoursesIllustration />
                      <h3 className="mt-6 font-display font-bold text-[20px] sm:text-[22px] text-[#101828]">
                        No Courses Found
                      </h3>
                      <p className="mt-2 font-sans text-[14.5px] leading-[22px] text-[#475467] max-w-[440px] mx-auto">
                        {catalogSearch.trim()
                          ? `We couldn’t find any courses matching “${catalogSearch.trim()}”. Try a different keyword or adjust your filters to find what you’re looking for.`
                          : 'We couldn’t find any courses matching your selected filters. Try adjusting or resetting your filters to see more programmes.'}
                      </p>
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[13.5px] font-medium text-[#344054] transition-colors cursor-pointer"
                        >
                          Clear search &amp; filters
                        </button>
                      )}
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <nav
                      aria-label="Course pagination"
                      className="mt-10 flex flex-wrap items-center justify-center gap-2"
                    >
                      <button
                        type="button"
                        disabled={safePage === 1}
                        onClick={() => {
                          setCurrentPage((p) => Math.max(1, p - 1));
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }}
                        aria-label="Previous page"
                        className="inline-flex items-center justify-center h-9 w-9 sm:w-auto sm:px-3 rounded-[8px] border border-[#eaecf0] text-[#344054] hover:bg-[#f9fafb] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-sans text-[13.5px]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span className="hidden sm:inline ml-1">Previous</span>
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          type="button"
                          aria-current={safePage === page ? 'page' : undefined}
                          onClick={() => {
                            setCurrentPage(page);
                            window.scrollTo({ top: 380, behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] font-sans text-[13.5px] font-medium transition-colors cursor-pointer tabular-nums ${
                            safePage === page
                              ? 'bg-[#f31f27] text-white'
                              : 'border border-transparent text-[#475467] hover:bg-[#f2f4f7]'
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        type="button"
                        disabled={safePage === totalPages}
                        onClick={() => {
                          setCurrentPage((p) => Math.min(totalPages, p + 1));
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }}
                        aria-label="Next page"
                        className="inline-flex items-center justify-center h-9 w-9 sm:w-auto sm:px-3 rounded-[8px] border border-[#eaecf0] text-[#344054] hover:bg-[#f9fafb] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-sans text-[13.5px]"
                      >
                        <span className="hidden sm:inline mr-1">Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </nav>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Careers at ATIRC Split Banner matching image__1__59250001.png */}
          <section className="w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-5 min-h-[280px] sm:min-h-[360px] lg:min-h-[400px] relative bg-[#f3e8e2]">
              <img
                src="/assets/about/careers-pillars.png"
                alt="Minimalist career growth pillars with ladders"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 relative bg-[#a91d22] text-white px-6 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20 flex flex-col justify-center overflow-hidden">
              <img
                src="/assets/media/image_1dcd9413.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-50 mix-blend-multiply"
              />
              <div className="relative z-10 max-w-[520px]">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] bg-white text-[#cf1c25] font-sans font-semibold text-[11px] uppercase tracking-[0.06em]">
                  <AtircMark className="w-3.5 h-3.5 shrink-0" color="#F3212B" />
                  <span>CAREERS AT ATIRC</span>
                </span>
                <h2 className="mt-5 font-display font-bold text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.12] text-white">
                  Build Your Career.
                  <br />
                  Make an Impact.
                </h2>
                <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-[1.6] text-white/90">
                  Explore opportunities to grow your skills, contribute your ideas and be part
                  of work that drives innovation and development.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('#careers')}
                  className="mt-7 inline-flex items-center justify-center h-[46px] px-6 rounded-[6px] bg-[#2a0709] hover:bg-[#1a0405] font-sans text-[13.5px] font-semibold text-white transition-colors cursor-pointer"
                >
                  Explore Career Opportunities
                </button>
              </div>
            </div>
          </section>

          {/* Learning FAQ */}
          <LearningFaqSection onContactSupport={() => onNavigate('#contact')} />
        </>
      )}

      {/* Enrolment & Paystack Checkout Modal */}
      {enrolModalCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enrol-modal-title"
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101828]/60 backdrop-blur-[2px] ${
            paymentStage === 'popup' ? 'pointer-events-none opacity-0' : 'opacity-100'
          } transition-opacity`}
          onClick={closeEnrolModal}
        >
          <div
            className="w-full max-w-[600px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white border border-[#eaecf0] shadow-[0_24px_64px_rgba(16,24,40,0.28)] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[160px] sm:h-[180px] w-full overflow-hidden bg-[#180405]">
              <img
                src={enrolModalCourse.image}
                alt={enrolModalCourse.title}
                className={`w-full h-full object-cover ${enrolModalCourse.imageClassName ?? 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20"
              />
              <button
                type="button"
                aria-label="Close enrolment modal"
                disabled={paymentStage === 'opening' || paymentStage === 'verifying'}
                onClick={closeEnrolModal}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <span className="inline-flex px-2.5 py-1 rounded-[5px] bg-[#f31f27] font-sans text-[11px] font-semibold">
                  {enrolModalCourse.categoryLabel}
                </span>
                <h2
                  id="enrol-modal-title"
                  className="mt-1.5 font-display font-bold text-[21px] sm:text-[24px] leading-[1.2]"
                >
                  {enrolModalCourse.title}
                </h2>
              </div>
            </div>

            {enrolRef ? (
              <div className="p-6 sm:p-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#ecfdf3] border border-[#bbf7d0] text-[#16a34a] flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="mt-4 font-display font-bold text-[22px] text-[#101828]">
                  {enrolModalCourse.price > 0
                    ? 'Payment Confirmed & Enrolment Complete'
                    : 'Enrolment Confirmed'}
                </h3>
                <p className="mt-2 font-sans text-[14.5px] leading-[22px] text-[#475467] max-w-[440px] mx-auto">
                  Your seat in{' '}
                  <strong className="font-semibold text-[#101828]">
                    {enrolModalCourse.title}
                  </strong>{' '}
                  is secured. Receipt and onboarding details have been sent to{' '}
                  <strong className="font-semibold text-[#101828] break-all">
                    {enrolForm.email}
                  </strong>
                  .
                </p>

                <div className="mt-5 rounded-[10px] border border-[#eaecf0] bg-[#f9fafb] p-4 text-left max-w-[420px] mx-auto space-y-2 text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#667085]">Reference</span>
                    <span className="font-mono font-semibold text-[#101828] break-all">
                      {enrolRef}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#667085]">Amount</span>
                    <span className="font-semibold text-[#16a34a] tabular-nums">
                      {formatNaira(enrolModalCourse.price)}
                    </span>
                  </div>
                  {paymentChannel && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#667085]">Payment Method</span>
                      <span className="font-medium text-[#101828] capitalize">
                        {paymentChannel} (Paystack)
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={closeEnrolModal}
                    className="px-6 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeEnrolModal();
                      onNavigate('#track-application');
                    }}
                    className="px-6 py-2.5 rounded-[8px] bg-[#801719] hover:bg-[#661214] font-sans text-[14px] font-semibold text-white cursor-pointer"
                  >
                    Track Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnrolSubmit} className="p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-[20px] text-[#101828]">
                    {enrolModalCourse.price > 0
                      ? 'Enrol & Pay Securely'
                      : 'Complete Your Free Enrolment'}
                  </h3>
                  <p className="mt-1 font-sans text-[13.5px] text-[#667085]">
                    {enrolModalCourse.cohortStart} · {enrolModalCourse.type} ·{' '}
                    <span className="font-semibold text-[#f31f27]">
                      {formatNaira(enrolModalCourse.price)}
                    </span>
                  </p>
                </div>

                {enrolError && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 font-sans text-[13.5px] text-[#b42318]"
                  >
                    {enrolError}
                  </p>
                )}

                {enrolNotice && !enrolError && (
                  <p
                    role="status"
                    className="rounded-[8px] border border-[#fed7aa] bg-[#fff7ed] px-3.5 py-2.5 font-sans text-[13.5px] text-[#c2410c]"
                  >
                    {enrolNotice}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Full Name <span className="text-[#f31f27]">*</span>
                    </span>
                    <input
                      type="text"
                      disabled={paymentStage !== 'idle'}
                      value={enrolForm.fullName}
                      onChange={(e) =>
                        setEnrolForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] disabled:bg-[#f9fafb]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Email Address <span className="text-[#f31f27]">*</span>
                    </span>
                    <input
                      type="email"
                      disabled={paymentStage !== 'idle'}
                      value={enrolForm.email}
                      onChange={(e) =>
                        setEnrolForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] disabled:bg-[#f9fafb]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      disabled={paymentStage !== 'idle'}
                      value={enrolForm.phone}
                      onChange={(e) =>
                        setEnrolForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+234 800 000 0000"
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] px-3.5 font-sans text-[14px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] disabled:bg-[#f9fafb]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-sans text-[13px] font-medium text-[#344054]">
                      Current Experience
                    </span>
                    <select
                      disabled={paymentStage !== 'idle'}
                      value={enrolForm.experience}
                      onChange={(e) =>
                        setEnrolForm((prev) => ({ ...prev, experience: e.target.value }))
                      }
                      className="mt-1.5 w-full h-[44px] rounded-[8px] border border-[#d0d5dd] bg-white px-3.5 font-sans text-[14px] text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#f31f27]/20 focus:border-[#f31f27] disabled:bg-[#f9fafb]"
                    >
                      {COURSE_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {enrolModalCourse.price > 0 && (
                  <div className="rounded-[10px] border border-[#eaecf0] bg-[#f9fafb] p-4 space-y-2">
                    <div className="flex items-center justify-between text-[13.5px]">
                      <span className="text-[#475467]">Course Fee</span>
                      <span className="font-semibold text-[#101828] tabular-nums">
                        {formatNaira(enrolModalCourse.price)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[13.5px] pt-2 border-t border-[#eaecf0]">
                      <span className="font-semibold text-[#101828]">Total Due (NGN)</span>
                      <span className="font-bold text-[16px] text-[#f31f27] tabular-nums">
                        {formatNaira(enrolModalCourse.price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-1 text-[12px] text-[#667085]">
                      <CreditCard className="w-4 h-4 text-[#0BA4DB] shrink-0" />
                      <span>
                        Clicking pay opens the secure <strong>Paystack</strong> popup (Card, Bank
                        Transfer, USSD, Mobile Money).
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-[#f2f4f7] flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={paymentStage === 'opening' || paymentStage === 'verifying'}
                    onClick={closeEnrolModal}
                    className="px-5 py-2.5 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14px] font-medium text-[#344054] cursor-pointer disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={paymentStage !== 'idle'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#f31f27] hover:bg-[#cf1c25] font-sans text-[14px] font-semibold text-white cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {paymentStage === 'opening' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Opening Paystack…</span>
                      </>
                    ) : paymentStage === 'verifying' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying payment…</span>
                      </>
                    ) : enrolModalCourse.price > 0 ? (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Pay {formatNaira(enrolModalCourse.price)} with Paystack</span>
                      </>
                    ) : (
                      <span>Complete Free Enrolment</span>
                    )}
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
