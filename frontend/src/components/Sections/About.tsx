import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Code2, FileText, MapPin } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { EXPERIENCE } from '@/lib/experience';

export const AboutSection = () => {
  const { t } = useI18n();
  const current = EXPERIENCE.find((item) => item.end === null);

  const facts = [
    { icon: MapPin, label: t('fact_location'), value: t('hero_location') },
    ...(current ? [{ icon: Briefcase, label: t('fact_now'), value: `${t(current.roleKey)} · ${t(current.companyKey)}` }] : []),
    { icon: Code2, label: t('fact_focus'), value: t('fact_focus_val') },
  ];

  return (
    <section id="about" className="section">
      <SectionHeader eyebrow={t('eyebrow_about')} title={t('about_title')} />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
        <ScrollReveal delay={0.1}>
          <div className="space-y-5 text-text-secondary text-base md:text-[1.0625rem] leading-[1.8] max-w-[65ch]">
            <p className="text-foreground text-lg md:text-xl leading-relaxed font-medium">{t('about_p1')}</p>
            <p>
              {t('about_p2').split('Clean Architecture').map((part, i, parts) => (
                <React.Fragment key={i}>
                  {part}
                  {i < parts.length - 1 && <strong className="text-foreground">Clean Architecture</strong>}
                </React.Fragment>
              ))}
            </p>
            <p>{t('about_p3')}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col gap-4">
            <div className="relative group overflow-hidden rounded-2xl border border-border bg-surface aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
              <img
                src="/imRA.webp"
                alt="Roma Artikov"
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>

            <div className="card divide-y divide-border">
            <dl className="divide-y divide-border">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 px-5 py-3.5">
                  <Icon className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <dt className="w-28 shrink-0 text-sm text-text-tertiary">{label}</dt>
                  <dd className="text-sm font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
              <Link
                to="/resume"
                className="flex items-center gap-3 px-5 py-3.5 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors rounded-b-2xl"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                {t('view_resume')} →
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
