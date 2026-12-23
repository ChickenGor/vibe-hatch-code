# PRODUCT & ROADMAP — Product Strategy Workstream

> Context reconstructed from the repository on 2026-12-14. The original Codex conversation is unavailable; this is not a transcript or a claim about prior product discussions.

## Workstream charter

This workstream owns:

- Product vision and target user.
- Feature planning and scope.
- Development roadmap and sequencing.
- Feature prioritisation and trade-offs.
- Acceptance definitions for product milestones.

It does **not** own API implementation, visual execution, or release verification. Use [AI_BACKEND.md](AI_BACKEND.md), [UI_UX.md](UI_UX.md), and [QA_RELEASES.md](QA_RELEASES.md) for those lenses.

## Read first

1. [HANDOFF.md](../HANDOFF.md) — shared project facts.
2. [workstreams/README.md](README.md) — operating rules.
3. `PROJECT_OVERVIEW.md` — existing product direction and non-goals.
4. `handoff-council-plan-to-task-approval.md` — intended plan-to-task milestone.

## Product definition

**Verified from existing docs and code:**

Vibe Hatch Code is a BYOK AI product-team workspace. A founder:

1. Creates or selects a project room.
2. Connects their own provider keys.
3. Assigns providers/models to Atlas, Mira, Kai, and Noor.
4. Discusses an idea with one role or asks the council.
5. Gets independent views, cross-examination, and a final decision.
6. Records decisions and writes a Markdown implementation plan.
7. Exports a decision handoff or plan for a coding agent such as OpenCode.

The product is intentionally not a single chatbot. The value proposition is structured disagreement, a decision, and an actionable artifact.

Target user: a founder or small product team making product/technical decisions with their own model access. **Documented**, not independently validated through user research in this repository.

## Current product surface

| Capability | Status | Evidence |
|---|---|---|
| Project rooms with per-project chat | Committed | `app/page.js`, commit `418c6dd` |
| Four-role council roster | Committed | `app/page.js`, `lib/council-validation.js` |
| Per-role provider/model assignment | Committed | `app/page.js`, localStorage assignments |
| Two-round council + final decision | Committed | `/api/council`, `PROJECT_OVERVIEW.md` |
| Partial council failure handling | Committed | `Promise.allSettled`, failures list |
| Recorded decisions | Committed | localStorage per project |
| Project memory + task board | Committed | `app/project-work.js`, commit `44fd3b3` |
| Live provider model catalogs | Committed | `/api/models`, `lib/provider-models.js` |
| OpenRouter support | Committed | Chat/council/compile/settings |
| Decision handoff export | Committed | `lib/build-handoff.js` |
| Full implementation-plan generation | Uncommitted | Working-tree `/api/compile` plan mode + UI |
| Plan preview/download/refinement | Uncommitted | Working-tree `app/page.js` |
| Plan-to-task approval | Not implemented | Board tasks are manually created |
| Persistence across reload | Partial | Chats, projects, plans are memory-only |
| Live BYOK verification | Not completed | No paid/live run recorded |
| OpenCode diff/test ingestion | Not implemented | Export-only handoff |
| Shared/multi-user collaboration | Not implemented | Browser-local model |

## Roadmap

The sequence below is a recommendation based on risk and dependencies, not recovered history.

### Phase 0 — Stabilise the current plan work

Goal: make the uncommitted implementation-plan feature safe to keep.

- Review the current diff and preserve it.
- Fix the project-switch race before treating the feature as complete.
- Decide whether the plan feature should be committed as one change or split.
- Run a focused live verification with user permission.

Product acceptance:

- A user can generate a plan from a discussion with zero or more decisions.
- The plan previews, downloads, and refines correctly.
- A delayed result never appears in another project.
- A failed generation preserves existing work and shows a useful error.

### Phase 1 — Retain the user’s work

Goal: stop losing projects, conversations, and plans on reload.

Decision required: browser-local completion or server-side persistence.

- Browser-local: persist `folders`, `folderChats`, and `folderVersions`; handle quota and migration.
- Server-side: add a project/conversation store while keeping BYOK keys browser-only.

Product acceptance:

- Projects, conversations, decisions, tasks, and plan versions survive reload.
- Clearing browser storage has an explicit, documented consequence.
- No provider key is persisted server-side.

### Phase 2 — Turn a plan into approved work

Goal: complete the workflow described in `handoff-council-plan-to-task-approval.md`.

- The builder proposes one editable task from the plan.
- The task has scope, owner, and testable acceptance criteria.
- The user explicitly approves it.
- The task retains a stable reference to the source plan version after reload/regeneration.

Product acceptance:

- A reviewer can explain what to build, what to leave out, and how to verify the task using the plan and approved task alone.
- No agent executes work automatically from approval.

### Phase 3 — Verify and release

Goal: make the product trustworthy enough to ship.

- Live BYOK walkthrough with real keys.
- Fresh build and deployment verification.
- Mobile and accessibility review.
- Release notes that state what is verified and what remains manual.

### Phase 4 — Expand the workflow

Candidates, not commitments:

- Before-round token/cost estimate.
- Ingest OpenCode diffs/test output back into the project.
- Local companion for Ollama when deployed.
- Project backup/restore and import/export.
- Multi-device or shared project rooms, only if user demand justifies server persistence.
- Evaluation of council quality against a single strong model or self-critique baseline.

## Prioritisation criteria

Use these in order:

1. **User trust and data safety** — losing a plan or discussion is worse than missing a feature.
2. **Release risk** — a known race or unverified paid path blocks a confident release.
3. **Workflow completeness** — plan → task → approval is the current product gap.
4. **Evidence of need** — prefer needs visible in the existing docs and code over speculative features.
5. **Reversibility** — prefer browser-local or export-only changes until multi-device demand is proven.
6. **Effort and dependency** — avoid starting a UI feature before its contract is defined.

## Open product questions

1. Who is the primary user for the next milestone: solo founder, small team, or agency?
2. Is browser-local persistence acceptable for the near term, or is server persistence required for trust?
3. Are generated plans durable project artifacts, or disposable outputs? Current state implies durable, but does not persist them.
4. Should the legacy prompt-compiler UI remain alongside implementation plans?
5. Is the product selling model diversity, decision quality, handoff quality, or all three?
6. Should the app show estimated token/currency cost before a council round?
7. What evidence would prove the council is better than one strong model?
8. Are shared accounts and collaboration explicitly out of scope until later?

## Non-goals

From existing docs, still applicable unless the user changes direction:

- Hosting a shared application API key for all users.
- Spending user money without an explicit user action.
- Treating model names as permanent hardcoded truth.
- Directly reaching a Vercel user’s local Ollama instance.
- Automatically executing work in a user’s repository from the hosted app.
- Making agents debate indefinitely without a decision, open question, or next action.

## Cross-workstream links

- API feasibility and contract: [AI_BACKEND.md](AI_BACKEND.md)
- Interaction design for plan/task approval: [UI_UX.md](UI_UX.md)
- Release acceptance and regression checks: [QA_RELEASES.md](QA_RELEASES.md)
- Coordination and sequencing: [MAIN_CONVERSATION.md](MAIN_CONVERSATION.md)

## Evidence limits

- No user research, analytics, revenue data, or prior Codex product discussion was found.
- Product recommendations above are explicit recommendations, not recovered decisions.
- “Live verification pending” is based on the absence of recorded live runs, not proof that no external run ever happened.
