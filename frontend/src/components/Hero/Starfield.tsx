import { useEffect, useRef } from 'react';

// Twinkling, slowly drifting stars on a plain 2D canvas. This used to be a three.js scene
// (Stars + Sparkles), which pulled ~230KB gzip of WebGL code onto the home page for a backdrop.
// Same look, no library: a few hundred dots, a handful of glowing ones, paused when off-screen.

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number; // drift, px per frame
  phase: number; // twinkle offset
  glow: boolean;
  blue: boolean;
}

const makeStars = (width: number, height: number): Star[] => {
  // Fewer stars on small screens (phones also have the slowest CPUs)
  const count = Math.round(Math.min(width < 768 ? 160 : 380, (width * height) / 3600));
  return Array.from({ length: count }, (_, i) => {
    const glow = i % 18 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: glow ? 1.4 + Math.random() * 1.4 : 0.3 + Math.random() * 1.1,
      speed: 0.02 + Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
      glow,
      blue: glow && i % 36 === 0,
    };
  });
};

export const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(width, height);
    };

    // Glows are drawn once into small sprites and stamped each frame —
    // building radial gradients every frame was the expensive part
    const makeGlow = (color: string) => {
      const size = 64;
      const sprite = document.createElement('canvas');
      sprite.width = sprite.height = size;
      const g = sprite.getContext('2d')!;
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, `rgba(${color},0.95)`);
      grad.addColorStop(0.25, `rgba(${color},0.35)`);
      grad.addColorStop(1, `rgba(${color},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return sprite;
    };
    const whiteGlow = makeGlow('255,255,255');
    const blueGlow = makeGlow('123,166,220');

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.06 + s.phase);
        if (s.glow) {
          const radius = s.r * 6;
          ctx.globalAlpha = twinkle;
          ctx.drawImage(s.blue ? blueGlow : whiteGlow, s.x - radius, s.y - radius, radius * 2, radius * 2);
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // A tiny square looks the same as a circle at this size and is much cheaper
          ctx.globalAlpha = 0.35 + 0.65 * twinkle;
          const d = s.r * 2;
          ctx.fillRect(s.x - s.r, s.y - s.r, d, d);
        }
      }
      ctx.globalAlpha = 1;
    };

    // ~30fps is plenty for slow drifting stars and halves the work
    let last = 0;
    const tick = (now: number) => {
      frame = visible ? requestAnimationFrame(tick) : 0;
      if (now - last < 33) return;
      last = now;
      t += 1;
      for (const s of stars) {
        s.y -= s.speed * 2;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
      }
      draw();
    };

    resize();
    if (reduceMotion) {
      draw(); // a still sky
    } else {
      frame = requestAnimationFrame(tick);
    }

    // Stop animating once the hero is scrolled away
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduceMotion) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);

    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 h-full w-full pointer-events-none opacity-80 md:opacity-100 hidden dark:block"
    />
  );
};
