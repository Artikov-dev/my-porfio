import { flushSync } from 'react-dom';

// A stable view-transition-name for a project's image: the card image and the project page's
// big image share it, so the browser morphs one into the other when you open a project.
export const projectImageVT = (id: string | number) => `project-${String(id).replace(/[^a-zA-Z0-9_-]/g, '')}`;

const waitFor = (check: () => boolean, timeoutMs = 1500) =>
  new Promise<void>((resolve) => {
    const start = performance.now();
    const tick = () => {
      if (check() || performance.now() - start > timeoutMs) resolve();
      else requestAnimationFrame(tick);
    };
    tick();
  });

// Navigate inside a View Transition. The router here is a plain <BrowserRouter>, where the
// `viewTransition` link prop does nothing, so the transition is started by hand. The callback
// waits until the new page shows the element named `name` (the page may still be loading its
// code), so the browser captures the finished page and morphs the shared image into it.
// Returns false when the browser can't do it (the caller then navigates normally).
export const navigateWithMorph = (navigate: () => void, name: string) => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion) return false;
  document.startViewTransition(async () => {
    flushSync(navigate);
    await waitFor(() =>
      [...document.querySelectorAll<HTMLElement>('img')].some((el) => el.style.viewTransitionName === name)
    );
  });
  return true;
};
