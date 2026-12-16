import { GitHubCalendar } from 'react-github-calendar';
import { useQuery } from '@tanstack/react-query';
import { longestStreak, topLanguage, type Contribution } from '@/lib/githubStats';
import { CountUp } from '@/components/ui/CountUp';
import { ExternalLink, GitBranch } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useI18n } from '@/contexts/I18nContext';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

const USER = 'Artikov-dev';

// Contribution count + streak (same public API the calendar uses) and the top repo language.
// Any failure just hides the numbers — the calendar works on its own.
const useGithubStats = () =>
  useQuery({
    queryKey: ['github-stats', USER],
    staleTime: 1000 * 60 * 60,
    retry: false,
    queryFn: async () => {
      const [contribRes, reposRes] = await Promise.allSettled([
        fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://api.github.com/users/${USER}/repos?per_page=100`).then((r) => (r.ok ? r.json() : null)),
      ]);
      const contrib = contribRes.status === 'fulfilled' ? contribRes.value : null;
      const repos = reposRes.status === 'fulfilled' && Array.isArray(reposRes.value) ? reposRes.value : null;
      return {
        total: typeof contrib?.total?.lastYear === 'number' ? (contrib.total.lastYear as number) : null,
        streak: Array.isArray(contrib?.contributions) ? longestStreak(contrib.contributions as Contribution[]) : null,
        language: repos ? topLanguage(repos) : null,
      };
    },
  });

export const GithubActivity = () => {
  const { theme } = useTheme();
  const { t } = useI18n();
  const { data: stats } = useGithubStats();
  const tiles = stats
    ? [
        { label: t('gh_contributions'), value: stats.total !== null ? String(stats.total) : null },
        { label: t('gh_streak'), value: stats.streak !== null ? `${stats.streak}` : null },
        { label: t('gh_language'), value: stats.language },
      ].filter((tile) => tile.value)
    : [];

  return (
    <section id="github" className="section">
      <SectionHeader eyebrow={t('eyebrow_github')} title={t('github_days')} description={t('github_desc')} />

      <ScrollReveal delay={0.1}>
        <div className="card overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 md:p-6 border-b border-border">
            <div className="flex items-center gap-4">
              <img
                src="https://github.com/Artikov-dev.png"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="w-14 h-14 rounded-full border border-border"
              />
              <div>
                <h3 className="text-lg font-bold text-foreground">Roma Artikov</h3>
                <a
                  href="https://github.com/Artikov-dev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  @Artikov-dev <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
            <a
              href="https://github.com/Artikov-dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <GitBranch size={16} aria-hidden="true" /> {t('github_follow')}
            </a>
          </div>

          {tiles.length > 0 && (
            <dl className="grid divide-x divide-border border-b border-border" style={{ gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))` }}>
              {tiles.map((tile) => (
                <div key={tile.label} className="px-3 py-4 md:py-5 text-center">
                  <dt className="sr-only">{tile.label}</dt>
                  <dd className="text-xl md:text-2xl font-bold text-foreground">
                    {/^\d+$/.test(tile.value!) ? <CountUp value={tile.value!} /> : tile.value}
                  </dd>
                  <dd className="text-[11px] md:text-xs text-text-secondary mt-0.5">{tile.label}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Scrolls sideways on phones; the edge fade hints that there is more */}
          <div className="relative">
            <div
              className="no-scrollbar p-5 md:p-8 overflow-x-auto touch-pan-x flex justify-start lg:justify-center"
              aria-label={t('github_contrib')}
            >
              <div className="min-w-max">
                <GitHubCalendar
                  username="Artikov-dev"
                  colorScheme={theme === 'dark' ? 'dark' : 'light'}
                  blockSize={12}
                  blockMargin={4}
                  fontSize={12}
                  theme={{
                    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
                    dark: ['#1f1d1b', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  }}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background to-transparent lg:hidden" />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
