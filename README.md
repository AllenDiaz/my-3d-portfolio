# Allen Diaz — AI & Full-Stack Portfolio

A recruiter-first engineering portfolio built with Next.js 16 and React 19. The main journey leads with production AI and full-stack case studies, measurable outcomes, technical skills, experience, and contact details. A cinematic office preview adds character to the homepage, while the full procedural 3D office remains available at `/3d-office`.

## Features

- **Outcome-led case studies** — structured problems, contributions, architecture, and outcomes for selected projects, backed by a searchable project index and statically generated detail routes.
- **Cinematic homepage preview** — a lightweight office poster renders first; capable desktop devices can progressively enable the live 3D preview.
- **Interactive 3D office** — a short three-stop tour, free orbit/zoom exploration, clickable objects, and an on-demand content directory.
- **Keyboard-friendly alternatives** — the office directory opens the same project, skills, experience, resume, certification, about, workflow, and contact content without requiring 3D interaction.
- **Accessible shared dialogs** — initial focus, focus trapping, Escape handling, focus restoration, scroll locking, labelled dialogs, and reduced-motion transitions.
- **Adaptive rendering** — device tiers control DPR, shadows, reflections, particles, post-processing, robot counts, character motion, and live monitor redraw rates.
- **Resilient loading** — client-only Three.js loading, homepage visibility pausing, error boundaries, and a non-WebGL office fallback.
- **SEO ready** — route metadata, generated Open Graph imagery, JSON-LD, `sitemap.xml`, and `robots.txt`.

## Tech stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript (strict)
- **3D:** Three.js · React Three Fiber · Drei · Postprocessing
- **State:** Zustand
- **Styling/animation:** Tailwind CSS v4 · Framer Motion · GSAP

All office geometry is procedural. The project does not load external `.glb` or `.gltf` models.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build and run TypeScript validation |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check without emitting files |

There is no automated test suite. Verify content routes, project links, dialog keyboard behavior, and both 3D modes in the browser after making changes.

### Environment

Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical URLs, Open Graph images, the sitemap, and robots point at the correct host. Local development falls back to `http://localhost:3000`.

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Recruiter-first homepage with featured outcomes and a cinematic office preview |
| `/projects` | Searchable and filterable project index |
| `/projects/[slug]` | Statically generated project details and structured case studies |
| `/about` | Experience, skills, education, and working style |
| `/3d-office` | Full interactive office, guided tour, directory, and content modals |

## Project structure

```text
app/
  page.tsx               Server-rendered homepage
  3d-office/             Interactive office and overlay flow
  about/  projects/      Conventional portfolio and case-study routes
components/
  3d/                    Procedural scene, cameras, preview, and quality controls
  home/                  Homepage sections
  office/                Entry chooser and accessible office directory
  projects/              Interactive project-gallery UI
  ui/                    ModalShell, ProjectPanel, and office overlays
data/projects.ts         Project content, outcomes, showcase order, and case studies
lib/
  deviceTier.ts          Device detection and quality presets
  materials.ts           Shared procedural materials
  site.ts                Site metadata configuration
store/useStore.ts        UI, camera, sound, quality, and project state
```

## 3D architecture

`Scene3D` owns the client-only canvas and quality settings. `MainScene` composes the office in either `preview` or `interactive` mode. The preview excludes orbit controls, modals, tour controls, sound, and debug overlays. The full office adds those interactions and mounts its DOM overlays in `app/3d-office/page.tsx`.

Clicking a 3D object opens its content immediately and requests a camera flight behind the interface. `ModalShell` provides shared dialog behavior. The office directory calls the same store actions as the physical objects.

`QUALITY_PRESETS` in `lib/deviceTier.ts` is the rendering budget. High, medium, and low tiers render five, three, and two robots respectively; low disables robot behavior, post-processing, reflections, contact shadows, character animation, and live monitor redraws. Force a tier during development with `?tier=low`, `?tier=medium`, or `?tier=high`.

The homepage preview starts with `public/images/office-preview.webp`, then checks viewport size, reduced-motion preference, WebGL support, and device tier before enabling live rendering. Its frame loop pauses offscreen and while the document is hidden.

## Documentation

- `CLAUDE.md` — architecture and working conventions
- `docs/IMPROVEMENTS_ROADMAP.md` — completed redesign phases and remaining validation work
- `docs/3D_OFFICE_OVERHAUL_DESIGN.md` — spatial and visual design decisions
- `docs/3D_VISUAL_POLISH_GUIDE.md` — visual tuning reference
- `docs/archive/` — historical notes; use current source code as the authority

## Deployment

The app is ready for zero-config Next.js deployment on Vercel. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment before promoting a release.
