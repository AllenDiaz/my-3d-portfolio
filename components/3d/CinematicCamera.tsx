'use client';

import { useEffect, useRef } from 'react';
import { PerspectiveCamera } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { useStore, REST_CAMERA_POSITION, REST_CAMERA_TARGET } from '@/store/useStore';

export default function CinematicCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const hasAnimated = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const introPlaying = useStore((state) => state.introPlaying);
  const introSkipped = useStore((state) => state.introSkipped);
  const setIntroPlaying = useStore((state) => state.setIntroPlaying);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!cameraRef.current || hasAnimated.current) return;
    hasAnimated.current = true;

    const cam = cameraRef.current;
    if (introSkipped) {
      cam.position.set(...REST_CAMERA_POSITION);
      cam.lookAt(...REST_CAMERA_TARGET);
      return;
    }

    if (prefersReducedMotion) {
      cam.position.set(...REST_CAMERA_POSITION);
      cam.lookAt(...REST_CAMERA_TARGET);
      return;
    }

    setIntroPlaying(true);
    const timeline = gsap.timeline({
      onComplete: () => setIntroPlaying(false),
    });
    timelineRef.current = timeline;

    cam.position.set(-4, 4.5, 9);
    cam.lookAt(0, 1.2, -1);

    timeline
      .to(cam.position, { x: -2.5, y: 2.2, z: 6, duration: 1.2, ease: 'power2.out' })
      .to(cam.position, { x: 1.5, y: 1.7, z: 4.4, duration: 1.4, ease: 'power3.inOut' })
      .to(cam.position, { x: 0, y: 1.45, z: 3.6, duration: 0.8, ease: 'power2.out' })
      .to(cam, {
        fov: 48,
        duration: 0.3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1,
        onUpdate: () => cam.updateProjectionMatrix(),
      }, '-=0.1');

    return () => {
      timeline.kill();
      timelineRef.current = null;
      hasAnimated.current = false;
      setIntroPlaying(false);
    };
  }, [introSkipped, prefersReducedMotion, setIntroPlaying]);

  useEffect(() => {
    const cam = cameraRef.current;
    const timeline = timelineRef.current;
    if (introPlaying || !cam || !timeline?.isActive()) return;

    timeline.kill();
    timelineRef.current = null;
    cam.position.set(...REST_CAMERA_POSITION);
    cam.lookAt(...REST_CAMERA_TARGET);
    cam.fov = 50;
    cam.updateProjectionMatrix();
  }, [introPlaying]);

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 8, 15]}
      fov={50}
      near={0.1}
      far={100}
    />
  );
}
