/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { PhotoStrip } from './components/PhotoStrip';
import { WhoWeAreSection } from './components/WhoWeAreSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { GraphicsBanner } from './components/GraphicsBanner';
import { LatestUpdatesSection } from './components/LatestUpdatesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { AboutPage } from './components/AboutPage';
import { CareersPage, CareersView } from './components/CareersPage';
import { AuthModal, AuthModalMode, AuthenticatedUser } from './components/AuthModal';
import { PasswordResetPages, PasswordResetStep } from './components/PasswordResetPages';
import { CreateAccountFlow, CreateAccountStep } from './components/CreateAccountFlow';
import { GalleryPage } from './components/GalleryPage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { ResourcesPage } from './components/ResourcesPage';
import { LearningPage } from './components/LearningPage';
import { IncubationPage } from './components/IncubationPage';
import { ResearchPage } from './components/ResearchPage';
import { ConsultancyPage } from './components/ConsultancyPage';
import { TrackApplicationPage } from './components/TrackApplicationPage';
import { NotFoundPage } from './components/NotFoundPage';
import { ProfileModal } from './components/ProfileModal';
import { NewsCardItem, PathwayId } from './data/content';
import { AppNotification, INITIAL_NOTIFICATIONS } from './data/resources';

type PageRoute =
  | 'home'
  | 'about'
  | 'learning'
  | 'incubation'
  | 'research'
  | 'consultancy'
  | 'resources'
  | 'track-application'
  | 'careers'
  | 'gallery'
  | 'news'
  | 'contact'
  | 'reset-password'
  | 'signup'
  | 'not-found';

const AUTH_STORAGE_KEY = 'atirc_user';

const loadStoredUser = (): AuthenticatedUser | null => {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthenticatedUser>;
    if (parsed && typeof parsed.email === 'string' && typeof parsed.name === 'string') {
      return {
        name: parsed.name,
        email: parsed.email,
        avatar: typeof parsed.avatar === 'string' ? parsed.avatar : '/assets/about/team-lasisi-full.png',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      };
    }
  } catch {
    // Ignore storage read errors in restricted environments.
  }
  return null;
};

const HOME_SECTION_HASHES = new Set([
  '',
  '#',
  '#home',
  '#top',
  '#who-we-are',
  '#what-we-do',
  '#latest-updates',
  '#testimonials',
  '#faq',
  '#footer',
]);

const getInitialRoute = (hasUser: boolean): PageRoute => {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path !== '' && path !== '/index.html') {
    return 'not-found';
  }
  const hash = window.location.hash;
  if (hash === '#404' || hash === '#not-found') return 'not-found';
  if (hash === '#about') return 'about';
  if (hash === '#learning' || hash === '#courses' || hash === '#pathway-learning') {
    return 'learning';
  }
  if (hash === '#incubation' || hash === '#pathway-incubation') return 'incubation';
  if (hash === '#research' || hash === '#pathway-research') return 'research';
  if (
    hash === '#consultancy' ||
    hash === '#consulting' ||
    hash === '#pathway-consulting'
  ) {
    return 'consultancy';
  }
  if (hash === '#resources') return hasUser ? 'resources' : 'home';
  if (hash === '#track-application') return hasUser ? 'track-application' : 'home';
  if (hash === '#careers') return 'careers';
  if (hash === '#gallery') return 'gallery';
  if (hash === '#news') return 'news';
  if (hash === '#contact') return 'contact';
  if (
    hash === '#forgot-password' ||
    hash === '#check-inbox' ||
    hash === '#reset-password' ||
    hash === '#change-password'
  ) {
    return 'reset-password';
  }
  if (hash === '#get-started' || hash === '#verify-email' || hash === '#create-account') {
    return 'signup';
  }
  if (HOME_SECTION_HASHES.has(hash)) return 'home';
  return 'not-found';
};

const getInitialResetStep = (): PasswordResetStep => {
  const hash = window.location.hash;
  if (hash === '#check-inbox') return 'check-inbox';
  if (hash === '#reset-password') return 'reset';
  if (hash === '#change-password') return 'change';
  return 'forgot';
};

const getInitialSignupStep = (): CreateAccountStep => {
  const hash = window.location.hash;
  if (hash === '#verify-email') return 'verify';
  if (hash === '#create-account') return 'create';
  return 'email';
};

const resetStepToHash = (step: PasswordResetStep) => {
  if (step === 'check-inbox') return '#check-inbox';
  if (step === 'reset') return '#reset-password';
  if (step === 'change') return '#change-password';
  return '#forgot-password';
};

const signupStepToHash = (step: CreateAccountStep) => {
  if (step === 'verify') return '#verify-email';
  if (step === 'create') return '#create-account';
  return '#get-started';
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<AuthenticatedUser | null>(() => loadStoredUser());
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getInitialRoute(Boolean(loadStoredUser()))
  );
  const [careersView, setCareersView] = useState<CareersView>('list');
  const [resetStep, setResetStep] = useState<PasswordResetStep>(getInitialResetStep);
  const [signupStep, setSignupStep] = useState<CreateAccountStep>(getInitialSignupStep);
  const [activeTab, setActiveTab] = useState<PathwayId>('learning');
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode | null>(() => {
    const hash = window.location.hash;
    return (hash === '#resources' || hash === '#track-application') && !loadStoredUser()
      ? 'login'
      : null;
  });
  const [authContextNotice, setAuthContextNotice] = useState<string>(() => {
    if (loadStoredUser()) return '';
    if (window.location.hash === '#resources') {
      return 'Please log in to access ATIRC Resources.';
    }
    if (window.location.hash === '#track-application') {
      return 'Please log in to track your applications.';
    }
    return '';
  });
  const [pendingProtectedRoute, setPendingProtectedRoute] = useState<string | null>(() => {
    if (loadStoredUser()) return null;
    if (window.location.hash === '#resources') return '#resources';
    if (window.location.hash === '#track-application') return '#track-application';
    return null;
  });
  const [authModalCustomCopy, setAuthModalCustomCopy] = useState<{
    heading: string;
    subtitle: string;
    subtitleLine2?: string;
  } | null>(null);
  const [pendingEnrolCourseId, setPendingEnrolCourseId] = useState<string | null>(null);
  const [autoOpenEnrolCourseId, setAutoOpenEnrolCourseId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [profileOpen, setProfileOpen] = useState(false);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);

  const scrollToNow = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!pendingScroll) return;
    const timer = window.setTimeout(() => {
      scrollToNow(pendingScroll);
      setPendingScroll(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentPage, pendingScroll]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialRoute(Boolean(currentUser)));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [currentUser]);

  const navigate = (href: string) => {
    if (href === '#home' || href === '#top') {
      setCurrentPage('home');
      window.history.replaceState(null, '', '/#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#404' || href === '#not-found') {
      setCurrentPage('not-found');
      window.history.replaceState(null, '', '#404');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#about') {
      setCurrentPage('about');
      window.history.replaceState(null, '', '#about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Learning page under What We Do
    if (href === '#learning' || href === '#courses' || href === '#pathway-learning') {
      setCurrentPage('learning');
      window.history.replaceState(null, '', '#learning');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Incubation page under What We Do
    if (href === '#incubation' || href === '#pathway-incubation') {
      setCurrentPage('incubation');
      window.history.replaceState(null, '', '#incubation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Research page under What We Do
    if (href === '#research' || href === '#pathway-research') {
      setCurrentPage('research');
      window.history.replaceState(null, '', '#research');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Consultancy page under What We Do
    if (
      href === '#consultancy' ||
      href === '#consulting' ||
      href === '#pathway-consulting'
    ) {
      setCurrentPage('consultancy');
      window.history.replaceState(null, '', '#consultancy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Protected Resources Center — requires login
    if (href === '#resources') {
      if (!currentUser) {
        setPendingProtectedRoute('#resources');
        setAuthContextNotice('Please log in to access ATIRC Resources.');
        setAuthModalMode('login');
        return;
      }
      setCurrentPage('resources');
      window.history.replaceState(null, '', '#resources');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Protected Track Application page — requires login
    if (href === '#track-application') {
      if (!currentUser) {
        setPendingProtectedRoute('#track-application');
        setAuthContextNotice('Please log in to track your applications.');
        setAuthModalMode('login');
        return;
      }
      setCurrentPage('track-application');
      window.history.replaceState(null, '', '#track-application');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (
      href === '#forgot-password' ||
      href === '#check-inbox' ||
      href === '#reset-password' ||
      href === '#change-password'
    ) {
      const nextStep: PasswordResetStep =
        href === '#check-inbox'
          ? 'check-inbox'
          : href === '#reset-password'
            ? 'reset'
            : href === '#change-password'
              ? 'change'
              : 'forgot';
      setCurrentPage('reset-password');
      setResetStep(nextStep);
      window.history.replaceState(null, '', href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#get-started' || href === '#verify-email' || href === '#create-account') {
      const nextStep: CreateAccountStep =
        href === '#verify-email'
          ? 'verify'
          : href === '#create-account'
            ? 'create'
            : 'email';
      setCurrentPage('signup');
      setSignupStep(nextStep);
      window.history.replaceState(null, '', href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Shared sections present on Home, About, and Resources
    if (href === '#faq' || href === '#footer') {
      scrollToNow(href);
      return;
    }

    // Dedicated Careers page
    if (href === '#careers') {
      setCurrentPage('careers');
      setCareersView('list');
      window.history.replaceState(null, '', '#careers');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Gallery page
    if (href === '#gallery') {
      setCurrentPage('gallery');
      window.history.replaceState(null, '', '#gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated News & Events page
    if (href === '#news') {
      setCurrentPage('news');
      window.history.replaceState(null, '', '#news');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Dedicated Contact page
    if (href === '#contact') {
      setCurrentPage('contact');
      window.history.replaceState(null, '', '#contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // All other section anchors live on the Home page
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.replaceState(null, '', href);
      setPendingScroll(href);
    } else {
      scrollToNow(href);
    }
  };

  const handleAuthSuccess = (user: AuthenticatedUser) => {
    setCurrentUser(user);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage write errors.
    }
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuthModalMode(null);
    setAuthContextNotice('');
    setAuthModalCustomCopy(null);

    if (pendingEnrolCourseId) {
      setAutoOpenEnrolCourseId(pendingEnrolCourseId);
      setPendingEnrolCourseId(null);
      setPendingProtectedRoute(null);
      return;
    }

    if (pendingProtectedRoute === '#resources') {
      setPendingProtectedRoute(null);
      setCurrentPage('resources');
      window.history.replaceState(null, '', '#resources');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (pendingProtectedRoute === '#track-application') {
      setPendingProtectedRoute(null);
      setCurrentPage('track-application');
      window.history.replaceState(null, '', '#track-application');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setPendingProtectedRoute(null);
    if (currentPage === 'signup') {
      setCurrentPage('home');
      window.history.replaceState(null, '', '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    setProfileOpen(false);
    setCurrentUser(null);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setPendingProtectedRoute(null);
    setAuthContextNotice('');
    if (currentPage === 'resources' || currentPage === 'track-application') {
      setCurrentPage('home');
      window.history.replaceState(null, '', '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveProfile = (updated: AuthenticatedUser) => {
    setCurrentUser(updated);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors.
    }
  };

  const handleDeleteAccount = () => {
    setProfileOpen(false);
    handleLogout();
  };

  const handleMarkNotificationsRead = () => {
    setNotifications([]);
  };

  const handleResetStepChange = (nextStep: PasswordResetStep) => {
    setResetStep(nextStep);
    window.history.replaceState(null, '', resetStepToHash(nextStep));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignupStepChange = (nextStep: CreateAccountStep) => {
    setSignupStep(nextStep);
    window.history.replaceState(null, '', signupStepToHash(nextStep));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLogin = () => {
    setCurrentPage('home');
    window.history.replaceState(null, '', '#');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setAuthModalMode('login');
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    if (mode === 'signup') {
      navigate('#get-started');
      return;
    }
    setAuthContextNotice('');
    setAuthModalCustomCopy(null);
    setPendingEnrolCourseId(null);
    setPendingProtectedRoute(null);
    setAuthModalMode('login');
  };

  const handleRequestEnrolAuth = (courseId: string) => {
    setAuthContextNotice('');
    setPendingProtectedRoute(null);
    setPendingEnrolCourseId(courseId);
    setAuthModalCustomCopy({
      heading: 'Continue to Enrolment',
      subtitle: "You're one step closer to starting your learning journey.",
      subtitleLine2: 'Sign in to your ATIRC account or create one to continue.',
    });
    setAuthModalMode('login');
  };

  const handleSelectPathway = (id: PathwayId) => {
    setActiveTab(id);
    if (id === 'learning') {
      navigate('#learning');
      return;
    }
    if (id === 'incubation') {
      navigate('#incubation');
      return;
    }
    if (id === 'research') {
      navigate('#research');
      return;
    }
    if (id === 'consulting') {
      navigate('#consultancy');
      return;
    }
    navigate(`#pathway-${id}`);
  };

  const handleSelectArticle = (_article: NewsCardItem) => {
    navigate('#news');
  };

  const isStandaloneApplyForm = currentPage === 'careers' && careersView === 'apply';
  const isPasswordResetPage = currentPage === 'reset-password';
  const isCreateAccountSplit = currentPage === 'signup' && signupStep === 'create';

  return (
    <div className="min-h-screen w-full bg-page text-charcoal overflow-x-clip">
      {!isStandaloneApplyForm && (
        <AnnouncementBar onExplore={() => navigate('#news')} />
      )}

      {!isStandaloneApplyForm && !isPasswordResetPage && !isCreateAccountSplit && (
        <Navigation
          activePage={
            currentPage === 'signup' || currentPage === 'not-found'
              ? 'home'
              : currentPage
          }
          currentUser={currentUser}
          notifications={notifications}
          onMarkNotificationsRead={handleMarkNotificationsRead}
          onOpenProfile={() => setProfileOpen(true)}
          onLogout={handleLogout}
          onSelectPathway={handleSelectPathway}
          onNavigate={navigate}
          onOpenAuth={handleOpenAuth}
        />
      )}

      <main className="w-full">
        {currentPage === 'about' ? (
          <AboutPage onNavigate={navigate} />
        ) : currentPage === 'learning' ? (
          <LearningPage
            currentUser={currentUser}
            onNavigate={navigate}
            onRequestEnrolAuth={handleRequestEnrolAuth}
            autoOpenEnrolCourseId={autoOpenEnrolCourseId}
            onClearAutoOpenEnrol={() => setAutoOpenEnrolCourseId(null)}
          />
        ) : currentPage === 'incubation' ? (
          <IncubationPage currentUser={currentUser} onNavigate={navigate} />
        ) : currentPage === 'research' ? (
          <ResearchPage currentUser={currentUser} onNavigate={navigate} />
        ) : currentPage === 'consultancy' ? (
          <ConsultancyPage currentUser={currentUser} onNavigate={navigate} />
        ) : currentPage === 'resources' && currentUser ? (
          <ResourcesPage onNavigate={navigate} />
        ) : currentPage === 'track-application' && currentUser ? (
          <TrackApplicationPage onNavigate={navigate} />
        ) : currentPage === 'careers' ? (
          <CareersPage
            view={careersView}
            onViewChange={setCareersView}
            onNavigate={navigate}
          />
        ) : currentPage === 'gallery' ? (
          <GalleryPage onNavigate={navigate} />
        ) : currentPage === 'news' ? (
          <NewsPage onNavigate={navigate} />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'reset-password' ? (
          <PasswordResetPages
            step={resetStep}
            onStepChange={handleResetStepChange}
            onBackToLogin={handleBackToLogin}
            onGoHome={() => navigate('#home')}
            onBackFromChange={() => navigate(currentUser ? '#resources' : '#home')}
          />
        ) : currentPage === 'signup' ? (
          <CreateAccountFlow
            step={signupStep}
            onStepChange={handleSignupStepChange}
            onOpenLogin={handleBackToLogin}
            onGoHome={() => navigate('#home')}
            onAccountCreated={handleAuthSuccess}
          />
        ) : currentPage === 'not-found' ? (
          <NotFoundPage onGoHome={() => navigate('#home')} />
        ) : (
          <>
            <HeroSection
              onExploreWhatWeDo={() => navigate('#what-we-do')}
              onGetToKnowUs={() => navigate('#about')}
            />

            <PhotoStrip />

            <WhoWeAreSection onLearnAboutUs={() => navigate('#about')} />

            <WhatWeDoSection
              activeTab={activeTab}
              onSelectTab={handleSelectPathway}
              onPathwayAction={handleSelectPathway}
            />

            <GraphicsBanner />

            <LatestUpdatesSection
              onSelectArticle={handleSelectArticle}
              onViewAllNews={() => navigate('#news')}
            />

            <TestimonialsSection />

            <FaqSection onContactSupport={() => navigate('#footer')} />
          </>
        )}
      </main>

      {!isCreateAccountSplit && <FooterSection onNavigate={navigate} />}

      <AuthModal
        isOpen={authModalMode !== null}
        initialMode={authModalMode ?? 'login'}
        contextNotice={authContextNotice}
        customHeading={authModalCustomCopy?.heading}
        customSubtitle={authModalCustomCopy?.subtitle}
        customSubtitleLine2={authModalCustomCopy?.subtitleLine2}
        onClose={() => {
          setAuthModalMode(null);
          setAuthContextNotice('');
          setAuthModalCustomCopy(null);
          setPendingEnrolCourseId(null);
          setPendingProtectedRoute(null);
        }}
        onLoginSuccess={handleAuthSuccess}
        onForgotPassword={() => {
          setAuthModalMode(null);
          setAuthContextNotice('');
          setAuthModalCustomCopy(null);
          setPendingEnrolCourseId(null);
          navigate('#forgot-password');
        }}
        onSignUp={() => {
          setAuthModalMode(null);
          setAuthContextNotice('');
          setAuthModalCustomCopy(null);
          setPendingEnrolCourseId(null);
          navigate('#get-started');
        }}
      />

      {currentUser && (
        <ProfileModal
          isOpen={profileOpen}
          user={currentUser}
          onClose={() => setProfileOpen(false)}
          onSaveProfile={handleSaveProfile}
          onDeleteAccount={handleDeleteAccount}
        />
      )}
    </div>
  );
}
