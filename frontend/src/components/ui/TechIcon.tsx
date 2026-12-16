import { TECH_ICONS, type TechIconData } from './techIcons.data';

const ICONS: [RegExp, TechIconData][] = [
  [/^react/i, TECH_ICONS.react],
  [/^typescript/i, TECH_ICONS.typescript],
  [/^tailwind/i, TECH_ICONS.tailwindcss],
  [/^framer/i, TECH_ICONS.framer],
  [/^node/i, TECH_ICONS.nodedotjs],
  [/^express/i, TECH_ICONS.express],
  [/^postgres/i, TECH_ICONS.postgresql],
  [/^redis/i, TECH_ICONS.redis],
  [/^websocket|^socket/i, TECH_ICONS.socketdotio],
  [/^docker/i, TECH_ICONS.docker],
  [/^nginx/i, TECH_ICONS.nginx],
  [/^ci\/?cd|^github actions/i, TECH_ICONS.githubactions],
];

// Near-black brand colours (Express, Socket.io) would vanish on the dark theme — use the text colour
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 60;
};

export const TechIcon = ({ name, className = 'h-4 w-4' }: { name: string; className?: string }) => {
  const icon = ICONS.find(([pattern]) => pattern.test(name))?.[1];
  if (!icon) {
    // No logo (e.g. "Clean Architecture"): a small neutral mark keeps the list aligned
    return <span className={`${className} grid place-items-center`} aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-foreground/30" /></span>;
  }
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      fill={isDark(icon.hex) ? 'currentColor' : `#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
};
