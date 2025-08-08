## Frontend Overview, Action Plan, and 3D Failure Report

### Tech stack
- Build: Vite (React + TypeScript)
- UI: React 18, Tailwind CSS, Framer Motion
- Routing: react-router-dom v7
- Icons: lucide-react
- 3D (currently disabled): @react-three/fiber, @react-three/drei, three

### Scripts
- npm run dev — start Vite dev server
- npm run build — production build
- npm run preview — preview build

### Project structure (key only)
- src/components/
  - Header.tsx, Footer.tsx
  - Hero.tsx, EnhancedHero.tsx
  - About.tsx, Skills.tsx, Projects.tsx, Experience.tsx, Contact.tsx
  - Simple3DBackground.tsx (gradient + soft shapes; no WebGL)
  - ThreeToggle.tsx (global 3D toggle context; default OFF)
  - Safe3D.tsx (error boundary kept for future 3D)
- src/pages/
  - Home.tsx (composes all sections)
  - AboutPage.tsx, ProjectsPage.tsx, ContactPage.tsx
- src/three/ (experiments; not mounted)
  - StarfieldBackground.tsx, ProjectsCarousel3D.tsx
- src/hooks/
  - useReducedMotion.ts
- App.tsx, main.tsx, index.css

### Routing and layout
- App.tsx wraps routes with Header and Footer.
- Routes: / (Home), /about, /projects, /contact.
- Home composes: Hero → About → Skills → Projects → Experience → Contact.

### Styling and theming
- Tailwind utility classes. Backgrounds are layered gradients + subtle animated circles.
- Background positioned with fixed and negative z; content uses relative z.

### Animations
- Framer Motion for gentle fades/slides and button hovers.
- Honors prefers-reduced-motion in places; keep animations subtle.

### State/context
- ThreeToggle.tsx persists a boolean for 3D features (default OFF). Currently unused because all WebGL mounts were removed for stability.

### Current performance posture
- No WebGL mounted; route content renders instantly.
- External images; consider local optimization or CDN later.

---

## Action plan (frontend)

### Phase 0 — Stabilize (done)
- Remove all WebGL mounts to resolve white-screen crashes.
- Keep toggle/context and Safe3D for future use.

### Phase 1 — UX polish (1–2 days)
- Hero: verify typography from 320px to 1440px; ensure contrast AA on gradients.
- Navigation: active state indicator + keyboard focus states; smoother mobile menu.
- Sections: responsive spacing; normalize card heights in Projects grid to avoid shifts.

### Phase 2 — Content & credibility (0.5–1 day)
- Projects: replace placeholder images/links with real repos/live demos; refine categories (Data Science, ML, Web, etc.).
- Experience: keep concise, add links where helpful.
- Contact: confirm tel:/mailto: links, add a small CTA panel (copy phone/email).

### Phase 3 — Performance (0.5 day)
- Lighthouse goals: LCP ≤ 2.5s, CLS < 0.1, good TBT.
- Optimize images (dimensions, encoding) or host locally in /public with proper sizing.
- Preload critical font weights if needed.

### Phase 4 — Accessibility (0.5 day)
- Add landmarks (main, nav, footer) and a skip link.
- Ensure full keyboard navigation and visible focus outlines.
- aria-label for icon-only buttons; avoid color-only distinctions.

### Phase 5 — Safe 3D (opt-in, behind toggle) (1–2 days, separate branch)
1) Diagnostics first
   - Add logging around any WebGL mount; verify versions and React 18 compatibility.
   - Mount only on an isolated /labs route initially.
2) Minimal scene only
   - /labs/starfield with a tiny points cloud, no postprocessing; guard with WebGL feature detection and prefers-reduced-motion.
3) Progressive enhancement
   - Lazy load via React.lazy with visible Suspense fallback.
   - Wrap in Safe3D boundary; on error, unmount and store a flag to keep it off.
4) Performance + UX
   - Use AdaptiveDpr; avoid heavy materials; keep triangle count very low.
   - Keep a visible toggle and persist user choice.

---

## 3D failure report (postmortem)

### Symptoms
- Enabling 3D turned the page white/blank (especially on Home). In some attempts, other routes loaded but Home did not.

### Likely causes encountered
- bufferAttribute configured via args instead of explicit array/count/itemSize in one iteration, producing invalid buffers in some environments.
- next/dynamic imported in a Vite project; replaced with React.lazy later.
- Mounted WebGL in multiple places (hero + projects). If initialization failed during render, the error blanked the view.
- No early feature detection or robust error boundary on first attempts.

### Mitigations applied
- Removed all WebGL mounts; kept CSS/DOM backgrounds only.
- Left Safe3D boundary and ThreeToggle in the codebase; default 3D OFF.

### Recommendations
- Re-introduce only on /labs route first; guard with WebGL availability check.
- Wrap every Canvas with Safe3D and a clear Suspense fallback.
- Keep geometry and effects tiny; scale up gradually after stability.

### Acceptance criteria for 3D
- With 3D ON: no route white-screens.
- On error: fallback renders immediately and logs a non-blocking warning.
- FPS targets: desktop ≥ 50, mobile ≥ 35; memory stays within budget.

---

## Backlog
- Real project thumbnails
- Copy-to-clipboard in Contact
- SEO meta + social preview image
- Optional dark/light theme

## How to use
- Treat phases as a checklist and open tasks per bullet.
- For 3D, experiment in /labs first; only merge to Home/Projects after stability is proven.
