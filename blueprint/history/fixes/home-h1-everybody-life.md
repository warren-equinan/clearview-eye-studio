# Feature: change h1 A clearer view of everyday life. to A clearer view of everybody's life

**From build-plan:** none (unplanned one-string copy change to shipped feature 1, Home page)
**Build attempt:** 1
**Branch:** feature/change-h1-a-clearer-view-of-everyday-life-to-a-clearer-view-of-everybody-s-life
**ESSPI task:** T-20261207-1883b06b (team 1)

## Goal

The home page hero `<h1>` renders exactly `A clearer view of everybody's life`.
Nothing else on the site changes.

Assumption (flagged): "h1" means the home page hero `<h1>` in `src/app/page.tsx`.
The request's "from" text (`A clearer view of everyday life.`) no longer matches
that `<h1>`: a previous merged change (PR #3) set it to `A clearer vision for a
brighter tomorrow.`. The old wording now survives only in `site.tagline`
(`src/lib/site.ts`), which is not rendered. So the change is "current h1 ->
new text", not a find-and-replace of the old string. The other `<h1>` elements
are the `PageIntro` titles and the 404 heading, not the home hero.

## In scope

- Replace the text inside the home hero `<h1>` in `src/app/page.tsx` (line 6) with
  `A clearer view of everybody's life`.
- Update the existing heading test in `tests/baseline.test.mjs` to the new text.

## Out of scope

- `site.tagline` in `src/lib/site.ts` (still `A clearer view of everyday life.`).
  Not rendered, not an `<h1>`. Left unchanged unless the developer says otherwise.
- The hero eyebrow, lede, `<h2>` headings, `PageIntro` titles, 404 heading,
  metadata, styles, layout. The lede and the rest of line 6 stay as on `main`.
- Any new component, content config, or abstraction.

## Build loop

`workflow.stepReview` is `feature`; `workflow.checkpointCommits` is `disabled`, so
there are no checkpoint commits. `/complete` creates the final commit.

## Build steps

- [x] 1. RED: edit the test "home hero has a single h1 with the updated heading" in
  `tests/baseline.test.mjs`. Keep the exactly-one-`<h1>` assertion. Read the text
  of the `<h1>`, decode `&apos;` to `'`, and assert it equals
  `A clearer view of everybody's life`. Assert the source no longer contains
  `A clearer vision for a brighter tomorrow.`. Done when: `npm test` fails on that
  test only.
- [x] 2. GREEN: change the `<h1>` text in `src/app/page.tsx` to
  `A clearer view of everybody&apos;s life` (no trailing period; `&apos;` renders
  as `'` and satisfies the `react/no-unescaped-entities` lint rule that
  `eslint-config-next` enables; if lint rejects it, use `{"A clearer view of
  everybody's life"}` and adjust the test's extraction to match). Change no other
  markup. Done when: `npm test` passes and `git diff` shows one changed string in
  `page.tsx`.
- [x] 3. VERIFY: run `npm run check`. Done when lint, typecheck, test and build
  all pass.

## Files / areas

- `src/app/page.tsx` (line 6, the hero `<h1>`)
- `tests/baseline.test.mjs` (line 15, the existing heading test)

Checked and unaffected: no other test references the old or current heading text;
`src/app/layout.tsx` metadata uses `site.name` and `site.description` only.

## Data / contracts

None. Static copy, no data, routes, or props change. The page keeps exactly one
`<h1>`. The rendered text is `A clearer view of everybody's life` with a straight
ASCII apostrophe and no trailing period.

## Testing

- Source-level test in `tests/baseline.test.mjs` using `node:fs` `readFileSync`,
  because `page.tsx` uses the `@/` alias and JSX and cannot be imported by the
  Node test runner. It is a lightweight copy guard, not a render test.
- Observed during planning: `npm test` passes 8/8 on the unchanged tree.
  `node_modules` is absent in this worktree, so lint, typecheck and build were not
  run while planning; they run in step 3.
- No browser test command is configured; none is added.
- Final gate: `npm run check`.

## Notes for the AI

- Next.js here has breaking changes, but a text edit inside existing JSX needs no
  framework API. Touch only the two files above.
- Another team's worktree edits the same hero area of `src/app/page.tsx` and
  `tests/baseline.test.mjs`; keep the diff to the one `<h1>` string and the one
  test to limit merge conflicts.
- Do not add AI attribution to the commit.

## Open questions

- Trailing period: the new text as typed has none, the previous heading had one.
  Default assumption: use exactly the text as typed, no trailing period.
- Apostrophe: default is a straight ASCII `'` as typed, written as `&apos;` in JSX.
- `site.tagline` in `src/lib/site.ts` still carries the old wording. Default
  assumption: unchanged (not rendered, outside the request).


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4603,"specSha256":"5ce2eb91858a8d89208196bec48022a46a0889448e01bbcbec6615819c6a0f05","branch":"refs/heads/feature/change-h1-a-clearer-view-of-everyday-life-to-a-clearer-view-of-everybody-s-life","head":"2508052c34e5cc173ec7523831fc4aa48e63cf95","baseRef":"refs/heads/main","baseCommit":"5edc06a301d9a711a6482665338fafce8008bda7","sourceTree":"3406f7939f1925f00173677bb67e87b2c5542f11","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open http://localhost:3000.
2. The hero heading reads exactly "A clearer view of everybody's life" (no trailing period, one `<h1>` on the page).
3. The other pages (Services, Locations, About, Contact) keep their own titles unchanged.
