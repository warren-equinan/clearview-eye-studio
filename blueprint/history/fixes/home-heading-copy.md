# Feature: Change home page heading 1 to "A clearer vision for a brighter tomorrow."

**From build-plan:** none (unplanned one-string copy change to shipped feature 1, Home page)
**Build attempt:** 1
**Branch:** feature/team1-change-heading-1-to-a-clearer-vision-for-fd6a
**ESSPI task:** T-20261203-3adbfd6a (team 1)

## Goal

The home page `<h1>` reads exactly `A clearer vision for a brighter tomorrow.`
instead of `A clearer view of everyday life.`. Nothing else on the site changes.

Assumption (flagged, not a blocker): "heading 1" means the home page hero `<h1>`
in `src/app/page.tsx`. It is the only hand-written `<h1>` with this kind of
marketing copy. The other `<h1>` elements are the per-page titles rendered through
`PageIntro` ("Find a studio.", "Designed around everyday life.", "Explore your
options.", "How can we help?", and the service detail title) and the 404
"Page not found." heading. The new text is a brand headline and the old text is
the home hero, so the home page is the match.

## In scope

- Replace the text inside the home hero `<h1>` in `src/app/page.tsx`.
- One small test guarding the new heading text (see Testing).

## Out of scope

- `site.tagline` in `src/lib/site.ts` ("A clearer view of everyday life."). It is
  not rendered anywhere (no reader of `site.tagline` in `src/`) and is not an `<h1>`.
  Left unchanged unless the developer says otherwise.
- The hero eyebrow ("Everyday vision · Fictional demo"), the lede, the `<h2>`
  headings, the `PageIntro` titles, the 404 heading, metadata, styles, and layout.
- Any new component, content config, or abstraction.

## Build loop

`workflow.stepReview` is `feature`; `workflow.checkpointCommits` is `disabled`, so
there are no checkpoint commits. `/complete` creates the final commit.

## Build steps

- [x] 1. RED: add a test to `tests/baseline.test.mjs` that reads `src/app/page.tsx`
  and asserts it contains exactly one `<h1>` whose text is `A clearer vision for a
  brighter tomorrow.` and no longer contains `A clearer view of everyday life.`.
  Done when: `npm test` fails on that new test only.
- [x] 2. GREEN: change the `<h1>` text in `src/app/page.tsx` to
  `A clearer vision for a brighter tomorrow.` (keep the trailing period, change no
  other markup). Done when: `npm test` passes and `git diff` shows one changed
  string in `page.tsx`.
- [x] 3. VERIFY: run `npm run check`. Done when lint, typecheck, test and build
  all pass.

## Files / areas

- `src/app/page.tsx` (line 6, the hero `<h1>`)
- `tests/baseline.test.mjs` (one added test)

Checked and unaffected: no existing test references the old heading text;
`src/app/layout.tsx` metadata uses `site.name` and `site.description` only;
`docs/test-backlog.md` mentions `tagline` only as an example edit target.

## Data / contracts

None. Static copy, no data, routes, or props change. The page keeps exactly one
`<h1>` (accessibility heading outline unchanged).

## Testing

- Source-level test in `tests/baseline.test.mjs` using `node:fs` `readFileSync`,
  because `page.tsx` uses the `@/` alias and JSX and cannot be imported by the
  Node test runner. It is a lightweight copy guard, not a render test.
- No browser test command is configured; none is added.
- Final gate: `npm run check`.

## Notes for the AI

- Next.js here has breaking changes, but a text edit inside existing JSX needs no
  framework API. Do not read or change anything beyond the two files above.
- Do not add AI attribution to the commit.

## Open questions

- Should `site.tagline` in `src/lib/site.ts` also change to the new wording for
  consistency? Default assumption: no (not rendered, outside the request).


<!-- blueprint:completion {"schemaVersion":2,"specBytes":3654,"specSha256":"7e7888872e6b81718bbcf40821696a87ed6b6921ecace988ec3ed9babcbd3a1d","branch":"refs/heads/feature/team1-change-heading-1-to-a-clearer-vision-for-fd6a","head":"8db50a3b2a7ca1202ba37f00e677b5a48a8e124a","baseRef":"refs/heads/main","baseCommit":"a23dcd831558e59699cfc5fceade5d158b6120b1","sourceTree":"ffd5152ee0b136d2aac666facf5b50ef904be52c","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open http://localhost:3000.
2. The hero heading reads exactly "A clearer vision for a brighter tomorrow." (one `<h1>` on the page).
3. The other pages (Services, Locations, About, Contact) keep their own titles unchanged.
