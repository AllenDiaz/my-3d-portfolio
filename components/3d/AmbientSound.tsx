'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
    playClickSound?: () => void;
    playHoverSound?: () => void;
  }
}

interface AmbientSoundProps {
  enabled?: boolean;
}

export default function AmbientSound({ enabled = true }: AmbientSoundProps) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const soundMuted = useStore((state) => state.soundMuted);

  useEffect(() => {
    if (!enabled || soundMuted || typeof window === 'undefined') return;

    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;

    let ctx = audioContextRef.current;
    if (!ctx) {
      ctx = new AudioContextCtor();
      audioContextRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(1, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      [55, 82.5, 110, 165].forEach((frequency, index) => {
        const oscillator = ctx!.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, ctx!.currentTime);

        const gainNode = ctx!.createGain();
        gainNode.gain.setValueAtTime(0.01 + index * 0.005, ctx!.currentTime);

        const lfo = ctx!.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.1 + index * 0.05, ctx!.currentTime);
        const lfoGain = ctx!.createGain();
        lfoGain.gain.setValueAtTime(2, ctx!.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        oscillator.connect(gainNode);
        gainNode.connect(masterGain);
        oscillator.start();
        lfo.start();

        oscillatorsRef.current.push(oscillator, lfo);
        gainNodesRef.current.push(gainNode, lfoGain);
      });

      const noiseBuffer = ctx.createBuffer(1, 2 * ctx.sampleRate, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < output.length; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(100, ctx.currentTime);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.005, ctx.currentTime);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      whiteNoise.start();
      noiseSourceRef.current = whiteNoise;
      gainNodesRef.current.push(noiseGain);
    }

    const resumeAudio = () => {
      if (ctx?.state === 'suspended') void ctx.resume().catch(() => {});
    };
    resumeAudio();
    window.addEventListener('pointerdown', resumeAudio, { once: true });
    window.addEventListener('keydown', resumeAudio, { once: true });

    return () => {
      window.removeEventListener('pointerdown', resumeAudio);
      window.removeEventListener('keydown', resumeAudio);
    };
  }, [enabled, soundMuted]);

  useEffect(() => {
    const ctx = audioContextRef.current;
    const masterGain = masterGainRef.current;
    if (!ctx || !masterGain) return;
    masterGain.gain.setTargetAtTime(soundMuted ? 0 : 1, ctx.currentTime, 0.08);
  }, [soundMuted]);

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((oscillator) => {
        oscillator.stop();
        oscillator.disconnect();
      });
      noiseSourceRef.current?.stop();
      noiseSourceRef.current?.disconnect();
      gainNodesRef.current.forEach((gain) => gain.disconnect());
      masterGainRef.current?.disconnect();
      if (audioContextRef.current) void audioContextRef.current.close().catch(() => {});

      oscillatorsRef.current = [];
      gainNodesRef.current = [];
      noiseSourceRef.current = null;
      masterGainRef.current = null;
      audioContextRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    const playBlip = (
      startFreq: number,
      endFreq: number | null,
      volume: number,
      duration: number
    ) => {
      const ctx = audioContextRef.current;
      const masterGain = masterGainRef.current;
      if (!ctx || !masterGain || useStore.getState().soundMuted) return;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(startFreq, ctx.currentTime);
      if (endFreq !== null) {
        oscillator.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
      }
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      oscillator.connect(gainNode);
      gainNode.connect(masterGain);
      oscillator.onended = () => {
        oscillator.disconnect();
        gainNode.disconnect();
      };
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    };

    window.playClickSound = () => playBlip(800, 400, 0.06, 0.1);
    window.playHoverSound = () => playBlip(600, null, 0.02, 0.05);

    return () => {
      delete window.playClickSound;
      delete window.playHoverSound;
    };
  }, []);

  return null;
}
