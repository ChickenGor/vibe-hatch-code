# Vibe Hatch Code implementation-plan handoff

**Goal.** Continue verifying the BYOK flow from **Generate implementation plan (.md)** through preview, download, and refinement. The document should give a coding agent concrete requirements, user flows, non-goals, architecture rationale, data models, file structure, ordered tasks with testable acceptance criteria, testing, deployment, risks, and open questions.

**Checkout.** Use the existing worktree at `C:/Users/user/Desktop/Jimmy/Project/Vibe Hatch Code`, on `main` at `44fd3b3`. The local tracking branch showed no divergence from `origin/main` when checked.

**Decisions and completed work.** Generation and refinement now share a dedicated `implementation_plan` mode in `/api/compile`. Both use the currently selected role’s provider, model, and browser-supplied key, plus project memory, task criteria, decisions, and conversation with council findings. Zero recorded decisions is valid. Refinement uses the Markdown version selected in preview and requests the whole revised plan. The preview exports `vibe-hatch-implementation-plan.md`. The decision handoff has its own explicit label. Empty or truncated model responses produce errors.

**Verification.**

- Local browser with controlled responses passed zero-decision generation, preview, byte-identical download, and refinement preview. The refinement request carried the same assignment and context plus the selected plan.
- Simulated upstream calls verified compile routing for OpenRouter, Together AI, and Ollama, missing-key rejection, and output-limit handling. The simulated council’s NDJSON stream emitted a fast role reply before another role timed out at 20 seconds. Its final event preserved the fast reply and included a decision.
- Live local Ollama timed out at 105 seconds with `qwen2.5-coder:7b` and `qwen-coder-optimized:latest`. Successful live generation, refinement, and output quality remain unverified. No paid provider calls or production build were run for this task.

**Relevant files and uncommitted changes.** Plan work is in `app/api/compile/route.js`, the plan wiring in `app/page.js`, and `handoff/CURRENT_STATE.md`. `app/api/council/route.js` was exercised for streaming. The working tree also contains concurrent UI edits in `app/page.js` and `app/globals.css`, tracked `.next/` dev artifacts, and untracked `.serena/` and `DESIGN.md`. Review and preserve those changes before staging. Coordinate any further `app/page.js` edits with the UI chat.

**Next step.** Diagnose the Ollama timeout with a small synthetic request and measure model load time and generation speed. Then rerun generation and refinement with an appropriately responsive model. Download both versions and check section coverage, testable task criteria, confirmed requirements versus assumptions, and preserved council dissent. Get explicit permission before using a paid provider key.
