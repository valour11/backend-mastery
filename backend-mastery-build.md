# Backend Development Mastery - Educational Platform Build

## Goal
Build a modern, fully responsive Next.js educational web application for learning backend development, featuring interactive lessons, code examples, progress tracking, and a premium developer-focused UI.

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first config)
- shadcn/ui components
- Framer Motion (animations)
- next-mdx-remote (MDX lesson content)
- shiki (syntax highlighting)
- Lucide React (icons)
- Zustand (client state for progress/bookmarks)

## Tasks

### Phase 1: Project Scaffolding
- [ ] Run `npx create-next-app@latest` with TypeScript, Tailwind, App Router, src dir → Verify: `npm run dev` starts on localhost:3000
- [ ] Install dependencies: `shadcn/ui`, `framer-motion`, `next-mdx-remote`, `shiki`, `lucide-react`, `zustand`, `remark`, `remark-gfm` → Verify: all packages in package.json
- [ ] Initialize shadcn/ui with `npx shadcn@latest init` → Verify: components.json exists
- [ ] Configure Tailwind CSS v4 theme in globals.css (colors, fonts, spacing tokens) → Verify: custom tokens usable in components
- [ ] Set up folder structure: `/lib`, `/components`, `/data`, `/content`, `/types`, `/hooks`, `/store` → Verify: all dirs exist

### Phase 2: Design System & Core Components
- [ ] Build CodeBlock component (syntax highlighting, copy button, file labels, terminal blocks) → Verify: renders code with shiki highlighting, copy works
- [ ] Build Callout component (tip, warning, info, danger variants) → Verify: all 4 variants render with correct icons/colors
- [ ] Build ProgressBar component with animation → Verify: smooth fill animation, customizable color
- [ ] Build Breadcrumbs component → Verify: renders current path, links are clickable
- [ ] Build SearchModal component with keyboard shortcuts → Verify: opens on Cmd+K, filters results
- [ ] Build QuizComponent with multiple choice → Verify: answers selectable, feedback shown
- [ ] Build ResourceCard and ProjectCard components → Verify: cards render with hover effects

### Phase 3: Layout & Navigation
- [ ] Create root layout with dark mode default, font setup (Inter + JetBrains Mono) → Verify: dark bg, fonts loaded
- [ ] Build SidebarNav component (collapsible sections, progress indicators, active highlighting) → Verify: expands/collapses, shows progress, highlights active
- [ ] Build TableOfContents component (right sidebar, reading time estimation) → Verify: generates TOC from headings, shows read time
- [ ] Build Header component with logo, search trigger, mobile menu → Verify: responsive, mobile hamburger works
- [ ] Build MobileSidebar (drawer overlay) → Verify: slides in/out, backdrop closes

### Phase 4: Data & Content System
- [ ] Create course data structure in `/data/course.ts` (9 phases, lessons per phase, metadata) → Verify: TypeScript types, all 9 phases defined
- [ ] Create lesson content in `/content/` as MDX files (at least 3 sample lessons across phases) → Verify: MDX parses correctly
- [ ] Build content parser utility (`/lib/mdx.ts`) → Verify: reads MDX, returns frontmatter + content
- [ ] Create Zustand store for progress tracking (`/store/progress.ts`) → Verify: mark complete, get progress %, persists to localStorage
- [ ] Create Zustand store for bookmarks (`/store/bookmarks.ts`) → Verify: toggle bookmark, list bookmarked

### Phase 5: Landing Page
- [ ] Build Hero section (headline, subtitle, CTA buttons, animated background) → Verify: compelling layout, CTAs link to dashboard
- [ ] Build RoadmapVisualization component (interactive phase timeline) → Verify: shows 9 phases, clickable, animated
- [ ] Build FeatureCards section → Verify: 6+ cards with icons, hover effects
- [ ] Build LearningOutcomes section → Verify: checklist/grid of outcomes
- [ ] Build TechStackShowcase section → Verify: logos/icons of tech covered
- [ ] Build TestimonialsSection → Verify: 3+ testimonial cards with avatars
- [ ] Build FAQSection (accordion) → Verify: expand/collapse, smooth animation
- [ ] Build Footer → Verify: links, copyright, social icons
- [ ] Assemble complete landing page (`/app/page.tsx`) → Verify: all sections flow, responsive

### Phase 6: Course & Lesson Pages
- [ ] Build CourseOverview page (`/app/course/page.tsx`) → Verify: shows all phases, progress per phase, expandable
- [ ] Build LessonPage (`/app/course/[phase]/[lesson]/page.tsx`) → Verify: renders MDX content, TOC, prev/next navigation
- [ ] Build ExercisePage (`/app/exercise/[id]/page.tsx`) → Verify: exercise description, code challenge area, submit button
- [ ] Build Dashboard page (`/app/dashboard/page.tsx`) → Verify: overall progress, recent lessons, recommended next
- [ ] Build ProgressPage (`/app/progress/page.tsx`) → Verify: detailed stats, phase completion, streak

### Phase 7: Project Showcase
- [ ] Build ProjectShowcase page (`/app/projects/page.tsx`) → Verify: grid of project cards, filterable
- [ ] Build ProjectDetail page (`/app/projects/[slug]/page.tsx`) → Verify: architecture overview, folder structure, API endpoints, DB schema, deployment guide
- [ ] Create project data for 7 projects (Todo API, Blog API, Auth System, E-commerce, Chat App, School Management, SaaS) → Verify: all projects have complete metadata

### Phase 8: Resources & Polish
- [ ] Build ResourcesPage (`/app/resources/page.tsx`) → Verify: categorized tool cards, links, descriptions
- [ ] Add Framer Motion page transitions → Verify: smooth fade/slide between pages
- [ ] Add skeleton loading states → Verify: shows skeletons during navigation
- [ ] Ensure full responsive design (mobile, tablet, desktop) → Verify: test at 375px, 768px, 1024px, 1440px
- [ ] Add keyboard accessibility (tab navigation, focus states) → Verify: full keyboard navigable
- [ ] Add smooth scrolling and anchor links → Verify: TOC links scroll smoothly

## Done When
- [ ] `npm run dev` starts without errors
- [ ] Landing page fully functional with all sections
- [ ] At least 3 sample lessons render with MDX, code highlighting, callouts
- [ ] Sidebar navigation works with expand/collapse and progress indicators
- [ ] Progress tracking persists across page reloads
- [ ] Search modal works with Cmd+K
- [ ] All pages responsive at mobile/tablet/desktop breakpoints
- [ ] Dark mode default with professional styling
- [ ] Smooth animations throughout (Framer Motion)
- [ ] All 9 course phases defined in data structure
- [ ] At least 3 project pages with complete content

## Notes
- Dark mode is default - no toggle needed initially
- Content system must be easily extensible (new lessons = new MDX files)
- Prioritize spacing and visual hierarchy - premium feel is critical
- All components must be reusable
- Code blocks must support multiple languages with proper highlighting
- Progress uses localStorage for MVP (no backend auth needed yet)
