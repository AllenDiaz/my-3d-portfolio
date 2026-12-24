import Link from 'next/link';
import { ArrowUpRight, Bot, Braces, CloudCog, Database, PanelsTopLeft } from 'lucide-react';

const capabilities = [
  {
    title: 'Agentic AI & LLM systems',
    icon: Bot,
    description: 'Grounded, inspectable workflows with explicit tool contracts and evaluation paths.',
    skills: ['Claude / OpenAI SDKs', 'Vertex AI / Gemini', 'RAG & embeddings', 'MCP & tool-calling', 'Agent orchestration', 'LLM-as-judge & evals'],
    evidence: { label: 'PromptFit', href: '/projects/promptfit-prompt-tuner' },
  },
  {
    title: 'Full-stack product engineering',
    icon: Braces,
    description: 'Typed product surfaces and APIs designed together from workflow through delivery.',
    skills: ['React', 'Next.js', 'TypeScript', 'FastAPI', 'Node.js', 'REST & streaming APIs'],
    evidence: { label: 'Professionally You', href: '/projects/professionally-you-digital-twin' },
  },
  {
    title: 'Data & backend architecture',
    icon: Database,
    description: 'Practical data models, reliable services, and integrations with enterprise systems.',
    skills: ['PostgreSQL', 'MongoDB', 'SQLAlchemy', 'BigQuery', 'Microsoft Graph', 'System integration'],
    evidence: { label: 'DORA', href: '/projects/dora-invoice-processor' },
  },
  {
    title: 'Cloud & production delivery',
    icon: CloudCog,
    description: 'Repeatable deployment and operations treated as part of application design.',
    skills: ['Google Cloud', 'Docker', 'Kubernetes / GKE', 'CI/CD', 'Cloud Run', 'Linux'],
    evidence: { label: 'DORA architecture', href: '/projects/dora-invoice-processor' },
  },
  {
    title: 'Interface & 3D engineering',
    icon: PanelsTopLeft,
    description: 'Readable product interfaces and immersive experiences with measured rendering budgets.',
    skills: ['Three.js', 'React Three Fiber', 'GLSL', 'Tailwind CSS', 'Responsive design', 'Accessibility'],
    evidence: { label: '3D Portfolio', href: '/projects/3d-interactive-portfolio' },
  },
];

export default function SkillsSection() {
  return (
    <section aria-labelledby="capabilities-heading">
      <div className="max-w-2xl">
        <p className="eyebrow">Capabilities, with evidence</p>
        <h2 id="capabilities-heading" className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tools matter most in the systems they help ship.
        </h2>
        <p className="mt-4 leading-7 text-slate-400">
          These groups reflect how I apply the stack in real projects. Follow the evidence links
          for architecture, contribution, and outcomes.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {capabilities.map((capability) => (
          <article key={capability.title} className="surface-card p-6 sm:p-7">
            <capability.icon className="h-6 w-6 text-teal-300" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold text-white">{capability.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{capability.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${capability.title} technologies`}>
              {capability.skills.map((skill) => <li key={skill} className="chip">{skill}</li>)}
            </ul>
            <Link href={capability.evidence.href} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-teal-200 hover:text-teal-100">
              See it in {capability.evidence.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
