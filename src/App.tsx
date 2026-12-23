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
import { AuthModal, AuthModalMode } from './components/AuthModal';
import { PasswordResetPages, PasswordResetStep } from './components/PasswordResetPages';
import { CreateAccountFlow, CreateAccountStep } from './components/CreateAccountFlow';
import { GalleryPage } from './components/GalleryPage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { NewsCardItem, PathwayId } from './data/content';

type PageRoute = 'home' | 'about' | 'careers' | 'gallery' | 'news' | 'contact' | 'reset-password' | 'signup';

const getInitialRoute = (): PageRoute => {
  const hash = window.location.hash;
  if (hash === '#about') return 'about';
  if (hash === '#careers') return 'careers';
  if (hash === '#gallery') return 'gallery';
  if (hash === '#news') return 'news';
  if (hash === '#contact') return 'contact';
  if (hash === '#forgot-password' || hash === '#check-inbox' || hash === '#reset-password') {
    return 'reset-password';
  }
  if (hash === '#get-started' || hash === '#verify-email' || hash === '#create-account') {
    return 'signup';
  }
  return 'home';
};

const getInitialResetStep = (): PasswordResetStep => {
  const hash = window.location.hash;
  if (hash === '#check-inbox') return 'check-inbox';
  if (hash === '#reset-password') return 'reset';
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
  return '#forgot-password';
};

const signupStepToHash = (step: CreateAccountStep) => {
  if (step === 'verify') return '#verify-email';
  if (step === 'create') return '#create-account';
  return '#get-started';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [careersView, setCareersView] = useState<CareersView>('list');
  const [resetStep, setResetStep] = useState<PasswordResetStep>(getInitialResetStep);
  const [signupStep, setSignupStep] = useState<CreateAccountStep>(getInitialSignupStep);
  const [activeTab, setActiveTab] = useState<PathwayId>('learning');
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode | null>(null);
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

  const navigate = (href: string) => {
    if (href === '#home' || href === '#top') {
      setCurrentPage('home');
      window.history.replaceState(null, '', '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#about') {
      setCurrentPage('about');
      window.history.replaceState(null, '', '#about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#forgot-password' || href === '#check-inbox' || href === '#reset-password') {
      const nextStep: PasswordResetStep =
        href === '#check-inbox'
          ? 'check-inbox'
          : href === '#reset-password'
            ? 'reset'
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

    // Shared sections present on both Home and About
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
    setAuthModalMode('login');
  };

  const handleSelectPathway = (id: PathwayId) => {
    setActiveTab(id);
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
          activePage={currentPage === 'signup' ? 'home' : currentPage}
          onSelectPathway={handleSelectPathway}
          onNavigate={navigate}
          onOpenAuth={handleOpenAuth}
        />
      )}

      <main className="w-full">
        {currentPage === 'about' ? (
          <AboutPage onNavigate={navigate} />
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
          />
        ) : currentPage === 'signup' ? (
          <CreateAccountFlow
            step={signupStep}
            onStepChange={handleSignupStepChange}
            onOpenLogin={handleBackToLogin}
            onGoHome={() => navigate('#home')}
          />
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
        onClose={() => setAuthModalMode(null)}
        onForgotPassword={() => {
          setAuthModalMode(null);
          navigate('#forgot-password');
        }}
        onSignUp={() => {
          setAuthModalMode(null);
          navigate('#get-started');
        }}
      />
    </div>
  );
}
