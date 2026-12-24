import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';

const links = [
  {
    label: 'Email',
    value: 'allendiaz.developer@gmail.com',
    href: 'mailto:allendiaz.developer@gmail.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://www.linkedin.com/in/allen-diaz-525071258/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'Explore public code',
    href: 'https://github.com/AllenDiaz',
    icon: Github,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24">
      <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2 className="section-heading mt-4">Building an AI product or modernizing a platform?</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
            I’m interested in AI engineering, full-stack product, and platform roles where I can
            own meaningful problems from architecture through delivery.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="mailto:allendiaz.developer@gmail.com" className="button-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
            <a href="/AllenDiaz_CV.pdf" download className="button-secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="surface-card group min-h-36 p-5 transition-colors hover:border-teal-300/30 hover:bg-white/[0.055]"
            >
              <div className="flex items-center justify-between">
                <link.icon className="h-5 w-5 text-teal-300" aria-hidden="true" />
                <ArrowUpRight className="h-4 w-4 text-slate-600 transition-colors group-hover:text-teal-300" aria-hidden="true" />
              </div>
              <p className="mt-6 font-semibold text-white">{link.label}</p>
              <p className="mt-1 break-words text-xs leading-5 text-slate-500">{link.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
