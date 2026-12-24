import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Calendar, ExternalLink, FileText, FolderOpen, Github, LockKeyhole, User } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/home/ContactSection';
import ProjectGallery from '@/components/projects/ProjectGallery';
import { getProjectById, projectsData } from '@/data/projects';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.id }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) notFound();

  const images = project.images ?? (project.thumbnailUrl ? [project.thumbnailUrl] : []);
  const publicCode = project.githubUrl && project.githubUrl !== 'RESTRICTED' ? project.githubUrl : null;
  const publicLive = project.liveUrl && project.liveUrl !== 'RESTRICTED' ? project.liveUrl : null;

  return (
    <main className="min-h-screen bg-[#070b12]">
      <Navbar />

      <article>
        <header className="border-b border-white/10 pb-12 pt-28 sm:pt-32">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-sm text-slate-500">
              <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span className="truncate text-slate-400">{project.title}</span>
            </nav>

            <p className="eyebrow">{project.showcaseRank ? `Selected case study · 0${project.showcaseRank}` : 'Project case study'}</p>
            <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{project.summary ?? project.description}</p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              {project.role && <span className="inline-flex items-center gap-2"><User className="h-4 w-4 text-teal-300" aria-hidden="true" />{project.role}</span>}
              {project.completedDate && <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-teal-300" aria-hidden="true" />{project.completedDate}</span>}
              <span className="inline-flex items-center gap-2 capitalize"><FolderOpen className="h-4 w-4 text-teal-300" aria-hidden="true" />{project.categories.join(' · ')}</span>
            </div>

            {(publicCode || publicLive || project.publicationUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {publicLive && (
                  <a href={publicLive} target="_blank" rel="noopener noreferrer" className="button-primary">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" /> View live project
                  </a>
                )}
                {publicCode && (
                  <a href={publicCode} target="_blank" rel="noopener noreferrer" className="button-secondary">
                    <Github className="h-4 w-4" aria-hidden="true" /> View source
                  </a>
                )}
                {project.publicationUrl && (
                  <a href={project.publicationUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">
                    <FileText className="h-4 w-4" aria-hidden="true" /> IEEE publication
                  </a>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="site-container py-12 sm:py-16">
          {project.caseStudy && (
            <dl className="mb-10 grid gap-3 sm:grid-cols-3">
              {project.caseStudy.outcomes.map((outcome) => (
                <div key={`${outcome.value}-${outcome.label}`} className="surface-card p-6">
                  <dd className="font-mono text-3xl font-semibold tracking-tight text-teal-100">{outcome.value}</dd>
                  <dt className="mt-2 text-sm text-slate-400">{outcome.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] xl:gap-14">
            <div className="min-w-0 space-y-10">
              <ProjectGallery key={project.id} title={project.title} images={images} />

              {project.caseStudy ? (
                <>
                  <CaseStudySection title="The problem">
                    <p className="leading-8 text-slate-300">{project.caseStudy.problem}</p>
                  </CaseStudySection>
                  <CaseStudySection title="My contribution">
                    <BulletList items={project.caseStudy.contribution} />
                  </CaseStudySection>
                  <CaseStudySection title="Architecture and key decisions">
                    <BulletList items={project.caseStudy.architecture} />
                  </CaseStudySection>
                  {project.caseStudy.confidentiality && (
                    <aside className="rounded-2xl border border-amber-200/15 bg-amber-100/[0.035] p-6">
                      <LockKeyhole className="h-5 w-5 text-amber-200" aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-semibold text-white">About the confidential work</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{project.caseStudy.confidentiality}</p>
                    </aside>
                  )}
                </>
              ) : (
                project.longDescription && (
                  <CaseStudySection title="About this project">
                    <LongDescription text={project.longDescription} />
                  </CaseStudySection>
                )
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <section className="surface-card p-6">
                <h2 className="text-lg font-semibold text-white">Core technologies</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => <span key={tech} className="chip">{tech}</span>)}
                </div>
              </section>
              <section className="surface-card p-6">
                <h2 className="text-lg font-semibold text-white">Project details</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-slate-500">Role</dt>
                    <dd className="mt-1 leading-6 text-slate-300">{project.role ?? 'Full-stack development'}</dd>
                  </div>
                  {project.teamSize && (
                    <div>
                      <dt className="text-slate-500">Team size</dt>
                      <dd className="mt-1 text-slate-300">{project.teamSize} {project.teamSize === 1 ? 'person' : 'people'}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-slate-500">Completed</dt>
                    <dd className="mt-1 text-slate-300">{project.completedDate ?? 'Ongoing'}</dd>
                  </div>
                </dl>
              </section>
              <Link href="/projects" className="button-ghost w-full text-teal-200">
                Browse more projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </article>

      <ContactSection />
      <Footer />
    </main>
  );
}

function CaseStudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/10 pt-8">
      <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-7 text-slate-300">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InlineBold({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>
      : <span key={index}>{part}</span>
  );
}

function LongDescription({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = (key: string) => {
    if (bullets.length === 0) return;
    blocks.push(<BulletList key={key} items={[...bullets]} />);
    bullets = [];
  };

  text.split('\n').forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) return;
    if (line.startsWith('•')) {
      bullets.push(line.slice(1).trim());
      return;
    }

    flushBullets(`list-${index}`);
    const heading = line.match(/^\*\*(.+?):?\*\*$/);
    if (heading) {
      blocks.push(<h3 key={`heading-${index}`} className="pt-3 text-lg font-semibold text-white">{heading[1].replace(/:$/, '')}</h3>);
    } else {
      blocks.push(<p key={`paragraph-${index}`} className="leading-7 text-slate-300"><InlineBold text={line} /></p>);
    }
  });
  flushBullets('list-final');

  return <div className="space-y-5">{blocks}</div>;
}
