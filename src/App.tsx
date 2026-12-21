/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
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
import { NewsCardItem, PathwayId } from './data/content';

export default function App() {
  const [activeTab, setActiveTab] = useState<PathwayId>('learning');

  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPathway = (id: PathwayId) => {
    setActiveTab(id);
    scrollTo(`#pathway-${id}`);
  };

  const handleSelectArticle = (_article: NewsCardItem) => {
    scrollTo('#latest-updates');
  };

  return (
    <div className="min-h-screen w-full bg-page text-charcoal overflow-x-clip">
      <AnnouncementBar onExplore={() => scrollTo('#latest-updates')} />

      <Navigation
        onSelectPathway={handleSelectPathway}
        onNavigate={scrollTo}
        onOpenAuth={() => scrollTo('#footer')}
      />

      <main className="w-full">
        <HeroSection
          onExploreWhatWeDo={() => scrollTo('#what-we-do')}
          onGetToKnowUs={() => scrollTo('#who-we-are')}
        />

        <PhotoStrip />

        <WhoWeAreSection onLearnAboutUs={() => scrollTo('#what-we-do')} />

        <WhatWeDoSection
          activeTab={activeTab}
          onSelectTab={handleSelectPathway}
          onPathwayAction={handleSelectPathway}
        />

        <GraphicsBanner />

        <LatestUpdatesSection
          onSelectArticle={handleSelectArticle}
          onViewAllNews={() => scrollTo('#footer')}
        />

        <TestimonialsSection />

        <FaqSection onContactSupport={() => scrollTo('#footer')} />
      </main>

      <FooterSection onNavigate={scrollTo} />
    </div>
  );
}
