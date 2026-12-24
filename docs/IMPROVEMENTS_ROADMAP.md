# Improvements Roadmap

A living record of portfolio hardening and redesign work. The recruiter-first journey, cinematic homepage preview, office interaction pass, and accessibility/resilience updates are implemented.

## Phase 1 — Recruiter journey and content architecture ✅

- Reworked the homepage around AI and full-stack positioning, selected outcomes, experience, skills, and direct contact actions.
- Added structured case studies with problems, contributions, architecture, outcomes, and confidentiality context.
- Established showcase ordering for DORA, Albertsons CCAI, and PromptFit.
- Rebuilt the project index with concise cards, accessible search and filtering, shared navigation, and real public links.
- Added statically generated project detail routes and reusable project-gallery UI.
- Introduced a shared dark indigo, teal, and amber design system across the homepage, about, and project routes.

## Phase 2 — Cinematic homepage preview ✅

- Added a poster-first office preview using `public/images/office-preview.webp`.
- Enabled live preview only after viewport, reduced-motion, WebGL, and device-tier checks.
- Added separate preview and interactive scene modes; preview excludes controls, modals, tour, sound, and debug overlays.
- Added a lighter preview post-processing stack and two-robot composition.
- Paused the preview when offscreen or when the document is hidden.
- Synchronized runtime quality-tier changes back to canvas DPR and renderer settings.

## Phase 3 — Office focus and interaction ✅

- Tightened the enclosed floor, added baseboards and a rug, and simplified the plant silhouette.
- Removed the front binary wall and gated the remaining walls and hologram by quality tier.
- Shortened the cinematic intro and removed cumulative per-frame camera breathing.
- Reduced the guided tour to featured work, skills/experience, and about/contact.
- Replaced the always-open object guide with a first-entry chooser and on-demand office directory.
- Made content open immediately while camera focus flights run behind the UI.
- Made ambient sound muted by default and prevented audio initialization while muted.

## Phase 4 — Accessibility, performance, and resilience ✅

- Upgraded `ModalShell` with initial focus, Tab/Shift+Tab trapping, Escape handling, focus restoration, body scroll locking, reduced-motion transitions, and explicit dialog labels.
- Migrated `ProjectPanel` to the shared modal behavior.
- Reduced robot counts to five on high, three on medium, and two on low; low-tier robots remain static.
- Reduced low-tier atmospheric particles to 24.
- Removed the monitor material `any` cast and added static/live canvas texture disposal.
- Added a WebGL fallback with office-directory and case-study actions.
- Updated generated Open Graph content, project self-description, README, and design documentation.

## Verification status

- Touched-file ESLint and `npm run build` are required for each implementation checkpoint.
- All nine project detail routes are statically generated.
- Browser visual quality, frame rate, Lighthouse scores, and device-specific behavior require explicit browser validation before making claims about them.

## Remaining validation and future work

| Item | Purpose | Notes |
| --- | --- | --- |
| Browser walkthrough | Verify homepage CTAs, all project routes, office chooser/directory, dialogs, and camera flows | Include keyboard-only and reduced-motion passes |
| Visual and performance pass | Tune framing, lighting, and quality presets on real devices | Measure high/medium/low tiers; do not infer FPS from a production build |
| Fresh preview capture | Align the poster with the latest office composition | Replace the WebP without changing its lightweight loading contract |
| Automated tests and CI | Protect routing, content filtering, store flows, and keyboard interactions | Add only when the project adopts a test toolchain |
| Dependency cleanup | Remove unused legacy packages | Audit imports and lockfile before pruning |
| Contact delivery | Optional server-side or hosted form delivery | Current contact actions use direct email and public profile links |

## Known baseline tooling debt

Repository-wide lint still includes legacy files outside the redesign scope. Keep changed files clean and address unrelated lint failures separately rather than mixing them into feature work.
