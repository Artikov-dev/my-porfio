// Turns the CV data into exactly what is shown — used by both the /resume page (React) and the
// PDF generator (scripts/build-cv.mjs), so the page and the PDF always match.
// Relative ".ts" imports (no "@/"): Node loads this file directly too.
import { CV, CV_CONTACT, type CvLanguage } from './cv.ts';
import { EXPERIENCE, formatPeriod, yearsOfExperience, type ExperienceItem } from './experience.ts';
import { translations } from '../i18n/translations.ts';

export const CV_LANGS: CvLanguage[] = ['en', 'uz', 'ru'];

export interface CvJob {
  role: string;
  company: string;
  period: string;
  duration: string | null;
  current: boolean;
  bullets: string[];
}

export type CvModel = ReturnType<typeof buildCvModel>;

const pluralIndex = (n: number, lang: CvLanguage) => {
  if (lang !== 'ru') return n === 1 ? 0 : 1;
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 0;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 1;
  return 2;
};

// Length of a finished job in months, both ends inclusive ("Jul–Sep" = 3)
const durationMonths = (item: ExperienceItem) => {
  if (!item.end || !item.start.includes('-')) return null;
  const [sy, sm] = item.start.split('-').map(Number);
  const [ey, em] = item.end.split('-').map(Number);
  return (ey - sy) * 12 + (em - sm) + 1;
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const buildCvModel = (lang: CvLanguage, now: Date = new Date()) => {
  const cv = CV[lang] ?? CV.en;
  const dict = translations[lang] as Record<string, string>;
  const fallback = translations.en as Record<string, string>;
  const t = (key: string) => dict[key] ?? fallback[key] ?? key;
  const years = yearsOfExperience(now);

  const jobs: CvJob[] = EXPERIENCE.map((item) => {
    const id = item.roleKey.replace(/_role$/, '');
    const months = durationMonths(item);
    return {
      role: t(item.roleKey),
      company: t(item.companyKey),
      period: capitalize(formatPeriod(item, lang, cv.labels.present)),
      duration: months ? `${months} ${cv.labels.month[pluralIndex(months, lang)]}` : null,
      current: item.end === null,
      bullets: cv.jobs[id] ?? [],
    };
  });

  return {
    lang,
    name: cv.name,
    title: cv.title,
    contacts: { ...CV_CONTACT, location: cv.location },
    labels: cv.labels,
    summary: cv.summary.map((p) => p.replaceAll('{years}', String(years))),
    jobs,
    education: cv.education,
    skills: cv.skills,
    personal: cv.personal,
  };
};
