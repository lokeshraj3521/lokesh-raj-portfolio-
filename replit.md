# Lokesh Raj — AI Engineer Portfolio & Showcase

High-end, cinematic, liquid glassmorphic portfolio for Lokesh Raj (CTS Intern pivoting into AI Engineering & Agentic AI).

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `cd artifacts/lokesh-raj-portfolio && npm run dev` — run Vite frontend dev server (port 3000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js, TypeScript 5.9
- Frontend: Vite, React 18, Tailwind CSS, HTML5 Canvas FX, Lucide Icons
- Typography: Instrument Serif + Barlow
- API: Express 5 / Node.js
- Workflow: GSD + Ralph Loop + CodeRabbit + gstack principles

## Where things live

- `artifacts/lokesh-raj-portfolio/src/App.tsx` — Main portfolio app (Hero, About, Skills, Projects, Contact, Footer)
- `artifacts/lokesh-raj-portfolio/src/index.css` — Liquid Glass CSS design system & typography
- `PROJECT.md` — Dual agent alignment doc (Claude Code + Antigravity)

## Architecture decisions

- Liquid Glass aesthetic with HSL dynamic colors & glassmorphic backdrop filters.
- HTML5 Canvas particle effects for ambient background & interactive title rendering.
- Robust inline SVG fallbacks for missing brand icons to avoid runtime build breaks.

## User preferences

- Pair programming synergy between Claude Code & Antigravity (Google DeepMind).
- Zero build warnings/errors policy (Ralph Loop enforcement).
