import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles, ContactShadows } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { configureTextBuilder } from 'troika-three-text';
import { RoomObjects } from './RoomObjects';

// drei's <Text> (troika) typesets in a web worker whose code is rebuilt with eval — the CSP
// (no 'unsafe-eval') blocks that and the whole scene crashed in production. The main-thread
// path does the same work without eval; there are only a handful of labels, so it's cheap.
configureTextBuilder({ useWorker: false });

export type CameraPreset = 'orbit' | 'monitor' | 'pc' | 'cat' | 'lamp' | 'cozy' | 'window';

interface DevRoomSceneProps {
  rgbColor: string;
  lightingMood: 'neon' | 'night' | 'sunset' | 'matrix';
  cameraPreset: CameraPreset;
  autoRotate: boolean;
  monitorMode: number;
  hologramIndex: number;
  lampOn: boolean;
  keyboardFlashTrigger: number;
  active?: boolean; // false pauses the render loop (e.g. when scrolled off-screen)
  onHoverObject?: (label: string | null) => void;
  onCoffeeClick: () => void;
  onPcClick: () => void;
  onMonitorClick: () => void;
  onNeonClick: () => void;
  onKeyboardClick: () => void;
  onChairClick: () => void;
  onPhoneClick: () => void;
  onHologramClick: () => void;
  onCatClick: () => void;
  onLampClick: () => void;
}

// Camera Positions for each cinematic preset
const CAMERA_CONFIGS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  orbit: { pos: [4.4, 3.8, 5.2], target: [0, 1.2, -0.3] },
  monitor: { pos: [0, 2.15, 1.35], target: [0, 2.15, -0.4] },
  pc: { pos: [2.2, 2.3, 1.4], target: [1.58, 1.95, 0.08] },
  cat: { pos: [-2.1, 0.95, 1.45], target: [-1.75, 0.25, 0.45] },
  lamp: { pos: [0, 2.5, 1.45], target: [0, 1.6, -0.1] },
  cozy: { pos: [-1.6, 2.2, 1.5], target: [-1.0, 1.8, -0.4] },
  window: { pos: [-3.2, 2.8, 3.2], target: [-5.4, 3.2, 0] },
};

const CameraController: React.FC<{ cameraPreset: CameraPreset; autoRotate: boolean }> = ({ cameraPreset, autoRotate }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const targetConfig = CAMERA_CONFIGS[cameraPreset] || CAMERA_CONFIGS.orbit;

  useFrame((_, delta) => {
    if (!controlsRef.current) return;

    // Smooth Lerp Camera Position
    const destPos = new THREE.Vector3(...targetConfig.pos);
    const destTarget = new THREE.Vector3(...targetConfig.target);

    camera.position.lerp(destPos, delta * 3.5);
    controlsRef.current.target.lerp(destTarget, delta * 3.5);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      autoRotate={autoRotate && cameraPreset === 'orbit'}
      autoRotateSpeed={0.8}
      enablePan={false}
      minDistance={1.6}
      maxDistance={8.8}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.05}
      minAzimuthAngle={-Math.PI / 2.2}
      maxAzimuthAngle={Math.PI / 2.2}
      target={[0, 1.2, -0.3]}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
    />
  );
};

// Smooth Cinematic Lighting Lerp Component
const SmoothLighting: React.FC<{
  lightingMood: 'neon' | 'night' | 'sunset' | 'matrix';
  lampOn: boolean;
}> = ({ lightingMood, lampOn }) => {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const mainDirRef = useRef<THREE.DirectionalLight>(null);
  const windowDirRef = useRef<THREE.DirectionalLight>(null);
  const secondaryPointRef = useRef<THREE.PointLight>(null);
  const spotRef = useRef<THREE.SpotLight>(null);

  const moodConfig = {
    neon: {
      ambient: new THREE.Color('#0b1329'),
      ambientIntensity: 0.65,
      mainLight: new THREE.Color('#38bdf8'),
      mainIntensity: 1.8,
      secondaryLight: new THREE.Color('#c084fc'),
      secondaryIntensity: 2.0,
      windowLight: new THREE.Color('#38bdf8'),
    },
    night: {
      ambient: new THREE.Color('#040714'),
      ambientIntensity: 0.45,
      mainLight: new THREE.Color('#22d3ee'),
      mainIntensity: 1.2,
      secondaryLight: new THREE.Color('#3b82f6'),
      secondaryIntensity: 1.5,
      windowLight: new THREE.Color('#60a5fa'),
    },
    sunset: {
      ambient: new THREE.Color('#1c120c'),
      ambientIntensity: 0.8,
      mainLight: new THREE.Color('#fbbf24'),
      mainIntensity: 2.6,
      secondaryLight: new THREE.Color('#f43f5e'),
      secondaryIntensity: 1.8,
      windowLight: new THREE.Color('#f97316'),
    },
    matrix: {
      ambient: new THREE.Color('#021208'),
      ambientIntensity: 0.75,
      mainLight: new THREE.Color('#22c55e'),
      mainIntensity: 2.2,
      secondaryLight: new THREE.Color('#10b981'),
      secondaryIntensity: 2.4,
      windowLight: new THREE.Color('#22c55e'),
    },
  };

  const targetMood = moodConfig[lightingMood] || moodConfig.neon;

  useFrame((_, delta) => {
    const lerpSpeed = delta * 3.2;
    if (ambientRef.current) {
      ambientRef.current.color.lerp(targetMood.ambient, lerpSpeed);
      ambientRef.current.intensity = THREE.MathUtils.lerp(ambientRef.current.intensity, targetMood.ambientIntensity, lerpSpeed);
    }
    if (mainDirRef.current) {
      mainDirRef.current.color.lerp(targetMood.mainLight, lerpSpeed);
      mainDirRef.current.intensity = THREE.MathUtils.lerp(mainDirRef.current.intensity, targetMood.mainIntensity, lerpSpeed);
    }
    if (windowDirRef.current) {
      windowDirRef.current.color.lerp(targetMood.windowLight, lerpSpeed);
      const targetWindowIntensity = lightingMood === 'sunset' ? 3.0 : 1.8;
      windowDirRef.current.intensity = THREE.MathUtils.lerp(windowDirRef.current.intensity, targetWindowIntensity, lerpSpeed);
    }
    if (secondaryPointRef.current) {
      secondaryPointRef.current.color.lerp(targetMood.secondaryLight, lerpSpeed);
      secondaryPointRef.current.intensity = THREE.MathUtils.lerp(secondaryPointRef.current.intensity, targetMood.secondaryIntensity, lerpSpeed);
    }
    if (spotRef.current) {
      const targetSpotIntensity = lampOn ? 1.5 : 0;
      spotRef.current.intensity = THREE.MathUtils.lerp(spotRef.current.intensity, targetSpotIntensity, lerpSpeed);
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} color="#0b1329" intensity={0.65} />
      <directionalLight
        ref={mainDirRef}
        position={[6, 9, 5]}
        color="#38bdf8"
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={16}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0001}
      />
      <directionalLight
        ref={windowDirRef}
        position={[-8, 4.5, 1]}
        color="#38bdf8"
        intensity={1.8}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <pointLight
        ref={secondaryPointRef}
        position={[-4.5, 4.5, 2.5]}
        color="#c084fc"
        intensity={2.0}
        distance={10}
      />
      <spotLight
        ref={spotRef}
        position={[0, 5.0, 0.2]}
        target-position={[0, 1.4, -0.2]}
        angle={0.65}
        penumbra={0.8}
        intensity={1.5}
        color={lightingMood === 'sunset' ? '#fef08a' : (lightingMood === 'matrix' ? '#86efac' : '#e0f2fe')}
        distance={7}
      />
    </>
  );
};

export const DevRoomScene: React.FC<DevRoomSceneProps> = ({
  rgbColor,
  lightingMood,
  cameraPreset,
  autoRotate,
  monitorMode,
  hologramIndex,
  lampOn,
  keyboardFlashTrigger,
  active = true,
  onHoverObject,
  onCoffeeClick,
  onPcClick,
  onMonitorClick,
  onNeonClick,
  onKeyboardClick,
  onChairClick,
  onPhoneClick,
  onHologramClick,
  onCatClick,
  onLampClick,
}) => {
  const sparkleColors: Record<string, string> = {
    neon: '#38bdf8',
    night: '#2dd4bf',
    sunset: '#fbbf24',
    matrix: '#4ade80',
  };

  // Phones / small screens: skip shadow maps and MSAA, cap pixel ratio at 1
  const isLowPower = typeof window !== 'undefined' &&
    (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing select-none">
      <Canvas
        shadows={!isLowPower}
        camera={{ position: [4.4, 3.8, 5.2], fov: 40 }}
        gl={{ antialias: !isLowPower, alpha: true, powerPreference: 'high-performance' }}
        dpr={isLowPower ? 1 : [1, 1.5]}
        frameloop={active ? 'always' : 'never'}
      >
        <Suspense fallback={null}>
          {/* Smooth Interpolating Cinematic Lighting */}
          <SmoothLighting lightingMood={lightingMood} lampOn={lampOn} />

          {/* Ambient Dust Sparkles / Golden Sun Motes / Matrix Particles */}
          <Sparkles
            count={lightingMood === 'sunset' ? 70 : (lightingMood === 'matrix' ? 80 : 50)}
            scale={8.5}
            size={lightingMood === 'sunset' ? 3.8 : 3.2}
            speed={lightingMood === 'sunset' ? 0.35 : 0.6}
            opacity={0.7}
            color={sparkleColors[lightingMood] || '#38bdf8'}
          />

          {/* Photorealistic Soft Contact Shadows */}
          <ContactShadows
            position={[0, -0.59, 0]}
            opacity={0.82}
            scale={12}
            blur={2.2}
            far={4.5}
            color={lightingMood === 'matrix' ? '#021808' : '#020617'}
          />

          {/* 3D Room Meshes */}
          <RoomObjects
            rgbColor={rgbColor}
            lightingMood={lightingMood}
            monitorMode={monitorMode}
            hologramIndex={hologramIndex}
            lampOn={lampOn}
            keyboardFlashTrigger={keyboardFlashTrigger}
            onHoverObject={onHoverObject}
            onCoffeeClick={onCoffeeClick}
            onPcClick={onPcClick}
            onMonitorClick={onMonitorClick}
            onNeonClick={onNeonClick}
            onKeyboardClick={onKeyboardClick}
            onChairClick={onChairClick}
            onPhoneClick={onPhoneClick}
            onHologramClick={onHologramClick}
            onCatClick={onCatClick}
            onLampClick={onLampClick}
          />

          {/* Smooth Camera Controller */}
          <CameraController cameraPreset={cameraPreset} autoRotate={autoRotate} />
        </Suspense>
      </Canvas>
    </div>
  );
};


