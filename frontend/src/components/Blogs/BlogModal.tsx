import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { X, Clock, Eye, Calendar, Share2, Check, ArrowLeft, ArrowRight, Sparkles, ListOrdered } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { BlogItem } from '@/lib/mockBlogs';
import { optimizeImage } from '@/lib/utils';
import { Markdown } from '@/components/ui/Markdown';
import { extractHeadings } from '@/lib/markdown';
import { transition } from '@/lib/motion';

interface BlogModalProps {
  blog: BlogItem | null;
  onClose: () => void;
  /** The article shown as "Next article" at the end */
  nextBlog?: BlogItem | null;
  onOpenBlog?: (blog: BlogItem) => void;
}

// Browsers have no Uzbek month names (Chrome printed "M11")
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

export const BlogModal: React.FC<BlogModalProps> = ({ blog, onClose, nextBlog, onOpenBlog }) => {
  const { t, language } = useI18n();
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Reading progress (0–1) as a motion value: updating it on scroll doesn't re-render the article
  const progress = useMotionValue(0);

  // Opening another post (e.g. "Next article") starts it from the top
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    progress.set(0);
  }, [blog?.id, progress]);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes; Tab stays inside the dialog; focus moves in on open and back on close
  useEffect(() => {
    if (!blog) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [blog, onClose]);

  if (!blog) return null;

  const title = blog.title[language] || blog.title.en || '';
  const content = blog.content[language] || blog.content.en || '';

  const date = new Date(blog.created_at || Date.now());
  const formattedDate =
    language === 'uz'
      ? `${date.getDate()}-${UZ_MONTHS[date.getMonth()]}, ${date.getFullYear()}`
      : date.toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const headings = extractHeadings(content);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    progress.set(max > 0 ? el.scrollTop / max : 0);
  };

  const goToHeading = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleShare = async () => {
    const url = window.location.href;
    // Phones: the native share sheet. Elsewhere: the clipboard — and only report success
    // when the copy actually worked (clipboard is unavailable on http / in some webviews)
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return; // user closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(`${title} - ${url}`);
      setCopied(true);
      toast.success(t('copied') || 'Link copied!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(url);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={transition('base')}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="relative w-full max-w-4xl max-h-[92vh] bg-background/95 dark:bg-slate-900/95 border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 backdrop-blur-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Reading progress */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1 bg-primary origin-left z-40"
            style={{ scaleX: progress }}
            aria-hidden="true"
          />

          {/* Top Bar with Close Button */}
          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
            <button
              onClick={handleShare}
              aria-label="Share article"
              className="p-2.5 rounded-full bg-background/80 dark:bg-slate-800/80 backdrop-blur-md border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all shadow-lg"
              title={t('share')}
            >
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Share2 className="w-5 h-5" />}
            </button>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close modal"
              className="p-2.5 rounded-full bg-background/80 dark:bg-slate-800/80 backdrop-blur-md border border-border text-foreground hover:text-red-500 hover:border-red-500/50 transition-all shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Container */}
          <div ref={scrollRef} onScroll={onScroll} className="overflow-y-auto flex-1 custom-scrollbar">
            {/* Cover Image Banner */}
            <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: `url(${optimizeImage(blog.image_url, 1400)})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background dark:from-slate-900 via-background/60 dark:via-slate-900/60 to-transparent" />
              
              {/* Floating Tags */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-2 z-10">
                {blog.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 backdrop-blur-md text-primary border border-primary/30"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Article Content Container */}
            <div className="px-6 md:px-12 py-8 max-w-3xl mx-auto">
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-foreground/60 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{formattedDate}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{blog.reading_time} {t('min_read')}</span>
                </div>
                {blog.views > 0 && (
                  <>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-primary" />
                    <span>{blog.views} {t('views')}</span>
                  </div>
                  </>
                )}
              </div>

              {/* Title */}
              <h1 id="blog-modal-title" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight mb-8 leading-snug">
                {title}
              </h1>

              {/* Author Info Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-foreground/5 border border-border/60 mb-8">
                <img
                  src="/imRA.webp"
                  alt="Roma Artikov"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/40"
                  onError={(e) => {
                    // Fallback if image not found
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop';
                  }}
                />
                <div>
                  <h4 className="font-bold text-foreground text-sm">Roma Artikov</h4>
                  <p className="text-xs text-foreground/60">Full-Stack Engineer & Author</p>
                </div>
                <div className="ml-auto">
                  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-primary/10 text-primary flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Tech Article
                  </span>
                </div>
              </div>

              {/* Table of contents (only when the article has a few sections) */}
              {headings.length >= 2 && (
                <details open className="group mb-8 rounded-2xl border border-border bg-foreground/[0.03] p-4 md:p-5">
                  <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-foreground">
                    <ListOrdered className="w-4 h-4 text-primary" aria-hidden="true" />
                    {t('blog_toc')}
                    <span className="ml-auto text-xs text-text-tertiary transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
                  </summary>
                  <ol className="mt-3 space-y-1.5 text-sm">
                    {headings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                        <button
                          type="button"
                          onClick={() => goToHeading(h.id)}
                          className="text-left text-text-secondary hover:text-primary transition-colors"
                        >
                          {h.text}
                        </button>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              {/* Rendered Body Content */}
              <div className="article-body">
                <Markdown text={content} />
              </div>

              {/* Next article */}
              {nextBlog && onOpenBlog && (
                <button
                  type="button"
                  onClick={() => onOpenBlog(nextBlog)}
                  className="group mt-12 w-full flex items-center gap-4 rounded-2xl border border-border p-3 pr-5 text-left hover:border-primary/50 hover:bg-primary/5 transition-colors"
                >
                  <span
                    className="h-20 w-28 shrink-0 rounded-xl bg-cover bg-center bg-foreground/5"
                    style={{ backgroundImage: `url(${optimizeImage(nextBlog.image_url, 300)})` }}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-1">{t('blog_next')}</span>
                    <span className="block font-bold text-foreground line-clamp-2">
                      {nextBlog.title[language] || nextBlog.title.en}
                    </span>
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              )}

              {/* Bottom Action Footer */}
              <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('close')}
                </Button>

                <Button
                  variant="solid"
                  onClick={handleShare}
                  className="w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                  {copied ? t('copied') : t('share')}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
