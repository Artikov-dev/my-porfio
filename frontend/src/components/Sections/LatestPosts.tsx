import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { useBlogs } from '@/hooks/useBlogs';
import { optimizeImage } from '@/lib/utils';

// The three newest articles, so the blog isn't only reachable from the menu
export const LatestPosts = () => {
  const { t, language } = useI18n();
  const { blogs } = useBlogs();
  const latest = [...blogs]
    .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    .slice(0, 3);

  if (latest.length === 0) return null;

  const allLink = (
    <Link to="/blogs" className="group inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors">
      {t('blog_all')}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );

  return (
    <section id="blog" className="section">
      <SectionHeader
        eyebrow={t('blog')}
        title={t('blog_latest')}
        description={t('blog_desc')}
        action={<div className="hidden md:block">{allLink}</div>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {latest.map((post, index) => {
          const title = post.title[language] || post.title.en;
          return (
            <ScrollReveal key={post.id} delay={0.08 * index}>
              <Link
                to={`/blogs?post=${encodeURIComponent(String(post.id))}`}
                className="group card h-full flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="relative h-40 overflow-hidden bg-surface">
                  <img
                    src={optimizeImage(post.image_url, 600)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-600 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-medium">#{tag}</span>
                    ))}
                  </div>
                  <h3 className="font-bold text-foreground leading-snug line-clamp-3 group-hover:text-primary transition-colors">{title}</h3>
                  <p className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.reading_time} {t('min_read')}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center md:hidden">{allLink}</div>
    </section>
  );
};
