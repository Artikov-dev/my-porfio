import type React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn, optimizeImage } from '@/lib/utils';
import { projectText, trackProjectView } from '@/lib/projects';
import { navigateWithMorph, projectImageVT } from '@/lib/viewTransition';

// Fetch the project page's code as soon as the visitor shows interest, so opening it is instant
// (and the image morph has the page ready to land on)
const preloadProjectPage = () => void import('@/pages/ProjectDetail');
import type { ProjectItem } from '@/lib/mockProjects';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  className?: string;
}

// The whole card opens the project page (a stretched link); the demo / code buttons sit above it
export const ProjectCard = ({ project, featured = false, className }: ProjectCardProps) => {
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const title = projectText(project, 'title', language);
  const description = projectText(project, 'description', language) || projectText(project, 'content', language);

  // A soft light follows the cursor across the card (CSS variables — no re-render)
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={onMouseMove}
      className={cn(
        'group relative card overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_40px_-20px_rgba(26,54,93,0.35)] dark:hover:shadow-[0_20px_40px_-20px_rgba(94,142,203,0.35)]',
        featured && 'md:flex-row',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1] rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgba(94,142,203,0.14),transparent_60%)]"
        aria-hidden="true"
      />
      <div className={cn('relative overflow-hidden bg-surface shrink-0', featured ? 'h-56 md:h-auto md:w-[55%] md:min-h-[340px]' : 'h-48')}>
        <img
          src={optimizeImage(project.image_url, featured ? 1200 : 800)}
          // Phones get a 400–800px image instead of the desktop size
          srcSet={[400, 800, 1200].map((w) => `${optimizeImage(project.image_url, w)} ${w}w`).join(', ')}
          sizes={featured ? '(min-width: 768px) 55vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 85vw'}
          alt=""
          loading="lazy"
          decoding="async"
          // Hover: the image slowly scrolls top → bottom (a full-page screenshot "previews" the site)
          className="absolute inset-0 h-full w-full object-cover object-top group-hover:object-bottom group-hover:scale-[1.02] [transition:object-position_4s_ease-in-out,transform_700ms_ease-out] motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {featured && (
          <span className="absolute left-4 top-4 rounded-full bg-background/85 backdrop-blur px-3 py-1 text-xs font-semibold text-primary border border-border">
            {t('project_featured')}
          </span>
        )}
      </div>

      <div className={cn('flex flex-col flex-grow p-5 md:p-6', featured && 'md:p-8 md:justify-center')}>
        <h3 className={cn('font-bold text-foreground mb-2.5 leading-snug', featured ? 'text-2xl md:text-3xl' : 'text-xl')}>
          <Link
            to={`/projects/${project.id}`}
            onClick={(e) => {
              trackProjectView(project.id);
              // New-tab / modified clicks keep the browser's normal behaviour
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              // Name the image only now (not permanently), so it doesn't also take part in the
              // theme switch's view transition
              const name = projectImageVT(project.id);
              const img = e.currentTarget.closest('article')?.querySelector('img');
              if (img) img.style.viewTransitionName = name;
              if (navigateWithMorph(() => navigate(`/projects/${project.id}`), name)) e.preventDefault();
            }}
            onMouseEnter={preloadProjectPage}
            onFocus={preloadProjectPage}
            onTouchStart={preloadProjectPage}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:rounded-2xl"
          >
            {title}
          </Link>
        </h3>

        <p className={cn('text-text-secondary leading-relaxed mb-5', featured ? 'line-clamp-4 md:text-lg' : 'line-clamp-3 text-sm')}>
          {description}
        </p>

        {project.tech_stack?.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mb-5">
            {project.tech_stack.map((tech) => (
              <li key={tech} className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary rounded-md">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 border-t border-border">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProjectView(project.id)}
              className="relative z-10 inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-primary text-accent-contrast text-sm font-semibold whitespace-nowrap hover:bg-primary/90 transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              {t('view_online')}
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProjectView(project.id)}
              className="relative z-10 inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border text-foreground text-sm font-semibold whitespace-nowrap hover:bg-foreground/5 transition-colors"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              {t('view_github')}
            </a>
          )}
          <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-primary" aria-hidden="true">
            {featured && <span className="hidden sm:inline whitespace-nowrap">{t('project_details')}</span>}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
