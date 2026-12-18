'use client';

import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Grid, Html, OrbitControls, useProgress } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { LoadedModel, ModelErrorBoundary } from './Model';

const MODEL_SIZE = 10;

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 text-cal/70 whitespace-nowrap">
        <div className="w-40 h-px bg-cal/15 overflow-hidden">
          <div className="h-px bg-terracota transition-all" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-[10px] uppercase tracking-[0.3em]">Cargando modelo · {Math.round(progress)}%</span>
      </div>
    </Html>
  );
}

function LoadError() {
  return (
    <Html center>
      <p className="text-[11px] uppercase tracking-[0.25em] text-cal/60 whitespace-nowrap">
        No se ha podido cargar el modelo
      </p>
    </Html>
  );
}

/** Guarda la vista inicial y la restaura cuando cambia `resetKey`. */
function ResetOnChange({ resetKey, controls }: { resetKey: number; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera } = useThree();
  const initial = useRef<{ pos: [number, number, number] } | null>(null);

  useEffect(() => {
    if (!initial.current) {
      initial.current = { pos: [camera.position.x, camera.position.y, camera.position.z] };
      return;
    }
    camera.position.set(...initial.current.pos);
    controls.current?.target.set(0, MODEL_SIZE * 0.3, 0);
    controls.current?.update();
  }, [resetKey, camera, controls]);

  return null;
}

interface Props {
  url: string;
  autoRotate: boolean;
  resetKey: number;
  onInteract: () => void;
}

export default function ViewerCanvas({ url, autoRotate, resetKey, onInteract }: Props) {
  const controls = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [14, 9, 16], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#f4f1ec', '#2b2a27', 1.1]} />
      <directionalLight
        position={[8, 14, 6]}
        intensity={3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-10, 8, -10]} intensity={1.3} color="#f2c9a8" />

      <ModelErrorBoundary fallback={<LoadError />}>
        <Suspense fallback={<Loader />}>
          <LoadedModel url={url} size={MODEL_SIZE} />
        </Suspense>
      </ModelErrorBoundary>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={30} blur={2.4} far={12} />
      <Grid
        args={[40, 40]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#4a4743"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#8c877f"
        fadeDistance={40}
        fadeStrength={1.5}
        infiniteGrid
      />

      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, MODEL_SIZE * 0.3, 0]}
        autoRotate={autoRotate}
        autoRotateSpeed={0.8}
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        minDistance={6}
        maxDistance={45}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2 - 0.04} // no dejar bajar la cámara bajo el suelo
        onStart={onInteract}
      />
      <ResetOnChange resetKey={resetKey} controls={controls} />
    </Canvas>
  );
}
