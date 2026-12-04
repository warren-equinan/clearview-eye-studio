# Clearview Eye Studio - Project Overview

<!-- blueprint:source-hash 19bee21aa506c7820d17cacb7276e7a181e659ca3e5b374c3a38ba11b0a9c3c1 -->

> A fictional eye-care marketing site, used as a sandbox for AI-assisted development workflows on an existing Next.js project.

## Problem

Clearview Eye Studio has no real clinical, customer or business purpose. It exists so developers and testers can exercise AI-assisted workflows (adopt, spec, implement, verify) against a realistic small app. The README calls it an "existing-project adoption sandbox".

> TODO (confirm): whether the sandbox purpose is the whole story, or the site should grow toward a realistic eye-care product.

## Users

- Developers and testers exercising the workflow.
- Fictional site visitors looking for eye-care services and locations, used as the persona for acceptance criteria.

> TODO (confirm): any other users, such as stakeholders reviewing demo output.

## Usage model

Established facts only: no real customer or patient data, no production credentials, no network service calls, and no CMS, database or authentication by design. Nothing is persisted. Do not add any of these without a plan change.

## Features

Shipped baseline (build-plan items 1-8, checked):

1. **Home page** - hero, featured services, brand introduction. `/`
2. **Services catalogue** - listing from `src/features/services/data.ts`. `/services`
3. **Service detail pages** - three known slugs, metadata, 404 on unknown slug. `/services/[slug]`
4. **Locations page** - static cards from mock data, plus the `filterLocations` helper. `/locations`
5. **About page** - brand story. `/about`
6. **Contact form (demo)** - client-side validation, sends nothing. `/contact`
7. **Shared layout** - header, footer, navigation config, global tokens, custom 404.
8. **Baseline tests and CI** - Node unit tests and a GitHub Actions workflow running `npm run check`.

Roadmap candidates (unchecked, unconfirmed; taken from `docs/test-backlog.md`):

9. **Responsive header (DEMO-101)** - mobile menu toggle with `aria-expanded`, keyboard access, closes on link selection.
10. **Rich footer (DEMO-102)** - grouped service and company links, demo disclaimer, responsive columns.
11. **Location search (DEMO-103)** - client-side search on `/locations` using `filterLocations`, clear action, no-results message.
12. **FAQ page (DEMO-104)** - `/faq` with at least five fictional Q&As, accessible expandable sections, nav link.
13. **Contact validation improvement (DEMO-105)** - message length limit, accessible character count, clear success state on edit, boundary tests.

Headline feature: none declared. `/feature` picks the next unchecked item, or `/feature <id>` selects one.

## Data model

Nothing is persisted. All data is static TypeScript in `src/features/`. These shapes are already used by pages and tests, so treat them as locked unless a feature changes them.

### Service (`src/features/services/data.ts`)

- `slug` (string) - URL key; `eye-exam`, `eyewear`, `contact-lenses`
- `name` (string), `summary` (string), `description` (string)
- `duration` (string) - for example `"45 min"`
- `number` (string) - display index, `"01"` to `"03"`
- `getService(slug): Service | undefined` - lookup used by the detail page

### Location (`src/features/locations/data.ts`)

- `id` (string) - `north`, `central`, `south`
- `name` (string), `city` (string), `hours` (string), `description` (string)
- `filterLocations(query): Location[]` - case-insensitive match on `name` plus `city`; an empty query returns all

### ContactInput and ContactErrors (`src/features/contact/validation.ts`)

- `ContactInput` - `name`, `email`, `message` (all string)
- `ContactErrors` - `Partial<Record<keyof ContactInput, string>>`
- `validateContact(input): ContactErrors` - name needs 2 or more trimmed characters, email must match a basic address pattern, message needs 10 or more trimmed characters

## Tech stack

- **Next.js `^16.0.10` (App Router), React `^19.2.3`, TypeScript `^5.9.3` (strict), npm** - app framework and language. This Next.js version has breaking changes; read `node_modules/next/dist/docs/` before writing code.
- **ESLint 9 with `eslint-config-next`** - linting.
- **Plain CSS** - design tokens in `src/app/globals.css`, CSS Modules for header and footer. No CSS framework.
- **Node built-in test runner** with `--experimental-strip-types` - tests in `tests/*.test.mjs`.
- **GitHub Actions** (Node 22) - runs `npm run check`.
- No database, CMS, authentication or external services.

Verify: `npm run check` (lint, typecheck, test, build).

## Monetization

Not applicable. Fictional demo site with no revenue model.

> TODO (confirm): correct this if it should change.

## UI/UX

Calm green and cream palette (`--paper`, `--ink`, `--teal`, `--tint`, `--muted`, `--line`), Arial-based type, card layouts, responsive down to mobile with a single breakpoint at 760px. Accessibility is a stated requirement: labelled form controls, `aria-invalid` and `aria-describedby` on errors, visible focus outlines, skip link.

- `/` - home: hero, featured services, brand introduction
- `/services` - services catalogue
- `/services/[slug]` - service detail (`eye-exam`, `eyewear`, `contact-lenses`); unknown slug shows 404
- `/locations` - location cards from mock data
- `/about` - brand story
- `/contact` - demo contact form with inline validation
- Custom 404 page, shared header and footer on every page

## Deployment

No deployment target is defined. Standard Next.js: `npm run build`, then `npm run start`. No environment variables, database, storage, workers or cron jobs are used.

> TODO (confirm): whether there is a target host. None is configured in the repo.

## Open questions

> Resolve these in the plans, then re-run `/overview`.

- Which roadmap items 9-13 to adopt, in what order, and whether to drop any. `docs/test-backlog.md`, their source, says it is not a build plan.
- Is the sandbox purpose the whole story (Problem)?
- Other users beyond developers, testers and fictional visitors (Users)?
- Monetization is written as not applicable. Confirm.
- Deployment target is undecided.
