import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { CameraPreset } from '../DevRoom/DevRoomScene';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useI18n } from '@/contexts/I18nContext';
import { useSound } from '@/hooks/useSound';
import { 
  Sparkles, 
  RotateCw, 
  Sun, 
  Moon, 
  Coffee, 
  Monitor, 
  Cpu, 
  Keyboard, 
  Compass, 
  Code2, 
  Terminal, 
  Activity, 
  GitBranch, 
  Volume2, 
  VolumeX, 
  Smartphone, 
  Building2,
  Atom,
  Binary,
  Lightbulb,
  Heart
} from 'lucide-react';
import toast from 'react-hot-toast';
import { isTypingTarget } from '@/lib/utils';

const NAVIGATION_KEYS = new Set([
  ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'PageUp', 'PageDown', 'Home', 'End', 'Tab', 'Escape',
]);

// three.js + the room scene are ~280KB gzip — only fetch them when the section is near the viewport
const DevRoomScene = React.lazy(() => import('../DevRoom/DevRoomScene').then(m => ({ default: m.DevRoomScene })));

const SceneLoader = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const RGB_PALETTE = [
  { name: 'Steel Blue', color: '#5e8ecb' },
  { name: 'Cyber Magenta', color: '#ec4899' },
  { name: 'Matrix Green', color: '#22c55e' },
  { name: 'Electric Blue', color: '#3b82f6' },
  { name: 'Vibrant Purple', color: '#a855f7' },
  { name: 'Neon Amber', color: '#f59e0b' },
];

const MONITOR_MODES = [
  { id: 0, name: 'VS Code Typer', icon: Code2, desc: 'Real-time Live TypeScript Editor' },
  { id: 1, name: 'Matrix Rain', icon: Terminal, desc: 'Cyber Cascading Code Stream' },
  { id: 2, name: 'System Telemetry', icon: Activity, desc: 'Live CPU, RAM & 60 FPS Monitor' },
  { id: 3, name: 'GitHub Stream', icon: GitBranch, desc: 'Streaming Recent Commit Log' },
];

const HOLOGRAM_NAMES = [
  { name: 'React 3D Atom', color: '#38bdf8' },
  { name: 'TypeScript Hypercube', color: '#3b82f6' },
  { name: 'Node.js Hexagon Prism', color: '#22c55e' },
  { name: 'AI Neural Network Cluster', color: '#ec4899' },
];

export const DevRoomSection: React.FC = () => {
  const { t } = useI18n();
  const { 
    playClick, 
    playHover, 
    playMechanicalClick, 
    playSip, 
    playCyberSwitch, 
    playWhoosh, 
    playGlitch,
    playNotification
  } = useSound();

  const stageRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(stageRef, { once: true, margin: '600px 0px' }); // start downloading three.js early
  const isVisible = useInView(stageRef, { margin: '100px 0px' }); // pause rendering when off-screen
  // Phones / small screens: the ~1MB WebGL scene only loads after a tap (battery, data, scroll jank)
  const [autoLoad] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(pointer: coarse)').matches && window.innerWidth >= 768
  );
  const [userLoaded, setUserLoaded] = useState(false);
  const shouldLoad = isNear && (autoLoad || userLoaded);

  const [rgbIndex, setRgbIndex] = useState(0);
  const [lightingMood, setLightingMood] = useState<'neon' | 'night' | 'sunset' | 'matrix'>('neon');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('orbit');
  const reduceMotion = useReducedMotion();
  // Don't spin the camera by default for users who asked the OS to reduce motion
  const [autoRotate, setAutoRotate] = useState(() => !reduceMotion);
  const [monitorMode, setMonitorMode] = useState<number>(0);
  const [hologramIndex, setHologramIndex] = useState<number>(0);
  const [lampOn, setLampOn] = useState<boolean>(true);
  const [keyboardFlashTrigger, setKeyboardFlashTrigger] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [hoveredObject, setHoveredObject] = useState<string | null>(null);


  const activeRgb = RGB_PALETTE[rgbIndex].color;

  // ⌨️ Physical Keyboard Live Typing Sync
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is actively writing in input or textarea
      if (isTypingTarget(e.target)) return;
      // Page navigation (Space / arrows / PageDown…) and shortcuts aren't "typing" — clicking on
      // every scroll key, anywhere on the page, was noisy
      if (NAVIGATION_KEYS.has(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;

      // Only while the room is on screen — key presses elsewhere on the page shouldn't click
      if (!isVisible) return;
      if (soundEnabled) playMechanicalClick();
      setKeyboardFlashTrigger(Date.now());
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [soundEnabled, playMechanicalClick, isVisible]);

  const cycleRgb = () => {
    if (soundEnabled) playCyberSwitch();
    const next = (rgbIndex + 1) % RGB_PALETTE.length;
    setRgbIndex(next);
    toast.success(`360° RGB Desk Theme: ${RGB_PALETTE[next].name}`, {
      icon: '🌈',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: `1px solid ${RGB_PALETTE[next].color}`,
      },
    });
  };

  const handleCoffeeSip = () => {
    if (soundEnabled) playSip();
    toast.success('Fresh Espresso Sip! Focus +100% ☕', {
      icon: '☕',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #f59e0b',
      },
    });
  };

  const handleMonitorSwitch = () => {
    if (soundEnabled) playCyberSwitch();
    const nextMode = (monitorMode + 1) % MONITOR_MODES.length;
    setMonitorMode(nextMode);
    toast(`Switched Display: ${MONITOR_MODES[nextMode].name}`, {
      icon: '🖥️',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #38bdf8',
      },
    });
  };

  const handleHologramClick = () => {
    if (soundEnabled) playCyberSwitch();
    const nextHolo = (hologramIndex + 1) % HOLOGRAM_NAMES.length;
    setHologramIndex(nextHolo);
    toast.success(`Hologram: ${HOLOGRAM_NAMES[nextHolo].name} 🛸`, {
      icon: '✨',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: `1px solid ${HOLOGRAM_NAMES[nextHolo].color}`,
      },
    });
  };

  const handleLampToggle = () => {
    if (soundEnabled) playMechanicalClick();
    setLampOn(prev => !prev);
    toast(!lampOn ? '💡 ScreenBar Lamp: ON (Eye-Care Glow)' : '💡 ScreenBar Lamp: OFF', {
      icon: '💡',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #eab308',
      },
    });
  };

  const handleCatClick = () => {
    if (soundEnabled) playWhoosh();
    toast.success('😸 Cyber Kitty: Purr... (Focus Aura +100%) 🐾', {
      icon: '🐱',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #f472b6',
      },
    });
  };

  const handleKeyboardClick = () => {
    if (soundEnabled) playMechanicalClick();
    setKeyboardFlashTrigger(Date.now());
    toast('Custom 75% Mechanical Click ⌨️ (Type any key on your keyboard!)', {
      icon: '⌨️',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: `1px solid ${activeRgb}`,
      },
    });
  };

  const handleChairClick = () => {
    if (soundEnabled) playWhoosh();
    toast('Ergonomic Chair 360° Swivel 🪑', {
      icon: '✨',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #6366f1',
      },
    });
  };

  const handleNeonClick = () => {
    if (soundEnabled) playGlitch();
    toast('Cyber Neon Glitch Toggled ⚡', {
      icon: '💡',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: `1px solid ${activeRgb}`,
      },
    });
  };

  const handlePhoneClick = () => {
    if (soundEnabled) playNotification();
    toast.success('Telegram: "Client inquiry for High-Scale Web Architecture!" 💬', {
      icon: '📱',
      style: {
        borderRadius: '12px',
        background: '#0a0f1d',
        color: '#fff',
        border: '1px solid #38bdf8',
      },
    });
  };

  const switchCamera = (preset: CameraPreset) => {
    if (soundEnabled) playWhoosh();
    setCameraPreset(preset);
    if (preset !== 'orbit') setAutoRotate(false);
  };

  return (
    <section id="workspace" className="section max-w-7xl">
      {/* Background Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[1000px] h-[550px] blur-[160px] rounded-full pointer-events-none opacity-20 transition-colors duration-700 -z-10"
        style={{ backgroundColor: lightingMood === 'matrix' ? '#22c55e' : (lightingMood === 'sunset' ? '#f59e0b' : activeRgb) }}
      />

      <SectionHeader
        align="center"
        eyebrow={t('eyebrow_workspace')}
        title={t('workspace_title')}
        description={t('workspace_desc')}
      />

      {/* 3D Canvas Stage Container */}
      <ScrollReveal delay={0.2}>
        <div ref={stageRef} className="relative w-full h-[540px] sm:h-[640px] md:h-[720px] rounded-3xl glass border border-border dark:border-white/10 overflow-hidden shadow-2xl bg-gradient-to-b from-background/40 to-background/95 group">
          {/* 3D Scene */}
          {shouldLoad ? (
          <Suspense fallback={<SceneLoader />}>
          <DevRoomScene
            active={isVisible}
            rgbColor={activeRgb}
            lightingMood={lightingMood}
            cameraPreset={cameraPreset}
            autoRotate={autoRotate}
            monitorMode={monitorMode}
            hologramIndex={hologramIndex}
            lampOn={lampOn}
            keyboardFlashTrigger={keyboardFlashTrigger}
            onHoverObject={setHoveredObject}
            onCoffeeClick={handleCoffeeSip}
            onPcClick={cycleRgb}
            onMonitorClick={handleMonitorSwitch}
            onNeonClick={handleNeonClick}
            onKeyboardClick={handleKeyboardClick}
            onChairClick={handleChairClick}
            onPhoneClick={handlePhoneClick}
            onHologramClick={handleHologramClick}
            onCatClick={handleCatClick}
            onLampClick={handleLampToggle}
          />
          </Suspense>
          ) : !autoLoad && !userLoaded ? (
            <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 p-6 text-center bg-background bg-[radial-gradient(ellipse_at_center,rgba(94,142,203,0.18),transparent_70%)]">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 text-primary border border-primary/30">
                <Monitor className="h-7 w-7" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => setUserLoaded(true)}
                className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-primary text-accent-contrast font-semibold shadow-lg shadow-primary/30"
              >
                {t('workspace_load')}
              </button>
              <p className="max-w-xs text-xs text-text-secondary">{t('workspace_load_hint')}</p>
            </div>
          ) : (
            <SceneLoader />
          )}

          {/* Smart Interactive Object Hover Tooltip */}
          {hoveredObject && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4 py-2 rounded-full bg-surface/90 backdrop-blur-xl border border-primary/50 text-primary text-xs sm:text-sm font-medium shadow-[0_0_25px_rgba(94,142,203,0.35)] flex items-center gap-2 transition-all">
              <Sparkles className="w-4 h-4 text-primary animate-spin" />
              <span>{hoveredObject}</span>
            </div>
          )}

          {/* Mobile Gestures Hint */}
          <div className="absolute top-20 right-4 sm:hidden z-20 pointer-events-none px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] text-foreground/70 border border-white/10 flex items-center gap-1.5 shadow-md">
            <span>👆 1-finger rotate • ✌️ 2-finger zoom</span>
          </div>

          {/* Top Control Bar (HUD) */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2.5 pointer-events-none z-20">

            {/* Cinematic Camera Angle Presets */}
            <div className="flex items-center gap-1 p-1 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
              <button
                onClick={() => switchCamera('orbit')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'orbit' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Full 3D Overview"
              >
                <Compass size={14} /> <span className="hidden sm:inline">Overview</span>
              </button>
              <button
                onClick={() => switchCamera('monitor')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'monitor' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Ultra-wide Monitor Focus"
              >
                <Monitor size={14} /> <span className="hidden sm:inline">Monitor</span>
              </button>
              <button
                onClick={() => switchCamera('pc')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'pc' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="PC Rig Showcase"
              >
                <Cpu size={14} /> <span className="hidden sm:inline">PC Rig</span>
              </button>
              <button
                onClick={() => switchCamera('cat')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'cat' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Cozy Sleeping Cyber Cat"
              >
                <Heart size={14} className="text-pink-400" /> <span className="hidden sm:inline">Cyber Cat</span>
              </button>
              <button
                onClick={() => switchCamera('lamp')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'lamp' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Desk ScreenBar & Lamp"
              >
                <Lightbulb size={14} className="text-amber-400" /> <span className="hidden sm:inline">Lamp</span>
              </button>
              <button
                onClick={() => switchCamera('window')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'window' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Cyber City Skyline Window"
              >
                <Building2 size={14} /> <span className="hidden sm:inline">City View</span>
              </button>
              <button
                onClick={() => switchCamera('cozy')}
                onMouseEnter={playHover}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  cameraPreset === 'cozy' 
                    ? 'bg-primary text-accent-contrast shadow-md' 
                    : 'text-foreground/60 hover:text-foreground'
                }`}
                title="Coffee & Books Corner"
              >
                <Coffee size={14} /> <span className="hidden sm:inline">Cozy</span>
              </button>
            </div>

            {/* Right Tools (Lighting Mood, RGB Swatches & Audio) */}
            <div className="flex items-center gap-2 pointer-events-auto">
              {/* Lighting Mood Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg">
                <button
                  onClick={() => { if (soundEnabled) playClick(); setLightingMood('neon'); }}
                  onMouseEnter={playHover}
                  className={`p-2 rounded-xl text-xs transition-all ${
                    lightingMood === 'neon' 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-md' 
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                  title="Cyber Neon Lighting"
                >
                  <Sparkles size={15} />
                </button>
                <button
                  onClick={() => { if (soundEnabled) playClick(); setLightingMood('night'); }}
                  onMouseEnter={playHover}
                  className={`p-2 rounded-xl text-xs transition-all ${
                    lightingMood === 'night' 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-md' 
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                  title="Midnight Blue"
                >
                  <Moon size={15} />
                </button>
                <button
                  onClick={() => { if (soundEnabled) playClick(); setLightingMood('sunset'); }}
                  onMouseEnter={playHover}
                  className={`p-2 rounded-xl text-xs transition-all ${
                    lightingMood === 'sunset' 
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-md' 
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                  title="🌅 Golden Sunset Sunbeams"
                >
                  <Sun size={15} />
                </button>
                <button
                  onClick={() => { if (soundEnabled) playClick(); setLightingMood('matrix'); }}
                  onMouseEnter={playHover}
                  className={`p-2 rounded-xl text-xs transition-all ${
                    lightingMood === 'matrix' 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-md' 
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                  title="🌌 Cyberpunk Matrix Fog"
                >
                  <Binary size={15} />
                </button>
              </div>

              {/* RGB Swatches (Controls 360° Desk & PC Underglow) */}
              <div className="hidden sm:flex items-center gap-1.5 p-1.5 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg">
                {RGB_PALETTE.map((swatch, idx) => (
                  <button
                    key={swatch.color}
                    onClick={() => {
                      if (soundEnabled) playClick();
                      setRgbIndex(idx);
                    }}
                    onMouseEnter={playHover}
                    className={`w-5 h-5 rounded-full transition-transform ${
                      rgbIndex === idx ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{ backgroundColor: swatch.color }}
                    title={`360° Desk RGB: ${swatch.name}`}
                  />
                ))}
              </div>

              {/* Sound FX Toggle */}
              <button
                onClick={() => {
                  setSoundEnabled(!soundEnabled);
                  toast(soundEnabled ? 'Dev Room Audio Muted 🔇' : 'Dev Room Audio Active 🔊');
                }}
                onMouseEnter={playHover}
                className={`p-2 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg transition-all ${
                  soundEnabled ? 'text-primary border-primary/30 bg-primary/10' : 'text-foreground/40 hover:text-foreground'
                }`}
                title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
              >
                {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>

              {/* Auto Rotate Toggle */}
              <button
                onClick={() => {
                  if (soundEnabled) playClick();
                  setAutoRotate(!autoRotate);
                }}
                onMouseEnter={playHover}
                className={`p-2 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg transition-all ${
                  autoRotate ? 'text-primary border-primary/40 bg-primary/10' : 'text-foreground/60 hover:text-foreground'
                }`}
                title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
              >
                <RotateCw size={16} className={autoRotate ? 'animate-spin-slow' : ''} />
              </button>
            </div>
          </div>

          {/* Bottom Interactive Screen & Objects Bar */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 pointer-events-none z-20">
            {/* Monitor Screen Mode Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-lg pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
              {MONITOR_MODES.map((mode) => {
                const IconComponent = mode.icon;
                const isActive = monitorMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      if (soundEnabled) playCyberSwitch();
                      setMonitorMode(mode.id);
                    }}
                    onMouseEnter={playHover}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                      isActive 
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-md' 
                        : 'text-foreground/60 hover:text-foreground'
                    }`}
                  >
                    <IconComponent size={14} />
                    <span>{mode.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Interactive Items */}
            <div className="flex items-center gap-2 text-xs font-medium text-foreground/80 pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
              <button 
                onClick={handleCatClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-pink-400/50 transition-colors shadow-md text-pink-400 whitespace-nowrap"
                title="Pet the Sleeping Cyber Cat"
              >
                <Heart size={14} className="text-pink-400" /> <span>Cat</span>
              </button>
              <button 
                onClick={handleLampToggle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-amber-400/50 transition-colors shadow-md text-amber-400 whitespace-nowrap"
                title="Toggle ScreenBar Lamp"
              >
                <Lightbulb size={14} className="text-amber-400" /> <span>{lampOn ? 'Lamp (ON)' : 'Lamp (OFF)'}</span>
              </button>
              <button 
                onClick={handleHologramClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-primary/50 transition-colors shadow-md text-primary whitespace-nowrap"
                title="Project 3D Floating Tech Hologram"
              >
                <Atom size={14} /> <span>Holo</span>
              </button>
              <button 
                onClick={handleKeyboardClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-primary/50 transition-colors shadow-md whitespace-nowrap"
                title="Type on Keyboard or use your physical keys!"
              >
                <Keyboard size={14} className="text-primary" /> <span className="hidden md:inline">Live Typing</span>
              </button>
              <button 
                onClick={handlePhoneClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-primary/50 transition-colors shadow-md whitespace-nowrap"
                title="Check SmartPhone Notifications"
              >
                <Smartphone size={14} className="text-primary" /> <span className="hidden md:inline">Phone</span>
              </button>
              <button 
                onClick={handleChairClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-indigo-400/50 transition-colors shadow-md whitespace-nowrap"
                title="Spin Ergonomic Chair"
              >
                <Sparkles size={14} className="text-indigo-400" /> <span className="hidden md:inline">Chair</span>
              </button>
              <button 
                onClick={handleCoffeeSip}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/10 backdrop-blur-md cursor-pointer hover:border-amber-400/50 transition-colors shadow-md whitespace-nowrap"
                title="Sip Hot Espresso"
              >
                <Coffee size={14} className="text-amber-400" /> <span className="hidden md:inline">Coffee</span>
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

