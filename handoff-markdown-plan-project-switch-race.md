# OpenCode handoff for Markdown plan project isolation

**Goal.** Ship detailed implementation-plan generation with zero saved decisions. The preview and downloaded Markdown should contain the full plan, and each project should keep its own plans.

**Checkout.** Use the existing Vibe Hatch Code checkout on `main` at `44fd3b3` (Add project memory, task board, and approval workflow). There is no separate worktree. During QA, GitHub `main` matched this commit and Vercel recorded a successful production deployment for it. The public site still served the older handoff UI. The exact commit assigned to the public domain requires authenticated verification.

**Done and decisions.** The working diff adds an `implementation_plan` request to `app/api/compile/route.js`. It uses the active role's provider and model, includes conversation and project context, and represents zero decisions as `None recorded.` The preview and export in `app/page.js` use the returned plan. Keep provider calls mocked unless the user authorizes live calls.

**Verification.** The final `npm run build` passed on Windows with Node 24.18.0 and Next.js 16.2.10. All seven Markdown helper tests passed earlier with `node --test tests/helpers.test.mjs`. Desktop Chrome exercised the real compile route against a mocked Ollama provider with zero saved decisions. The preview showed all 11 fixture sections, and `vibe-hatch-implementation-plan.md` matched the mock response byte for byte. Live-provider output quality and mobile behavior remain unverified.

**Release blocker and next step.** In `app/page.js`, start generation in project A, delay the compile response, then switch to project B. When the response arrives, A's plan appears in B because `requestImplementationPlan` updates the current versions after `switchFolder` has loaded B. Bind the completion to the initiating project. Repeat the delayed-response test and verify that B remains unchanged and that returning to A shows A's plan. Then rerun the zero-decision preview and download check and `npm run build`.

**Uncommitted work.** Preserve edits in `app/page.js`, `app/api/compile/route.js`, `app/globals.css`, and `handoff/CURRENT_STATE.md`, plus untracked `DESIGN.md`, `.serena/`, and other handoff drafts. This handoff is also untracked. Leave tracked `.next` build artifacts out of staging. Review the intended release diff before staging. Commit, push, or deploy only when asked.
