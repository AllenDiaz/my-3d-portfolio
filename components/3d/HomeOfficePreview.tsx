'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { detectDeviceTier } from '@/lib/deviceTier';
import SceneErrorBoundary from './SceneErrorBoundary';

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });
const MainScene = dynamic(() => import('./MainScene'), { ssr: false });

export default function HomeOfficePreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [liveEnabled, setLiveEnabled] = useState(false);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2');
      const webglAvailable = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      setLiveEnabled(desktop && motionAllowed && webglAvailable && detectDeviceTier() !== 'low');
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#080c12]" aria-hidden="true">
      <Image
        src="/images/office-preview.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {liveEnabled && (
        <div className="absolute inset-0 pointer-events-none">
          <SceneErrorBoundary onError={() => setLiveEnabled(false)}>
            <Scene3D active={inView && documentVisible} showLoader={false}>
              <MainScene mode="preview" />
            </Scene3D>
          </SceneErrorBoundary>
        </div>
      )}
    </div>
  );
}
