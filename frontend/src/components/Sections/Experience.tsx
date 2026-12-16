import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { EXPERIENCE, formatPeriod } from '@/lib/experience';
import { cn } from '@/lib/utils';
import { CompanyBadge } from '@/components/ui/CompanyBadge';

export const ExperienceSection = () => {
  const { t, language } = useI18n();

  return (
    <section id="experience" className="section">
      <SectionHeader eyebrow={t('eyebrow_experience')} title={t('work_experience')} description={t('exp_desc')} />

      <ol className="relative flex flex-col gap-4 md:gap-5">
        {/* Timeline rail (desktop) */}
        <span className="hidden md:block absolute left-[13.5rem] top-3 bottom-3 w-px bg-border" aria-hidden="true" />

        {EXPERIENCE.map((exp, index) => {
          const isCurrent = exp.end === null;
          return (
            <li key={`${exp.companyKey}-${exp.start}`}>
              <ScrollReveal delay={Math.min(index * 0.08, 0.3)}>
                <div className="md:grid md:grid-cols-[12rem_3rem_minmax(0,1fr)] md:items-start">
                  {/* Period (left column on desktop) */}
                  <div className="hidden md:block pt-6 text-right text-sm text-text-tertiary tabular-nums">
                    {formatPeriod(exp, language, t('present'))}
                  </div>

                  <div className="hidden md:flex justify-center pt-7" aria-hidden="true">
                    <span
                      className={cn(
                        'relative h-3 w-3 rounded-full ring-4 ring-background',
                        isCurrent ? 'bg-primary' : 'bg-foreground/25'
                      )}
                    >
                      {isCurrent && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-60" />}
                    </span>
                  </div>

                  <article
                    className={cn(
                      'card p-5 md:p-6 transition-colors hover:border-primary/40',
                      isCurrent && 'border-primary/40 bg-primary/[0.04] dark:bg-primary/[0.06]'
                    )}
                  >
                    <div className="flex gap-4">
                    <CompanyBadge name={t(exp.companyKey)} logo={exp.logo} />
                    <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                      <h3 className="text-lg md:text-xl font-bold text-foreground">{t(exp.roleKey)}</h3>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                          {t('exp_current')}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 text-sm mb-3">
                      <span className="font-semibold text-primary">{t(exp.companyKey)}</span>
                      <span className="md:hidden text-text-tertiary">· {formatPeriod(exp, language, t('present'))}</span>
                    </div>
                    <p className="text-sm md:text-[0.95rem] leading-relaxed text-text-secondary">{t(exp.descKey)}</p>
                    </div>
                    </div>
                  </article>
                </div>
              </ScrollReveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
