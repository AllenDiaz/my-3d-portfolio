'use client';

import Robot from './Robot';
import ChargingDock from './ChargingDock';
import { ROBOT_CONFIGS, type RobotConfig } from './robotConfig';
import { useStore } from '@/store/useStore';
import { QUALITY_PRESETS } from '@/lib/deviceTier';

export interface RobotFleetProps {
  configs?: readonly RobotConfig[];
  count?: number;
}

export default function RobotFleet({ configs = ROBOT_CONFIGS, count }: RobotFleetProps) {
  const qualityTier = useStore((s) => s.qualityTier);
  const preset = QUALITY_PRESETS[qualityTier];
  const visible = configs.slice(0, Math.min(count ?? preset.robotCount, preset.robotCount));

  return (
    <group>
      {visible.map((config) => (
        <Robot key={config.id} config={config} animated={preset.robotBehavior} />
      ))}

      {/* Charging docks for robots that use one, at their home position */}
      {visible
        .filter((config) => config.usesDock)
        .map((config) => (
          <ChargingDock
            key={`dock-${config.id}`}
            position={config.home}
            rotationY={config.homeYaw}
            accent={config.accent}
          />
        ))}
    </group>
  );
}
