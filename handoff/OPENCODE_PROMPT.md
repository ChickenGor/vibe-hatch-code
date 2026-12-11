# Continue Vibe Hatch development

You are continuing development of the existing **Vibe Hatch Code** repository.

## First, read the project handoff

Read these files before editing anything:

1. `handoff/README.md`
2. `handoff/CURRENT_STATE.md`
3. `handoff/OPENCODE_NEXT_TASK.md`

Treat those handoff files as the current product and implementation context.

## Product goal

Vibe Hatch is becoming a **BYOK AI product-team workspace**. Users connect their own AI providers, assign a provider/model to roles such as Atlas, Mira, Kai, and Noor, discuss decisions in a shared team room, and export approved implementation work to coding agents.

## Current implementation to preserve

- Next.js App Router application.
- Main client UI: `app/page.js`.
- Council API: `app/api/council/route.js`, with validation factored into `lib/council-validation.js`.
- Live model-list API: `app/api/models/route.js` with `lib/provider-models.js`.
- Users may reuse the same model for multiple team roles.
- Council rounds are BYOK-only; do not add server-side provider-key fallbacks — including for OpenRouter.
- The Project Board is a drawer and should remain closed by default.
- The team-room transcript shows role, provider, and model information.
- OpenCode handoff is currently copy/download Markdown only; it must not claim direct local repository control.
- **OpenRouter is already a first-class provider** (settings UI, `/api/council`, `/api/chat`, `/api/compile`). Do not re-add it.
- **Live provider model lists are already implemented**: `/api/models` fetches each provider's catalogue using the user's browser-supplied BYOK key, the browser caches it in local storage, and the built-in presets in `PROVIDER_MODELS` (`app/page.js`) are only a fallback. Role model fields accept any typed model ID. Do not revert to hardcoded-only lists.
- **The "Connect your AI" settings modal is already full-screen** (scrollable sheet, large text, sticky Cancel/Activate bar). Preserve that layout.
- Council rounds already tolerate per-role failures (`Promise.allSettled`): partial replies plus a `failures` list are returned, the actual summarizer identity is reported, and a failed round restores the founder question in the UI.

## Immediate task

1. Inspect Git status/log and preserve existing work. At handoff refresh, HEAD was `417651f feat: load live provider models, custom IDs, full-screen settings` (pushed, tree clean) — verify rather than assume.
2. Establish the baseline: `npm test --silent` (24 tests) and `npm run build --silent` should pass.
3. Complete the one outstanding manual verification — a **live council round with the user's real BYOK key**. This needs the user to configure a key and explicitly ask for the live check; never run paid calls on your own. Verify:
   - independent role replies appear with correct provider/model badges;
   - the summary badge names the actual summarizer;
   - a typed custom model ID (not in any preset) works for a role;
   - "Load live models" populates the pickers for the user's provider;
   - Project Board and the OpenCode handoff copy/download remain usable end-to-end.
4. Fix only concrete defects found during that review.
5. Commit any completed, verified work with a concise message.

## Next planned feature

After the live verification, the recommended next feature is **server-side persistence** for projects/conversations (currently browser local memory/local storage only). BYOK keys must stay browser-managed — never persist or log them server-side.

Alternatives if the user prefers them instead: display request-cost implications before a council round; ingest OpenCode diff/test output back into the handoff loop; or a local companion so a deployed app can reach the user's local Ollama.

## Constraints

- Do not read, print, commit, or modify `.env.local`.
- Do not expose API keys in logs, errors, Markdown, or commits.
- Do not refactor unrelated components.
- Do not run paid API calls unless a configured key is available and the user has asked for the live check.
- Do not claim a command passed unless it was actually run.
- Use targeted edits and preserve the existing UI design direction.
- `.next/` is tracked in this repo and gets dirtied by dev/build runs: restore it with `git checkout -- .next` and never stage it.

## Verification

Run these before reporting completion:

```powershell
npm test --silent
npm run build --silent
```

## Final response format

Report only:

```text
Implemented:
- ...

Files changed:
- ...

Verification:
- ...

Manual actions required:
- ...
```
