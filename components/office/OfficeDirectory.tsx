'use client';

import Link from 'next/link';
import {
  Award,
  BriefcaseBusiness,
  Compass,
  FileText,
  FolderKanban,
  Keyboard,
  List,
  Mail,
  Network,
  Play,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import ModalShell from '@/components/ui/ModalShell';
import { useStore } from '@/store/useStore';

interface OfficeEntryChooserProps {
  isOpen: boolean;
  onExplore: () => void;
  onTour: () => void;
  onDirectory: () => void;
}

export function OfficeEntryChooser({
  isOpen,
  onExplore,
  onTour,
  onDirectory,
}: OfficeEntryChooserProps) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onExplore}
      maxWidthClass="max-w-lg"
      ariaLabel="Choose how to explore the office"
    >
      <div className="rounded-2xl border border-white/10 bg-[#0b1020] p-6 text-white shadow-2xl sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">Interactive office</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">How would you like to explore?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          See the highlights, move around the room, or go straight to the content.
        </p>
        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={onTour}
            className="flex items-center gap-4 rounded-xl border border-teal-400/30 bg-teal-400/10 p-4 text-left transition-colors hover:bg-teal-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <Play className="h-5 w-5 shrink-0 text-teal-300" aria-hidden="true" />
            <span>
              <span className="block font-medium">Take the short tour</span>
              <span className="mt-1 block text-sm text-slate-400">Work, experience, and contact in three stops.</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onExplore}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <Compass className="h-5 w-5 shrink-0 text-indigo-300" aria-hidden="true" />
            <span>
              <span className="block font-medium">Explore freely</span>
              <span className="mt-1 block text-sm text-slate-400">Drag to orbit, scroll to zoom, and select objects.</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onDirectory}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <List className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              <span className="block font-medium">Browse content as a list</span>
              <span className="mt-1 block text-sm text-slate-400">Use the keyboard-friendly office directory.</span>
            </span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface DirectoryItem {
  label: string;
  description: string;
  icon: LucideIcon;
  action: () => void;
}

interface OfficeDirectoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OfficeDirectory({ isOpen, onClose }: OfficeDirectoryProps) {
  const setShowAllProjectsModal = useStore((state) => state.setShowAllProjectsModal);
  const setShowSkillsModal = useStore((state) => state.setShowSkillsModal);
  const setShowExperienceModal = useStore((state) => state.setShowExperienceModal);
  const setShowCertificateModal = useStore((state) => state.setShowCertificateModal);
  const setShowCVModal = useStore((state) => state.setShowCVModal);
  const setShowContactModal = useStore((state) => state.setShowContactModal);
  const setShowAvatarModal = useStore((state) => state.setShowAvatarModal);
  const setShowWorkflowModal = useStore((state) => state.setShowWorkflowModal);

  const items: DirectoryItem[] = [
    {
      label: 'Projects',
      description: 'Browse all selected work',
      icon: FolderKanban,
      action: () => setShowAllProjectsModal(true),
    },
    {
      label: 'Skills',
      description: 'Technologies and capabilities',
      icon: Keyboard,
      action: () => setShowSkillsModal(true),
    },
    {
      label: 'Experience',
      description: 'Roles and professional impact',
      icon: BriefcaseBusiness,
      action: () => setShowExperienceModal(true),
    },
    {
      label: 'Resume and bio',
      description: 'Background and downloadable CV',
      icon: FileText,
      action: () => setShowCVModal(true),
    },
    {
      label: 'Certifications',
      description: 'Credentials and continued learning',
      icon: Award,
      action: () => setShowCertificateModal(true),
    },
    {
      label: 'About Allen',
      description: 'Introduction and working style',
      icon: UserRound,
      action: () => setShowAvatarModal(true),
    },
    {
      label: 'How I build with agents',
      description: 'AI-assisted engineering workflow',
      icon: Network,
      action: () => setShowWorkflowModal(true),
    },
    {
      label: 'Contact',
      description: 'Email, GitHub, and LinkedIn',
      icon: Mail,
      action: () => setShowContactModal(true),
    },
  ];

  const selectItem = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      ariaLabel="Office directory"
    >
      <div className="max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1020] p-6 text-white shadow-2xl sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">Keyboard-friendly navigation</p>
        <h2 className="mt-3 pr-10 text-2xl font-semibold tracking-tight">Office directory</h2>
        <p className="mt-2 text-sm text-slate-400">Open the same content without finding objects in the 3D scene.</p>
        <nav aria-label="Office content" className="mt-6">
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map(({ label, description, icon: Icon, action }) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => selectItem(action)}
                  className="flex h-full w-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-teal-400/30 hover:bg-teal-400/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium text-white">{label}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">{description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm">
          <Link href="/projects" onClick={onClose} className="font-medium text-teal-300 hover:text-teal-200">
            Read full project case studies
          </Link>
          <Link href="/about" onClick={onClose} className="font-medium text-slate-300 hover:text-white">
            View the about page
          </Link>
        </div>
      </div>
    </ModalShell>
  );
}
