import React from 'react';
import { ParallaxHero } from '@/components/Hero/ParallaxHero';
import { AboutSection } from '@/components/Sections/About';
import { SkillsSection } from '@/components/Sections/Skills';
import { DevRoomSection } from '@/components/Sections/DevRoomSection';
import { GithubActivity } from '@/components/Sections/GithubActivity';
import { ExperienceSection } from '@/components/Sections/Experience';
import { ProjectsPreviewSection } from '@/components/Sections/ProjectsPreview';
import { ContactSection } from '@/components/Sections/Contact';
import { useI18n } from '@/contexts/I18nContext';
import { PageWrapper } from '@/components/Layout/PageWrapper';
import { SEO } from '@/components/SEO/SEO';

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
          <GithubActivity />
          <DevRoomSection />
          <ContactSection />
        </div>
      </main>
    </PageWrapper>
  );
};

