import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const exploreLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: '3D Office', href: '/3d-office' },
];

const connectLinks = [
  { name: 'GitHub', href: 'https://github.com/AllenDiaz', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/allen-diaz-525071258/', icon: Linkedin },
  { name: 'Email', href: 'mailto:allendiaz.developer@gmail.com', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05080d]">
      <div className="site-container py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.7fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal-300/25 bg-teal-300/10 font-mono text-xs font-bold text-teal-200">AD</span>
              <span className="font-semibold text-white">Allen Diaz</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Full-Stack & AI Engineer building production agentic systems, dependable platforms,
              and thoughtful digital experiences.
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">Explore</h2>
            <ul className="mt-4 space-y-1">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center text-sm text-slate-500 hover:text-white">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">Connect</h2>
            <ul className="mt-4 space-y-1">
              {connectLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group inline-flex min-h-9 items-center gap-2 text-sm text-slate-500 hover:text-white"
                  >
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Allen Diaz.</p>
          <p>Next.js · React Three Fiber · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
