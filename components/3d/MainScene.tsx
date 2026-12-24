'use client';

import { useMemo } from 'react';
import { Selection } from '@react-three/postprocessing';
import OfficeRoom from './OfficeRoom';
import Computer from './Computer';
import DeskItem from './DeskItem';
import DeskLamp from './DeskLamp';
import DeskTablet from './DeskTablet';
import DeskClutter from './DeskClutter';
import SceneSetup from './SceneSetup';
import BinaryWall from './BinaryWall';
import PostProcessing from './PostProcessing';
import FloatingParticles from './FloatingParticles';
import AmbientSound from './AmbientSound';
import HolographicDisplay from './HolographicDisplay';
import CityscapeBackdrop from './CityscapeBackdrop';
import Avatar from './Avatar/Avatar';
import NameTagBillboard from './Avatar/NameTagBillboard';
import CoffeeSteam from './Avatar/CoffeeSteam';
import RobotFleet from './Robots/RobotFleet';
import PatrolDebugOverlay from './Robots/PatrolDebugOverlay';
import { useStore } from '@/store/useStore';
import { QUALITY_PRESETS } from '@/lib/deviceTier';

interface MainSceneProps {
  mode?: 'preview' | 'interactive';
}

export default function MainScene({ mode = 'interactive' }: MainSceneProps) {
  const interactive = mode === 'interactive';
  const qualityTier = useStore((state) => state.qualityTier);
  const preset = QUALITY_PRESETS[qualityTier];
  const setShowCVModal = useStore((state) => state.setShowCVModal);
  const setShowCoffeeNotification = useStore((state) => state.setShowCoffeeNotification);
  const setShowSkillsModal = useStore((state) => state.setShowSkillsModal);
  const setShowExperienceModal = useStore((state) => state.setShowExperienceModal);
  const setShowCertificateModal = useStore((state) => state.setShowCertificateModal);
  const setShowContactModal = useStore((state) => state.setShowContactModal);
  const setShowWorkflowModal = useStore((state) => state.setShowWorkflowModal);
  const requestCameraFocus = useStore((state) => state.requestCameraFocus);
  const showcaseProjects = useStore((state) => state.showcaseProjects);

  const monitorProjects = useMemo(() => showcaseProjects().slice(0, 3), [showcaseProjects]);

  return (
    <Selection>
      {interactive && <AmbientSound enabled={true} />}
      <SceneSetup enableCinematicIntro={interactive} mode={mode} />

      {qualityTier !== 'low' && (
        <BinaryWall position={[-9.95, 3, 0]} rotation={[0, Math.PI / 2, 0]} width={20} height={6} />
      )}
      {qualityTier === 'high' && (
        <BinaryWall position={[9.95, 3, 0]} rotation={[0, -Math.PI / 2, 0]} width={20} height={6} />
      )}

      <CityscapeBackdrop />
      <OfficeRoom />
      <FloatingParticles count={interactive ? preset.particleCount : Math.min(preset.particleCount, 60)} />
      {interactive && qualityTier === 'high' && <HolographicDisplay position={[3.4, 1.5, -4.6]} />}

      {monitorProjects[0] && (
        <Computer position={[0, 0.8, -2.0]} projectId={monitorProjects[0].id} focusId="monitor-center" live />
      )}
      {monitorProjects[1] && (
        <Computer position={[-0.8, 0.8, -1.92]} rotation={[0, 0.18, 0]} projectId={monitorProjects[1].id} focusId="monitor-left" />
      )}
      {monitorProjects[2] && (
        <Computer position={[0.8, 0.8, -1.92]} rotation={[0, -0.18, 0]} projectId={monitorProjects[2].id} focusId="monitor-right" />
      )}

      <DeskItem position={[-0.8, 0.82, -1.5]} itemType="keyboard" label="Skills & Technologies" onClick={() => requestCameraFocus('keyboard', () => setShowSkillsModal(true))} />
      <DeskItem position={[-0.3, 0.82, -1.5]} itemType="mouse" label="How I build with agents" onClick={() => requestCameraFocus('mouse', () => setShowWorkflowModal(true))} />
      <DeskTablet position={[0.3, 0.82, -1.25]} />
      <DeskItem position={[0.9, 0.82, -1.3]} itemType="notebook" label="Resume & Bio" onClick={() => requestCameraFocus('notebook', () => setShowCVModal(true))} />
      <DeskItem position={[1.1, 0.82, -1.8]} itemType="coffee" label="Coffee break!" onClick={() => requestCameraFocus('coffee', () => setShowCoffeeNotification(true))} />
      <CoffeeSteam position={[1.1, 0.95, -1.8]} count={preset.steamParticles} enabled={preset.steamParticles > 0} />
      <DeskItem position={[-1.1, 0.82, -1.7]} itemType="phone" label="Contact Me" onClick={() => requestCameraFocus('phone', () => setShowContactModal(true))} />
      <DeskItem position={[1.3, 0.82, -1.7]} itemType="badge" label="Work Experience" onClick={() => requestCameraFocus('badge', () => setShowExperienceModal(true))} />
      <DeskItem position={[-1.3, 0.82, -1.3]} itemType="certificate" label="Certifications" onClick={() => requestCameraFocus('certificate', () => setShowCertificateModal(true))} />
      <DeskLamp position={[-1.35, 0.8, -2.15]} />

      <Avatar pose="standing" position={[-1.9, 0, -0.6]} rotationY={Math.PI} />
      {interactive && <NameTagBillboard position={[0, 2.2, -2.4]} />}

      <RobotFleet count={interactive ? undefined : 2} />
      {interactive && <PatrolDebugOverlay />}
      <DeskClutter />
      <PostProcessing mode={mode} />
    </Selection>
  );
}
