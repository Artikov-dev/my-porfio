// Single source for work history: the Experience section and the terminal's `resume` command
// both read it, so the two can't drift apart (the terminal used to claim "2023 – Present").
export interface ExperienceItem {
  roleKey: string;
  companyKey: string;
  start: string; // 'YYYY-MM' or 'YYYY'
  end: string | null | undefined; // null → still working there, undefined → single year
  descKey: string;
  /** Optional company logo in /public (e.g. "/logos/anorbank.svg"); initials are shown otherwise */
  logo?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    roleKey: "exp6_role",
    companyKey: "exp6_comp",
    start: "2026-11", end: null,
    descKey: "exp6_desc"
  },
  {
    roleKey: "exp7_role",
    companyKey: "exp7_comp",
    start: "2026-11", end: null,
    descKey: "exp7_desc"
  },
  {
    roleKey: "exp5_role",
    companyKey: "exp5_comp",
    start: "2026-07", end: "2026-09", // until 1 October 2026
    descKey: "exp5_desc"
  },
  {
    roleKey: "exp4_role",
    companyKey: "exp4_comp",
    start: "2026", end: undefined,
    descKey: "exp4_desc"
  },
  {
    roleKey: "exp3_role",
    companyKey: "exp3_comp",
    start: "2025-12", end: "2026-04",
    descKey: "exp3_desc"
  },
  {
    roleKey: "exp2_role",
    companyKey: "exp2_comp",
    start: "2025-07", end: "2025-09",
    descKey: "exp2_desc"
  },
  {
    roleKey: "exp1_role",
    companyKey: "exp1_comp",
    start: "2024-11", end: "2025-01",
    descKey: "exp1_desc"
  }
];

// Periods are formatted in the visitor's language
const LOCALES: Record<string, string> = { en: 'en-US', uz: 'uz-UZ', ru: 'ru-RU' };

// Browsers have no Uzbek month names (Chrome printed "2026 M11"), so Uzbek is spelled out here
const UZ_MONTHS = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];

const formatDate = (value: string, language: string) => {
  if (!value.includes('-')) return value; // year only
  const [year, month] = value.split('-').map(Number);
  if (language === 'uz') return `${UZ_MONTHS[month - 1]} ${year}`;
  return new Date(year, month - 1).toLocaleDateString(LOCALES[language] ?? 'en-US', { month: 'short', year: 'numeric' });
};

export const formatPeriod = (item: ExperienceItem, language: string, presentLabel: string) =>
  item.end === undefined
    ? formatDate(item.start, language)
    : `${formatDate(item.start, language)} – ${item.end === null ? presentLabel : formatDate(item.end, language)}`;

// Whole years since the first role started — shown in the hero stats, so it never goes stale
export const yearsOfExperience = (now: Date = new Date()) => {
  const first = EXPERIENCE.map((item) => item.start).sort()[0];
  const [year, month = 1] = first.split('-').map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return Math.max(1, Math.floor(months / 12));
};

// Distinct employers (one company can appear more than once)
export const companyCount = () => new Set(EXPERIENCE.map((item) => item.companyKey)).size;

// All roles still in progress (there can be more than one at a time)
export const currentRoles = () => EXPERIENCE.filter((item) => item.end === null);
