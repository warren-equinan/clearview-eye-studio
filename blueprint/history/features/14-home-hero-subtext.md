# Feature: Change its subtext to Experience a better way to care for your vision, with expert guidance and personalized eyewear solutions.

**From build-plan:** feature 14
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/change-its-subtext-to-experience-a-better-way-to-care-for-your-vision-with-expert-guidance-and-personalized-eyewear-solutions`

## Goal

Replace the subtext (lede paragraph) under the home page hero heading with new
marketing copy. Assumption: "its" refers to the home hero `<h1>` ("A clearer
view of everyday life."), so "its subtext" is the `<p className="lede">`
directly below it.

## In scope

- Change the text of the hero `<p className="lede">` in `src/app/page.tsx` from
  "Explore eye-care services, eyewear guidance and our sample studio locations in one simple website."
  to exactly
  "Experience a better way to care for your vision, with expert guidance and personalized eyewear solutions."

## Out of scope

- The hero `<h1>`, eyebrow, buttons and all other copy (another team is
  changing the `<h1>` on the same line of the same file).
- Styling, layout, metadata, other pages, new tests or dependencies.

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in
`blueprint/config.json` (`feature`: one review packet after all steps).
`workflow.checkpointCommits` is `disabled`. `/complete` makes the final feature
commit. Never accept a review packet you have not read.

## Build steps

- [x] **Step 1 - Replace the lede text** - edit only the lede paragraph text in `src/app/page.tsx`, leaving the surrounding JSX on that line untouched. *Done when:* the lede reads exactly the new sentence, the diff touches only that text, and `npm run lint`, `npm run typecheck` and `npm test` pass.

## Files / areas

- `src/app/page.tsx` (one text node in the hero).
- Searched the repo (excluding `node_modules`, `.next`, `.git`): no other file, doc, README or test references the old lede. `tests/baseline.test.mjs` covers data, validation and navigation only.

## Data / contracts

- None. Static JSX text; no data, API or persisted state.

## Testing

- No test asserts on page copy, and the test runner covers logic only (not components or render routes), so no new test is added.
- Verify: `npm run lint`, `npm run typecheck`, `npm test` (baseline observed passing: lint, typecheck, 7/7 tests). Manual check: `/` shows the new lede under the h1.
- Observed at planning time: `npm run build` fails inside this worktree with a Next.js/Turbopack workspace-root error because `node_modules` lives in the parent checkout. This is an environment limitation, not related to this change.

## Notes for the AI

- Keep the exact sentence including the trailing period; no characters need JSX escaping.
- Do not reformat the long single line in `page.tsx`; minimise the diff to reduce merge conflict with the concurrent `<h1>` change.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":2894,"specSha256":"fe0c6894475480c2ad64d90dabbe3963a9b0cc8aced87271f27adb53800d208d","branch":"refs/heads/feature/change-its-subtext-to-experience-a-better-way-to-care-for-your-vision-with-expert-guidance-and-personalized-eyewear-solutions","head":"885d9f2cc1808c472b041edd96f293ccbc2d5aeb","baseRef":"refs/heads/main","baseCommit":"a23dcd831558e59699cfc5fceade5d158b6120b1","sourceTree":"46245ebbc20e339be9b366d174880a179f12940e","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` from a checkout that has `node_modules` and open http://localhost:3000.
2. Under the hero heading, the paragraph reads: "Experience a better way to care for your vision, with expert guidance and personalized eyewear solutions."
