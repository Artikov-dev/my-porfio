import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Skeleton } from '@/components/ui/Skeleton';
import { useI18n } from '@/contexts/I18nContext';
import { PageWrapper } from '@/components/Layout/PageWrapper';
import { SEO } from '@/components/SEO/SEO';
import { ProjectCard } from '@/components/Projects/ProjectCard';
import { useProjects } from '@/hooks/useProjects';
import { cn } from '@/lib/utils';

export const Projects = () => {
  const { t } = useI18n();
  const { projects, isLoading } = useProjects();
  // The active filter lives in the URL (?stack=React) so a filtered list can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get('stack');

  // Technologies ordered by how many projects use them
  const stacks = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tech_stack?.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [projects]);

  const visible = active ? projects.filter((p) => p.tech_stack?.includes(active)) : projects;

  const select = (tech: string | null) => setSearchParams(tech ? { stack: tech } : {}, { replace: true });

  const chip = (selected: boolean) =>
    cn(
      'inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-sm font-medium transition-colors',
      selected
        ? 'bg-primary text-accent-contrast border-primary'
        : 'border-border text-text-secondary hover:text-foreground hover:border-foreground/30'
    );

  return (
    <PageWrapper>
      <SEO title={t('projects')} description={t('projects_page_desc')} />
      <div className="min-h-screen pt-28 md:pt-36 pb-16 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8 md:mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              <span className="h-px w-6 bg-primary/60" aria-hidden="true" />
              {t('eyebrow_projects')}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3">{t('projects')}</h1>
            <p className="text-base md:text-lg text-text-secondary max-w-2xl">{t('projects_page_desc')}</p>
          </header>

          {stacks.length > 1 && (
            <div className="no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 mb-8 flex gap-2 overflow-x-auto md:flex-wrap" role="group" aria-label={t('project_stack')}>
              <button type="button" onClick={() => select(null)} aria-pressed={!active} className={chip(!active)}>
                {t('project_all')}
                <span className="text-xs opacity-70 tabular-nums">{projects.length}</span>
              </button>
              {stacks.map(([tech, count]) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => select(active === tech ? null : tech)}
                  aria-pressed={active === tech}
                  className={cn(chip(active === tech), 'shrink-0')}
                >
                  {tech}
                  <span className="text-xs opacity-70 tabular-nums">{count}</span>
                </button>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card overflow-hidden h-[420px]">
                  <Skeleton className="h-48 w-full rounded-none" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <p className="py-20 text-center text-text-secondary">{t('projects_empty')}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};
