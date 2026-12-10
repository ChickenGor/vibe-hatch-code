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
- Council API: `app/api/council/route.js`.
- Users may reuse the same model for multiple team roles.
- Council rounds are BYOK-only; do not add server-side provider-key fallbacks.
- The Project Board is a drawer and should remain closed by default.
- The team-room transcript shows role, provider, and model information.
- OpenCode handoff is currently copy/download Markdown only; it must not claim direct local repository control.

## Immediate task

1. Inspect the current Git status and preserve existing work.
2. Run the application locally and review the team-room flow with configured BYOK keys if available.
3. Verify a council round with at least one connected role:
   - independent role reply appears;
   - provider/model badge is correct;
   - Atlas summary appears;
   - Project Board and OpenCode handoff remain usable.
4. Fix only concrete defects found during that review.
5. Commit any completed, verified work with a concise message.

## Next planned feature

After verification, add **OpenRouter** as a first-class connection option. One OpenRouter key should support assigning different OpenRouter model IDs to multiple roles. Keep direct-provider connections unchanged.

## Constraints

- Do not read, print, commit, or modify `.env.local`.
- Do not expose API keys in logs, errors, Markdown, or commits.
- Do not refactor unrelated components.
- Do not run paid API calls unless a configured key is available and the user has asked for the live check.
- Do not claim a command passed unless it was actually run.
- Use targeted edits and preserve the existing UI design direction.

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
