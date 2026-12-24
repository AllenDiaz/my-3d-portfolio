'use client';

import { useRef, useState } from 'react';
import { Group, Mesh } from 'three';
import { MeshReflectorMaterial, ContactShadows, RoundedBox } from '@react-three/drei';
import { useStore } from '@/store/useStore';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { QUALITY_PRESETS } from '@/lib/deviceTier';
import { MATERIALS, floorDistortionMap } from '@/lib/materials';
import WindowRain from './WindowRain';

// Desk-top material picked once per tier: lacquered (clearcoat) on tiers with
// physical materials, plain standard otherwise.
function deskTopMaterial(physical: boolean) {
  return physical ? MATERIALS.deskLacquer : MATERIALS.deskPlain;
}

const CHAIR_BASE_ROTATION = Math.PI / 4;

export default function OfficeRoom() {
  const floorRef = useRef<Mesh>(null);
  const chairGroupRef = useRef<Group>(null);
  const chairSpinningRef = useRef(false);
  const plantRef = useRef<Group>(null);
  const [chairHovered, setChairHovered] = useState(false);
  const setShowChairNotification = useStore((state) => state.setShowChairNotification);
  const requestCameraFocus = useStore((state) => state.requestCameraFocus);
  const qualityTier = useStore((state) => state.qualityTier);
  const preset = QUALITY_PRESETS[qualityTier];

  // Easter egg: the chair takes a two-turn victory spin (in parallel with the
  // camera flying to it) and settles back to its resting angle.
  const handleChairClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    requestCameraFocus('chair', () => setShowChairNotification(true));

    const chair = chairGroupRef.current;
    if (!chair || chairSpinningRef.current) return;
    chairSpinningRef.current = true;
    gsap.to(chair.rotation, {
      y: CHAIR_BASE_ROTATION + Math.PI * 4,
      duration: 1.8,
      ease: 'power2.out',
      onComplete: () => {
        chair.rotation.y = CHAIR_BASE_ROTATION;
        chairSpinningRef.current = false;
      },
    });
  };

  // Gentle organic sway on the plant foliage — two sin() evals per frame.
  useFrame((state) => {
    const plant = plantRef.current;
    if (plant) {
      const t = state.clock.elapsedTime;
      plant.rotation.x = Math.sin(t * 0.8) * 0.015;
      plant.rotation.z = Math.cos(t * 0.6) * 0.015;
    }
  });
  
  return (
    <group>
      {/* Floor — reflective on capable tiers, plain on low-end (reflections render the
          scene to an offscreen target every frame, the heaviest cost in the room). */}
      <mesh
        ref={floorRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -0.5]}
        receiveShadow
      >
        <planeGeometry args={[20, 11]} />
        {preset.reflectionResolution > 0 ? (
          <MeshReflectorMaterial
            blur={[300, 90]}
            resolution={preset.reflectionResolution}
            mixBlur={1}
            mixStrength={0.35}
            mixContrast={1.2}
            roughness={0.65}
            depthScale={1.0}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#1a1a1a"
            metalness={0.6}
            distortion={0.12}
            distortionMap={floorDistortionMap ?? undefined}
          />
        ) : (
          <meshStandardMaterial color="#161616" roughness={0.6} metalness={0.4} />
        )}
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -1.35]} receiveShadow>
        <planeGeometry args={[5.8, 3.8]} />
        <meshStandardMaterial color="#101b25" roughness={0.96} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.08, -4.92]} material={MATERIALS.darkMetal}>
        <boxGeometry args={[20, 0.16, 0.1]} />
      </mesh>
      <mesh position={[-9.92, 0.08, -0.5]} material={MATERIALS.darkMetal}>
        <boxGeometry args={[0.1, 0.16, 11]} />
      </mesh>
      <mesh position={[9.92, 0.08, -0.5]} material={MATERIALS.darkMetal}>
        <boxGeometry args={[0.1, 0.16, 11]} />
      </mesh>

      {/* Contact shadows ground the desk/chair on capable tiers */}
      {preset.contactShadowResolution > 0 && (
        <ContactShadows
          position={[0, 0.01, -1.5]}
          scale={12}
          resolution={preset.contactShadowResolution}
          blur={2.5}
          opacity={0.6}
          far={4}
          color="#000000"
        />
      )}

      {/* Back Wall - built as four panels framing a window opening (x:[-3,3], y:[1.6,4.4]) */}
      {/* Sill panel (below the window) */}
      <mesh position={[0, 0.8, -5]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[20, 1.6]} />
      </mesh>
      {/* Header panel (above the window) */}
      <mesh position={[0, 5.2, -5]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[20, 1.6]} />
      </mesh>
      {/* Left jamb */}
      <mesh position={[-6.5, 3, -5]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[7, 2.8]} />
      </mesh>
      {/* Right jamb */}
      <mesh position={[6.5, 3, -5]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[7, 2.8]} />
      </mesh>

      {/* Window assembly in the opening */}
      <group position={[0, 3, -4.96]}>
        {/* Glass pane - clear with a faint cool tint (clearcoat reflection on capable tiers) */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[6, 2.8]} />
          {preset.physicalMaterials ? (
            <meshPhysicalMaterial
              color="#bfe9e0"
              transparent
              opacity={0.08}
              roughness={0.05}
              metalness={0}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          ) : (
            <meshStandardMaterial color="#bfe9e0" transparent opacity={0.06} roughness={0.1} />
          )}
        </mesh>

        {/* Rain streaks running down the glass (high tier only) */}
        {preset.windowRain && <WindowRain />}

        {/* Outer frame bars (dark metal) */}
        <mesh position={[0, 1.49, 0]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[6.4, 0.18, 0.12]} />
        </mesh>
        <mesh position={[0, -1.49, 0]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[6.4, 0.18, 0.12]} />
        </mesh>
        <mesh position={[-3.11, 0, 0]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.18, 3.16, 0.12]} />
        </mesh>
        <mesh position={[3.11, 0, 0]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.18, 3.16, 0.12]} />
        </mesh>

        {/* Mullions - split into four panes */}
        <mesh position={[0, 0, 0.01]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.08, 2.8, 0.1]} />
        </mesh>
        <mesh position={[0, 0, 0.01]} material={MATERIALS.darkMetal}>
          <boxGeometry args={[6, 0.08, 0.1]} />
        </mesh>

        {/* Interior sill ledge */}
        <mesh position={[0, -1.5, 0.18]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[6.5, 0.1, 0.4]} />
        </mesh>
      </group>

      {/* Left Wall */}
      <mesh position={[-10, 3, 5]} rotation={[0, Math.PI / 2, 0]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[20, 6]} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[10, 3, 5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow material={MATERIALS.matteWall}>
        <planeGeometry args={[20, 6]} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial 
          color="#0a0a0a"
          roughness={0.9}
        />
      </mesh>

      {/* Desk Base */}
      <group position={[0, 0, -2]}>
        {/* Desktop — rounded edges, lacquered finish on capable tiers */}
        <RoundedBox
          args={[3, 0.1, 1.5]}
          radius={0.02}
          smoothness={4}
          position={[0, 0.75, 0]}
          castShadow
          receiveShadow
          material={deskTopMaterial(preset.physicalMaterials)}
        />

        {/* Legs (shared dark-metal material) */}
        <mesh position={[-1.3, 0.375, -0.6]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>
        <mesh position={[1.3, 0.375, -0.6]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>
        <mesh position={[-1.3, 0.375, 0.6]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>
        <mesh position={[1.3, 0.375, 0.6]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>

        {/* L-return — perpendicular desk section extending toward the viewer */}
        <RoundedBox
          args={[0.8, 0.1, 1.5]}
          radius={0.02}
          smoothness={4}
          position={[1.4, 0.75, 1.05]}
          castShadow
          receiveShadow
          material={deskTopMaterial(preset.physicalMaterials)}
        />
        <mesh position={[1.1, 0.375, 1.7]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>
        <mesh position={[1.7, 0.375, 1.7]} castShadow material={MATERIALS.darkMetal}>
          <boxGeometry args={[0.1, 0.75, 0.1]} />
        </mesh>
      </group>

      {/* Chair */}
      <group
        ref={chairGroupRef}
        position={[-2.5, 0, -1.5]}
        rotation={[0, CHAIR_BASE_ROTATION, 0]}
        onClick={handleChairClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setChairHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setChairHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Seat */}
        <RoundedBox args={[0.6, 0.1, 0.6]} radius={0.03} smoothness={4} position={[0, 0.5, 0]} castShadow>
          <meshStandardMaterial
            color={chairHovered ? "#2a2a4e" : "#1a1a2e"}
            roughness={0.7}
            emissive={chairHovered ? "#3a3a6e" : "#000000"}
            emissiveIntensity={chairHovered ? 0.3 : 0}
          />
        </RoundedBox>

        {/* Backrest */}
        <RoundedBox args={[0.6, 0.8, 0.1]} radius={0.03} smoothness={4} position={[0, 0.9, -0.25]} castShadow>
          <meshStandardMaterial
            color={chairHovered ? "#2a2a4e" : "#1a1a2e"}
            roughness={0.7}
            emissive={chairHovered ? "#3a3a6e" : "#000000"}
            emissiveIntensity={chairHovered ? 0.3 : 0}
          />
        </RoundedBox>

        {/* Central Pole */}
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 32]} />
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Bookshelf */}
      <group position={[-4, 0, -4.8]}>
        {/* Frame */}
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[2, 3, 0.4]} />
          <meshStandardMaterial 
            color="#1a1a1a"
            roughness={0.8}
          />
        </mesh>
        
        {/* Shelves */}
        {[0.5, 1.5, 2.5].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} castShadow>
            <boxGeometry args={[1.9, 0.05, 0.35]} />
            <meshStandardMaterial 
              color="#2a2a2a"
              roughness={0.6}
            />
          </mesh>
        ))}
        
        {/* Books */}
        {[0.65, 0.75, 0.85, 1.65, 1.75, 2.65].map((y, i) => (
          <mesh key={i} position={[-0.5 + (i % 3) * 0.3, y, 0.05]} castShadow>
            <boxGeometry args={[0.15, 0.25, 0.25]} />
            <meshStandardMaterial 
              color={['#ff6b6b', '#4ecdc4', '#45b7d1', '#f7dc6f', '#bb8fce', '#85c1e2'][i]}
              roughness={0.7}
            />
          </mesh>
        ))}
      </group>

      {/* Side Table */}
      <group position={[4, 0, -3]}>
        {/* Table Top */}
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.05, 48]} />
          <meshStandardMaterial
            color="#2a2a2a"
            roughness={0.5}
            metalness={0.5}
          />
        </mesh>

        {/* Leg (shared dark-metal material) */}
        <mesh position={[0, 0.3, 0]} castShadow material={MATERIALS.darkMetal}>
          <cylinderGeometry args={[0.05, 0.08, 0.6, 32]} />
        </mesh>

        {/* Plant Pot */}
        <mesh position={[0, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.1, 0.15, 32]} />
          <meshStandardMaterial
            color="#8b4513"
            roughness={0.9}
          />
        </mesh>

        {/* Plant */}
        <group ref={plantRef} position={[0, 0.79, 0]}>
          <mesh position={[0, 0.09, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.018, 0.2, 12]} />
            <meshStandardMaterial color="#29451f" roughness={0.9} />
          </mesh>
          {([
            [-0.09, 0.16, 0.01, -0.45],
            [0.09, 0.19, 0, 0.45],
            [0, 0.25, -0.04, 0],
            [-0.04, 0.1, 0.07, -0.2],
            [0.05, 0.12, -0.07, 0.25],
          ] as const).map(([x, y, z, tilt], index) => (
            <mesh key={index} position={[x, y, z]} rotation={[0, 0, tilt]} scale={[0.65, 1.35, 0.45]} castShadow>
              <sphereGeometry args={[0.09, 16, 12]} />
              <meshStandardMaterial color={index % 2 ? '#376b35' : '#2d572c'} roughness={0.86} />
            </mesh>
          ))}
        </group>
      </group>

    </group>
  );
}
