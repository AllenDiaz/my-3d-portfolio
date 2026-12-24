'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, LockKeyhole } from 'lucide-react';
import { getShowcaseProjects, type Project } from '@/data/projects';

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
};

export default function FeaturedProjects() {
  const reduceMotion = useReducedMotion();
  const [spotlight, ...secondary] = getShowcaseProjects();

  if (!spotlight) return null;

  return (
    <section id="featured-work" className="scroll-mt-20 border-t border-white/10 bg-[#090e17] py-20 sm:py-24">
      <div className="site-container">
        <motion.div
          {...reveal}
          initial={reduceMotion ? false : reveal.initial}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="eyebrow">Selected work · 2024—2026</p>
            <h2 className="section-heading mt-4">Systems built for real constraints.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Production AI, enterprise scale, and inspectable engineering decisions—presented
              through the problem, my contribution, and the result.
            </p>
          </div>
          <Link href="/projects" className="button-ghost shrink-0 self-start text-teal-200 sm:self-auto">
            View all projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        <motion.div
          {...reveal}
          initial={reduceMotion ? false : reveal.initial}
          transition={{ duration: 0.55 }}
        >
          <SpotlightCard project={spotlight} />
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {secondary.slice(0, 2).map((project, index) => (
            <motion.div
              key={project.id}
              {...reveal}
              initial={reduceMotion ? false : reveal.initial}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ProjectCard project={project} index={index + 2} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outcomes({ project, limit = 3 }: { project: Project; limit?: number }) {
  const outcomes = project.caseStudy?.outcomes.slice(0, limit) ?? [];
  if (outcomes.length === 0) return null;

  return (
    <dl className="grid grid-cols-3 gap-3">
      {outcomes.map((outcome) => (
        <div key={`${outcome.value}-${outcome.label}`} className="border-l border-teal-300/25 pl-3">
          <dt className="order-2 mt-1 text-xs leading-4 text-slate-500">{outcome.label}</dt>
          <dd className="font-mono text-lg font-semibold text-teal-100">{outcome.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ConfidentialLabel({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
      <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
      Enterprise case study · internal system
    </span>
  );
}

function SpotlightCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group surface-card grid overflow-hidden transition-colors hover:border-teal-300/30 lg:grid-cols-[1.02fr_0.98fr]"
    >
      <div className="relative min-h-72 overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d141f]/70 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-9">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="eyebrow">01 · Flagship case study</span>
          <ArrowUpRight className="h-5 w-5 text-slate-600 transition-colors group-hover:text-teal-300" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{project.title}</h3>
        <p className="mt-4 leading-7 text-slate-400">{project.summary ?? project.description}</p>
        <div className="mt-7">
          <Outcomes project={project} />
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => <span key={tech} className="chip">{tech}</span>)}
        </div>
        <div className="mt-7">
          <ConfidentialLabel text={project.caseStudy?.confidentiality} />
        </div>
      </div>
    </Link>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group surface-card flex h-full flex-col overflow-hidden transition-colors hover:border-teal-300/30"
    >
      <div className="relative h-56 overflow-hidden border-b border-white/10">
        {project.thumbnailUrl && (
          <Image
            src={project.thumbnailUrl}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d141f]/75 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="eyebrow">0{index} · Case study</span>
          <ArrowUpRight className="h-5 w-5 text-slate-600 transition-colors group-hover:text-teal-300" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-white">{project.title}</h3>
        <p className="mt-3 mb-6 text-sm leading-6 text-slate-400">{project.summary ?? project.description}</p>
        <div className="mt-auto space-y-6">
          <Outcomes project={project} limit={2} />
          <ConfidentialLabel text={project.caseStudy?.confidentiality} />
        </div>
      </div>
    </Link>
  );
}
