import React, { Suspense } from 'react';
import { MinimalScene } from '../three/MinimalScene';
import { HeroScene } from '../three/HeroScene';
import Safe3D from '../components/Safe3D';
import { ThreeToggleButton, useThreeToggle } from '../components/ThreeToggle';

function Bomb() {
  throw new Error('Intentional test error');
}

const LabPage: React.FC = () => {
  const { enabled } = useThreeToggle();
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-4">3D Lab (Quarantine Zone)</h1>
      <p className="text-gray-600 mb-6">This route isolates WebGL experiments so the main site stays safe.</p>
      <div className="mb-4">
        <ThreeToggleButton />
      </div>
      <section className="space-y-6">
        <div>
          <h2 className="font-semibold mb-2">Safety Net Check (Error Boundary)</h2>
          <Safe3D fallback={<div className="p-4 bg-red-50 text-red-700 rounded">Error boundary caught an error as expected.</div>}>
            {/* Comment this in to test failure handling */}
            {/* <Bomb /> */}
            <div className="p-4 bg-green-50 text-green-700 rounded">Boundary is active. Uncomment Bomb to test.</div>
          </Safe3D>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Minimal Scene (Hello, Cube)</h2>
          <div className="h-[500px] w-full rounded-lg overflow-hidden border">
            {enabled ? (
              <Safe3D fallback={<div className="h-full w-full bg-gray-100 flex items-center justify-center">Fallback: 3D disabled or failed</div>}>
                <Suspense fallback={<div className="h-full w-full bg-gray-100 flex items-center justify-center">Loading 3D Scene…</div>}>
                  <MinimalScene />
                </Suspense>
              </Safe3D>
            ) : (
              <div className="h-full w-full bg-gray-100 flex items-center justify-center text-gray-600">Toggle 3D: Off</div>
            )}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Hero Scene (GLTF Test)</h2>
          <div className="h-[500px] w-full rounded-lg overflow-hidden border">
            {enabled ? (
              <Safe3D fallback={<div className="h-full w-full bg-gray-100 flex items-center justify-center">Fallback: 3D disabled or failed</div>}>
                <Suspense fallback={<div className="h-full w-full bg-gray-100 flex items-center justify-center">Loading Hero Model…</div>}>
                  <HeroScene />
                </Suspense>
              </Safe3D>
            ) : (
              <div className="h-full w-full bg-gray-100 flex items-center justify-center text-gray-600">Toggle 3D: Off</div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">Place your GLB at <code>/public/models/hero.glb</code>.</p>
        </div>
      </section>
    </main>
  );
};

export default LabPage;


