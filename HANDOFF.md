# Vibe Hatch Code — Development Handoff

Created: 2026-12-14

Repository: https://github.com/ChickenGor/vibe-hatch-code

Inspection point:

- Branch: `main`
- HEAD: `44fd3b3` — `Add project memory, task board, and approval workflow` (2026-12-11)
- `HEAD` and locally cached `origin/main` both point at `44fd3b3`
- Working tree: dirty. Current implementation-plan work is uncommitted; tracked `.next/dev/` artifacts are also dirty.

This document reconstructs the project from repository files, Git history, and a test run. It does not replace the existing documents in `PROJECT_OVERVIEW.md`, `DESIGN.md`, `docs/`, or `handoff/`; those files were not modified.

## How to read this document

Labels used below:

- **Verified** — confirmed by source inspection, Git state, or a command run during this reconstruction.
- **Documented** — stated by an existing project document, but not independently re-tested here.
- **Uncertain / assumption** — plausible but not proven by repository evidence.
- **Unrecoverable** — cannot be established from the repository.

The attachment named `pasted-context-1.txt` was not present in the workspace or standard temporary/download locations, so its contents were not available as a source. Nothing below depends on it.

## Workstream context documents

For area-specific work, read this file first, then the matching workstream file:

- [workstreams/README.md](workstreams/README.md) — routing and operating rules
- [workstreams/MAIN_CONVERSATION.md](workstreams/MAIN_CONVERSATION.md) — coordination and cross-functional decisions
- [workstreams/PRODUCT_ROADMAP.md](workstreams/PRODUCT_ROADMAP.md) — vision, features, roadmap, prioritisation
- [workstreams/AI_BACKEND.md](workstreams/AI_BACKEND.md) — model integrations, API contracts, backend architecture
- [workstreams/UI_UX.md](workstreams/UI_UX.md) — design system, frontend, interaction, accessibility
- [workstreams/QA_RELEASES.md](workstreams/QA_RELEASES.md) — bugs, tests, quality, performance, release preparation

The five-way split is an organisational structure for the OpenCode migration. The original five Codex conversations are not available, so these documents reconstruct context from repository evidence rather than reproducing those conversations.

---

## 1. Project overview

Vibe Hatch Code is a **bring-your-own-key (BYOK) AI product-team workspace**. A founder creates a project room, connects provider keys, assigns models to four AI roles, discusses a product or technical decision, records decisions, and exports implementation work for a coding agent such as OpenCode.

The four roles are:

| Role | Responsibility |
|---|---|
| Atlas — Project Lead | Synthesizes discussion, drives decisions, produces the final recommendation |
| Mira — Product Strategist | Protects user value, scope, and product clarity |
| Kai — Technical Architect | Evaluates architecture, sequencing, and implementation trade-offs |
| Noor — Critical Reviewer | Challenges assumptions, risks, and missing edge cases |

The product is explicitly not a single chatbot. It is a small council with independent opinions, cross-examination, a final decision, a project memory/task board, and exportable Markdown handoffs.

Release context from the existing documentation:

- Development deployment: https://vibe-hatch-code-five.vercel.app
- Release flow: local change → commit → push `main` → Vercel deploys from GitHub. **Documented**, not independently verified against GitHub or Vercel during this reconstruction.

---

## 2. Technology stack

**Verified from `package.json`, the installed `node_modules`, and source inspection:**

- Framework: Next.js **16.2.10**, App Router
- UI: React **19.2.7**, React DOM 19.2.7
- Language: JavaScript / JSX only; no TypeScript setup found
- AI SDK: Vercel AI SDK **7.0.28**, with provider adapters:
  - `@ai-sdk/google`, `@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/deepseek`, `@ai-sdk/groq`, `@ai-sdk/mistral`, `@ai-sdk/togetherai`, `@ai-sdk/moonshotai`, `@ai-sdk/xai`
- Direct Google client: `@google/genai`
- Styling: Tailwind CSS v4 via `@tailwindcss/postcss`; theme variables in `app/globals.css`
- Code preview/editing: `@monaco-editor/react` 4.7.0
- Celebration effect: `canvas-confetti` 1.9.4
- Tests: Node built-in `node:test` and `node:assert/strict`
- Runtime used for the verification run: Node **v24.18.0**
- Build tooling: Next/Turbopack; `next.config.mjs` only sets the Turbopack root

Dependency policy risk:

- Several packages use `latest` rather than pinned ranges: `next`, `react`, `react-dom`, `@google/genai`, `eslint`, `eslint-config-next`, `postcss`, `tailwindcss`. **Verified** in `package.json`.
- `package-lock.json` exists, so installs are reproducible only when the lockfile is respected.

Provider surface **verified** in code:

- Google Gemini, Anthropic Claude, OpenAI, Groq, DeepSeek, xAI Grok, Moonshot AI (Kimi), Mistral AI, Together AI, Perplexity, OpenRouter, Ollama.
- Ollama is implemented as an OpenAI-compatible client pointed at `http://localhost:11434/v1`.

No database dependency, ORM, auth library, or server persistence package was found.

---

## 3. Project architecture

### 3.1 Client UI

- `app/layout.js` — root layout, metadata, favicon, global CSS import.
- `app/page.js` — the entire main workspace UI and most client behavior. **2,768 lines** at inspection. It contains:
  - Left sidebar: project room, project list, council roster, budget indicators, theme toggle, links
  - Center: fresh-room starter state, transcript, council state, composer
  - Right drawer: Project Work board, plan preview, file explorer, refinement input
  - Settings: full-screen Connections/Team roles modal, Prompt Parameters modal, Advanced Settings drawer
- `app/project-work.js` — project memory and task board component:
  - `vibe_hatch_work_<project>` localStorage record with `memory` and `tasks`
  - Task states: `proposed → approved → working → review → done`, with `rejected → proposed`
  - Manual state transitions only; it does not execute an agent

The client is a single large component rather than a component library. No evidence was found of a deliberate componentization decision; this is simply the current architecture.

### 3.2 API routes

| Route | Purpose | Key behavior |
|---|---|---|
| `app/api/chat/route.js` | Single-role chat | Uses selected role provider/model; prunes conversation to last 8 messages; supports modes and stack tags; **falls back to server environment keys** if no BYOK key |
| `app/api/council/route.js` | Multi-role council | Two rounds plus decision; NDJSON streaming; 20-second timeout per generation; no retries; per-role failure tolerance; final decision from Atlas, or the first successful role if Atlas failed |
| `app/api/compile/route.js` | Implementation plan and legacy prompt compiler | Current uncommitted `implementation_plan` mode plus older prompt-template compilation; 105-second plan timeout; plan output budget 12,000 tokens |
| `app/api/models/route.js` | Live model catalog | Uses the browser-supplied key for one upstream request; 12-second timeout; returns normalized list |
| `app/api/generate/route.js` | Legacy Google-only specification generation | No current client reference found |
| `app/api/brainstorm/route.js` | Legacy Google-only idea helper | No current client reference found |

`docs/council-api.md` records the council contract: JSON request, NDJSON response events (`reply`, `complete`, `error`), validation errors as JSON 400, 90-second deployment duration, and preservation of successful replies when another role fails.

### 3.3 Shared libraries

- `lib/council-validation.js` — role definitions, provider allowlist, request validation, context/prompt builders for cross-examination and decision.
- `lib/provider-models.js` — provider model endpoints, model-list request validation, normalization (OpenAI-style, Anthropic, Google, Ollama), 300-model cap.
- `lib/build-handoff.js` — deterministic Markdown decision handoff from project name, decisions, messages, and project context.
- `lib/prompt-helpers.js` — `<file path="...">` parsing, file-tree construction, tag validation, Markdown cleanup for display.

### 3.4 Storage model

**Verified localStorage keys:**

| Key | Contents | Persisted? |
|---|---|---|
| `vibe_hatch_key_<provider>` | BYOK provider keys | Yes, browser only |
| `vibe_hatch_role_assignments` | Role → provider/model assignments | Yes |
| `vibe_hatch_models_<provider>` | Cached live model catalog | Yes |
| `vibe_hatch_decisions_<project>` | Recorded decisions per project | Yes |
| `vibe_hatch_work_<project>` | Project memory and task board | Yes |
| `vibe_hatch_theme`, prompt mode/detail/agent, budgets, daily usage | UI/settings/usage state | Yes |
| Project list (`folders`) | Project names | **No — in React state only** |
| Conversations (`folderChats`) | Chat transcripts per project | **No — in React state only** |
| Plan versions (`folderVersions`) | Generated Markdown plans per project | **No — in React state only** |

This is an important distinction: the documentation says state is “browser memory/local storage,” but only decisions, task-board memory, assignments, keys, settings, and usage actually survive a reload. Project rooms, chats, and generated plans do not.

Keys are stored in browser localStorage and are sent to the application server per user-initiated request. They are not server-persisted or logged intentionally, but “browser-local” does not mean the key never reaches the server.

### 3.5 Deployment

- Next.js App Router deployed on Vercel according to existing docs.
- Council route declares `maxDuration = 90`; compile plan route declares `maxDuration = 120`.
- A deployed Vercel instance cannot reach a user’s local Ollama server. This is documented and consistent with the architecture.

---

## 4. Completed features

### 4.1 Committed and verified in source

- **AI Studio project rooms** — per-project chat state, project switching, rename/add room.
- **Four-role council roster** — Atlas, Mira, Kai, Noor, with role descriptions, accents, and model labels.
- **Role/provider/model assignment** — per-role provider and model, persisted in localStorage; same model may be reused across roles.
- **Multi-model council rounds** — two rounds (independent view, cross-examination) plus final decision.
- **Partial council failure handling** — `Promise.allSettled`; successful replies survive failures; `failures` list returned; summary can be `null`; summarizer identity reported.
- **NDJSON streaming** — role replies appear as they complete; client handles partial lines.
- **Correct summarizer badges** — the summary is attributed to the role that actually summarized, not always Atlas.
- **OpenRouter as a first-class BYOK provider** — UI, chat, council, and compile routes.
- **Live provider model catalogs** — `/api/models`, cached in localStorage, with `PROVIDER_MODELS` presets as fallback; free-form model IDs accepted.
- **Full-screen Connections/Team roles settings** — scrollable, sticky action bar.
- **Decision handoff** — copy/download a deterministic Markdown task via `lib/build-handoff.js`; includes latest council decision, decisions, project memory, assumptions, and open questions.
- **Project Board as a closed-by-default drawer**.
- **Project memory and task board** — manual proposals, approval, work, review, done/reject transitions; persisted per project.
- **Prompt generator legacy features still present** — intent modes, prompt modes, detail levels, agent targets, stack selection, Red Team instructions, prompt quality analysis, follow-up prompt library.
- **File Explorer / Monaco editor** — parses `<file>` tags from generated output, builds a tree, allows live edits inside the stored checkpoint.
- **Token/request reminders** — daily BYOK budget indicators and response token count.
- **Dual theme** — dark default and light variant with shared CSS variables; “Opal” / “Void” theme labels.
- **26 Node tests passing** — validation, council prompts, model normalization, prompt/file helpers. Verified on 2026-12-14.

### 4.2 Present but uncommitted at inspection

These are implemented in the working tree, not in `HEAD`:

- **Dedicated `implementation_plan` compile mode** in `app/api/compile/route.js`:
  - Separate system prompt requiring 11 sections: goal/requirements, user flows, non-goals, architecture rationale, data models, file structure, ordered tasks with acceptance criteria, testing, deployment/rollback, risks/dissent, assumptions/open questions.
  - Uses selected role provider/model and project context.
  - Supports zero recorded decisions.
  - Supports full-document refinement from an existing plan.
  - Rejects missing keys, missing context, output-limit truncation, content-filter/error finishes.
- **Plan generation UI** in `app/page.js`:
  - “Generate implementation plan (.md)” uses the current role assignment and conversation.
  - Opens Project Work to the Spec Sheet.
  - Supports checkpoints, copy, download as `vibe-hatch-implementation-plan.md`, and refinement.
- **Composer/UX refinements** in the working tree:
  - Single composer for both single-role send and council;
  - “up to N requests” council estimate;
  - starter prompts; response usage disclosure; mobile sidebar behavior;
  - dark/light scrollbar styling and contrast-token changes in `app/globals.css`.
- **Handoff drafts** at repository root and under `handoff/` describing the plan flow, verification, and a known project-switch race.

The existing handoff documents state that a controlled local-browser pass generated a zero-decision plan, previewed it, downloaded byte-identical Markdown, and previewed a revision. They also state that simulated provider calls covered adapters and output-limit errors, while live Ollama plan generation timed out at 105 seconds with two installed models.

---

## 5. Current development progress

### 5.1 Git timeline

**Verified:**

- 54 commits total.
- First commit: `25cd8dd` — `Ready for launch: Vibe Hatch v1.0` (2026-07-15).
- The project then evolved from a prompt generator into the current AI product-team workspace through August 2026 and December 2026 commits.
- December work includes:
  - `418c6dd` AI Studio project rooms
  - `f3c39dd` AI Studio home redesign
  - `b75fde8` contextual project board
  - `f1f5f50` multi-model council rounds
  - `9afdc12` team-room handoff workflow
  - `f5ec8dc` OpenRouter + council hardening
  - `edf6b70` scrollable full-screen settings
  - `417651f` live provider models, custom model IDs, full-screen settings
  - `8527991` “Fix Multi Channel Flow”
  - `6508973` council streaming, handoffs, build reliability
  - `44fd3b3` project memory, task board, approval workflow

The many `Update page.js` commits on 2026-12-11 are not individually reconstructed here; their exact intent is not recoverable from messages alone.

### 5.2 Working-tree state

**Modified:**

- `app/api/compile/route.js` — implementation-plan mode
- `app/page.js` — plan UI, composer, preview/refinement, removal of the old compile/refine flow
- `app/globals.css` — theme/scrollbar/contrast changes
- `handoff/CURRENT_STATE.md` — plan verification notes
- `.next/dev/**` — tracked build/dev artifacts, modified by local runs

**Untracked:**

- `.serena/.gitignore`, `.serena/project.yml`
- `DESIGN.md`
- `handoff-composer-screenshot-review.md`
- `handoff-council-plan-to-task-approval.md`
- `handoff-markdown-plan-project-switch-race.md`
- `handoff/handoff-plan-preview-refinement.md`

Do not stage `.next` artifacts. Do not overwrite or delete the untracked handoff drafts; they are part of the current context.

### 5.3 What is actually shippable

- **Committed baseline:** council, project rooms, decisions, board, live models, OpenRouter, handoff export. This is the state represented by `44fd3b3`.
- **Current working tree:** adds implementation-plan generation and refinement, but has a known project-switch race and no live BYOK verification.
- **Not yet shippable as a complete workflow:** plan → proposed task → explicit approval. The board currently requires a human to type a task manually; it does not ingest a plan.

---

## 6. Incomplete features

**Verified as absent or incomplete:**

1. **Plan-to-task approval flow**
   - No code creates a task candidate from a generated plan.
   - `ProjectWork` has no plan prop, plan version reference, or “propose from plan” action.
   - `handoff-council-plan-to-task-approval.md` describes this as pending UI/backend work.

2. **Plan retention**
   - Generated plans live in `folderVersions` React state only.
   - Reloading the page loses all plans.
   - Renaming a project moves in-memory plan versions but does not persist them.
   - The handoff draft explicitly asks for a stable project-local plan version reference.

3. **Project/conversation persistence**
   - No database, server storage, or account model exists.
   - Project names and conversations are not written to localStorage.
   - Server-side persistence is recommended by existing docs but not implemented.

4. **Live BYOK end-to-end verification**
   - No paid provider calls were verified in-session.
   - Council, plan generation, custom typed model IDs, live model loading, and handoff downloads still need a real-key walkthrough with user permission.
   - Live Ollama plan generation timed out at 105 seconds in prior notes.

5. **Production build confirmation**
   - Existing documents conflict: one says `npm run build` failed on a Google Fonts download for Plus Jakarta Sans; a newer handoff says the final build passed on Windows with Node 24.18.0. This reconstruction did not rerun the build, so production-build status is **not independently verified at the current dirty working tree**.

6. **OpenCode integration beyond export**
   - The app does not inspect a local repository, run OpenCode, or ingest diffs/test output.
   - `lib/build-handoff.js` and the docs explicitly describe export-only behavior.

7. **Local Ollama companion**
   - A deployed app cannot reach the user’s `localhost`; no companion or mediated import/export flow was found.

8. **Pre-call token/cost estimate**
   - The UI shows “up to N requests” for council. It does not estimate token cost or currency before a round. This is listed as an alternative next feature in existing docs.

9. **Dedicated mobile/accessibility pass**
   - Existing review notes flag contrast, focus, unlabeled icons, long model-name truncation, branding inconsistency, and small-screen composer crowding. These are not code-confirmed defects, but they are documented review items.

---

## 7. Known bugs and technical debt

### 7.1 Known bug: plan result can land in the wrong project

**Evidence:** `handoff-markdown-plan-project-switch-race.md` describes it; the current `requestImplementationPlan` in `app/page.js` confirms the mechanism.

Reproduction:

1. Start implementation-plan generation in project A.
2. Switch to project B before the compile response arrives.
3. When A’s response arrives, `setVersions(newVersions)` and `setCurrentVersionIdx(...)` update the currently displayed project, so A’s plan appears in B.

The completion is not bound to the initiating project. This is a release blocker for the uncommitted plan workflow.

Expected behavior:

- B remains unchanged.
- Returning to A shows A’s plan.
- A delayed response must never mutate another project’s versions.

### 7.2 Data-loss behavior on reload

**Verified:**

- Project list, conversations, and plan versions are React state only.
- Only decisions, project memory/tasks, role assignments, keys, model caches, settings, and usage survive a reload.
- A user can lose a whole discussion and every generated plan by refreshing the page.

This is both a product gap and a reliability bug relative to the product’s “project room” concept.

### 7.3 Repository hygiene

- `.next/` is listed in `.gitignore` but is **tracked** in Git history and currently dirty. `git status` shows many modified `.next/dev` files.
- The first commit `25cd8dd` included `.env.local`; commit `418c6dd` removed it from the tree. Removal from HEAD does **not** remove it from Git history. The former contents are unknown because `.env.local` was deliberately not read. Treat any key that was ever stored there as potentially exposed and rotate it if it was real.
- `.serena/` is untracked local tooling state.

### 7.4 Legacy and inconsistent code paths

- `app/api/generate/route.js` and `app/api/brainstorm/route.js` are Google-only legacy routes with no current client reference found.
- `app/api/chat/route.js` and the legacy compile path fall back to server environment keys, while council is BYOK-only. This contradicts a strict “no server keys” privacy model.
- The UI still contains a legacy free-tier quota display and an unreachable limit-exhaustion modal (`setIsLimitModalOpen(true)` is not called anywhere).
- The intent tabs are hidden with `hidden` classes, but `intentMode`, `intentChats`, `intentVersions`, and `switchIntent` remain. This is legacy prompt-generator state alongside the newer project-room state.
- The prompt compiler’s old `handleRefinePrompt` flow was removed in the working tree; the current refinement is plan-specific. Some prompt-mode/detail/agent controls remain visible and stored even though plan generation uses a dedicated fixed system prompt, so their effect on plan output is limited or absent.
- `app/page.js` has an `import` statement midway through the file (after constants). ESM hoists it and it works, but it is stylistically unusual and hurts readability.
- `npm test` emits `MODULE_TYPELESS_PACKAGE_JSON` warnings because `package.json` does not declare `"type": "module"`. Tests pass despite the warning.

### 7.5 Documentation inconsistencies

- Test count is described as 24 in older handoff docs; the actual suite now reports **26 passing tests**.
- Build status is contradictory across docs (font download failure vs successful build).
- `PROJECT_OVERVIEW.md` mixes older and newer descriptions; its “Current implementation update” supersedes older text, but later sections still describe the single-role interview/prompt-compiler model.
- There is **no root `README.md` and no repository `AGENTS.md`**. The only README is `handoff/README.md`. This reconstruction did not assume any missing instructions.
- Multiple overlapping handoff drafts exist at root and in `handoff/`; they describe the same plan work from slightly different angles and some are untracked.

### 7.6 Dependency / tooling debt

- Unpinned `latest` dependencies.
- No TypeScript or schema validation on browser payloads beyond route-level checks.
- `npm run lint` is present in `package.json`, but no ESLint config file was found and the command was not run. Its status is **unverified**.
- Tests cover pure helpers and validation, not rendered UI, persistence, provider calls, or the project-switch race.
- The main UI is 2,768 lines in one component; extracting state/persistence helpers would make race tests and future changes safer.

---

## 8. Important files and directories

### Application

| Path | Why it matters |
|---|---|
| `app/page.js` | Main workspace, state, council/plan/chat handlers, settings, preview, project switching |
| `app/project-work.js` | Project memory and task board; localStorage persistence per project |
| `app/layout.js` | Root layout and metadata |
| `app/globals.css` | Tailwind v4 setup, theme tokens, typography, scrollbars, utility overrides |
| `app/api/chat/route.js` | Single-role chat and provider adapters |
| `app/api/council/route.js` | Two-round council, streaming, partial failures |
| `app/api/compile/route.js` | Implementation-plan mode (uncommitted) and legacy prompt compiler |
| `app/api/models/route.js` | Live provider model catalog |
| `app/api/generate/route.js` | Legacy Google-only route, no current client reference |
| `app/api/brainstorm/route.js` | Legacy Google-only route, no current client reference |

### Shared logic

| Path | Why it matters |
|---|---|
| `lib/council-validation.js` | Roles, allowlist, validation, prompt builders |
| `lib/provider-models.js` | Model endpoints and normalization |
| `lib/build-handoff.js` | Deterministic OpenCode-style decision handoff |
| `lib/prompt-helpers.js` | `<file>` parsing, file tree, validation, Markdown display |

### Tests

| Path | Covers |
|---|---|
| `tests/council.test.mjs` | Council validation, context, cross-examination and decision prompts |
| `tests/provider-models.test.mjs` | Model request validation and normalization |
| `tests/helpers.test.mjs` | File-tag parsing, file tree, validation, Markdown cleanup |

### Documentation

| Path | Role |
|---|---|
| `PROJECT_OVERVIEW.md` | Product direction, current council behavior, limitations, release workflow |
| `DESIGN.md` | UI/design constraints, theme and visual verification guidance |
| `docs/council-api.md` | Council API contract and reliability semantics |
| `handoff/README.md` | Reading order for handoff files |
| `handoff/OPENCODE_PROMPT.md` | Takeover prompt and constraints |
| `handoff/CURRENT_STATE.md` | Implementation state and verification notes |
| `handoff/OPENCODE_NEXT_TASK.md` | Previously recommended next tasks |
| `handoff/handoff-plan-preview-refinement.md` | Plan preview/refinement verification |
| `handoff-composer-screenshot-review.md` | Composer/UI review notes |
| `handoff-council-plan-to-task-approval.md` | Intended plan → approved task milestone |
| `handoff-markdown-plan-project-switch-race.md` | Known plan/project race and release blocker |

### Configuration and environment

- `package.json` — scripts, dependencies
- `next.config.mjs` — Turbopack root
- `postcss.config.js`, `tailwind.config.js`
- `.env.example` — provider key names for deployment environments
- `.env.local` — present locally and ignored; **not read**. Do not print, commit, or modify it.
- `.gitignore` — ignores `node_modules`, `.next`, and `.env.*` except `.env.example`; note that `.next` is nevertheless tracked historically.
- `.serena/` — local Serena tooling state, untracked.

---

## 9. Development conventions

### From existing repository guidance

- Read the existing handoff docs before editing.
- Inspect Git status/log and preserve unrelated work.
- Make targeted changes; do not rewrite working UI or unrelated architecture.
- Keep council BYOK-only; do not add server-side provider-key fallbacks for council.
- Never log, print, commit, or expose API keys or `.env.local`.
- Do not claim live provider verification without actually running it with the user’s key and explicit permission.
- Do not claim a command passed unless it was actually executed.
- Update `handoff/` when implementation direction, API contracts, or verification results change.
- Keep `.next` out of commits; restore tracked artifacts with `git checkout -- .next` if needed.
- Verification commands: `npm test --silent`, `npm run build --silent`.

### Observed code conventions

- JavaScript/JSX, no TypeScript.
- Single quotes, semicolons, 2-space indentation in most files.
- Tailwind utility classes plus CSS variables such as `var(--text-main)`, `var(--choice-bg)`, `var(--input-border)`.
- Dark theme is default; light theme uses `.light-mode` overrides in `app/globals.css`.
- Product terminology is deliberately consistent: Atlas/Mira/Kai/Noor, “Team room,” “Ask council,” “Project Work,” “Record decision,” “Generate implementation plan (.md)”.
- Tests are plain `node:test` files under `tests/`, run explicitly by the `npm test` script.

### Design conventions

From `DESIGN.md` and `app/globals.css`:

- Source of truth for typography/theme is `app/globals.css`.
- Plus Jakarta Sans is the documented font, green accent, dark default, light variant. **Current code note:** `app/layout.js` sets the font variable to Arial, so the rendered app currently uses Arial. See `workstreams/UI_UX.md` for the discrepancy.
- Preserve Connections and Team roles as distinct settings tabs.
- Preserve council phase labels: Initial view, Cross-examination, Council decision.
- For shared UI changes, inspect both themes and narrow/wide widths, keyboard focus, and populated/empty states.
- Mock provider responses or use local fixtures for visual checks.

---

## 10. Previous architectural decisions (evidence-backed)

| Decision | Evidence |
|---|---|
| BYOK keys live in browser localStorage and are sent per request; council has no server-key fallback | `app/page.js` key handling, `lib/council-validation.js`, `tests/council.test.mjs`, council route, existing docs |
| Council uses two independent rounds plus a final decision, not unlimited debate | `app/api/council/route.js`, `PROJECT_OVERVIEW.md`, `docs/council-api.md` |
| Successful role replies survive other-role failures; summary may be null | `Promise.allSettled` in council route, docs, tests |
| Council streams NDJSON because a full round takes time | `docs/council-api.md`, council route headers, client reader loop |
| Live model catalogs are preferred; built-in presets are only fallback; model IDs are free-form | `lib/provider-models.js`, `app/api/models/route.js`, role settings UI, tests |
| OpenRouter is a first-class provider, not a separate mode | Provider switch in chat/council/compile, settings, committed `f5ec8dc` |
| Project Board is a closed-by-default drawer | `app/page.js` `isPreviewOpen` default `false`, existing docs |
| OpenCode handoff is export-only; the app does not control a local repository | `lib/build-handoff.js`, `PROJECT_OVERVIEW.md`, `OPENCODE_PROMPT.md` |
| Project memory and tasks are manual and browser-local | `app/project-work.js`, decisions/work localStorage keys, docs |
| No server persistence until the product needs multi-device use or sharing | Existing docs state this; no DB dependency or persistence layer found |
| Implementation plans use a dedicated compile mode rather than the legacy prompt compiler | Uncommitted `app/api/compile/route.js` diff and plan handoff docs |
| A full implementation plan must distinguish confirmed requirements, assumptions, and dissent, and may exist with zero decisions | `implementationPlanSystem` in compile route, plan handoff docs |

Not established:

- Why the project moved from the original “Vibe Hatch v1.0” launch to the current council model. The commit sequence shows the transition, but design rationale beyond commit messages is not recorded.
- Whether `app/api/generate` and `app/api/brainstorm` are intentionally kept as fallbacks or simply dead legacy code. No current caller was found.
- Whether the project intends to keep the legacy prompt-compiler UI long-term. It remains present while plan generation uses a separate fixed system prompt.

---

## 11. Recommended next steps

Ordered by risk and evidence. Do not start these without user approval.

### Priority 0 — Preserve and review the current working tree

- Review the uncommitted plan diff before staging anything.
- Keep `.next` out of staging.
- Decide whether the current plan work should be one commit or split into backend/UI/verification commits.
- Do not overwrite the untracked handoff drafts.

Acceptance: the intended diff is understood, unrelated/generated files are excluded, and no existing work is lost.

### Priority 1 — Fix the plan project-switch race before calling the feature complete

Recommended implementation direction:

- Capture the initiating project and a request identifier when `requestImplementationPlan` starts.
- Store the result against that project’s version list, not against whatever project is currently displayed.
- If the user has switched away, do not overwrite the active project; keep A’s result in A’s state.
- Add a regression test. Because the UI is monolithic, either extract a pure “apply plan result to project state” helper or add a browser test with a delayed mocked compile response.
- Re-run the delayed-response scenario: start in A, switch to B, let A resolve, verify B unchanged and A populated.

Acceptance: delayed response for A never changes B; returning to A shows A’s plan; reload behavior is either explicitly documented as unsupported or fixed in the same effort.

### Priority 2 — Decide and implement persistence

Two viable directions, both consistent with existing constraints:

- **Browser-local completion:** persist `folders`, `folderChats`, and `folderVersions` per project in localStorage, with quota/error handling and explicit backup/restore later.
- **Server-side persistence (documented recommendation):** add a real project/conversation store, keep BYOK keys browser-only, never persist or log keys, and define migration from existing localStorage data.

Acceptance: projects, conversations, decisions, tasks, and plan versions survive reload; no key is written server-side; clearing browser storage has a documented effect.

### Priority 3 — Complete plan → task approval

Per `handoff-council-plan-to-task-approval.md`:

- Define the contract for Markdown, task candidates, generation errors, and a stable project-local plan version reference.
- Let the builder propose one editable task from the plan with scope, owner, and testable criteria.
- Require explicit approval.
- Preserve the source plan version after reload or regeneration.
- Keep manual approval semantics; do not let an agent execute work automatically.

Acceptance: a reviewer can explain what to build, what to leave out, and how to verify the task using only the plan and approved task.

### Priority 4 — Run the live BYOK verification with explicit permission

Cover at minimum:

- One real council round with mixed providers or partial failure.
- Correct role/provider/model badges, including the actual summarizer.
- A typed custom model ID not in any preset.
- “Load live models” for the user’s provider.
- Plan generation, preview, byte-identical download, and refinement.
- Decision handoff copy/download end to end.

Do not run paid calls without the user’s key and explicit go-ahead. Record actual results in `handoff/CURRENT_STATE.md`.

### Priority 5 — Repository and security cleanup

- Rotate any key that may ever have been in the historically committed `.env.local`; confirm with the user before opening or discussing its contents.
- Stop tracking `.next` going forward; restore/ignore generated artifacts deliberately.
- Pin dependency versions and respect the lockfile.
- Decide whether to delete or intentionally retain the unused Google-only routes and the unreachable free-tier limit UI.
- Add a root `README.md` and a repository `AGENTS.md` if the project wants durable repository guidance. Currently only `handoff/README.md` exists.
- Consolidate overlapping handoff drafts into the canonical `handoff/` set.
- Reconcile the 24-vs-26 test count and the conflicting build-status statements.
- Verify `npm run lint` actually works under Next 16.

### Priority 6 — Mobile/accessibility and product polish

Using the existing screenshot review notes:

- Re-check the council result, Project Board, API Configuration, loading/error states, and 390px layouts.
- Address contrast, unlabeled icon controls, long model-name wrapping, and the “Vibe Hatch AI” vs “Vibe Hatch Code” naming inconsistency.
- Consider the documented Atlas scope-challenge prompt improvement.
- Keep the current visual system; do not refactor unrelated UI.

---

## 12. Verification log and open questions

### Commands actually run during this reconstruction

```powershell
git status --short
git branch -a
git log --oneline -30
git rev-parse HEAD origin/main
git diff --stat -- app lib tests docs handoff package.json PROJECT_OVERVIEW.md DESIGN.md
npm test --silent
node -e "..."   # read installed next/react/ai versions and Node version
rg --files -g 'AGENTS.md' -g 'README.md' (excluding dependencies/build output)
```

Test result on 2026-12-14:

```text
tests 26
pass 26
fail 0
```

Not run:

- `npm run build` — not rerun because `.next` is tracked and already dirty, and no source change was authorized.
- `npm run lint` — no ESLint config was found; status unverified.
- Any live/paid provider call.
- Any browser interaction test.

### Open questions

1. Should project/chat/plan data be browser-local or server-side? Existing docs recommend server-side eventually, but the current product still works locally.
2. Should generated plans be retained per project, or is each plan a disposable artifact? Current state implies retention is intended, but it is not persisted.
3. Is the plan → task approval milestone still the intended next product step, or should reliability/persistence come first?
4. Are `api/generate` and `api/brainstorm` intentionally retained? No current UI references them.
5. Is the prompt-compiler UI still a product surface, or is the implementation-plan flow replacing it? Both currently coexist.
6. What was in the historically committed `.env.local`, and was any real credential exposed? Contents were not read; rotation should be considered.
7. Which build status is current: the earlier Google Fonts failure or the later successful Windows build? A fresh build at the current dirty tree is needed to know.

### Bottom line

The committed product is a working BYOK council workspace with project rooms, decisions, a manual task board, live model selection, and Markdown handoff export. The immediate unfinished work is the uncommitted implementation-plan flow: it needs the project-switch race fixed, persistence decided, and a real-key verification pass before it can be treated as complete. The next product milestone described by the repository is converting an approved plan into an explicitly approved task, but only after the current plan work is made reliable.
