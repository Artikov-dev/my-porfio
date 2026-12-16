import type { ReactNode } from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '@/components/ui/SocialIcons';
import type { CvModel } from '@/lib/cvModel';

// The CV as a real page (text you can read, select and search on any screen), built from the
// same model as the downloadable PDF.
const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-8 first:mt-0">
    <h2 className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-primary mb-4">
      {title}
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </h2>
    {children}
  </section>
);

export const CvDocument = ({ model }: { model: CvModel }) => {
  const c = model.contacts;
  const contacts = [
    { Icon: Phone, label: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    { Icon: Mail, label: c.email, href: `mailto:${c.email}` },
    { Icon: Globe, label: c.website, href: `https://${c.website}` },
    { Icon: MapPin, label: c.location },
    { Icon: Github, label: c.github, href: `https://github.com/${c.github}` },
    { Icon: Linkedin, label: c.linkedin, href: `https://www.linkedin.com/in/${c.linkedin}/` },
  ];

  return (
    <article lang={model.lang} className="card p-6 sm:p-8 md:p-10 text-[0.95rem] leading-relaxed">
      <header className="pb-6 mb-8 border-b-2 border-primary">
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">{model.name}</h1>
        <p className="mt-1.5 text-sm font-bold uppercase tracking-[0.08em] text-primary">{model.title}</p>
        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-2 text-sm text-text-secondary">
          {contacts.map(({ Icon, label, href }) => (
            <li key={label} className="flex items-center gap-2 min-w-0">
              <Icon className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
              {href ? (
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="truncate hover:text-primary transition-colors">
                  {label}
                </a>
              ) : (
                <span className="truncate">{label}</span>
              )}
            </li>
          ))}
        </ul>
      </header>

      <Section title={model.labels.summary}>
        <div className="space-y-3 text-text-secondary">
          {model.summary.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
        </div>
      </Section>

      <Section title={model.labels.experience}>
        <ol className="relative border-l border-border ml-1.5 space-y-6">
          {model.jobs.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative pl-6">
              <span
                className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-background ${job.current ? 'bg-primary' : 'bg-foreground/30'}`}
                aria-hidden="true"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-0.5">
                <h3 className="font-bold text-foreground">
                  {job.role} <span className="font-semibold text-primary">· {job.company}</span>
                </h3>
                <p className="shrink-0 text-sm text-text-tertiary tabular-nums">
                  {job.period}
                  {job.duration && ` (${job.duration})`}
                </p>
              </div>
              {job.bullets.length > 0 && (
                <ul className="mt-2 space-y-1 text-text-secondary list-disc pl-5 marker:text-primary">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section title={model.labels.education}>
        {model.education.map((e) => (
          <div key={e.school}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
              <h3 className="font-bold text-foreground">
                {e.school} <span className="font-medium text-text-secondary">· {e.degree}</span>
              </h3>
              <p className="shrink-0 text-sm text-text-tertiary">{e.period}</p>
            </div>
            {e.lines.map((l) => <p key={l} className="text-text-secondary">{l}</p>)}
          </div>
        ))}
      </Section>

      <Section title={model.labels.skills}>
        <dl className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-4 gap-y-2">
          {model.skills.map((s) => (
            <div key={s.label} className="contents">
              <dt className="font-bold text-foreground">{s.label}</dt>
              <dd className="flex flex-wrap gap-1.5 mb-2 sm:mb-0">
                {s.items.split(', ').map((item) => (
                  <span key={item} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-sm">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={model.labels.personal}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {model.personal.map((p) => (
            <div key={p.title}>
              <h3 className="font-bold text-foreground">{p.title}</h3>
              <p className="text-sm text-text-secondary">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </article>
  );
};
