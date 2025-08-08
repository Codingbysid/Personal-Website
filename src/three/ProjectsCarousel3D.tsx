import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

export type CarouselItem = {
  id: number | string;
  title: string;
  image: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  category?: string;
};

function Ring({ items }: { items: CarouselItem[] }) {
  const group = useRef<THREE.Group>(null!);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef<{ startX: number; startRot: number }>({ startX: 0, startRot: 0 });

  const radius = 10;
  const angleStep = (2 * Math.PI) / items.length;

  const positions = useMemo(() => {
    return items.map((_, i) => {
      const angle = i * angleStep;
      return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    });
  }, [items.length]);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (!dragging) group.current.rotation.y += delta * 0.1;
  });

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    dragState.current.startX = e.clientX;
    dragState.current.startRot = group.current.rotation.y;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - dragState.current.startX;
    group.current.rotation.y = dragState.current.startRot + dx * 0.005;
  };
  const endDrag = () => setDragging(false);

  return (
    <group ref={group} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerLeave={endDrag}>
      {items.map((item, i) => (
        <group key={item.id} position={positions[i]} rotation={[0, -i * angleStep, 0]}> 
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[6, 4]} />
            <meshStandardMaterial color="#0b1220" opacity={0.6} transparent />
          </mesh>
          <Html transform sprite position={[0, 0, 0.1]} distanceFactor={8}>
            <div className="w-72 h-44 bg-white/90 backdrop-blur rounded-xl shadow-xl overflow-hidden">
              <div className="h-24 w-full overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-24 object-cover" />
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900 text-sm truncate pr-2">{item.title}</h4>
                  {item.category && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-medium rounded-full">{item.category}</span>
                  )}
                </div>
                <div className="mt-2 flex gap-2">
                  {item.liveUrl && (
                    <a href={item.liveUrl} target="_blank" rel="noreferrer" className="text-xs px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Live</a>
                  )}
                  {item.githubUrl && (
                    <a href={item.githubUrl} target="_blank" rel="noreferrer" className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-100">Code</a>
                  )}
                </div>
              </div>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default function ProjectsCarousel3D({ items }: { items: CarouselItem[] }) {
  return (
    <div className="relative w-full h-[420px] rounded-xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Canvas camera={{ position: [0, 3.5, 16], fov: 60 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <PerformanceMonitor onDecline={() => null}>
            <hemisphereLight intensity={0.5} groundColor="#0b1220" />
            <directionalLight position={[2, 4, 5]} intensity={0.8} />
            <Ring items={items} />
          </PerformanceMonitor>
          <AdaptiveDpr pixelated />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </div>
  );
}


