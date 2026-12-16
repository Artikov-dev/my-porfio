import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// True when a key press is going into a text field. Global shortcuts must skip these:
// Uzbek Latin is often typed with a backtick ("o`zbek"), so a site-wide ` hotkey ate it.
export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

// Image URLs (from the DB / seed data) often request ~2000px Unsplash originals.
// Ask Unsplash's CDN for a size that matches where the image is shown.
export function optimizeImage(url: string | undefined | null, width: number): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== 'images.unsplash.com') return url;
    parsed.searchParams.set('w', String(width));
    parsed.searchParams.set('q', '75');
    parsed.searchParams.set('auto', 'format');
    parsed.searchParams.set('fit', 'crop');
    return parsed.toString();
  } catch {
    return url;
  }
}

// Smooth-scroll to a home-page section. Sections use `content-visibility: auto`, so the ones
// in between are only estimated until rendered and the first jump can land a bit off —
// once scrolling settles, correct it with a second, short scroll.
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth' });
  window.setTimeout(() => {
    const target = document.getElementById(id);
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (target && Math.abs(target.getBoundingClientRect().top - offset) > 8) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, 900);
}
