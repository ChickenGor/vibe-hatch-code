# OpenCode continuation task

## Goal

Continue Vibe Hatch as a BYOK AI product-team workspace without rewriting existing working UI.

## Start here

1. Read `handoff/CURRENT_STATE.md`.
2. Inspect the working tree and preserve the current uncommitted `app/page.js` changes.
3. Read only relevant files: `app/page.js`, `app/api/council/route.js`, and `app/api/chat/route.js`.
4. Do not read or expose `.env.local`.

## Immediate work

1. Review the team-room UI in a browser with configured BYOK keys.
2. Verify a council round with at least one connected provider.
3. Confirm independent replies and the Atlas summary are labelled with the correct role/provider/model.
4. Verify the OpenCode handoff includes the latest decision and recent discussion.
5. Commit the existing uncommitted UI/handoff changes together with this `handoff/` folder.

## Next feature after verification

Add an **OpenRouter** connection option. It should allow one OpenRouter key to be assigned to multiple roles/models. Do not remove direct provider support.

## Constraints

- Keep BYOK-only behavior for council rounds.
- Never log API keys or request bodies containing keys.
- Do not make unrelated UI refactors.
- Do not claim live provider verification without actually running it with the user’s key.
- Keep API changes documented and add targeted tests when changing `/api/council`.

## Verification commands

```powershell
npm test --silent
npm run build --silent
```

## Suggested commit message

```text
feat: add team room handoff workflow
```
