'use client';

import { PerspectiveCamera } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const REST_POSITION = new THREE.Vector3(0.35, 1.7, 4.5);

export default function PreviewCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const target = useMemo(() => new THREE.Vector3(-1.15, 1.05, -1.9), []);

  useEffect(() => {
    cameraRef.current?.lookAt(target);
  }, [target]);

  useFrame(({ clock }) => {
    const camera = cameraRef.current;
    if (!camera) return;
    const time = clock.elapsedTime;
    camera.position.set(
      REST_POSITION.x + Math.sin(time * 0.12) * 0.045,
      REST_POSITION.y + Math.sin(time * 0.18) * 0.018,
      REST_POSITION.z
    );
    camera.lookAt(target);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={REST_POSITION.toArray()}
      fov={43}
      near={0.1}
      far={100}
    />
  );
}
