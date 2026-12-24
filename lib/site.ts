/**
 * Centralized site configuration used by metadata, sitemap, and robots.
 *
 * Set NEXT_PUBLIC_SITE_URL in your environment (e.g. Vercel project settings)
 * to your production origin so canonical URLs, Open Graph, sitemap, and robots
 * all point at the right host. The fallback is only used in local dev.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

export const SITE = {
  name: 'Allen Diaz — Portfolio',
  shortName: 'Allen Diaz',
  title: 'Allen Diaz — Full-Stack & AI Engineer',
  description:
    'AI and full-stack engineering portfolio of Allen Diaz. Explore production LLM, RAG, MCP, and web application case studies, plus an optional interactive 3D office.',
  /** Default social share image (must exist under /public). */
  ogImage: '/images/profile-picture.jpg',
  author: 'Allen Diaz',
  keywords: [
    'Allen Diaz',
    'full-stack developer',
    'AI engineer',
    'agentic AI',
    'LLM',
    'RAG',
    'MCP',
    'agent orchestration',
    'software engineer',
    'web developer',
    '3D portfolio',
    'Next.js',
    'React',
    'Three.js',
    'TypeScript',
    'AI',
    'cloud',
  ],
} as const;
