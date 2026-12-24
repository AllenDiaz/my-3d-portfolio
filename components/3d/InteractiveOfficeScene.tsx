'use client';

import { useState, type ReactNode } from 'react';
import Scene3D from './Scene3D';
import MainScene from './MainScene';
import SceneErrorBoundary from './SceneErrorBoundary';

interface InteractiveOfficeSceneProps {
  fallback: ReactNode;
  onError: () => void;
}

export default function InteractiveOfficeScene({ fallback, onError }: InteractiveOfficeSceneProps) {
  const [webglAvailable] = useState(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  });

  if (!webglAvailable) return fallback;

  return (
    <SceneErrorBoundary fallback={fallback} onError={onError}>
      <Scene3D fallback={fallback}>
        <MainScene />
      </Scene3D>
    </SceneErrorBoundary>
  );
}
