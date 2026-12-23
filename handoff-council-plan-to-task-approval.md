# OpenCode handoff — Council plan to task approval

**Goal.** Take a real council discussion through a detailed, project-specific Markdown implementation plan to explicit approval of one task drawn from it.

**Branch and worktree.** Use the existing checkout at `C:/Users/user/Desktop/Jimmy/Project/Vibe Hatch Code` on `main`, HEAD `44fd3b3`. Git showed it aligned with the locally cached `origin/main`.

**Key decisions.** Plan generation works with zero saved decisions and uses project memory, the discussion, and council findings. Preserve unresolved dissent and label assumptions. Use the selected role’s BYOK connection. The board starts closed. Approval authorizes manual work. Defer bulk proposals, new persistence infrastructure, and execution integrations.

**Done.** The product milestone and UI, backend, and QA handoffs are defined. The committed board supports manual proposals and approval. The working tree contains a dedicated `implementation_plan` compile mode and a plan preview, export, and refinement flow.

## Pending work

1. **Backend first.** Review the existing diff in `app/api/compile/route.js` and `app/page.js`. Publish the contract for Markdown, task candidates, generation errors, and a stable project-local plan version reference.
2. **UI next.** Let the builder propose one editable task from the plan with scope, owner, and testable criteria. Require explicit approval and preserve the source plan version after reload or regeneration.
3. **QA after integration.** Run a live BYOK walkthrough with zero saved decisions, a project constraint that affects the work, and unresolved dissent. Cover partial council results, retry, and project isolation. A reviewer should be able to explain what to build, what to leave out, and how to verify the task using the plan and approved task alone.

## Files and verification

**Relevant files.** `app/page.js` (discussion and plan UI), `app/api/council/route.js` (council results), `app/api/compile/route.js` (plan generation), `app/project-work.js` (project memory, task board, approval), `lib/build-handoff.js` (existing export), and `handoff/CURRENT_STATE.md` (verification notes).

**Verification.** This handoff used source inspection. The current-state notes record a controlled browser pass for generation with zero decisions, preview, byte-identical Markdown download, and refinement. Simulated checks covered provider adapters, output-limit errors, and a partial streamed council result. Live Ollama plan generation timed out with two models. The live BYOK council-to-approved-task flow remains unverified. No suite or build ran for this handoff.

**Uncommitted changes.** Before this handoff, Git showed changes in `app/api/compile/route.js`, `app/globals.css`, `app/page.js`, `handoff/CURRENT_STATE.md`, and tracked generated `.next/dev/` files. `.serena/` and `DESIGN.md` were untracked. Preserve existing work and keep generated artifacts out of the milestone commit. This handoff is also untracked.
