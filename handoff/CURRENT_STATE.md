# Current development state

## Detailed implementation plan verification

- The plan button and preview refinement use the dedicated `implementation_plan` mode of `/api/compile`. Each request uses the selected role’s provider and model, project memory, tasks, decisions, and the conversation. Refinement sends the selected Markdown version and requests a complete revised document.
- In a local browser with controlled responses, a project with zero recorded decisions generated a plan, previewed it, downloaded byte-identical Markdown, and previewed a revision. Simulated upstream checks exercised the provider adapters and confirmed that output-limit failures return an error.
- A simulated council request streamed a successful role reply before a stalled role reached the 20-second deadline. The final event preserved that reply and included the decision. Live local Ollama plan requests timed out at 105 seconds with two installed models. Paid providers were not called.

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
- OpenRouter is a first-class BYOK connection: one OpenRouter key (browser local storage) can be assigned to multiple roles, each with a different OpenRouter model ID from the curated preset list. Direct-provider connections are unchanged. Council rounds remain BYOK-only (no server-side key fallback), including for OpenRouter.
- Council rounds tolerate per-role failures: successful replies and the summary are returned with a `failures` list; the response identifies the actual summarizer (role/provider/model) so summary badges are correct even when Atlas is not connected. If the summary itself fails, replies are still returned with `summary: null`.
- Council request validation lives in `lib/council-validation.js` (provider allowlist, duplicate-role and missing-key rejection) with unit tests in `tests/council.test.mjs`.
- App-level error messages are rendered in a dismissible banner in the center workspace; a failed council round restores the founder question to the input instead of discarding it.
- Model lists are no longer hardcoded only: `/api/models` (`lib/provider-models.js`) fetches each provider's live model catalogue server-side using the user's BYOK key (never stored/logged), the browser caches the result in local storage, and built-in presets in `PROVIDER_MODELS` remain only as a fallback. Role model fields accept any typed model ID (datalist suggestions from the live list), so newly released models work without a code change. Perplexity has no models endpoint and keeps the built-in list.
- The "Connect your AI" settings modal is a full-screen, scrollable sheet with larger text and a sticky Cancel/Activate bar; the Prompt Parameters and limit modals use the same scrollable overlay.

## Recent commits

- `417651f feat: load live provider models, custom IDs, full-screen settings`
- `f5ec8dc feat: add OpenRouter provider and harden council rounds`
- `edf6b70 fix: make settings modal full-screen and scrollable`
- `f1f5f50 feat: add multi-model council rounds`
- `b75fde8 feat: make project board contextual`
- `f3c39dd feat: redesign AI Studio home`
- `418c6dd feat: add AI Studio project rooms`

## Current uncommitted work

None recorded at handoff time. The team-room UI/handoff changes and this folder were committed as `feat: add team room handoff workflow`. A later session added OpenRouter support and council hardening (committed as `f5ec8dc`, later `edf6b70` for the scrollable modal) and verified a live local-Ollama council round (Mira-only): independent reply and summary badges were correct after the summarizer-identity fix. The live-models/full-screen settings work is committed separately as `417651f` (pushed); its endpoint was verified against OpenRouter's public catalogue and local Ollama. After that commit, the takeover prompt files (`OPENCODE_PROMPT.md`, `OPENCODE_NEXT_TASK.md`) were refreshed for a fresh Codex/OpenCode session: they now point at the outstanding live-key verification and server persistence instead of the already-completed OpenRouter work.

## Important product rules

- Users may assign the same model to multiple roles.
- A role is a perspective; provider/model is the inference choice.
- Skip unconnected roles rather than failing an entire council round.
- Display request-cost implications before adding more automatic rounds.
- Do not make agents debate indefinitely; every council round should result in a decision, open question, or next action.
- A deployed Vercel app cannot access a user’s local Ollama server. Local Ollama/OpenCode integration needs a future local companion or explicit user-mediated export/import flow.

## Known gaps

- Council validation has unit tests and a provider allowlist; model IDs are free-form (live-fetched lists are suggestions/fallback presets), and a live paid council round with a real user key has not been verified in-session.
- Current conversation/project state is mostly browser memory/local storage, not server persistence.
- Live model fetching depends on each provider's models endpoint; providers without one (Perplexity) or with a bad/missing key fall back to the built-in preset list, which should be refreshed occasionally.
- OpenCode handoff is export-only; it does not yet inspect a local repository or ingest OpenCode diffs/test output.
