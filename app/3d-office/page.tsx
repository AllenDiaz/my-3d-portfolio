'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { HelpCircle, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ProjectPanel from '@/components/ui/ProjectPanel';
import SystemNotification from '@/components/ui/SystemNotification';
import CVModal from '@/components/ui/CVModal';
import PaperNotification from '@/components/ui/PaperNotification';
import SkillsModal from '@/components/ui/SkillsModal';
import ExperienceModal from '@/components/ui/ExperienceModal';
import CertificateModal from '@/components/ui/CertificateModal';
import RestrictedLinkModal from '@/components/ui/RestrictedLinkModal';
import AllProjectsModal from '@/components/ui/AllProjectsModal';
import ContactModal from '@/components/ui/ContactModal';
import AvatarModal from '@/components/ui/AvatarModal';
import WorkflowModal from '@/components/ui/WorkflowModal';
import RobotModal from '@/components/ui/RobotModal';
import TourOverlay from '@/components/ui/TourOverlay';
import SceneLoader from '@/components/ui/SceneLoader';
import OfficeDirectory, { OfficeEntryChooser } from '@/components/office/OfficeDirectory';
import { useStore, isAnyOverlayOpen } from '@/store/useStore';

const InteractiveOfficeScene = dynamic(() => import('@/components/3d/InteractiveOfficeScene'), {
  ssr: false,
  loading: () => <SceneLoader />,
});

export default function ThreeDOfficePage() {
  const showChairNotification = useStore((state) => state.showChairNotification);
  const setShowChairNotification = useStore((state) => state.setShowChairNotification);
  const showCoffeeNotification = useStore((state) => state.showCoffeeNotification);
  const setShowCoffeeNotification = useStore((state) => state.setShowCoffeeNotification);
  const showSkillsModal = useStore((state) => state.showSkillsModal);
  const setShowSkillsModal = useStore((state) => state.setShowSkillsModal);
  const showExperienceModal = useStore((state) => state.showExperienceModal);
  const setShowExperienceModal = useStore((state) => state.setShowExperienceModal);
  const showCertificateModal = useStore((state) => state.showCertificateModal);
  const setShowCertificateModal = useStore((state) => state.setShowCertificateModal);
  const showCVModal = useStore((state) => state.showCVModal);
  const setShowCVModal = useStore((state) => state.setShowCVModal);
  const showRestrictedLinkModal = useStore((state) => state.showRestrictedLinkModal);
  const setShowRestrictedLinkModal = useStore((state) => state.setShowRestrictedLinkModal);
  const restrictedLinkType = useStore((state) => state.restrictedLinkType);
  const showAllProjectsModal = useStore((state) => state.showAllProjectsModal);
  const setShowAllProjectsModal = useStore((state) => state.setShowAllProjectsModal);
  const showContactModal = useStore((state) => state.showContactModal);
  const setShowContactModal = useStore((state) => state.setShowContactModal);
  const showAvatarModal = useStore((state) => state.showAvatarModal);
  const setShowAvatarModal = useStore((state) => state.setShowAvatarModal);
  const showWorkflowModal = useStore((state) => state.showWorkflowModal);
  const setShowWorkflowModal = useStore((state) => state.setShowWorkflowModal);
  const showRobotModal = useStore((state) => state.showRobotModal);
  const setShowRobotModal = useStore((state) => state.setShowRobotModal);
  const selectedRobot = useStore((state) => state.selectedRobot);
  const soundMuted = useStore((state) => state.soundMuted);
  const setSoundMuted = useStore((state) => state.setSoundMuted);
  const introPlaying = useStore((state) => state.introPlaying);
  const skipIntro = useStore((state) => state.skipIntro);
  const requestCameraReset = useStore((state) => state.requestCameraReset);
  const clearCameraFocus = useStore((state) => state.clearCameraFocus);
  const anyOverlayOpen = useStore(isAnyOverlayOpen);
  const tourActive = useStore((state) => state.tourActive);
  const startTour = useStore((state) => state.startTour);
  const stopTour = useStore((state) => state.stopTour);

  const [entryComplete, setEntryComplete] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const finishEntry = () => {
    setEntryComplete(true);
    skipIntro();
  };

  const openDirectory = () => {
    setEntryComplete(true);
    skipIntro();
    setDirectoryOpen(true);
  };

  const officeFallback = (
    <div className="flex h-full items-center justify-center bg-[#080c12] p-6 text-center text-white">
      <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">3D view unavailable</p>
        <h2 className="mt-3 text-2xl font-semibold">Explore the portfolio without WebGL</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          The office directory provides keyboard-friendly access to projects, experience, skills, and contact details.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={openDirectory} className="button-primary">
            Open office directory
          </button>
          <Link href="/projects" className="button-secondary">
            Browse case studies
          </Link>
        </div>
      </div>
    </div>
  );

  // When the last overlay closes (X, backdrop, Escape, or a notification
  // auto-dismissing), glide the camera back out of its click-to-focus pose.
  // Transition-guarded so a focus flight in progress (modal not open yet)
  // isn't cancelled the moment it starts.
  const wasOverlayOpen = useRef(false);
  useEffect(() => {
    if (wasOverlayOpen.current && !anyOverlayOpen) {
      clearCameraFocus();
    }
    wasOverlayOpen.current = anyOverlayOpen;
  }, [anyOverlayOpen, clearCameraFocus]);

  // Escape ends the tour (which owns the camera) or, otherwise, cancels a
  // focus flight before its modal has opened.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (useStore.getState().tourActive) {
        stopTour();
      } else {
        clearCameraFocus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [clearCameraFocus, stopTour]);

  // Grabbing the scene (canvas) during the tour hands control back.
  useEffect(() => {
    if (!tourActive) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof HTMLCanvasElement) stopTour();
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [tourActive, stopTour]);

  return (
    <main className="relative bg-black dark:bg-black transition-colors">
      {/* Navigation */}
      <Navbar />

      {/* 3D Office Experience */}
      <div className="relative w-full h-screen bg-black dark:bg-black overflow-hidden transition-colors">
        {/* 3D Scene Background */}
        <InteractiveOfficeScene fallback={officeFallback} onError={openDirectory} />

        {/* Mobile Instructions - Shown only on small screens */}
        <div className="absolute top-24 left-4 right-4 z-10 pointer-events-none md:hidden">
          <div className="bg-black/60 backdrop-blur-sm border border-gray-700/50 rounded-lg p-3 text-white">
            <p className="text-xs font-mono text-gray-300 text-center">
              <span className="font-semibold">Tap</span> objects to explore • <span className="font-semibold">Swipe</span> to rotate
            </p>
          </div>
        </div>

        {/* Floating UI Overlay */}
        <ProjectPanel />

        {/* Instructions Overlay - Desktop */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden sm:block">
          <div className="bg-black/80 dark:bg-black/90 backdrop-blur-sm text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-gray-700 dark:border-gray-600 text-xs sm:text-sm font-mono tracking-wide transition-colors">
            <span className="font-semibold">Click</span> objects to explore • <span className="font-semibold">Drag</span> to rotate • <span className="font-semibold">Scroll</span> to zoom
          </div>
        </div>

        {/* Skip intro — visible only while the fly-in runs */}
        <AnimatePresence>
          {introPlaying && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              onClick={() => skipIntro()}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 bg-black/70 hover:bg-black/90 backdrop-blur-sm border border-gray-600 rounded-full text-sm font-mono text-gray-300 hover:text-white transition-colors pointer-events-auto cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
              Skip intro
            </motion.button>
          )}
        </AnimatePresence>

        {/* Scene controls (bottom-right) */}
        <div className="absolute bottom-8 right-4 sm:right-6 z-30 flex flex-col gap-2 pointer-events-auto">
          <button
            onClick={() => {
              skipIntro();
              setDirectoryOpen(true);
            }}
            aria-label="Open office directory"
            title="Office directory"
            className="p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          {!introPlaying && !tourActive && (
            <button
              onClick={startTour}
              aria-label="Take a guided tour"
              title="Take a guided tour"
              className="p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <Play className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => setSoundMuted(!soundMuted)}
            aria-label={soundMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
            title={soundMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
            className="p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            {soundMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button
            onClick={requestCameraReset}
            aria-label="Reset camera view"
            title="Reset camera view"
            className="p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Guided tour caption card + step controls */}
        <TourOverlay />

        {/* Mobile Bottom Instructions */}
        <div className="absolute bottom-6 left-4 right-4 z-30 pointer-events-none sm:hidden">
          <div className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-gray-700 text-xs font-mono text-center">
            <span className="font-semibold">Tap</span> to interact • <span className="font-semibold">Pinch</span> to zoom
          </div>
        </div>
      </div>

      <OfficeEntryChooser
        isOpen={!entryComplete}
        onExplore={finishEntry}
        onTour={() => {
          finishEntry();
          startTour();
        }}
        onDirectory={() => {
          finishEntry();
          setDirectoryOpen(true);
        }}
      />
      <OfficeDirectory isOpen={directoryOpen} onClose={() => setDirectoryOpen(false)} />

      {/* System Notification for Chair */}
      <SystemNotification
        isOpen={showChairNotification}
        onClose={() => setShowChairNotification(false)}
        message="$ git commit -m 'feat: add dedicated developer to your team' && git push origin production --force-with-excellence 🚀 Ready to merge innovation, dedication, and peace of mind into your codebase!"
      />
      
      {/* Paper Notification for Coffee */}
      <PaperNotification
        isOpen={showCoffeeNotification}
        onClose={() => setShowCoffeeNotification(false)}
      />
      
      {/* Skills Modal */}
      <SkillsModal
        isOpen={showSkillsModal}
        onClose={() => setShowSkillsModal(false)}
      />
      
      {/* Experience Modal */}
      <ExperienceModal
        isOpen={showExperienceModal}
        onClose={() => setShowExperienceModal(false)}
      />
      
      {/* Certificate Modal */}
      <CertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
      />
      
      {/* CV Modal */}
      <CVModal
        isOpen={showCVModal}
        onClose={() => setShowCVModal(false)}
      />
      
      {/* Restricted Link Modal */}
      <RestrictedLinkModal
        isOpen={showRestrictedLinkModal}
        onClose={() => setShowRestrictedLinkModal(false)}
        linkType={restrictedLinkType || 'code'}
      />
      
      {/* All Projects Modal */}
      <AllProjectsModal
        isOpen={showAllProjectsModal}
        onClose={() => setShowAllProjectsModal(false)}
      />

      {/* Contact Modal */}
      <ContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
      />

      {/* Avatar ("About Allen") Modal */}
      <AvatarModal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
      />

      {/* "How I build with agents" Workflow Modal */}
      <WorkflowModal
        isOpen={showWorkflowModal}
        onClose={() => setShowWorkflowModal(false)}
      />

      {/* Service Robot flavor Modal */}
      <RobotModal
        isOpen={showRobotModal}
        onClose={() => setShowRobotModal(false)}
        robot={selectedRobot}
      />
    </main>
  );
}
