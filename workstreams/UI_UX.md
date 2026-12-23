# UI & USER EXPERIENCE — Design and Frontend Workstream

> Context reconstructed from the repository on 2026-12-14. The original Codex conversation is unavailable; this is not a transcript.

## Workstream charter

This workstream owns:

- UI design and visual consistency.
- UX flows and interaction states.
- The design system and theme tokens.
- Frontend implementation inside the existing app.
- Accessibility, responsiveness, keyboard focus, and copy clarity.

It does **not** define backend contracts or product priority. Use [AI_BACKEND.md](AI_BACKEND.md) and [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md) for those.

## Read first

1. [HANDOFF.md](../HANDOFF.md) — shared status and architecture.
2. [workstreams/README.md](README.md) — operating rules.
3. `DESIGN.md` — existing design guidance.
4. `app/globals.css` — theme tokens and typography.
5. Only the relevant section of `app/page.js`.

## Design system

**Verified from `app/globals.css`:**

- Tailwind CSS v4 with `@import "tailwindcss"` and `@source` scanning.
- Dark mode is the default; light mode is applied with `.light-mode`.
- Shared semantic CSS variables:
  - `--bg-main`, `--text-main`, `--text-muted`, `--text-dim`
  - `--accent-text`
  - `--glass-bg`, `--glass-border`, `--glass-highlight`, `--glass-shadow`
  - `--input-bg`, `--input-border`, `--input-focus`
  - `--choice-bg`, `--choice-hover`
  - `--code-bg`
  - `--orb-1`, `--orb-2`
- Green/emerald accent scale is overridden in `@theme`; the dark accent is `#afea93`; the light accent is currently `#356525` (working tree).
- Light mode forces many Tailwind text utilities to black for contrast.
- Scrollbar styling is thin/theme-aware in the working tree.

### Typography discrepancy

`DESIGN.md` says the UI uses Plus Jakarta Sans. However, `app/layout.js` currently sets:

```js
<html lang="en" style={{ '--font-jakarta': 'Arial, Helvetica, sans-serif' }}>
```

So the current rendered font falls back to **Arial**, not Plus Jakarta Sans. This appears to be a deliberate build-reliability choice after an earlier Google Fonts fetch failure, but it is not documented in `DESIGN.md`. Decide whether to:

- restore a packaged/local font, or
- update the design documentation to match Arial.

Do not reintroduce a build-time Google Fonts dependency without confirming the deployment build.

## Layout architecture

The workspace has three primary regions plus overlays.

### Left sidebar

- Active project name and rename action.
- Team room / API Configuration navigation.
- AI Studio council roster with role, model label, and status.
- Saved decision count and “Record decision.”
- Project list and “new project.”
- Request/token budget indicators when a key is connected.
- Legacy free-tier quota when no key is connected.
- Theme toggle, creator link, Buy Me a Coffee, footer.

### Center workspace

- Disclaimer banner, project breadcrumb, “Project Work,” “Room settings.”
- Fresh-room state with role lead, headline, description, and decision starters.
- Conversation state with requirements checklist, transcript, council loading card, message badges, plan action, Project Work toggle, response usage.
- Composer with recipient selector, model label, settings, prompt settings, send-to-role, Ask council, and request estimate.

### Right Project Work drawer

- Closed by default.
- Project memory and manual task board.
- Empty discovery state with milestone/decisions/next-action/artifacts cards.
- Plan preview with Spec Sheet and File Explorer tabs.
- Checkpoints, copy/download, token-savings display, prompt-quality panel, follow-up prompts.
- Monaco editor for parsed `<file>` blocks.
- Refinement input.
- Decision handoff copy/download when decisions exist.

### Overlays

- Full-screen Connections / Team roles settings.
- Prompt Parameters modal.
- Advanced Settings drawer (tech matchmaker, prompt settings, Red Team).
- Mobile sidebar backdrop and Project Work backdrop.
- Legacy limit-exhaustion modal (currently unreachable).

## UX flows

### Fresh room

- User sees a role-led headline and decision-oriented starters.
- Selecting a starter fills the composer without sending.
- The composer is the primary action.

### Single-role discussion

- Active role is selected from roster or composer pills.
- “Send to [role]” uses that role’s provider/model.
- Missing key routes the user to API Configuration → Team roles.

### Council

- “Ask council” sends the current question to connected roles.
- UI shows “up to 2 × connected roles + 1” requests.
- Initial views, cross-examination, and decision stream into the transcript.
- Failed roles are reported; the question is restored to the composer on failure.

### Decision

- “Record decision” uses a browser prompt for a title.
- Recording enables decision handoff copy/download.
- Handoff generation is deterministic and export-only.

### Implementation plan

- “Generate implementation plan (.md)” uses the active role’s provider/model and project context.
- Project Work opens to the Spec Sheet.
- User can preview, checkpoint, copy, download, and refine.
- Current UX bug: switching projects during generation can place the result in the wrong project.

### Task board

- Manual proposal with title, acceptance criteria, and owner.
- States: proposed → approved → working → review → done; rejected → proposed.
- Status changes are manual and do not execute an agent.

## Current UI work in the working tree

**Uncommitted:**

- Replacement of the old compile/refine flow with implementation-plan generation.
- Plan generation button and Project Work preview wiring.
- Composer consolidation into a single form for send and council.
- Request estimate on Ask council.
- Starter prompts above the composer.
- Response usage disclosure.
- Responsive/sidebar changes.
- Dark/light scrollbar styling and contrast token changes.
- Light-mode accent token.
- Removal of old chat-generation confetti/usage behavior in the compile path.

These changes are not in `HEAD`. Treat `app/page.js` as shared, contested work: the plan feature and UI polish are currently mixed in one file.

## Known UI/UX issues

### Confirmed by source or handoff notes

1. **Plan/project race** — delayed plan response can update the wrong project. This is a functional UI-state bug, not only a visual issue.
2. **Data-loss impression** — project list, conversations, and plans reset on reload. The UI does not warn about this.
3. **Unreachable legacy quota modal** — `isLimitModalOpen` is never set to true; the free-tier quota indicator remains visible when no key exists.
4. **Legacy intent controls** — intent tabs are hidden with a `hidden` class, but their state and handlers remain in the component.
5. **Prompt-compiler controls coexist with plan mode** — prompt mode/detail/agent settings remain visible in Advanced Settings and are persisted, while implementation-plan generation uses a fixed system prompt. The visible controls may imply an effect they do not have on plan output.
6. **Single 2,768-line component** — state and handlers for several workflows share one file, making race fixes and tests harder.

### Documented in screenshot/review notes, not re-tested here

- Bright disclaimer competes with the composer.
- Two primary actions can have unclear semantics.
- Council control visibility varies between states.
- Starter chips may clip on short viewports.
- Nested scroll regions on small screens.
- Low-contrast secondary text.
- Long model names truncate.
- Unlabeled icon controls.
- “Vibe Hatch AI” vs “Vibe Hatch Code” naming inconsistency.
- Next.js dev badge overlaps the composer at 390×450.
- Token metrics may be developer-facing rather than founder-facing.
- Atlas may accept an over-broad feature list without challenging scope.

## Accessibility and responsiveness checklist

For any UI change:

- Inspect dark and light themes.
- Inspect wide desktop and ~390px width.
- Check keyboard focus order and visible focus.
- Check labels/aria labels for icon-only controls.
- Check contrast for muted text and small labels.
- Check long model names and long message wrapping.
- Check empty, loading, error, partial-failure, and completed states.
- Check that scrolling regions are clear and not nested unnecessarily.
- Check reduced-motion behavior if adding animation.
- Do not rely only on color to convey status.

## UI conventions

- Reuse existing CSS variables and Tailwind utility patterns.
- Preserve product terminology and council phase labels.
- Preserve Connections vs Team roles as separate settings views.
- Keep Project Work closed by default.
- Keep the composer as the primary action in the fresh room.
- Prefer targeted edits to the relevant JSX block; do not restructure the whole page.
- Do not introduce a new component library or design system without a product decision.
- If you extract components, do it as a dedicated refactor with clear behavior preservation.

## Next UI actions

1. **Fix the plan/project race in UI state** with QA support:
   - capture initiating project/request ID;
   - apply results to that project’s version list;
   - never mutate the active project if the user switched away;
   - add a delayed-response regression check.
2. **Design the plan-to-task flow** once the backend contract exists:
   - propose one task from the selected plan;
   - editable title, owner, criteria;
   - explicit approval;
   - visible source plan/version.
3. **Surface persistence truth**:
   - either persist projects/chats/plans, or warn clearly when leaving/reloading;
   - do not imply durability that does not exist.
4. **Complete the pending visual review**:
   - council result and Project Work at desktop and 390px;
   - API Configuration and loading/error states.
5. **Accessibility pass** on contrast, labels, focus, and truncation.
6. **Decide the legacy prompt UI**:
   - keep as a secondary tool, or retire it in a dedicated change;
   - do not silently leave controls that no longer affect the main action.

## Cross-workstream links

- Plan/task contract: [AI_BACKEND.md](AI_BACKEND.md)
- Roadmap priority: [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md)
- Visual/release verification: [QA_RELEASES.md](QA_RELEASES.md)
- Coordination: [MAIN_CONVERSATION.md](MAIN_CONVERSATION.md)
- Design source: `DESIGN.md`, `app/globals.css`

## Evidence limits

- The screenshot review notes were written from selected screenshots and did not cover every state.
- No automated visual regression or accessibility test was found.
- No live browser run was performed for this workstream document. A dev server was already running at `http://localhost:3000` during the migration session; reuse it rather than starting a duplicate.
