# Backend Mastery — Agent Guide

## Project Identity

**What this is:** A frontend-only educational SPA (React + Vite + TypeScript) for learning backend development. Serves MDX lesson content, tracks progress via localStorage, and displays course/project data from hardcoded TypeScript files.

**What this is NOT:** Not Next.js, not fullstack, no backend server, no database. The README is stale (copy-pasted from create-next-app). Trust the config files, not the README.

---

## Stack & Commands

| Task | Command |
|---|---|
| Dev server | `npm run dev` → localhost:3000 |
| Build | `npm run build` (runs `tsc -b && vite build`) |
| Preview build | `npm run preview` |
| Lint | `npm run lint` |
| Tests | **None configured** — no test framework, no test files |

**Build output:** `dist/` directory (not `.next/` or `build/`).

---

## Architecture

```
src/
├── main.tsx              # Entry point — wraps App in BrowserRouter + TooltipProvider + Toaster
├── App.tsx               # Route definitions (react-router-dom, NOT Next.js App Router)
├── index.css             # Tailwind v4 @theme inline — dark mode default, custom design tokens
├── pages/                # Page components (LandingPage, CoursePage, DashboardPage, etc.)
├── components/
│   ├── layout/           # SidebarNav, Header, CourseLayout, TableOfContents
│   ├── common/           # CodeBlock, Callout, SearchModal, QuizComponent, Breadcrumbs, etc.
│   └── ui/               # shadcn/ui primitives (button, card, dialog, etc.) — base-nova style
├── data/
│   └── course.ts         # ALL course data: 9 phases, 35 lessons, 7 projects, 6 resources
├── lib/
│   ├── utils.ts          # cn() helper (clsx + tailwind-merge)
│   └── mdx.ts            # MDX content loader (reads src/content/ via fs/promises)
├── store/
│   ├── progress.ts       # Zustand + persist → localStorage key: "backend-mastery-progress"
│   └── bookmarks.ts      # Zustand + persist → localStorage for bookmarks
├── types/
│   └── index.ts          # TypeScript interfaces for all data shapes
└── content/              # MDX lesson files — CURRENTLY EMPTY, content referenced but not present
```

**Routing:** Client-side via `react-router-dom`. Routes defined in `src/App.tsx`:
- `/` → LandingPage
- `/course` → CoursePage
- `/dashboard` → DashboardPage
- `/progress` → ProgressPage
- `/projects` → ProjectsPage
- `/projects/:slug` → ProjectDetailPage
- `/lesson/:slug` → LessonPage
- `/resources` → ResourcesPage

**Path alias:** `@/` → `./src/` (configured in tsconfig.json + vite.config.ts)

---

## Key Conventions

- **Dark mode is default.** No toggle. Colors defined as CSS custom properties in `src/index.css`.
- **Fonts:** Inter (400/500/600/700) + JetBrains Mono (400/500/600/700) via `@fontsource`.
- **shadcn/ui** uses `base-nova` style, no RSC (`"rsc": false`). Components in `src/components/ui/`.
- **MDX content** is loaded at runtime via `gray-matter` + `remark` + `shiki` for syntax highlighting.
- **Progress/bookmarks persist in localStorage.** No backend, no auth.
- **All course/project data is hardcoded** in `src/data/course.ts`. Adding lessons = editing this file + adding MDX to `src/content/`.
- **ESLint** uses flat config (`eslint.config.mjs`) with TypeScript + React + React Hooks plugins.

---

## Known Gaps & Gotchas

- **`src/content/` is empty.** Lessons reference MDX files that don't exist yet. LessonPage will render but with no content.
- **No test framework.** No Vitest, Jest, or Playwright configured. Any testing setup needs to be added from scratch.
- **README is stale.** Claims Next.js/App Router. Ignore it — this is Vite + React Router.
- **`.gitignore` has Next.js entries** (`.next/`, `next-env.d.ts`) from the original scaffold. Harmless but stale.
- **`mdx.ts` uses `fs/promises`** which works in Vite's dev server but may have issues with SSR or bundled production. Currently only runs client-side.

---

## .agent/ Directory

This repo includes the **Antigravity Kit** — a modular AI agent system with 20 specialist agents, 36 skills, and 11 workflows in `.agent/`. See `.agent/ARCHITECTURE.md` for the full index.

- **Validation scripts:** `.agent/scripts/checklist.py` and `.agent/scripts/verify_all.py`
- **Agent definitions:** `.agent/agents/*.md`
- **Skill definitions:** `.agent/skills/*/SKILL.md`
- **Global rules:** `.agent/rules/GEMINI.md`

---

## CLAUDE.md Workflows

Three workflows are defined in `CLAUDE.md`:
1. Frontend-only project setup
2. Next.js → Vite migration (already completed)
3. Database-driven fullstack migration (adds PostgreSQL + Prisma — **not yet implemented**)

The workflows reference `.claude/workflows/*.md` files — check those if starting a migration.
