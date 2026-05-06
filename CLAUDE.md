# Claude Workflows

This file lists Claude workflows that can be used to bootstrap the project.

## 🛠️ Frontend-only Project Setup

This workflow scaffolds the frontend-only project.

**Use this to:** Create the initial frontend-only project structure and install dependencies.

**How to run:**
1.  Copy the content of the `.claude/workflows/frontend-only-project-setup.md` file.
2.  Paste it into Claude when starting a new chat session.
3.  Claude will:
    - Create the project directory.
    - Scaffold the Next.js project.
    - Install dependencies.
    - Clean up the `app` directory and remove all Next.js-specific code.
    - Set up React Router, Material UI, and Zustand.

## 🔄 Vite Migration Workflow

This workflow migrates the project from Next.js to Vite.

**Use this to:** Convert an existing Next.js project to use Vite.

**How to run:**
1.  Copy the content of the `.claude/workflows/vite-migration.md` file.
2.  Paste it into Claude when starting a new chat session in the project directory.
3.  Claude will:
    - Install `vite`, `react-router-dom`, `zustand`, etc.
    - Remove Next.js dependencies and configuration.
    - Convert `_app.tsx` to `main.tsx`.
    - Set up global styles and theme.
    - Update all imports from `next/*` to appropriate alternatives.
    - Run verification steps.

## 🎯 Database-Driven Fullstack Migration

This workflow adds a PostgreSQL database to the Vite-based project.

**Use this to:** Add database integration (PostgreSQL, Prisma) to the frontend-only project.

**How to run:**
1.  Copy the content of the `.claude/workflows/database-driven-fullstack-migration.md` file.
2.  Paste it into Claude when starting a new chat session.
3.  Claude will:
    - Install `pg`, `zod`, `jsonwebtoken`, etc.
    - Set up a local PostgreSQL database.
    - Initialize Prisma schema with employee management models.
    - Implement REST API endpoints for employees.
    - Create authentication (login/register) flows.
    - Add fullstack type definitions.
    - Run verification tests.
