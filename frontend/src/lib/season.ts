// Seasonal touch: snow over the hero from 10 December to 15 January. Switches itself on and
// off by date — nothing to remember.
export const isSnowSeason = (now = new Date()) => {
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 11 && d >= 10) || (m === 0 && d <= 15);
};
