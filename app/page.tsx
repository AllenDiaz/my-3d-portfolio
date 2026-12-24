import Link from 'next/link';
import { ArrowRight, Bot, Braces, CloudCog } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ContactSection from '@/components/home/ContactSection';
import HomeOfficePreview from '@/components/3d/HomeOfficePreview';

const proof = [
  { value: '10,000+', label: 'invoices / month', project: 'DORA', href: '/projects/dora-invoice-processor' },
  { value: '95%+', label: 'extraction accuracy', project: 'DORA', href: '/projects/dora-invoice-processor' },
  { value: '2,200+', label: 'stores supported', project: 'CCAI Voicebot', href: '/projects/albertsons-ccai-voicebot' },
  { value: 'IEEE 2024', label: 'published research', project: 'PhiRecord', href: '/projects/phirecord-healthcare-system' },
];

const capabilities = [
  { icon: Bot, title: 'Agentic AI', text: 'Tool-calling, RAG, multi-agent workflows, guardrails, and evaluation loops.' },
  { icon: Braces, title: 'Product engineering', text: 'React, Next.js, FastAPI, typed APIs, data models, and thoughtful interfaces.' },
  { icon: CloudCog, title: 'Production delivery', text: 'GCP, Docker, Kubernetes, CI/CD, observability, and zero-downtime migrations.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b12]">
      <Navbar />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <HomeOfficePreview />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#070b12] via-[#070b12]/95 to-[#070b12]/25 lg:via-[#070b12]/80" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#070b12] via-transparent to-[#070b12]/35" />
        <Hero />
      </section>

      <section aria-label="Selected project outcomes" className="border-b border-white/10 bg-[#090e17]">
        <div className="site-container grid grid-cols-2 lg:grid-cols-4">
          {proof.map((item) => (
            <Link
              key={`${item.value}-${item.label}`}
              href={item.href}
              className="group border-b border-r border-white/10 px-3 py-7 last:border-r-0 sm:px-6 lg:border-b-0"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-teal-200 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-400">{item.label}</p>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-wider text-slate-600">{item.project}</span>
            </Link>
          ))}
        </div>
      </section>

      <FeaturedProjects />

      <section className="border-t border-white/10 py-20 sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">How I work</p>
            <h2 className="section-heading mt-4">From model behavior to production product.</h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-400">
              I work across the boundaries where AI products often succeed or fail: retrieval
              quality, workflow design, interface clarity, backend reliability, and deployment.
            </p>
            <Link href="/about" className="button-ghost mt-6 text-teal-200">
              More about my experience
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {capabilities.map((capability, index) => (
              <article key={capability.title} className="surface-card p-6">
                <div className="flex items-center justify-between">
                  <capability.icon className="h-6 w-6 text-teal-300" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-white">{capability.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{capability.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
