import { Boxes, Monitor, Server } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { STAGGER } from '@/lib/motion';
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

// `reveal`: the filled dots pop in one after another (delay = row offset + dot index).
// Undefined = static (the legend).
const Dots = ({ filled, reveal, delay = 0 }: { filled: number; reveal?: boolean; delay?: number }) => (
  <span className="flex gap-1" aria-hidden="true">
    {[1, 2, 3].map((i) => (
      <span key={i} className="relative h-1.5 w-1.5 rounded-full bg-foreground/15">
        {i <= filled && (
          <span
            className={cn(
              'absolute inset-0 rounded-full bg-primary transition-transform duration-300 ease-[var(--ease-out)]',
              reveal === false ? 'scale-0' : 'scale-100'
            )}
            style={reveal === undefined ? undefined : { transitionDelay: `${delay + i * 80}ms` }}
          />
        )}
      </span>
    ))}
  </span>
);

const SkillCard = ({ category, index }: { category: (typeof skillCategories)[number]; index: number }) => {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });
  const Icon = category.icon;
  return (
    <ScrollReveal delay={index * STAGGER}>
      <div ref={ref} className="card h-full p-6 md:p-7 transition-colors hover:border-primary/40">
        <div className="flex items-center gap-3 mb-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-foreground">{t(category.titleKey)}</h3>
        </div>
        <ul className="flex flex-col divide-y divide-border/70">
          {[...category.skills]
            .sort((a, b) => b.percent - a.percent)
            .map((skill, row) => {
              const tier = tierOf(skill.percent);
              return (
                <li key={skill.name} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="flex items-center gap-2.5 font-medium text-foreground/90"><TechIcon name={skill.name} />{skill.name}</span>
                  <span className="flex items-center gap-2">
                    <span className="sr-only">{t(tier.key)}</span>
                    <Dots filled={tier.dots} reveal={inView} delay={300 + index * 120 + row * 90} />
                  </span>
                </li>
              );
            })}
        </ul>
      </div>
    </ScrollReveal>
  );
};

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
        {skillCategories.map((category, index) => (
          <SkillCard key={category.titleKey} category={category} index={index} />
        ))}
      </div>
    </section>
  );
};
