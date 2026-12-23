# MAIN CONVERSATION — Project Coordination Workstream

> Context reconstructed from the repository on 2026-12-14. The original Codex conversation is unavailable; nothing here claims to reproduce it.

## Workstream charter

This workstream owns:

- Overall project coordination.
- General project discussions.
- Cross-functional decisions.
- Project-wide priorities and sequencing.
- Keeping the other four workstreams aligned.

It does **not** own detailed product discovery, API implementation, visual design, or release testing. Those belong to the corresponding workstreams.

## Read first

1. [HANDOFF.md](../HANDOFF.md) — shared project facts.
2. [workstreams/README.md](README.md) — workstream map and operating rules.
3. `PROJECT_OVERVIEW.md` — existing product context.
4. Current `git status` and recent `git log`.

Do not assume the original Codex conversations still exist or that their decisions are recoverable. Use repository evidence and label recommendations as recommendations.

## Current project snapshot

**Verified at inspection:**

- Branch `main`, HEAD `44fd3b3` (`Add project memory, task board, and approval workflow`).
- Locally cached `origin/main` matches HEAD.
- Working tree is dirty:
  - Modified: `app/page.js`, `app/api/compile/route.js`, `app/globals.css`, `handoff/CURRENT_STATE.md`, tracked `.next/dev/` files.
  - Untracked: `HANDOFF.md`, `DESIGN.md`, `.serena/`, and several handoff drafts.
- The implementation-plan feature exists in the working tree but not in `HEAD`.
- `npm test --silent` passes 26 tests.
- No production build or live paid-provider run was performed during this reconstruction.
- The app’s core committed baseline is a BYOK AI council workspace with projects, decisions, a manual task board, live model selection, and export-only handoff.

Full evidence: [HANDOFF.md](../HANDOFF.md).

## Cross-functional decision log

Only decisions supported by repository evidence belong here. Status meanings: **Accepted** = implemented and consistently reflected in code/docs; **Provisional** = current behavior, not a confirmed long-term choice; **Open** = not decided.

| Decision | Status | Evidence / note |
|---|---|---|
| BYOK is the product model | Accepted | Keys stored in browser localStorage; council validation requires a user key for keyed providers |
| Council uses two rounds plus a final decision | Accepted | `/api/council`, `PROJECT_OVERVIEW.md`, `docs/council-api.md` |
| Successful replies survive another role’s failure | Accepted | `Promise.allSettled`; failures list; nullable summary |
| Live model catalogs are preferred, presets are fallback | Accepted | `/api/models`, `lib/provider-models.js`, role settings |
| OpenRouter is a first-class provider | Accepted | Chat, council, compile, settings |
| Handoff is export-only Markdown | Accepted | `lib/build-handoff.js`; no repository execution |
| Project Board is a closed-by-default drawer | Accepted | `app/page.js`; existing docs |
| Project memory/tasks are browser-local and manual | Provisional | `app/project-work.js`; no agent execution |
| Project/chat/plan state should remain browser-local | Open / provisional | Only decisions, tasks, settings, keys, and usage persist; chats/projects/plans do not |
| Implementation plan uses a dedicated compile mode | Proposed, uncommitted | Working-tree `app/api/compile/route.js`; plan handoff docs |
| Server-side persistence is the next architecture step | Recommended, not decided | Existing handoff docs recommend it; no persistence layer exists |
| Legacy prompt-compiler UI should be retired | Open | Legacy controls still coexist with the plan flow |
| Unused Google-only routes should be removed or retained | Open | `/api/generate` and `/api/brainstorm` have no current UI caller |

## Project-wide priority board

This is a coordination view, not a substitute for the detailed area docs.

| Priority | Item | Owner(s) | Status |
|---|---|---|---|
| P0 | Review and preserve the uncommitted plan work before any new edits | MAIN + QA | Awaiting user approval |
| P1 | Fix the plan/project-switch race | UI + QA, contract support from BACKEND | Open; documented release blocker |
| P1 | Decide how projects, chats, and plans persist | PRODUCT + BACKEND | Open |
| P1 | Run live BYOK verification with explicit user permission | QA + BACKEND | Blocked on user key/permission |
| P2 | Complete plan → editable task → explicit approval | PRODUCT + BACKEND + UI | Planned |
| P2 | Confirm a fresh production build and deployment state | QA | Unverified at current tree |
| P2 | Resolve key-history and repository hygiene risks | MAIN + QA | Open |
| P3 | Accessibility/mobile review and legacy UI cleanup | UI + PRODUCT | Backlog |
| P3 | Consolidate overlapping handoff documents | MAIN | In progress |

## Cross-workstream dependencies

- The plan race is primarily UI state handling, but BACKEND can reduce risk by including a project ID and stable plan-version reference in the plan contract.
- Persistence is a PRODUCT decision with a BACKEND design and UI migration path.
- Plan-to-task approval needs a PRODUCT acceptance definition, a BACKEND contract, and a UI flow before QA can test it.
- Live verification requires explicit permission and cannot be simulated into a completion claim.

## Coordination rules

- Keep one workstream per OpenCode session. Load [HANDOFF.md](../HANDOFF.md) plus that workstream file, not every document.
- When a decision affects other areas, record the cross-link instead of copying the whole analysis.
- Do not commit unrelated working-tree changes together. The plan feature and UI polish currently share `app/page.js`.
- Do not stage `.next`.
- Do not open `.env.local` or copy its contents into any document.
- Do not run paid calls without user permission.
- After a verified change, update `HANDOFF.md` and the owning workstream file.

## Open questions for the next coordination pass

1. Should the current plan work be committed as one change, or split into backend/UI/verification commits?
2. Is browser-local persistence acceptable for the next release, or is server-side persistence the release prerequisite?
3. Does the current prompt-compiler UI remain a product surface alongside implementation plans?
4. Are the unused Google-only routes intentionally retained?
5. What is the acceptable release gate for live provider verification?
6. How should workstream ownership be recorded on issues/PRs during the OpenCode migration?

## Recommended next coordination actions

1. Approve or revise the five-workstream structure.
2. Approve the review/fix sequence for the uncommitted plan work.
3. Assign the plan-race fix to UI with a backend-contract note.
4. Ask PRODUCT to decide persistence scope; ask BACKEND to return a design.
5. Schedule live verification only after the user supplies a key and explicit approval.
6. Keep QA as the owner of the release gate, not the implementer of last-minute fixes.

## Related documents

- [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md)
- [AI_BACKEND.md](AI_BACKEND.md)
- [UI_UX.md](UI_UX.md)
- [QA_RELEASES.md](QA_RELEASES.md)
- [HANDOFF.md](../HANDOFF.md)
- `PROJECT_OVERVIEW.md`
- `handoff/README.md`
