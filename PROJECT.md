# PROJECT.md — Lokesh Raj Portfolio & AI Engineering Hub

## 1. Project Overview & Mission
- **Target Persona**: Lokesh Raj — CTS (Cognizant) Intern pivoting into AI Engineering & Agentic AI.
- **Core Vision**: A high-end, cinematic, liquid glassmorphic portfolio featuring particle canvas backdrops, particle typography titles, interactive tech stack showcase, contact modal with clipboard feedback, and ultra-responsive layout.
- **Pair Programming Synergy**: Managed jointly by **Claude Code** and **Antigravity (Google DeepMind)**. All context, workflow standards, architectural decisions, and tasks are recorded here for multi-agent alignment.

---

## 2. Integrated AI Engineering Workflow
The project adopts a 4-pillar agentic workflow design:
1. **GSD (Get Sh*t Done)**: Decompose all features into atomic, verifiable tasks. Small commits, zero context bloat.
2. **Ralph Loop**: Autonomous build-test-fix iteration. Code must pass full typechecking (`pnpm run typecheck` / `npm run build`) with zero warnings/errors before declaring completion.
3. **CodeRabbit Principles**: Real-time review for type safety, semantic HTML, modern accessibility (a11y), clean code, and zero missing imports.
4. **gstack Standards**: Role-based specialized design and architectural quality standards (CEO vision, EM/Architecture robustness, Designer UX polish, QA error boundaries, Release readiness).

---

## 3. Tech Stack & Architecture
- **Framework**: Vite + React 18 + TypeScript (or Next.js workspace structure)
- **Styling**: Liquid Glass CSS, Custom CSS Variables, Glassmorphism, Tailwind CSS / Vanilla CSS blend
- **Typography**: Instrument Serif (Headings) + Barlow / Inter (Body & UI text)
- **Visual FX**: HTML5 Canvas Particle Field (`ParticleCanvas`), Interactive Title FX (`TitleParticleCanvas`)
- **Icons**: Lucide React + Fallback Inline SVGs (GithubIcon, LinkedinIcon)
- **Build Tooling**: Vite, esbuild, pnpm workspaces

---

## 4. Current Status & Key Components
- [x] **Hero Section**: Particle Canvas backdrop, glowing status badge ("CTS Intern pivoting to AI Engineering"), Particle Title, primary CTA.
- [x] **About Section**: Professional journey, background, current AI focus, and values.
- [x] **Skills Section**: Categorized tech stacks (Core Stack: Python, FastAPI, PostgreSQL, Docker, AWS; AI/ML Focus: LLMs, LangChain, Vector DBs, Agents, RAG).
- [x] **Projects Section**: Interactive showcase cards with glassmorphic hover effects, tags, and github/demo links.
- [x] **Contact Section**: Glassmorphic form, copy email pill (`Copied! 📋`), and social media links.
- [x] **Footer**: Back-to-top smooth scrolling and copyright footer.
- [x] **Build Verification**: `npm run build` / `pnpm run build` passing cleanly with zero errors.
- [x] **Dev Server**: Running locally at `http://localhost:3000` (or `port 5000`).

---

## 5. Agent Pair-Programming Instructions
- When adding new components, verify all imports (especially Lucide icons).
- Maintain glassmorphic aesthetic (`backdrop-filter: blur()`, subtle border glows, dynamic HSL gradients).
- Run `pnpm run typecheck` or `npm run build` after major edits to guarantee Ralph Loop compliance.
- Keep `PROJECT.md` and `replit.md` updated with any architectural changes.
