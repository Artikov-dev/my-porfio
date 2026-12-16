import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon, Menu, X, Volume2, VolumeX, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn, scrollToSection } from '@/lib/utils';
import { setUiSounds, useSound, useUiSounds } from '@/hooks/useSound';

type NavLink = { nameKey: string; href: string; section?: string; route?: string };

// Same order as the sections on the home page
const NAV_LINKS: NavLink[] = [
  { nameKey: 'about', href: '/#about', section: 'about' },
  { nameKey: 'projects', href: '/projects', section: 'projects', route: '/projects' },
  { nameKey: 'experience', href: '/#experience', section: 'experience' },
  { nameKey: 'skills', href: '/#skills', section: 'skills' },
  { nameKey: 'workspace_nav', href: '/#workspace', section: 'workspace' },
  { nameKey: 'blog', href: '/blogs', route: '/blogs' },
  { nameKey: 'contact', href: '/#contact', section: 'contact' },
];

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' },
] as const;

// Which home-page section is currently in the middle of the screen
const useActiveSection = (enabled: boolean) => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const ids = NAV_LINKS.map((l) => l.section).filter(Boolean) as string[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    // Sections mount lazily — look them up after the page has rendered
    const timer = setTimeout(() => ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }), 500);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [enabled]);
  return active;
};

export const Navbar = () => {
  const { t, language, setLanguage } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { playClick, playHover } = useSound();
  const soundsOn = useUiSounds();

  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setIsOpen(false), [location.pathname]);

  const isActive = (link: NavLink) =>
    (link.route && location.pathname.startsWith(link.route)) || (isHome && link.section === activeSection);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => {
    playClick();
    setIsOpen(false);
    if (!link.route && isHome && link.section) {
      e.preventDefault();
      scrollToSection(link.section);
      history.replaceState(null, '', `#${link.section}`);
    }
  };

  const openPalette = () => {
    // The command palette listens for Ctrl/⌘+K on document
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
  };

  const iconButton = 'grid h-10 w-10 place-items-center rounded-full text-foreground/70 hover:text-foreground hover:bg-foreground/10 transition-colors';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b',
        scrolled || isOpen ? 'bg-background/85 backdrop-blur-xl border-border' : 'bg-transparent border-transparent'
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        {t('skip_to_content')}
      </a>

      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-[4.5rem] flex justify-between items-center gap-6">
        <Link
          to="/"
          onClick={playClick}
          onMouseEnter={playHover}
          className="text-foreground font-extrabold text-xl md:text-2xl tracking-tighter hover:text-primary transition-colors"
        >
          Artikov<span className="text-primary">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = isActive(link);
            const className = cn(
              'relative px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              active ? 'text-foreground' : 'text-foreground/65 hover:text-foreground'
            );
            const content = (
              <>
                {t(link.nameKey)}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </>
            );
            return link.route ? (
              <Link key={link.nameKey} to={link.route} onClick={playClick} onMouseEnter={playHover} className={className} aria-current={active ? 'page' : undefined}>
                {content}
              </Link>
            ) : (
              <a key={link.nameKey} href={link.href} onClick={(e) => handleClick(e, link)} onMouseEnter={playHover} className={className} aria-current={active ? 'true' : undefined}>
                {content}
              </a>
            );
          })}
        </nav>

        {/* Desktop controls */}
        <div className="hidden lg:flex items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            className="hidden xl:inline-flex items-center gap-1.5 h-9 px-2.5 mr-1 rounded-lg border border-border text-xs text-text-secondary hover:text-foreground hover:border-foreground/30 transition-colors"
            aria-label="Command palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" /> K
          </button>

          <div className="flex items-center bg-foreground/5 p-1 rounded-full border border-border" role="group" aria-label="Language">
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => { playClick(); setLanguage(code); }}
                onMouseEnter={playHover}
                aria-pressed={language === code}
                aria-label={`${code.toUpperCase()} — ${label}`}
                    lang={code}
                className={cn(
                  'px-2.5 py-1 text-xs font-semibold rounded-full uppercase transition-all',
                  language === code ? 'bg-primary text-accent-contrast shadow-sm' : 'text-foreground/60 hover:text-foreground'
                )}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setUiSounds(!soundsOn)}
            className={iconButton}
            aria-pressed={soundsOn}
            aria-label={soundsOn ? t('sound_off') : t('sound_on')}
            title={soundsOn ? t('sound_off') : t('sound_on')}
          >
            {soundsOn ? <Volume2 className="w-[18px] h-[18px]" /> : <VolumeX className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={(e) => { playClick(); toggleTheme(e); }}
            onMouseEnter={playHover}
            className={iconButton}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden grid h-11 w-11 -mr-2 place-items-center text-foreground hover:text-primary transition-colors"
          onClick={() => { playClick(); setIsOpen(!isOpen); }}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden absolute top-full left-0 w-full max-h-[calc(100svh-4rem)] overflow-y-auto bg-background/98 backdrop-blur-2xl border-b border-border shadow-2xl"
          >
            <nav className="flex flex-col px-5 py-3" aria-label="Main">
              {NAV_LINKS.map((link) => {
                const active = isActive(link);
                const className = cn(
                  'flex items-center justify-between py-3.5 text-lg font-medium border-b border-border/60 transition-colors',
                  active ? 'text-primary' : 'text-foreground/85 hover:text-primary'
                );
                return link.route ? (
                  <Link key={link.nameKey} to={link.route} onClick={playClick} className={className}>
                    {t(link.nameKey)}
                  </Link>
                ) : (
                  <a key={link.nameKey} href={link.href} onClick={(e) => handleClick(e, link)} className={className}>
                    {t(link.nameKey)}
                  </a>
                );
              })}
              <Link to="/resume" onClick={playClick} className="flex items-center justify-between py-3.5 text-lg font-medium text-foreground/85 hover:text-primary">
                {t('resume')}
              </Link>
            </nav>

            <div className="flex items-center justify-between gap-3 px-5 pb-5 pt-2">
              <div className="flex gap-1.5" role="group" aria-label="Language">
                {LANGS.map(({ code, label }) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => { playClick(); setLanguage(code); }}
                    aria-pressed={language === code}
                    aria-label={`${code.toUpperCase()} — ${label}`}
                    lang={code}
                    className={cn(
                      'h-11 min-w-11 px-3 text-sm font-semibold rounded-xl uppercase transition-all',
                      language === code ? 'bg-primary text-accent-contrast' : 'bg-foreground/5 text-foreground hover:bg-foreground/10'
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setUiSounds(!soundsOn)}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-foreground/5 text-foreground"
                  aria-pressed={soundsOn}
                  aria-label={soundsOn ? t('sound_off') : t('sound_on')}
                >
                  {soundsOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={(e) => { playClick(); toggleTheme(e); }}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-foreground/5 text-foreground"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
