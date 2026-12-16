// Company mark for the experience timeline: the logo when there is one, otherwise the
// company's initials on a colour picked from its name (stable across renders and languages).
const PALETTE = ['#5e8ecb', '#4ea87d', '#d99a4e', '#a78bfa', '#df6961', '#38bdf8', '#e879a9'];
const SKIP = /^(inc\.?|llc|ltd\.?|co\.?|\(.*\))$/i;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => word && !SKIP.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const colorFor = (name: string) => {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTE[hash % PALETTE.length];
};

export const CompanyBadge = ({ name, logo }: { name: string; logo?: string }) =>
  logo ? (
    <img src={logo} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0 rounded-xl border border-border bg-white object-contain p-1.5" />
  ) : (
    <span
      aria-hidden="true"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-extrabold text-white shadow-sm"
      style={{ background: `linear-gradient(135deg, ${colorFor(name)}, ${colorFor(name)}cc)` }}
    >
      {initials(name)}
    </span>
  );
