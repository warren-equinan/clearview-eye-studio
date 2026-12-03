# ESSPI plugin test backlog

These are suggested test tickets, NOT a Blueprint build plan. Let the installed Blueprint workflow create/adopt its actual artifacts. Story points are illustrative.

## Parallel trial (independent changes)

### DEMO-101 — Responsive header (3 points)
- Improve existing SiteHeader with a mobile menu toggle and clear expanded state. Preserve desktop links and home link.
- Keyboard access, focus visible, menu button accessible name and `aria-expanded`; close on link selection.
- Scope to `src/components/layout/SiteHeader.tsx`, its CSS module and relevant tests. Do not change footer or shared navigation.
- QA at 375px and desktop; all links still work.

### DEMO-102 — Rich footer (2 points)
- Add grouped service and company links and a short demo disclaimer. Responsive columns and valid internal routes.
- Scope to `src/components/layout/SiteFooter.tsx`, its CSS module and relevant tests. Do not change header or shared navigation.
- QA on home and contact at mobile and desktop.

### DEMO-103 — Location search (3 points)
- Add a client-side location search field to `/locations` using existing `filterLocations`. Clear action and no-results message; case-insensitive search.
- Scope to locations module and dedicated tests. Do not change global styles; add a module stylesheet if needed.
- Test `Pasig`, whitespace, unknown input and clearing.

## Follow-up tasks

### DEMO-104 — FAQ page (3 points)
- Create `/faq` with at least five fictional Q&As, accessible expandable sections and metadata. Add a navigation link after coordinating shared navigation ownership. Test keyboard behavior and route.

### DEMO-105 — Contact validation improvement (2 points)
- Limit message length, show accessible character count, clear success state when editing and add tests for length boundaries. No real data submission.

## Integration and failure exercises

1. Start header and footer teams in different Claude sessions, confirm distinct worktree paths with `git rev-parse --show-toplevel` and branches with `git branch --show-current`.
2. Approve only header plan; ensure footer waits. Then approve footer and run both. Try claiming the same team ID from another session; it must reject or explicitly attach, never duplicate execution.
3. Start independent previews (e.g. 3001/3002). Use optional multi-root workspace; confirm the original worktree is unchanged.
4. Request a substantive revision before PR creation; ensure no remote push before fresh approval. Review actual CI checks, then merge header manually in GitHub. Verify footer detects base change, syncs at a safe checkpoint and reruns required checks. Merge footer manually.
5. After baseline success, in a disposable separate trial assign two changes to the exact same line in `src/lib/site.ts` (e.g. change `tagline` to two different values). The coordinator should warn/serialize or block overlapping work; to test conflict recovery deliberately create the conflicting change through a human-owned external branch in the sandbox. No forced merge, force push or silent conflict resolution. Verify approval is invalidated when relevant artifacts change.
6. Test a failed test, stale approval, interrupted session, missing GitHub auth and workspace cleanup. Retain dirty worktrees and avoid deleting work without approval.
7. Test a complex or high-risk simulated task to validate conditional Opus routing; no need to add a real authentication system. Verify it skips Opus for normal low-risk changes. Record actual calls, tokens, costs and elapsed time if available.

Only use a disposable repository and test credentials. These cases describe expected behavior, not verified ESSPI implementation.
