'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Box, Download, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/AllenDiaz', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/allen-diaz-525071258/', icon: Linkedin },
  { label: 'Email', href: 'mailto:allendiaz.developer@gmail.com', icon: Mail },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay },
  });

  return (
    <div className="site-container relative z-20 grid items-center gap-10 pb-24 pt-32 lg:min-h-[100svh] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:pb-20 lg:pt-24">
      <div className="max-w-2xl">
        <motion.div {...reveal(0.05)} className="mb-6 flex flex-wrap items-center gap-3">
          <span className="eyebrow">Allen Diaz · Philippines / Remote</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/5 px-3 py-1.5 text-xs text-teal-100">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden="true" />
            Open to opportunities
          </span>
        </motion.div>

        <motion.h1 {...reveal(0.12)} className="display-heading">
          AI systems.
          <span className="mt-2 block text-teal-200">Full-stack execution.</span>
        </motion.h1>

        <motion.p {...reveal(0.2)} className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
          I build production agentic AI and the applications around it—from LLM tool-calling,
          RAG, and evaluation loops to the APIs, interfaces, and cloud infrastructure that ship them.
        </motion.p>

        <motion.p {...reveal(0.25)} className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
          Senior Full Stack Developer / AI Engineer at Albertsons Philtech, with work supporting
          high-volume document processing and conversational AI across 2,200+ stores.
        </motion.p>

        <motion.div {...reveal(0.32)} className="mt-9 flex flex-wrap gap-3">
          <a href="#featured-work" className="button-primary">
            View case studies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/3d-office" className="button-secondary">
            <Box className="h-4 w-4" aria-hidden="true" />
            Enter 3D Office
          </Link>
          <a href="/AllenDiaz_CV.pdf" download className="button-ghost">
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
        </motion.div>

        <motion.div {...reveal(0.38)} className="mt-8 flex items-center gap-2">
          <span className="mr-2 font-mono text-xs uppercase tracking-wider text-slate-500">Connect</span>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-transparent text-slate-400 transition-colors hover:border-white/10 hover:bg-white/5 hover:text-white"
            >
              <link.icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      </div>

      <div className="hidden min-h-[34rem] lg:block" aria-hidden="true" />
    </div>
  );
}
