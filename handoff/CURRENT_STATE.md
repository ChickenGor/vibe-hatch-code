# Current development state

## Product direction

Vibe Hatch is evolving from a prompt generator into a BYOK AI product-team workspace. Users connect their own model providers, assign models to team roles, discuss product and engineering decisions, and hand approved work to coding agents such as OpenCode.

## Current architecture

- Next.js App Router application.
- Main client UI: `app/page.js`.
- Existing single-agent interview route: `app/api/chat/route.js`.
- New multi-model council route: `app/api/council/route.js`.
- Provider keys are browser-managed BYOK values. Do not introduce server-side key fallbacks for council requests.

## Implemented features

- AI Studio roster: Atlas (project lead), Mira (product strategist), Kai (technical architect), Noor (critical reviewer).
- Project rooms and saved local decisions.
- Role-to-provider/model assignments, persisted in browser local storage.
- `/api/council` sends a founder question to configured roles in parallel, then asks Atlas to summarize recommendation, disagreement, and next action.
- Team-room messages include the role plus provider/model identity.
- Project Board is a drawer, closed by default.
- OpenCode handoff generator can copy/download a Markdown implementation task from recent discussion and the latest decision.

## Recent commits

- `f1f5f50 feat: add multi-model council rounds`
- `b75fde8 feat: make project board contextual`
- `f3c39dd feat: redesign AI Studio home`
- `418c6dd feat: add AI Studio project rooms`

## Current uncommitted work

`app/page.js` has uncommitted changes that add:

- team-room agent message cards with provider/model badges;
- direct `@Atlas`, `@Mira`, `@Kai`, and `@Noor` speaker controls;
- the active-conversation `Ask council` control;
- OpenCode handoff copy/download actions.

Keep these changes, verify them, then commit them with the handoff documentation.

## Important product rules

- Users may assign the same model to multiple roles.
- A role is a perspective; provider/model is the inference choice.
- Skip unconnected roles rather than failing an entire council round.
- Display request-cost implications before adding more automatic rounds.
- Do not make agents debate indefinitely; every council round should result in a decision, open question, or next action.
- A deployed Vercel app cannot access a user’s local Ollama server. Local Ollama/OpenCode integration needs a future local companion or explicit user-mediated export/import flow.

## Known gaps

- Council endpoint needs targeted API tests and stricter provider/model allowlists before public production use.
- Current conversation/project state is mostly browser memory/local storage, not server persistence.
- The settings modal needs further visual refinement and an OpenRouter provider option.
- OpenCode handoff is export-only; it does not yet inspect a local repository or ingest OpenCode diffs/test output.
