'use client';

import { Suspense, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Edges, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { LoadedModel, ModelErrorBoundary, preloadModel } from './Model';

/**
 * Ruta del modelo en /public. Mientras sea null se muestra la iglesia
 * procedural de abajo. Cuando tengas el archivo: '/models/iglesia.glb'
 */
export const MODEL_URL: string | null = '/models/iglesia.glb';

/** Altura a la que se normaliza cualquier modelo cargado (unidades de escena). */
const TARGET_SIZE = 13;


const COLORS = {
  wall: '#ebe5da',
  stone: '#d6cfc4',
  roof: '#b5532e',
  dark: '#2b2a27',
  line: '#1a1917',
};

/* ---------- Iglesia procedural (provisional) ---------- */

function GableRoof({ width, length, height, position }: { width: number; length: number; height: number; position: [number, number, number] }) {
  // Prisma triangular extruido a lo largo del eje Z
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-width / 2, 0);
    shape.lineTo(width / 2, 0);
    shape.lineTo(0, height);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false });
    geo.translate(0, 0, -length / 2);
    return geo;
  }, [width, length, height]);

  return (
    <mesh geometry={geometry} position={position} castShadow receiveShadow>
      <meshStandardMaterial color={COLORS.roof} roughness={0.8} />
      <Edges color={COLORS.line} threshold={15} />
    </mesh>
  );
}

function Block({ size, position, color = COLORS.wall }: { size: [number, number, number]; position: [number, number, number]; color?: string }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.9} />
      <Edges color={COLORS.line} threshold={15} />
    </mesh>
  );
}

function ProceduralChurch() {
  return (
    <group position={[0, 0, 0.6]}>
      {/* Nave central */}
      <Block size={[3.4, 3.2, 8]} position={[0, 1.6, 0]} />
      <GableRoof width={3.8} length={8.2} height={1.6} position={[0, 3.2, 0]} />

      {/* Naves laterales */}
      <Block size={[1.4, 1.9, 7]} position={[-2.4, 0.95, 0.3]} color={COLORS.stone} />
      <Block size={[1.4, 1.9, 7]} position={[2.4, 0.95, 0.3]} color={COLORS.stone} />

      {/* Transepto */}
      <Block size={[7.6, 2.8, 2.2]} position={[0, 1.4, -1.8]} />
      <GableRoof width={2.5} length={7.8} height={1.1} position={[0, 2.8, -1.8]} />

      {/* Ábside semicircular */}
      <mesh position={[0, 1.4, -4]} castShadow receiveShadow>
        <cylinderGeometry args={[1.6, 1.6, 2.8, 24, 1, false, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color={COLORS.wall} roughness={0.9} side={THREE.DoubleSide} />
        <Edges color={COLORS.line} threshold={30} />
      </mesh>

      {/* Campanario */}
      <Block size={[1.7, 6.4, 1.7]} position={[0, 3.2, 4.8]} color={COLORS.stone} />
      <Block size={[1.9, 0.25, 1.9]} position={[0, 6.5, 4.8]} />
      {/* Huecos del campanario */}
      {[
        [0, 5.6, 5.66, 0],
        [0, 5.6, 3.94, 0],
        [0.86, 5.6, 4.8, Math.PI / 2],
        [-0.86, 5.6, 4.8, Math.PI / 2],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0, r, 0]}>
          <planeGeometry args={[0.6, 1]} />
          <meshStandardMaterial color={COLORS.dark} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Chapitel */}
      <mesh position={[0, 7.75, 4.8]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.25, 2.3, 4]} />
        <meshStandardMaterial color={COLORS.roof} roughness={0.8} />
        <Edges color={COLORS.line} />
      </mesh>
      {/* Cruz */}
      <Block size={[0.08, 0.7, 0.08]} position={[0, 9.25, 4.8]} color={COLORS.dark} />
      <Block size={[0.4, 0.08, 0.08]} position={[0, 9.4, 4.8]} color={COLORS.dark} />

      {/* Rosetón y puerta en la fachada */}
      <mesh position={[0, 2.5, 4.02]}>
        <circleGeometry args={[0.5, 32]} />
        <meshStandardMaterial color={COLORS.dark} />
      </mesh>
      <mesh position={[0, 0.7, 5.66]}>
        <planeGeometry args={[0.7, 1.4]} />
        <meshStandardMaterial color={COLORS.dark} />
      </mesh>

      {/* Ventanas de la nave */}
      {[-2.5, -0.5, 1.5].map((z) =>
        [-1.71, 1.71].map((x) => (
          <mesh key={`${x}-${z}`} position={[x, 2.4, z]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.7, 0.9]} />
            <meshStandardMaterial color={COLORS.dark} side={THREE.DoubleSide} />
          </mesh>
        ))
      )}
    </group>
  );
}

/* ---------- Escena controlada por scroll ---------- */

interface RigProps {
  progress: RefObject<number>;
}

function ScrollRig({ progress }: RigProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const { camera, size } = state;
    const isMobile = size.width < 768;
    const p = progress.current ?? 0;
    const g = group.current;
    if (!g) return;

    // Una vuelta completa a lo largo de Hero + Estudio + Filosofía
    const targetRotation = p * Math.PI * 2 - Math.PI / 5;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRotation, 4, delta);

    // El modelo se desplaza al lado contrario del texto de cada bloque
    const targetX = isMobile ? 0 : 4.6 * Math.cos(p * Math.PI * 2);
    g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 3, delta);

    // La cámara sube suavemente para terminar con una vista más cenital
    const camY = THREE.MathUtils.lerp(6, 14, p);
    const camZ = THREE.MathUtils.lerp(isMobile ? 52 : 31, isMobile ? 47 : 27, p);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, 3, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 3, delta);
    camera.lookAt(0, isMobile ? -3 : 3.6, 0);
  });

  return (
    <group ref={group}>
      {MODEL_URL ? (
        <ModelErrorBoundary fallback={<ProceduralChurch />}>
          <LoadedModel url={MODEL_URL} size={TARGET_SIZE} />
        </ModelErrorBoundary>
      ) : (
        <ProceduralChurch />
      )}
    </group>
  );
}

export default function ChurchScene({ progress, active }: { progress: RefObject<number>; active: boolean }) {
  // En pantallas pequeñas reducimos la resolución para que vaya fluido
  const [dpr] = useState(() => (window.innerWidth < 768 ? 1.25 : 1.5));

  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 6, 31], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#f4f1ec', '#2b2a27', 1.1]} />
      <directionalLight
        position={[8, 14, 6]}
        intensity={3.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      {/* Luz cálida de contra para separar el modelo del fondo oscuro */}
      <directionalLight position={[-10, 8, -10]} intensity={1.4} color="#f2c9a8" />

      <Suspense fallback={null}>
        <ScrollRig progress={progress} />
      </Suspense>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={30} blur={2.4} far={12} />
      <Grid
        position={[0, 0, 0]}
        args={[60, 60]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#4a4743"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#8c877f"
        fadeDistance={45}
        fadeStrength={1.5}
        infiniteGrid
      />
    </Canvas>
  );
}

if (MODEL_URL) preloadModel(MODEL_URL);
