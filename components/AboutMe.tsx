import Image from 'next/image';
import { ArrowUpRight, Bot, Braces, CloudCog, MapPin } from 'lucide-react';
import SkillsSection from '@/components/about/SkillsSection';
import ExperienceTimeline from '@/components/about/ExperienceTimeline';
import EducationSection from '@/components/about/EducationSection';
import ContactSection from '@/components/home/ContactSection';

const highlights = [
  { value: '10,000+', label: 'invoices processed monthly through DORA' },
  { value: '2,200+', label: 'stores supported by contact-center AI work' },
  { value: 'IEEE 2024', label: 'published healthcare-system research' },
];

const principles = [
  { icon: Bot, title: 'Model-native thinking', text: 'Design retrieval, tools, guardrails, and evaluations around the behavior of the model—not just the API call.' },
  { icon: Braces, title: 'End-to-end ownership', text: 'Connect product decisions to typed interfaces, backend services, data models, and a clear user experience.' },
  { icon: CloudCog, title: 'Production discipline', text: 'Treat deployment, observability, migrations, and failure paths as part of the feature from the start.' },
];

export default function AboutMe() {
  return (
    <>
      <section id="about" className="pb-20 pt-14 sm:pb-24">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow">About Allen</p>
              <h1 className="section-heading mt-5">I like the space between a promising model and a dependable product.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I’m a Senior Full Stack Developer / AI Engineer at Albertsons Philtech. My work
                spans conversational AI, document intelligence, full-stack platforms, and the
                cloud systems that keep them running.
              </p>
              <p className="mt-4 max-w-2xl leading-7 text-slate-400">
                I build agentic products with tool-calling, RAG, MCP, and evaluation loops, and I
                use agentic development workflows to ship thoughtfully. My background also includes
                freelance systems, published research, and hands-on infrastructure support—experience
                that keeps me close to both user needs and operational reality.
              </p>
              <div className="mt-7 flex flex-wrap gap-4 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-teal-300" aria-hidden="true" />Philippines · Remote / Hybrid / On-site</span>
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-teal-300" aria-hidden="true" />Open to opportunities</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-8 rounded-full bg-teal-300/[0.06] blur-3xl" aria-hidden="true" />
              <div className="surface-card relative overflow-hidden p-3">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-slate-900">
                  <Image
                    src="/images/profile-picture.jpg"
                    alt="Allen Diaz, Full-Stack and AI Engineer"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between px-3 py-4">
                  <div>
                    <p className="font-semibold text-white">Allen Diaz</p>
                    <p className="mt-1 text-sm text-slate-500">Full-Stack & AI Engineer</p>
                  </div>
                  <a href="mailto:allendiaz.developer@gmail.com" aria-label="Email Allen Diaz" className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-teal-200 hover:bg-white/5">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-16 grid gap-4 sm:grid-cols-3">
            {highlights.map((highlight) => (
              <div key={highlight.value} className="surface-card p-6">
                <dd className="font-mono text-2xl font-semibold text-teal-100">{highlight.value}</dd>
                <dt className="mt-2 text-sm leading-6 text-slate-400">{highlight.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Engineering principles</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">How I approach the work.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {principles.map((principle) => (
                <article key={principle.title} className="border-t border-white/15 pt-6">
                  <principle.icon className="h-6 w-6 text-teal-300" aria-hidden="true" />
                  <h3 className="mt-5 font-semibold text-white">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{principle.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="site-container space-y-24 pb-24">
        <SkillsSection />
        <ExperienceTimeline />
        <EducationSection />
      </div>
      <ContactSection />
    </>
  );
}
