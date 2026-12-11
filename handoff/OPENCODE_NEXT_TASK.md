# Next task (Codex / OpenCode takeover)

## Goal

Continue Vibe Hatch as a BYOK AI product-team workspace without rewriting existing working UI.

## Start here

1. Read `handoff/CURRENT_STATE.md`.
2. Inspect Git status/log and preserve any existing work. (At refresh time: HEAD `417651f`, pushed, tree clean — verify for yourself.)
3. Read only relevant files: `app/page.js`, `app/api/council/route.js`, `app/api/chat/route.js`, `app/api/compile/route.js`, `app/api/models/route.js`, `lib/council-validation.js`, `lib/provider-models.js`.
4. Do not read or expose `.env.local`.

## Already done — do not redo

- Team-room / council-round workflow, including per-role failure tolerance and correct summarizer badges.
- OpenRouter as a first-class BYOK provider (UI + council/chat/compile).
- Live provider model lists via `/api/models` (BYOK key per request, cached in local storage, built-in presets as fallback) and free-form custom model IDs in role fields.
- Full-screen, scrollable "Connect your AI" settings modal with a sticky action bar.

## Immediate work

1. Baseline: `npm test --silent` (24 tests) and `npm run build --silent` should pass.
2. Outstanding verification needs the user's real key and explicit go-ahead (paid/live calls): one live council round — check independent replies, correct role/provider/model badges including the summary, a typed custom model ID, "Load live models" for the user's provider, and the OpenCode handoff copy/download loop.
3. Fix only concrete defects found during that review.

## Next feature after verification

**Server-side persistence** for projects/conversations is the recommended next build (state is currently browser memory/local storage only). Keep BYOK keys browser-managed; never store or log keys server-side. Alternatives the user may choose instead: pre-round cost display, ingesting OpenCode diffs/test output, or a local Ollama/OpenCode companion.

## Constraints

- Keep BYOK-only behavior for council rounds; no server-side key fallbacks for any provider.
- Never log API keys or request bodies containing keys.
- Do not make unrelated UI refactors; preserve the full-screen settings layout.
- Do not claim live provider verification without actually running it with the user's key and explicit request.
- Keep API changes documented and add targeted tests when changing `/api/council` or `/api/models`.
- `.next/` is tracked and dirtied by dev/build runs: `git checkout -- .next` before committing; never stage it.

## Verification commands

```powershell
npm test --silent
npm run build --silent
```

## Suggested commit message

For the next completed feature, adjust to scope, for example:

```text
feat: persist workspace projects server-side
```
