'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Code2, Download, FolderOpen, Mail, Menu, User, X } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/', icon: Code2 },
  { name: 'Projects', href: '/projects', icon: FolderOpen },
  { name: 'About', href: '/about', icon: User },
  { name: '3D Office', href: '/3d-office', icon: FolderOpen },
  { name: 'Contact', href: '/about#contact', icon: Mail },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href.includes('#')) return false;
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        isScrolled || isMobileMenuOpen
          ? 'border-white/10 bg-[#070b12]/95 backdrop-blur-xl'
          : 'border-transparent bg-[#070b12]/55 backdrop-blur-md'
      }`}
    >
      <div className="site-container">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Allen Diaz, home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-300/25 bg-teal-300/10 font-mono text-sm font-bold text-teal-200">
              AD
            </span>
            <span className="hidden text-base font-semibold tracking-tight text-white sm:block">Allen Diaz</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors ${
                  isActive(item.href)
                    ? 'bg-teal-300/10 text-teal-200'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <a href="/AllenDiaz_CV.pdf" download className="button-secondary min-h-10 px-4 py-2 text-sm">
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-300 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/10 lg:hidden"
            >
              <div className="flex flex-col gap-1 py-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                      isActive(item.href)
                        ? 'bg-teal-300/10 text-teal-200'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                    {item.name}
                  </Link>
                ))}
                <a href="/AllenDiaz_CV.pdf" download className="button-secondary mx-4 mt-3">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
