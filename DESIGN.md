# Vibe Hatch Code design

Vibe Hatch Code is a task- and decision-first workspace for a founder working with a four-role AI council. The primary surfaces are the project’s work queue, work-item detail, team room, and budgets. Conversation and planning are evidence attached to decisions and tasks, not the whole product.

The interaction model takes cues from [Paperclip](https://github.com/paperclipai/paperclip): persistent navigation, a scannable work queue, clear ownership and status, explicit approval gates, and a calm neutral surface. It does not copy Paperclip’s branding or company/org-chart metaphor.

## Information architecture

- **Left sidebar**: project switcher, primary navigation (`Work`, `Room`, `Budgets`), and AI setup. Appearance is folded into Settings. Keep navigation to these few nouns; type is visible in the Work queue rather than as separate primary destinations.
- **Main area**: selected view. `Work` is the default and combines plans, decisions, and tasks into one queue. Fresh projects show the quick-connect card when no roles are connected, otherwise one composer and starter prompts.
- **Work-item detail**: opens on selecting a row as a side panel on wide desktop (≥1280px) and an overlay/full-screen panel below that. It holds Overview content (decision, task criteria/history, or plan document) and the relevant actions.
- **Room**: the council conversation. Atlas leads the room; the composer shows the current addressee (`To Mira`, etc.). Council phases remain `Initial view`, `Cross-examination`, and `Council decision`. Plan generation stays a separate action.
- **Settings**: Connections and Team roles remain distinct tabs in the full-screen settings sheet. Room settings (project memory, discussion parameters, plan context) are a contextual drawer from the Room.

## Visual system

- Source of truth for tokens and shared styles: [app/globals.css](app/globals.css).
- Use the local token scale: `--bg-main`, `--bg-surface`, `--bg-elevated`, `--text-main`, `--text-muted`, `--text-dim`, `--input-*`, `--choice-*`, `--tone-*`, and `--btn-primary-*`.
- Dark mode is the default; light mode is applied with `.light-mode`. Both themes use semantic tokens rather than overrides.
- Typography uses the system sans stack set in [app/layout.js](app/layout.js); monospace is reserved for IDs, file paths, and model labels. Avoid build-time Google Fonts. Minimum readable body size is 12–13px; headings are 15–30px.
- Surfaces are flat with 1px borders, 8–12px radii, and minimal or no shadow. Do not add glass blur, gradients, glow dots, or decorative pulse animations.
- One restrained green accent is reserved for selection, focus, and small status emphasis. Primary buttons use the neutral high-contrast button tokens.
- Status always includes a text label and a tone token; color alone is never the signal.

## Agent identity

Each council role has an original minimal bot-face glyph plus an identity tint:

| Agent | Role | Tint |
|---|---|---|
| Atlas | Project Lead | Green (`--agent-atlas-*`) |
| Mira | Product Strategist | Violet (`--agent-mira-*`) |
| Kai | Technical Architect | Blue (`--agent-kai-*`) |
| Noor | Critical Reviewer | Amber (`--agent-noor-*`) |

- Icons live in `app/agent-avatar.js` and render as 18–36px squircle badges with a translucent tinted fill and accent border.
- Use agent colour only for the avatar badge, recipient pill when selected, author name, council progress row, owner chip, and settings role row. Never use it for full panels, message backgrounds, or gradients.
- Always keep the agent’s name and role text alongside the icon. Icons are decorative (`aria-hidden`); colour is never the only identity signal.
- Do not copy Grok or Paperclip artwork; these are original inline geometric bot faces.

## Interaction rules

- **Fresh room**: when no roles are connected, show an inline quick-connect card (provider, API key, Connect and start) instead of a disabled composer. Saving the key assigns that provider and model to all four roles and focuses the composer. One composer is the primary action after connection. Starter prompts route to the full council by default when roles are ready; with no roles, choosing a starter fills and focuses the composer.
- **Council**: single-role and council sends share one composer. `Ask council` is the primary accent button and shows the request estimate. Still show the council model summary (`N models · M providers`, warning when all roles share one). Partial role failures preserve successful replies and show an inline note.
- **Plans**: generation is gated until at least one decision is recorded; disabled buttons explain why. Plan generation is bound to the project that started it. Switching projects never moves a delayed result into another project. The project switcher indicates background generation. Plans separate confirmed requirements and recorded decisions from assumptions to validate and open questions. The Spec Sheet renders Markdown with a Raw toggle.
- **Tasks**: a task is proposed, then explicitly approved, then moved manually through `working → review → done` (or rejected/re-proposed). Approval never starts an agent; the UI states this.
- **Decisions**: recording opens a titled dialog instead of a browser prompt. A recorded decision links to its handoff preview.
- **Model health**: Team roles offers `Test all models` and a per-role `Test`. A test is one user-initiated minimal BYOK request per unique provider/model, never automatic on load. Show `Untested`, `Testing…`, `Healthy · latency`, or `Failed` with an actionable reason; changing the model resets its status. The API uses the browser-supplied key only, has a 15-second timeout, and never falls back to server environment keys.
- **Trust**: projects, chats, plan versions, detailed visible state, decisions, and tasks are stored in this browser (`vibe_hatch_workspace_v1`, `vibe_hatch_work_<project>`, `vibe_hatch_decisions_<project>`). BYOK keys stay browser-local and are never sent except with user-initiated requests. If storage fails, show one clear inline error rather than duplicate session-only notices. Plan files are parsed from Markdown and never touch local files.

## Visual verification

For shared UI changes, inspect dark and light themes, wide desktop and ~390px widths, keyboard focus order, overflow, and the empty, loading, error, partial-failure, and populated states. Mock provider responses or use local fixtures when provider output is needed for a visual check.
