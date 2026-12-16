import React, { Suspense } from 'react';
import { ParallaxHero } from '@/components/Hero/ParallaxHero';
import { AboutSection } from '@/components/Sections/About';
import { SkillsSection } from '@/components/Sections/Skills';
import { ExperienceSection } from '@/components/Sections/Experience';
import { ProjectsPreviewSection } from '@/components/Sections/ProjectsPreview';
import { ContactSection } from '@/components/Sections/Contact';
import { useI18n } from '@/contexts/I18nContext';
import { PageWrapper } from '@/components/Layout/PageWrapper';
import { SEO } from '@/components/SEO/SEO';

// Below the fold, with its own calendar library: fetched in parallel instead of in the main bundle
const DevRoomSection = React.lazy(() => import('@/components/Sections/DevRoomSection').then((m) => ({ default: m.DevRoomSection })));
const LatestPosts = React.lazy(() => import('@/components/Sections/LatestPosts').then((m) => ({ default: m.LatestPosts })));
const GithubActivity = React.lazy(() => import('@/components/Sections/GithubActivity').then((m) => ({ default: m.GithubActivity })));

export const Home = () => {
  const { t } = useI18n();
  return (
    <PageWrapper>
      <main id="main" className="bg-background min-h-screen relative overflow-x-hidden w-full">
        <SEO title={t('home_seo_title')} />
        <div id="home">
          <ParallaxHero />
        </div>
        <div className="relative z-10 bg-background">
          {/* Most important first: who I am → what I built → where I worked → what I use */}
          <AboutSection />
          <ProjectsPreviewSection />
          <ExperienceSection />
          <SkillsSection />
          {/* min-height keeps the page from jumping when the section arrives */}
          <Suspense fallback={<div className="min-h-[560px]" />}>
            <GithubActivity />
          </Suspense>
          <Suspense fallback={<div id="workspace" className="min-h-[900px]" />}>
            <DevRoomSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[520px]" />}>
            <LatestPosts />
          </Suspense>
          <ContactSection />
        </div>
      </main>
    </PageWrapper>
  );
};

