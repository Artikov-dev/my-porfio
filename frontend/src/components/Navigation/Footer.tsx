import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useNowPlaying } from '@/lib/nowPlaying';
import { GithubIcon, InstagramIcon, LinkedinIcon, MailIcon, TelegramIcon } from '@/components/ui/SocialIcons';

const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/Artikov-dev', Icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/artikovdev/', Icon: LinkedinIcon },
  { name: 'Telegram', href: 'https://t.me/artikov_06_tt', Icon: TelegramIcon },
  { name: 'Instagram', href: 'https://instagram.com/artikovv_r', Icon: InstagramIcon },
  { name: 'Email', href: 'mailto:artikovrozik52@gmail.com', Icon: MailIcon },
];

const LOCALES: Record<string, string> = { en: 'en-GB', uz: 'uz-UZ', ru: 'ru-RU' };

// Local time in Tashkent, so visitors in other time zones know when a reply is likely
const useTashkentTime = (language: string) => {
  const format = () =>
    new Date().toLocaleTimeString(LOCALES[language] ?? 'en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hour12: false });
  const [time, setTime] = useState(format);
  useEffect(() => {
    setTime(format());
    const timer = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);
  return time;
};

export const Footer = () => {
  const { t, language } = useI18n();
  const time = useTashkentTime(language);
  const nowPlaying = useNowPlaying();

  const links = [
    { label: t('about'), to: '/#about' },
    { label: t('projects'), to: '/projects' },
    { label: t('experience'), to: '/#experience' },
    { label: t('blog'), to: '/blogs' },
    { label: t('resume'), to: '/resume' },
    { label: t('contact'), to: '/#contact' },
  ];

  return (
    <footer className="relative border-t border-border mt-8 pb-28 lg:pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/[0.04] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        {/* Call to action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-12 md:py-16 border-b border-border">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground max-w-xl">{t('footer_cta')}</h2>
          <Link
            to="/#contact"
            className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-primary text-accent-contrast font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors self-start md:self-auto"
          >
            {t('footer_cta_btn')}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr] gap-8 py-10">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <Link to="/" className="text-foreground font-bold text-2xl tracking-tighter hover:text-primary transition-colors w-fit">
              Artikov
            </Link>
            <p className="text-sm text-text-secondary max-w-xs">{t('footer_built')}</p>
            {nowPlaying.playing && (
              <p className="text-sm text-text-secondary inline-flex items-center gap-2 max-w-xs" aria-live="polite">
                {/* Little equaliser while music plays */}
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  {[0, 0.2, 0.4, 0.1].map((delay) => (
                    <span key={delay} className="w-[3px] rounded-sm bg-primary animate-[eq_0.9s_ease-in-out_infinite]" style={{ animationDelay: `${delay}s` }} />
                  ))}
                </span>
                <span className="truncate">
                  {t('now_playing')}: <span className="text-foreground">{nowPlaying.title ?? 'Lo-fi'}</span>
                </span>
              </p>
            )}
            <p className="text-sm text-text-secondary inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" aria-hidden="true" />
              {t('footer_time')} · <time className="tabular-nums text-foreground">{time}</time>
            </p>
          </div>

          <nav aria-label={t('footer_nav')}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary mb-3">{t('footer_nav')}</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-text-secondary hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary mb-3">{t('footer_social')}</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 py-6 border-t border-border text-xs text-text-tertiary">
          <p>© {new Date().getFullYear()} Roma Artikov. {t('footer_rights')}</p>
          <p>artikov.dev</p>
        </div>
      </div>
    </footer>
  );
};
