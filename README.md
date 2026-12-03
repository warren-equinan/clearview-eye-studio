# Clearview Eye Studio — ESSPI AI-Dev test project

A fictional eye-care site designed as an existing-project adoption sandbox for ESSPI AI-Dev V4 Revised. It is separate from the plugin repository. Baseline pages and tests exist; feature upgrades are deliberately left for your agents. No real patient data, CMS, API credentials or backend.

## 1. Run the baseline

Requirements: Node.js 22.13+ (prefer current patched Node 22 LTS), npm, Git, VS Code. For plugin testing: compatible Claude Code, ESSPI plugin, approved AI Blueprint installation and GitHub CLI when testing remote PRs.

From the extracted `esspi-nextjs-sandbox` folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Stop the server with Ctrl+C. Then run:

```bash
npm run check
```

This runs ESLint, TypeScript, unit tests and `next build`. Dependencies use compatible major-version ranges; `npm install` generates `package-lock.json`. Review resolved versions and security advisories, commit the lockfile, and use `npm ci` thereafter (including each independent worktree). Do not commit `node_modules` or `.next`. The included CI requires that lockfile. Dependency download/build could not be verified in the creation environment because npm network access was unavailable. The baseline Node tests can run without dependencies (`npm test`).

## 2. Initialize Git before ESSPI setup

After checks pass, create an empty private disposable GitHub repository (no auto-generated README). From the project directory:

```bash
git init -b main
git add .
git commit -m "chore: establish baseline Next.js sandbox"
git remote add origin https://github.com/YOUR-ORG/esspi-nextjs-sandbox.git
git push -u origin main
```

Replace the example remote with your own approved sandbox. This is a manual baseline push, not an agent push. If testing locally only, omit remote commands; full GitHub setup/PR monitoring requires a real remote. Check `gh auth status` and authenticate using `gh auth login` if needed; use your approved account. No token in files or prompts. If available, configure repository branch rules and required CI checks after the baseline CI runs.

## 3. Install and adopt

From your Claude Code session inside this project, add your actual ESSPI marketplace and install the plugin (use the names in your manifest):

```text
/plugin marketplace add /absolute/path/to/your/marketplace
/plugin install esspi-ai-dev@esspi-marketplace
/esspi-ai-dev:setup
```

Or load a plugin directly with `claude --plugin-dir /absolute/path/to/plugin` from the project terminal. Do not install both copies simultaneously. A project without Blueprint configuration intentionally exercises the existing-project `/adopt` path, subject to your implemented plugin and installed Blueprint version. Approve required setup changes. Review generated standards and roadmap before running teams; commit/publish setup changes using your agreed policy so new branches start from the right base. Do not run `/adopt` twice or create a second canonical build plan. This repo includes architecture documentation only, not Blueprint artifacts.

## 4. Try two teams

Open two VS Code terminals, each with a Claude Code session in the sandbox. Use the implemented commands (these are the V4 proposed interfaces; check your plugin help if different).

Terminal 1:
```text
/esspi-ai-dev:team 1 "DEMO-101: Improve the responsive header using docs/test-backlog.md"
```

Terminal 2:
```text
/esspi-ai-dev:team 2 "DEMO-102: Build the rich footer using docs/test-backlog.md"
```

The plugin must route each session's work into its own assigned worktree. Verify from the actual worktree context; two terminals alone do not provide isolation. If your implementation requires launching from an assigned worktree, follow its setup instructions. Install dependencies in each worktree using `npm ci` if necessary.

In a coordinator session:
```text
/esspi-ai-dev:coordinator all status
/esspi-ai-dev:coordinator team1 approve plan
/esspi-ai-dev:coordinator team2 approve plan
/esspi-ai-dev:coordinator workspace open
/esspi-ai-dev:coordinator team1 preview
/esspi-ai-dev:coordinator team2 preview
```

Approve each plan only after reading it. Workspace is optional and depends on implemented command support. Each preview has its own allocated port; 3001/3002 are examples, not guarantees. Manually QA the feature. Then grant PR Creation Approval only for the exact verified version:

```text
/esspi-ai-dev:coordinator team1 approve pr
/esspi-ai-dev:coordinator team1 pr status
```

If corrections are needed before publishing, use `team1 revise pr "..."` in the coordinator. After required GitHub CI and human review, manually merge Team 1 in GitHub. Confirm Team 2 synchronizes and re-verifies before approving its PR. No AI auto-merge. See `docs/test-backlog.md` for more cases including conflicts and recovery.

## 5. What is included

- Home, services list, three dynamic service detail routes, about, locations, contact and custom 404.
- Responsive CSS with green/cream visual design, shared layout and feature-based modules.
- Seven baseline logic tests and GitHub Actions CI.
- Project architecture and feature acceptance criteria.
- No pre-installed plugin, Blueprint documents, real CMS or Git remote. For Storyblok-specific preview tests, use a separate approved sandbox space in a later phase.

Framework reference: https://nextjs.org/docs/app/getting-started/installation
