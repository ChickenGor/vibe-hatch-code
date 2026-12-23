# UI workspace redesign handoff

Date: 2026-12-23
Workstream: UI & UX

## Direction implemented

Moved the shell from a chat-first workspace to a task/decision-first hybrid inspired by Paperclip’s interaction model: persistent workspace navigation, a unified work queue, focused work-item detail, explicit human approval states, and a calm neutral visual system. Council conversation and plan generation remain first-class, but sit inside the Team room and plan detail rather than defining the whole layout.

## Changed files

- `app/page.js` — new shell, views, work queue, detail panel, decision dialog, budgets view, restyled settings, room settings drawer, per-project plan generation state, project-scoped delayed message routing, workspace persistence, model-health UI.
- `app/api/model-health/route.js` — user-initiated model health test endpoint (BYOK-only, 15-second timeout, sanitized failures).
- `app/project-work.js` — reduced to a controlled project-memory editor (`value`, `onChange`, `error`) used in room settings; task state now lives in the page workspace and keeps the existing `vibe_hatch_work_<project>` localStorage shape.
- `app/agent-avatar.js` — original minimal bot-face glyphs for Atlas, Mira, Kai, and Noor; shared squircle `AgentAvatar` component and owner-name mapping.
- `app/globals.css` — neutral dark/light semantic tokens, per-agent identity tokens, system sans typography, flat surfaces/controls, focus-visible ring, reduced-motion support, removed light-mode `!important` black override and glow/glass styling.
- `app/layout.js` — system UI sans stack through `--font-jakarta`; no build-time Google Fonts fetch.
- `DESIGN.md` — updated durable direction, layout, visual rules, and interaction rules.
- `handoff/ui-workspace-redesign.md` — this note.

## Behavior notes

- Default view is `Work`, combining Plans, Decisions, and Tasks; `Decisions`, `Plans`, and `Tasks` are filtered views of the same queue.
- Fresh projects with no connected role show an inline quick-connect card instead of the composer: provider picker, key input, and Connect and start. On success the selected provider/model is assigned to all four roles, live models are loaded, the composer appears, and the input is focused. Saving the first key in AI setup also auto-assigns all four roles. Starter prompts fill and focus the composer. Team room keeps single-role send and Ask council in one composer, with existing phase labels.
- Selecting a queue row opens a desktop side pane (≥1280px) or full-screen panel below that. Plan detail preserves Spec Sheet, File Explorer/Monaco editing, checkpoints, copy/download, and refinement.
- Tasks keep the manual `proposed → approved → working → review → done` flow plus reject/re-propose, with history and explicit “does not run an agent” copy.
- Recording a decision now uses a titled dialog instead of `window.prompt` and opens the decision detail with handoff copy/download preview.
- Plan generation is tracked per project in `compilingProjects`. A delayed result is written to the initiating project’s version map and only updates the active view if the user is still on that project.
- Delayed chat and council replies route to the initiating project’s conversation rather than the active project after a switch.
- Workspace persistence is now browser-local under `vibe_hatch_workspace_v1` for projects, active project, chats, plan versions, and checkpoints. Session-only duplicate notices and the beforeunload warning were removed; storage failures surface one inline message.
- Sidebar navigation is reduced to Work, Room, and Budgets; AI setup stays at the bottom and Appearance moved into the Settings header. Work combines plans, decisions, and tasks.
- Starter prompts now route to the full council when roles are connected. Team room header shows Atlas as session lead; composer addressee remains the selected role. Team header shows model diversity (`N models`, warning when all roles share one).
- Plan generation is gated until a decision is recorded, with disabled-button explanations. Compile system prompt now separates confirmed requirements from assumptions/open questions. Plan Spec Sheet renders Markdown with a Raw toggle; Files tab is clearly scoped to Markdown-embedded files.
- Team roles includes `Test all models` and per-role `Test` actions backed by `POST /api/model-health`. Tests are user-initiated minimal BYOK requests per unique provider/model, return latency or a friendly failure reason, and reset when the assignment changes. The route uses the supplied browser key only and times out after 15 seconds.
- Agent avatars appear in message rows, composer recipient pills, active-agent headers, council progress rows, work-queue owner cells, decision/task detail owners, and settings role rows. Accent tints are defined in CSS variables per theme.
- Legacy free-tier quota display/modal and prompt-parameters modal were removed from the UI. Prompt-mode/detail/agent state remains in code but no longer appears as visible controls; tech context and Red Team remain under Room settings.

## Verification

- `npx --yes esbuild@0.25.0 app/page.js app/project-work.js --loader:.js=jsx --format=esm --outdir=...` — syntax transform passed.
- `npm test --silent` — 26/26 passing.
- `git diff --check` — clean for changed source files.

## Not verified / open

- No visual browser pass yet: localhost:3000 was not running, and the workspace `node_modules` directory is empty in this environment so `next build` / dev server could not be started here. Needs a browser check at 1440 and 390 widths in both themes, plus keyboard/focus review.
- Plan → task proposal and plan-version linking are still pending the backend contract. Task schema/UI already has a `sourcePlanVersion` display slot but no generator yet.
- New project and rename project still use browser prompts.
- Council/chat loading state is still global while running; only plan generation is per-project.
- Persistence is now browser-local for projects, chats, plans, and checkpoints. A server-side store is still a separate product/backend decision.
- Review follow-ups not yet addressed: checkpoint change notes/diff view, Atlas strongest-model guidance (product/provider configuration), mobile composer/plan drawer polish, and verifying finished council/plan/error states in a live browser.
