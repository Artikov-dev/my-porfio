import { Boxes, Monitor, Server } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { TechIcon } from '@/components/ui/TechIcon';

// `percent` is only used to sort skills into three honest tiers — exact percentages
// ("Tailwind 98%") don't measure anything a visitor can trust.
const skillCategories = [
  {
    titleKey: "frontend_dev",
    icon: Monitor,
    skills: [
      { name: "React 19", percent: 95 },
      { name: "TypeScript", percent: 90 },
      { name: "TailwindCSS v4", percent: 98 },
      { name: "Framer Motion", percent: 85 },
      { name: "Zustand", percent: 90 }
    ]
  },
  {
    titleKey: "backend_eng",
    icon: Server,
    skills: [
      { name: "Node.js", percent: 92 },
      { name: "Express", percent: 95 },
      { name: "PostgreSQL", percent: 88 },
      { name: "Redis", percent: 80 },
      { name: "WebSockets", percent: 85 }
    ]
  },
  {
    titleKey: "arch_devops",
    icon: Boxes,
    skills: [
      { name: "Clean Architecture", percent: 95 },
      { name: "SOLID Principles", percent: 90 },
      { name: "Docker", percent: 75 },
      { name: "Nginx", percent: 70 },
      { name: "CI/CD", percent: 80 }
    ]
  }
];

const TIERS = [
  { key: 'skills_daily', min: 90, dots: 3 },
  { key: 'skills_confident', min: 80, dots: 2 },
  { key: 'skills_familiar', min: 0, dots: 1 },
] as const;

const tierOf = (percent: number) => TIERS.find((tier) => percent >= tier.min)!;

const Dots = ({ filled }: { filled: number }) => (
  <span className="flex gap-1" aria-hidden="true">
    {[1, 2, 3].map((i) => (
      <span key={i} className={cn('h-1.5 w-1.5 rounded-full', i <= filled ? 'bg-primary' : 'bg-foreground/15')} />
    ))}
  </span>
);

export const SkillsSection = () => {
  const { t } = useI18n();

  return (
    <section id="skills" className="section">
      <SectionHeader
        eyebrow={t('eyebrow_skills')}
        title={t('skills_title')}
        description={t('skills_desc')}
        action={
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-text-secondary">
            {TIERS.map((tier) => (
              <li key={tier.key} className="flex items-center gap-2">
                <Dots filled={tier.dots} />
                {t(tier.key)}
              </li>
            ))}
          </ul>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <ScrollReveal key={category.titleKey} delay={index * 0.1}>
              <div className="card h-full p-6 md:p-7 transition-colors hover:border-primary/40">
                <div className="flex items-center gap-3 mb-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-foreground">{t(category.titleKey)}</h3>
                </div>
                <ul className="flex flex-col divide-y divide-border/70">
                  {[...category.skills]
                    .sort((a, b) => b.percent - a.percent)
                    .map((skill) => {
                      const tier = tierOf(skill.percent);
                      return (
                        <li key={skill.name} className="flex items-center justify-between py-2.5 text-sm">
                          <span className="flex items-center gap-2.5 font-medium text-foreground/90"><TechIcon name={skill.name} />{skill.name}</span>
                          <span className="flex items-center gap-2">
                            <span className="sr-only">{t(tier.key)}</span>
                            <Dots filled={tier.dots} />
                          </span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
