import React, { Suspense } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMousePosition } from '@/hooks/useMousePosition';
import { useIdle } from '@/hooks/useIdle';
import { useI18n } from '@/contexts/I18nContext';
import { getResume } from '@/lib/resume';
import { useTheme } from '@/contexts/ThemeContext';
import { buttonClassName } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Download, FileText, MapPin } from 'lucide-react';
import { isSnowSeason } from '@/lib/season';
import { scrollToSection } from '@/lib/utils';
import { currentRoles, yearsOfExperience, companyCount } from '@/lib/experience';
import { useProjects } from '@/hooks/useProjects';
import { TextReveal } from '@/components/ui/TextReveal';
import { Magnetic } from '@/components/ui/Magnetic';
import { Typewriter } from '@/components/ui/Typewriter';
import { CountUp } from '@/components/ui/CountUp';
import { EASE_IN_OUT, staggerContainer, transition } from '@/lib/motion';
import type { Variants } from 'framer-motion';

// Decorative backdrops: loaded once the browser is idle, after the first paint
const Starfield = React.lazy(() => import('./Starfield').then(m => ({ default: m.Starfield })));
const Snowfall = React.lazy(() => import('./Snowfall').then(m => ({ default: m.Snowfall })));
const FluidBackground = React.lazy(() => import('./FluidBackground').then(m => ({ default: m.FluidBackground })));

// The fluid sim only reacts to a hovering mouse. On touch screens it never receives input
// (pointer-events are off there) yet still ran its full simulation every frame, draining
// battery for a static black canvas. Low-end machines skip it too.
const canRunFluidSim = () => {
  if (typeof window === 'undefined') return false;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (memory !== undefined && memory < 4) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) return false;
  return true;
};

export const ParallaxHero = () => {
  const [canRunFluid] = React.useState(canRunFluidSim);
  const { x, y } = useMousePosition();
  const { t, language } = useI18n();
  const { theme } = useTheme();
  const idle = useIdle();
  const reduceMotion = useReducedMotion();
  // The fluid sim only reacts to the mouse, so it starts on the first mouse move: until then it
  // would just be an empty canvas whose WebGL setup (~0.5s of main-thread work) delays the page
  const [fluidArmed, setFluidArmed] = React.useState(false);
  React.useEffect(() => {
    if (!canRunFluid || reduceMotion) return;
    const arm = () => setFluidArmed(true);
    window.addEventListener('pointermove', arm, { once: true, passive: true });
    return () => window.removeEventListener('pointermove', arm);
  }, [canRunFluid, reduceMotion]);
  const { projects } = useProjects();
  const current = currentRoles();
  // Same role at several places → "Teacher · A · B"; different roles → "Role A · A" (first one)
  const sameRole = current.every((item) => t(item.roleKey) === t(current[0]?.roleKey ?? ''));
  const currentCompanies = (sameRole ? current : current.slice(0, 1)).map((item) => t(item.companyKey)).join(' · ');

  const stats = [
    { value: `${yearsOfExperience()}+`, label: t('stat_years') },
    { value: String(companyCount()), label: t('stat_teams') },
    { value: String(projects.length), label: t('stat_projects') },
  ];

  // Parallax offsets as MotionValues — no React re-render on mouse move
  const xOffset = useTransform(x, (v) => (v - window.innerWidth / 2) / 40);
  const yOffset = useTransform(y, (v) => (v - window.innerHeight / 2) / 40);
  const badgesX = useSpring(useTransform(xOffset, (v) => -v * 0.8), { stiffness: 100, damping: 20 });
  const badgesY = useSpring(useTransform(yOffset, (v) => -v * 0.8), { stiffness: 100, damping: 20 });

  // Entrance choreography: each block arrives after the previous one (stagger set on the parent).
  // `rise` moves without fading — the title and lead text are the LCP candidates, and text at
  // opacity 0 doesn't count as painted.
  const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: transition('slow') },
  };
  const rise: Variants = {
    hidden: { y: 16 },
    visible: { y: 0, transition: transition('slow') },
  };

  // Scrolling away: the hero content fades and drifts up (a scroll listener writing one style)
  const contentRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = contentRef.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
      el.style.opacity = String(1 - p * 0.85);
      el.style.transform = p ? `translate3d(0, ${-p * 60}px, 0) scale(${1 - p * 0.04})` : '';
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduceMotion]);

  return (
    <div className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-black transition-colors duration-300">
      {/* 3D WebGL Fluid Background Scene */}
      {fluidArmed && (
        <Suspense fallback={null}>
          <FluidBackground />
        </Suspense>
      )}

      {/* Brilliant Stars Overlay (dark mode only — it's hidden in light mode anyway) */}
      {idle && theme === 'dark' && !reduceMotion && (
        <Suspense fallback={null}>
          <Starfield />
        </Suspense>
      )}

      {/* Light mode: slowly drifting soft colour blobs (the dark mode has the stars) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none dark:hidden" aria-hidden="true">
        <div className="aurora-blob absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[#5e8ecb]/25 blur-[100px]" />
        <div className="aurora-blob absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-[#a5b4fc]/30 blur-[110px] [animation-delay:-6s]" />
        <div className="aurora-blob absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-[#7dd3fc]/20 blur-[100px] [animation-delay:-12s]" />
      </div>

      {/* Winter only: light snow */}
      {idle && !reduceMotion && isSnowSeason() && (
        <Suspense fallback={null}>
          <Snowfall />
        </Suspense>
      )}

      {/* Soft accent glow behind the title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Faint grid, faded out towards the edges */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] pointer-events-none" />

      {/* Floating tech badges — desktop only: on phones they covered the title */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden hidden md:block"
        style={{ x: badgesX, y: badgesY }}
        aria-hidden="true"
      >
        {[
          { label: 'React', pos: 'top-[24%] left-[16%]', delay: 0, dur: 5 },
          { label: 'Node.js', pos: 'top-[30%] right-[15%]', delay: 1, dur: 6 },
          { label: 'TypeScript', pos: 'bottom-[24%] left-[22%]', delay: 2, dur: 7 },
          { label: 'PostgreSQL', pos: 'bottom-[28%] right-[20%]', delay: 1.5, dur: 6.5 },
        ].map((badge) => (
          <motion.div
            key={badge.label}
            className={`absolute ${badge.pos} px-3.5 py-1.5 rounded-lg dark:bg-white/[0.04] bg-white/70 border dark:border-white/10 border-slate-900/10 backdrop-blur-md text-primary font-mono text-sm font-semibold`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: badge.dur + 2, repeat: Infinity, ease: EASE_IN_OUT, delay: badge.delay }}
          >
            {badge.label}
          </motion.div>
        ))}
      </motion.div>

      <div ref={contentRef} className="relative z-10 text-center px-5 pt-24 pb-16 pointer-events-none w-full max-w-4xl will-change-transform">
        <motion.div
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          animate="visible"
          className="pointer-events-auto flex flex-col items-center"
        >
          {/* Where I am and what I'm doing now */}
          <motion.div variants={item} className="mb-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-border bg-background/60 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              {t('hero_location')}
            </span>
            {current.length > 0 && (
              <>
                <span className="h-3 w-px bg-border" aria-hidden="true" />
                <span>
                  {t(current[0].roleKey)} · <span className="text-foreground font-medium">{currentCompanies}</span>
                </span>
              </>
            )}
          </motion.div>

          <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5 flex flex-col items-center gap-1">
            {/* The name is part of the main heading — it's what people search for */}
            {/* Hover the name to see the full one. "Roma Artikov" stays the real text (search engines,
                screen readers); the full name is a visual overlay */}
            <motion.span variants={item} className="group/name relative mx-auto mb-2 grid w-fit cursor-default text-base sm:text-lg md:text-xl font-semibold tracking-normal text-slate-600 dark:text-slate-300">
              <span className="col-start-1 row-start-1 transition-all duration-300 group-hover/name:opacity-0 group-hover/name:-translate-y-1">
                Roma Artikov
              </span>
              <span
                className="col-start-1 row-start-1 whitespace-nowrap text-primary opacity-0 translate-y-1 transition-all duration-300 group-hover/name:opacity-100 group-hover/name:translate-y-0"
                aria-hidden="true"
              >
                Ro'zimuhammad Artikov
              </span>
            </motion.span>{' '}
            <TextReveal text={t('hero_title1')} delay={0.2} />{' '}
            <TextReveal text={t('hero_title2')} className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-hover pb-1" delay={0.45} />
          </h1>

          {/* Short rotating phrases only — the long paragraph used to be typed out over ~16s */}
          <motion.div variants={item} className="h-7 mb-4 font-mono text-xs sm:text-sm md:text-base text-primary font-semibold flex items-center justify-center max-w-full overflow-hidden" aria-hidden="true">
            <span className="text-text-tertiary mr-2">&gt;</span>
            <Typewriter
              words={[t('hero_tw1'), t('hero_tw2'), t('hero_tw3')]}
              typingSpeed={60}
              deletingSpeed={30}
              delayBetweenWords={2200}
            />
          </motion.div>

          <motion.p variants={rise} className="max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-9">
            {t('hero_lead')}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto"
            variants={item}
          >
            <Link to="/projects" className="w-full sm:w-auto rounded-xl">
              <Magnetic className="block sm:inline-block">
                <span className={buttonClassName('solid', 'w-full sm:w-auto h-12 px-7 text-base rounded-xl gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 group')}>
                  {t('explore_projects')}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Magnetic>
            </Link>

            <Link to="/resume" className="w-full sm:w-auto rounded-xl">
              <Magnetic className="block sm:inline-block">
                <span className={buttonClassName('outline', 'w-full sm:w-auto h-12 px-6 text-base rounded-xl gap-2 bg-background/50 backdrop-blur-md')}>
                  <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
                  {t('view_resume')}
                </span>
              </Magnetic>
            </Link>

            <a
              href={getResume(language).url}
              download={getResume(language).fileName}
              className="inline-flex items-center justify-center gap-2 h-12 px-4 text-sm font-medium text-text-secondary hover:text-primary transition-colors rounded-xl group"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              {t('download_cv')}
              <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-primary/15 text-primary font-mono font-bold">PDF</span>
            </a>
          </motion.div>

          {/* Numbers computed from the data (experience list, project list) */}
          <motion.dl
            className="mt-12 grid grid-cols-3 w-full max-w-lg divide-x divide-border rounded-2xl border border-border bg-background/50 backdrop-blur-md"
            variants={item}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 py-4 flex flex-col items-center gap-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl md:text-3xl font-bold text-foreground"><CountUp value={stat.value} delay={0.9} /></dd>
                <dd className="text-[11px] md:text-xs leading-tight text-text-secondary">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* "There's more below" */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('about');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={transition('slow', 1.4)}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-xs text-text-tertiary hover:text-primary transition-colors"
        aria-label={t('about')}
      >
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border-2 border-current pt-1.5" aria-hidden="true">
          <span className="h-1.5 w-1 rounded-full bg-current animate-[scroll-dot_1.8s_ease-in-out_infinite]" />
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </div>
  );
};
