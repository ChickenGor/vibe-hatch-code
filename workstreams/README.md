# Vibe Hatch Code — Workstream Context

This folder holds the area-specific context documents for the five development workstreams that were previously organised as separate Codex conversations.

The original five Codex conversations are **not available**. These files do not reconstruct their transcripts or invent prior discussion. They define the workstream structure for OpenCode and reconstruct each area from the current repository, Git history, and the overall [HANDOFF.md](../HANDOFF.md).

## Read order

For any area-specific task:

1. Read [HANDOFF.md](../HANDOFF.md) for shared project facts.
2. Read the relevant workstream file below.
3. Read only the area-specific source files named in that workstream.
4. Check `git status`, `git log`, and the current docs before editing.
5. Do not start implementation until the user approves the work.

## The five workstreams

| # | Workstream | Context file | Primary focus |
|---|---|---|---|
| 1 | MAIN CONVERSATION | [MAIN_CONVERSATION.md](MAIN_CONVERSATION.md) | Project coordination, cross-functional decisions, priorities |
| 2 | PRODUCT & ROADMAP | [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md) | Vision, feature planning, roadmap, prioritisation |
| 3 | AI & BACKEND | [AI_BACKEND.md](AI_BACKEND.md) | Model integrations, API contracts, backend architecture |
| 4 | UI & USER EXPERIENCE | [UI_UX.md](UI_UX.md) | Design system, frontend, interaction, visual consistency |
| 5 | QA & RELEASES | [QA_RELEASES.md](QA_RELEASES.md) | Bugs, tests, quality, performance, release preparation |

## Starting a workstream session

When opening a new OpenCode session for one of the five areas, use a short brief like:

```text
Work in the <workstream name> workstream for this repository.
Read HANDOFF.md and workstreams/<workstream file> first.
Check git status and preserve uncommitted work.
Do not implement features yet; summarize the current area state and propose the next scoped action.
```

Replace the bracketed parts with the chosen area. Keep one area per session unless the user explicitly asks to combine them.

## Ownership boundaries

- **MAIN** coordinates. It does not replace area-specific analysis.
- **PRODUCT** decides what should be built and in what order.
- **AI & BACKEND** owns API contracts, provider behavior, and persistence design.
- **UI & UX** owns presentation, interaction, design tokens, and accessibility.
- **QA & RELEASES** owns verification, release gates, regression tracking, and security checks.
- A task that crosses areas starts in its owning area, then links to the other workstream files rather than duplicating their details.

## Shared operating rules

- Do not overwrite or delete existing source code or documentation.
- Preserve uncommitted work in `app/page.js`, `app/api/compile/route.js`, `app/globals.css`, and `handoff/CURRENT_STATE.md`.
- Never print or commit `.env.local`; never include API keys in docs, logs, prompts, or commits. Do not modify `.env.local` as part of documentation or unrelated work.
- Do not stage tracked `.next` artifacts.
- Run paid or live provider calls only with the user’s explicit permission and their configured key.
- Do not claim a command passed unless it was actually run.
- Update the relevant workstream file and `HANDOFF.md` when a contract, priority, or verified result changes.
- Keep area docs concise and refer to `HANDOFF.md` for shared architecture instead of repeating it.

## Current shared snapshot

- Branch: `main`
- HEAD: `44fd3b3` — `Add project memory, task board, and approval workflow` (2026-12-11)
- `HEAD` matches locally cached `origin/main`
- Working tree: dirty; implementation-plan work and UI changes are uncommitted
- Unit tests: 26 passing (`npm test --silent`, verified 2026-12-14)
- Production build: not independently rerun at this working-tree state
- Live paid-provider verification: not performed
- Main risk: the uncommitted plan flow can apply a delayed result to the wrong project

## Documentation status

- Created as part of the Codex → OpenCode migration.
- The workstream split is intentional organisational structure, not a claim about how the previous Codex conversations were actually used.
- Existing project documents such as `PROJECT_OVERVIEW.md`, `DESIGN.md`, `docs/`, and `handoff/` remain authoritative for their subjects and were not modified.
