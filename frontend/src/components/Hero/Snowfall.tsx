import { useEffect, useRef } from 'react';

// Light snow over the hero in winter (see lib/season.ts for the dates)
interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
}

export const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let visible = true;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 40 : 90;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.2,
        vy: 0.3 + Math.random() * 0.8,
        drift: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const tick = (now: number) => {
      frame = visible ? requestAnimationFrame(tick) : 0;
      if (now - last < 33) return; // ~30fps
      last = now;
      ctx.clearRect(0, 0, width, height);
      // Light-mode snow needs a little colour to show on the pale background
      const dark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.85)' : 'rgba(94,142,203,0.55)';
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(now / 1500 + f.phase) * f.drift;
        if (f.y > height + 4) {
          f.y = -4;
          f.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    frame = requestAnimationFrame(tick);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-[1] h-full w-full pointer-events-none" />;
};
