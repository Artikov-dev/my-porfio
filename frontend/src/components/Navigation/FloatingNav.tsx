import React, { useEffect, useState } from 'react';
import { Home, User, FolderGit2, Briefcase, Mail } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'home', icon: Home, labelKey: 'home' },
  { id: 'about', icon: User, labelKey: 'about' },
  { id: 'projects', icon: FolderGit2, labelKey: 'projects' },
  { id: 'experience', icon: Briefcase, labelKey: 'experience' },
  { id: 'contact', icon: Mail, labelKey: 'contact' },
];

export const FloatingNav = () => {
  const [active, setActive] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useI18n();
  const { playClick, playHover } = useSound();

  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setActive('');
      return;
    }

    const handleScroll = () => {
      const sections = navItems.map(i => document.getElementById(i.id));
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollPos >= top && scrollPos <= bottom) {
            setActive(section.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleNavClick = (id: string) => {
    playClick();
    if (!isHome) {
      // ScrollToTop scrolls to the hash once the Home sections have rendered
      navigate('/#' + id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    // Phones and tablets only — on desktop the top navbar already does this job
    <div className="lg:hidden fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50">
      <nav aria-label="Sections" className="glass bg-background/80 px-2 py-1.5 rounded-full flex items-center gap-1 shadow-2xl border border-border">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button 
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={playHover}
              className={cn(
                "relative group grid h-11 w-11 place-items-center rounded-full transition-colors cursor-pointer",
                isActive ? "text-primary bg-primary/10" : "text-text-secondary hover:text-foreground"
              )}
              aria-label={t(item.labelKey)}
              aria-current={isActive ? 'true' : undefined}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background border border-border px-3 py-1 rounded-md text-xs text-foreground dark:text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                {t(item.labelKey)}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

