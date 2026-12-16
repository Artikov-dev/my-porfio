import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// "7" → counts 0…7 once it scrolls into view; a suffix ("2+") is kept. Writes straight to the
// DOM (no re-render per frame). The real value is in the markup from the start, so crawlers,
// screen readers and reduced-motion users get the final number.
export const CountUp = ({ value, duration = 1.2, delay = 0 }: { value: string; duration?: number; delay?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || !inView || reduceMotion) return;
    const target = Number(match[1]);
    const suffix = match[2];
    el.textContent = `0${suffix}`; // start from zero right away (no flash of the final number)
    // A tiny requestAnimationFrame tween (ease-out) — no animation library needed for a number
    let frame = 0;
    const start = performance.now() + delay * 1000;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / (duration * 1000)));
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
};
