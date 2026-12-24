'use client';

import { useStore } from '@/store/useStore';
import { ExternalLink, Github, ArrowRight, Star, Lock, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ModalShell from './ModalShell';

export default function ProjectPanel() {
  const { 
    activeProject, 
    showProjectPanel, 
    setShowProjectPanel, 
    setActiveProject,
    setShowRestrictedLinkModal 
  } = useStore();
  const router = useRouter();

  const handleClose = () => {
    setShowProjectPanel(false);
    setTimeout(() => setActiveProject(null), 300);
  };

  const handleViewAllProjects = () => {
    handleClose();
    setTimeout(() => router.push('/projects'), 400);
  };

  const handleLinkClick = (e: React.MouseEvent, url: string | undefined, linkType: 'code' | 'live') => {
    e.preventDefault();
    e.stopPropagation();
    
    if (url === 'RESTRICTED') {
      setShowRestrictedLinkModal(true, linkType);
    } else if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <ModalShell
      isOpen={showProjectPanel && Boolean(activeProject)}
      onClose={handleClose}
      maxWidthClass="max-w-2xl"
      ariaLabel={activeProject ? `${activeProject.title} project details` : 'Project details'}
      zIndexClass="z-50"
    >
      {activeProject && (
        <div className="max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 shadow-2xl">
              {/* Header */}
              <div className="relative h-36 sm:h-48 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
                {/* Background Image */}
                {activeProject.thumbnailUrl && (
                  <Image
                    src={activeProject.thumbnailUrl}
                    alt={activeProject.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 672px"
                  />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Featured Badge */}
                {activeProject.featured && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg z-10"
                  >
                    <Star className="w-4 h-4 text-white fill-white" />
                    <span className="text-xs font-bold text-white uppercase tracking-wide">
                      Featured
                    </span>
                  </motion.div>
                )}
                
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 z-10">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {activeProject.title}
                  </h2>
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
                  >
                    {activeProject.technologies.slice(0, 5).map((tech) => (
                      <motion.span
                        key={tech}
                        variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                        className="px-2 sm:px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {activeProject.technologies.length > 5 && (
                      <motion.span
                        variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                        className="px-2 sm:px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/70 font-medium"
                      >
                        +{activeProject.technologies.length - 5} more
                      </motion.span>
                    )}
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-8">
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                  {activeProject.description}
                </p>
                
                {activeProject.caseStudy?.outcomes && (
                  <dl className="mb-6 grid grid-cols-3 gap-3">
                    {activeProject.caseStudy.outcomes.slice(0, 3).map((outcome) => (
                      <div key={`${outcome.value}-${outcome.label}`} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                        <dd className="font-mono text-lg font-semibold text-teal-200">{outcome.value}</dd>
                        <dt className="mt-1 text-xs leading-4 text-slate-500">{outcome.label}</dt>
                      </div>
                    ))}
                  </dl>
                )}

                {activeProject.caseStudy?.problem && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-white">The problem</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{activeProject.caseStudy.problem}</p>
                  </div>
                )}

                {/* Project Metadata */}
                {(activeProject.categories?.length || activeProject.completedDate || activeProject.role) && (
                  <div className="flex flex-wrap gap-3 sm:gap-4 mb-4 sm:mb-6 text-xs sm:text-sm">
                    {activeProject.categories && activeProject.categories.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">Categories:</span>
                        <div className="flex gap-2 flex-wrap">
                          {activeProject.categories.map(cat => (
                            <span key={cat} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded capitalize">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {activeProject.completedDate && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">Completed:</span>
                        <span className="text-gray-300">{activeProject.completedDate}</span>
                      </div>
                    )}
                    {activeProject.role && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">Role:</span>
                        <span className="text-gray-300">{activeProject.role}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {activeProject.githubUrl && (
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => handleLinkClick(e, activeProject.githubUrl, 'code')}
                      className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-medium text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {activeProject.githubUrl === 'RESTRICTED' ? (
                        <>
                          <Lock className="w-4 h-4" />
                          <span className="hidden sm:inline">View Code (Restricted)</span>
                          <span className="sm:hidden">Code 🔒</span>
                        </>
                      ) : (
                        <>
                          <Github className="w-4 h-4" />
                          View Code
                        </>
                      )}
                    </motion.button>
                  )}
                  {activeProject.liveUrl && (
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => handleLinkClick(e, activeProject.liveUrl, 'live')}
                      className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {activeProject.liveUrl === 'RESTRICTED' ? (
                        <>
                          <Lock className="w-4 h-4" />
                          <span className="hidden sm:inline">Live Demo (Restricted)</span>
                          <span className="sm:hidden">Live 🔒</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </>
                      )}
                    </motion.button>
                  )}
                  {activeProject.publicationUrl && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href={activeProject.publicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <FileText className="w-4 h-4" />
                      <span className="hidden sm:inline">View Publication</span>
                      <span className="sm:hidden">IEEE</span>
                    </motion.a>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-zinc-800 pt-6 sm:flex-row">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      const projectId = activeProject.id;
                      handleClose();
                      setTimeout(() => router.push(`/projects/${projectId}`), 300);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-semibold text-[#04120f] transition-colors hover:bg-teal-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  >
                    Read full case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={handleViewAllProjects}
                    className="button-secondary flex-1"
                  >
                    Browse all projects
                  </button>
                </div>
              </div>
        </div>
      )}
    </ModalShell>
  );
}
