import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { ProjectCard } from '@/components/Projects/ProjectCard';
import { useI18n } from '@/contexts/I18nContext';
import { useProjects } from '@/hooks/useProjects';
import { cn } from '@/lib/utils';
import { STAGGER } from '@/lib/motion';

const AllProjectsLink = ({ label }: { label: string }) => (
  <Link
    to="/projects"
    className="group inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
  >
    {label}
    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
  </Link>
);

export const ProjectsPreviewSection = () => {
  const { t } = useI18n();
  const { projects, isLoading } = useProjects();
  const [featured, ...rest] = projects;
  const others = rest.slice(0, 3);

  // Mobile carousel: which card is in view (for the dots)
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      setActiveIndex(Math.round(track.scrollLeft / (card.offsetWidth + 16)));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [others.length]);

  const scrollToCard = (index: number) => {
    const card = trackRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section id="projects" className="section">
      <SectionHeader
        eyebrow={t('eyebrow_projects')}
        title={t('featured_eng')}
        description={t('featured_desc')}
        action={<div className="hidden md:block"><AllProjectsLink label={t('view_all_projects')} /></div>}
      />

      {isLoading ? (
        <div className="flex flex-col gap-5">
          <Skeleton className="h-[340px] w-full rounded-2xl" />
          <div className="hidden md:grid grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-[380px] rounded-2xl" />)}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {featured && (
            <ScrollReveal variant="scale">
              <ProjectCard project={featured} featured />
            </ScrollReveal>
          )}

          {others.length > 0 && (
            <>
              <div
                ref={trackRef}
                className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 md:overflow-visible"
              >
                {others.map((project, index) => (
                  <ScrollReveal key={project.id} delay={0.15 + index * STAGGER} className="w-[85%] sm:w-[60%] shrink-0 snap-center md:w-auto">
                    <ProjectCard project={project} />
                  </ScrollReveal>
                ))}
              </div>

              {others.length > 1 && (
                <div className="flex justify-center gap-2 md:hidden" role="tablist" aria-label={t('projects')}>
                  {others.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === index}
                      aria-label={`${index + 1} / ${others.length}`}
                      onClick={() => scrollToCard(index)}
                      className="grid h-8 w-8 place-items-center"
                    >
                      <span className={cn('h-2 rounded-full transition-all', activeIndex === index ? 'w-6 bg-primary' : 'w-2 bg-foreground/20')} />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      <div className="mt-8 flex justify-center md:hidden">
        <AllProjectsLink label={t('view_all_projects')} />
      </div>
    </section>
  );
};
