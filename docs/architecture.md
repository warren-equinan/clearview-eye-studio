# Architecture — Clearview Eye Studio

This is an existing fictional Next.js App Router project, not an ESSPI plugin implementation. No AI Blueprint artifacts or plugin-generated state are preinstalled.

## Layers

- `src/app`: routes, page metadata, root layout and global design tokens. Server Components by default.
- `src/components/layout`: header and footer, each with independent CSS Modules.
- `src/components/ui`: reusable page introduction.
- `src/features`: service catalogue, locations and contact feature modules. Pure data/validation functions are separated from components.
- `src/lib/site.ts`: shared brand and navigation configuration.
- `tests`: dependency-free Node unit tests; add component or browser tests with approved tooling if needed.
- `.github/workflows/ci.yml`: lint, types, tests and production build. Requires a committed npm lockfile.

## Routes

| Path | Responsibility |
|---|---|
| `/` | Hero, featured services, brand introduction |
| `/services` | Service catalogue |
| `/services/[slug]` | Dynamic service detail (three known slugs) |
| `/locations` | Static cards backed by mock location data |
| `/about` | Brand story |
| `/contact` | Client-side demo form; no backend |
| Unknown route | Custom not-found page |

## Conventions

Use strict TypeScript, existing `@/` aliases, Server Components unless client interaction is needed, accessible labels and keyboard controls, existing CSS tokens and scoped styles. Avoid unnecessary dependencies. No real customer data or production credentials. No network service calls. This project intentionally has no CMS, database or authentication.

## Boundaries for parallel work

Header and footer are separate components and CSS modules, imported once by root layout. Teams can modify each independently. Shared layout, navigation, globals, package files and any future canonical Blueprint roadmap can conflict; coordinate ownership and verify after merges. The existing project should remain on `main`; each active team gets a separate worktree and branch. Worktrees do not share untracked `node_modules` or generated build outputs by default.
