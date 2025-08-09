import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

function SpinningCube() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
}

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

export function MinimalScene(): React.ReactElement {
  const ok = useMemo(() => isWebGLAvailable(), []);
  const [dynamicDpr, setDynamicDpr] = useState<number>(1.5);
  if (!ok) {
    return <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-600">WebGL not available</div>;
  }
  return (
    <Canvas camera={{ position: [0, 0, 5] }} dpr={dynamicDpr}>
      <PerformanceMonitor
        flipflops={2}
        onDecline={() => setDynamicDpr(1)}
        onIncline={() => setDynamicDpr(2)}
      >
        <AdaptiveDpr pixelated />
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />
        <SpinningCube />
      </PerformanceMonitor>
    </Canvas>
  );
}


