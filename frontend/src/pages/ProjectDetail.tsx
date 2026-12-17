import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Code2, ExternalLink } from 'lucide-react';
import { PageWrapper } from '@/components/Layout/PageWrapper';
import { SEO } from '@/components/SEO/SEO';
import { Skeleton } from '@/components/ui/Skeleton';
import { Markdown } from '@/components/ui/Markdown';
import { ProjectCard } from '@/components/Projects/ProjectCard';
import { projectText, trackProjectView } from '@/lib/projects';
import { buttonClassName } from '@/components/ui/Button';
import { useI18n } from '@/contexts/I18nContext';
import { useProjects } from '@/hooks/useProjects';
import { optimizeImage } from '@/lib/utils';
import { projectImageVT } from '@/lib/viewTransition';

// Reuses the cached project list (same query as the home page), so opening a project is instant
export const ProjectDetail = () => {
  const { id } = useParams();
  const { t, language } = useI18n();
  const { projects, isLoading } = useProjects();
  const project = projects.find((p) => String(p.id) === id);
  // The image keeps its view-transition name only while arriving from a project card
  const [morphing, setMorphing] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setMorphing(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (project) trackProjectView(project.id);
  }, [project]);

  const back = (
    <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary transition-colors">
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      {t('project_back')}
    </Link>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen pt-28 md:pt-36 px-5 md:px-8 max-w-5xl mx-auto">
        <Skeleton className="h-6 w-40 mb-8" />
        <Skeleton className="h-12 w-3/4 mb-6" />
        <Skeleton className="aspect-[16/9] w-full rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <PageWrapper>
        <SEO title={t('project_not_found')} noindex />
        <div className="min-h-[70vh] pt-36 px-5 max-w-5xl mx-auto flex flex-col items-start gap-6">
          {back}
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">{t('project_not_found')}</h1>
        </div>
      </PageWrapper>
    );
  }

  const title = projectText(project, 'title', language);
  const description = projectText(project, 'description', language);
  const content = projectText(project, 'content', language);
  const more = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <PageWrapper>
      <SEO title={title} description={description} ogImage={optimizeImage(project.image_url, 1200)} ogImageAlt={title} />
      <article className="min-h-screen pt-28 md:pt-36 pb-16 px-5 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">{back}</div>

          <header className="mb-8 md:mb-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-[1.05] mb-5">{title}</h1>
            {description && <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-3xl">{description}</p>}
          </header>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface aspect-[16/9] mb-10 md:mb-14">
            <img src={optimizeImage(project.image_url, 1600)} alt={title} className="absolute inset-0 h-full w-full object-cover" style={{ viewTransitionName: morphing ? projectImageVT(project.id) : undefined }} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-10 lg:gap-14">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">{t('project_about')}</h2>
              {content && content !== description ? (
                <Markdown text={content} />
              ) : (
                <p className="text-foreground/80 leading-relaxed my-4 text-base md:text-lg">{description}</p>
              )}
            </div>

            <aside className="lg:sticky lg:top-28 self-start flex flex-col gap-4">
              {project.tech_stack?.length > 0 && (
                <div className="card p-5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary mb-3">{t('project_stack')}</h2>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech_stack.map((tech) => (
                      <li key={tech}>
                        <Link to={`/projects?stack=${encodeURIComponent(tech)}`} className="inline-block px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors">
                          {tech}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(project.live_url || project.github_url) && (
                <div className="card p-5 flex flex-col gap-2.5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary mb-1">{t('project_links')}</h2>
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className={buttonClassName('solid', 'h-11 rounded-xl gap-2 shadow-none')}>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      {t('view_online')}
                    </a>
                  )}
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className={buttonClassName('outline', 'h-11 rounded-xl gap-2')}>
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                      {t('view_github')}
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>

          {more.length > 0 && (
            <section className="mt-16 md:mt-24 pt-10 border-t border-border">
              <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t('projects')}</h2>
                {back}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {more.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </PageWrapper>
  );
};
