import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

// Thin bar at the very top showing how far down the page you are (a scroll listener writing
// one CSS transform — no re-render)
export const ScrollProgress = () => {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div
      ref={bar}
      className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary to-accent-hover transition-transform duration-150 ease-out"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  );
};

// "Back to top", once the visitor is a couple of screens down
export const BackToTop = () => {
  const { t } = useI18n();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('back_to_top')}
      title={t('back_to_top')}
      tabIndex={shown ? 0 : -1}
      className={`fixed z-[89] right-4 bottom-40 md:right-6 md:bottom-40 lg:right-8 grid h-11 w-11 md:h-12 md:w-12 place-items-center rounded-full border border-border bg-background/85 backdrop-blur-md text-foreground shadow-lg hover:text-primary hover:border-primary/50 transition-all duration-300 ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
};
