'use client';

import { Component, useMemo, type ReactNode } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/** Decodificador Draco servido desde /public (sin depender de CDN externos). */
export const DRACO_PATH = '/draco/';

export function preloadModel(url: string) {
  useGLTF.preload(url, DRACO_PATH);
}

/**
 * Carga un .glb, lo centra, lo apoya en el suelo (y = 0) y lo escala
 * para que su lado mayor mida `size` unidades.
 */
export function LoadedModel({ url, size }: { url: string; size: number }) {
  const { scene } = useGLTF(url, DRACO_PATH);

  const prepared = useMemo(() => {
    const root = scene.clone(true);
    const box = new THREE.Box3().setFromObject(root);
    const dims = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = size / Math.max(dims.x, dims.y, dims.z);
    root.position.set(-center.x, -box.min.y, -center.z);
    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    const wrapper = new THREE.Group();
    wrapper.add(root);
    wrapper.scale.setScalar(scale);
    return wrapper;
  }, [scene, size]);

  return <primitive object={prepared} />;
}

/** Si el modelo no carga (404, archivo corrupto…), muestra `fallback` en vez de romper la página. */
export class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('[Model] No se pudo cargar el modelo 3D.', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
