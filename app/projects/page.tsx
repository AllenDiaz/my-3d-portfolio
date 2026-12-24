'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText, Github, LockKeyhole, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/home/ContactSection';
import { projectsData, type Project } from '@/data/projects';

const categories = ['all', 'ai', 'fullstack', 'web', 'data'] as const;
type Category = (typeof categories)[number];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projectsData
      .filter((project) => selectedCategory === 'all' || project.categories.includes(selectedCategory))
      .filter((project) => {
        if (!query) return true;
        return [project.title, project.summary, project.description, ...project.technologies]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(query));
      })
      .sort((a, b) => {
        const aRank = a.showcaseRank ?? 100;
        const bRank = b.showcaseRank ?? 100;
        if (aRank !== bRank) return aRank - bRank;
        return (b.completedDate ?? '').localeCompare(a.completedDate ?? '');
      });
  }, [searchQuery, selectedCategory]);

  return (
    <main className="min-h-screen bg-[#070b12]">
      <Navbar />
      <header className="border-b border-white/10 pb-10 pt-32">
        <div className="site-container">
          <p className="eyebrow">Project archive</p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="section-heading">Engineering, with the decisions visible.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                Production AI systems, full-stack products, research, and experiments. Filter by
                discipline or search the tools and problems involved.
              </p>
            </div>
            <p className="font-mono text-sm text-slate-500" aria-live="polite">
              {filteredProjects.length} of {projectsData.length} projects
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <label htmlFor="project-search" className="sr-only">Search projects and technologies</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                id="project-search"
                type="search"
                placeholder="Search projects, problems, or technologies…"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-11 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-teal-300/40 focus:outline-none"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-11 shrink-0 rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    selectedCategory === category
                      ? 'bg-teal-300 text-[#04120f]'
                      : 'border border-white/10 bg-white/[0.035] text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="site-container py-12 sm:py-16" aria-label="Projects">
        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="surface-card flex flex-col overflow-hidden"
              >
                <ProjectCard project={project} />
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="surface-card mx-auto max-w-xl p-10 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-600" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold text-white">No projects match those filters</h2>
            <p className="mt-2 text-sm text-slate-400">Try another technology or reset the category and search.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="button-secondary mt-6"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const publicCode = project.githubUrl && project.githubUrl !== 'RESTRICTED' ? project.githubUrl : null;
  const publicLive = project.liveUrl && project.liveUrl !== 'RESTRICTED' ? project.liveUrl : null;
  const primaryOutcome = project.caseStudy?.outcomes[0];

  return (
    <>
      <Link href={`/projects/${project.id}`} className="group relative block h-52 overflow-hidden border-b border-white/10">
        {project.thumbnailUrl && (
          <Image
            src={project.thumbnailUrl}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d141f]/80 via-transparent to-transparent" />
        {project.showcaseRank && (
          <span className="absolute left-4 top-4 rounded-full border border-teal-200/20 bg-[#07110f]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-100">
            Selected work
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link href={`/projects/${project.id}`} className="group flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold leading-7 tracking-tight text-white transition-colors group-hover:text-teal-100">
            {project.title}
          </h2>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-600 transition-colors group-hover:text-teal-300" aria-hidden="true" />
        </Link>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{project.summary ?? project.description}</p>

        {primaryOutcome && (
          <div className="mt-5 border-l-2 border-teal-300/35 pl-3">
            <p className="font-mono text-lg font-semibold text-teal-100">{primaryOutcome.value}</p>
            <p className="mt-1 text-xs text-slate-500">{primaryOutcome.label}</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => <span key={tech} className="chip">{tech}</span>)}
        </div>

        <div className="mt-auto pt-6">
          {project.caseStudy?.confidentiality ? (
            <p className="flex items-center gap-2 text-xs text-slate-500">
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              Internal enterprise project · case study available
            </p>
          ) : (
            <div className="flex flex-wrap gap-4 text-sm">
              {publicCode && (
                <a href={publicCode} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-slate-400 hover:text-white">
                  <Github className="h-4 w-4" aria-hidden="true" /> Code
                </a>
              )}
              {publicLive && (
                <a href={publicLive} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-slate-400 hover:text-white">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live
                </a>
              )}
              {project.publicationUrl && (
                <a href={project.publicationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-teal-200 hover:text-teal-100">
                  <FileText className="h-4 w-4" aria-hidden="true" /> Publication
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
