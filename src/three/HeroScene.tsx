import React, { Suspense, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor, Environment, useGLTF } from '@react-three/drei';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      (canvas.getContext && canvas.getContext('webgl')) ||
      (canvas.getContext && canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function Model(): React.ReactElement | null {
  const { scene } = useGLTF('/models/hero.glb');
  return <primitive object={scene} />;
}

export function HeroScene(): React.ReactElement {
  const ok = useMemo(() => isWebGLAvailable(), []);
  const [dpr, setDpr] = useState<number>(1.5);
  if (!ok) return <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-600">WebGL not available</div>;
  return (
    <Canvas camera={{ position: [0, 1, 3], fov: 50 }} dpr={dpr}>
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(2)}>
        <AdaptiveDpr pixelated />
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 5, 2]} intensity={1} />
        <Suspense fallback={null}>
          <Model />
          <Environment preset="city" />
        </Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
}

useGLTF.preload('/models/hero.glb');


