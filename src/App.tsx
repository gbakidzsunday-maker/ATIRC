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
import { NewsCardItem, PathwayId } from './data/content';

type PageRoute = 'home' | 'about' | 'careers';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    if (window.location.hash === '#about') return 'about';
    if (window.location.hash === '#careers') return 'careers';
    return 'home';
  });
  const [careersView, setCareersView] = useState<CareersView>('list');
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

    // All other section anchors live on the Home page
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.replaceState(null, '', href);
      setPendingScroll(href);
    } else {
      scrollToNow(href);
    }
  };

  const handleSelectPathway = (id: PathwayId) => {
    setActiveTab(id);
    navigate(`#pathway-${id}`);
  };

  const handleSelectArticle = (_article: NewsCardItem) => {
    navigate('#latest-updates');
  };

  const isStandaloneApplyForm = currentPage === 'careers' && careersView === 'apply';

  return (
    <div className="min-h-screen w-full bg-page text-charcoal overflow-x-clip">
      {!isStandaloneApplyForm && (
        <>
          <AnnouncementBar onExplore={() => navigate('#latest-updates')} />

          <Navigation
            activePage={currentPage}
            onSelectPathway={handleSelectPathway}
            onNavigate={navigate}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
          />
        </>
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
              onViewAllNews={() => navigate('#footer')}
            />

            <TestimonialsSection />

            <FaqSection onContactSupport={() => navigate('#footer')} />
          </>
        )}
      </main>

      <FooterSection onNavigate={navigate} />

      <AuthModal
        isOpen={authModalMode !== null}
        initialMode={authModalMode ?? 'login'}
        onClose={() => setAuthModalMode(null)}
      />
    </div>
  );
}
