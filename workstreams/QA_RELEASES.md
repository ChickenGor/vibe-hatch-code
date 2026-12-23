# QA & RELEASES — Verification and Release Workstream

> Context reconstructed from the repository on 2026-12-14. The original Codex conversation is unavailable; this is not a transcript.

## Workstream charter

This workstream owns:

- Bug tracking and regression coverage.
- Automated and manual testing.
- Code quality and performance checks.
- Security and repository hygiene checks.
- Release preparation and release gates.

It does **not** silently fix product or UI design. It reports evidence, assigns the owning workstream, and blocks release when a known issue is untested or unresolved.

## Read first

1. [HANDOFF.md](../HANDOFF.md) — shared status and known issues.
2. [workstreams/README.md](README.md) — operating rules.
3. `package.json` — scripts and current test files.
4. The relevant area file for the bug under test.

## Current verification status

**Verified on 2026-12-14:**

- Node: v24.18.0
- Installed Next.js: 16.2.10
- Installed React: 19.2.7
- Installed AI SDK: 7.0.28
- `npm test --silent`: **26 tests, 26 pass, 0 fail**
- Repository HEAD: `44fd3b3`, matching locally cached `origin/main`
- Working tree: dirty with uncommitted plan/UI work and tracked `.next` changes

**Not verified in this reconstruction:**

- `npm run build` at the current working-tree state
- `npm run lint` — no ESLint config file was found, and the command was not run
- Any live/paid provider call
- Any browser automation or interaction test
- GitHub/Vercel deployment state beyond local Git references

## Test inventory

| File | Coverage |
|---|---|
| `tests/council.test.mjs` | Council request validation, role/provider checks, BYOK-only rejection, duplicate roles, context formatting, cross-examination and decision prompt construction |
| `tests/provider-models.test.mjs` | Model-list request validation, Perplexity limitation, key requirements, OpenAI/Anthropic/Google/Ollama/OpenRouter normalization |
| `tests/helpers.test.mjs` | `<file>` parsing, file tree construction, malformed tags, duplicate paths, Markdown cleanup |

These are pure unit tests. They do **not** verify:

- rendered UI or responsive behavior;
- API route handlers end to end;
- localStorage persistence or reload behavior;
- project switching and delayed async responses;
- streaming/NDJSON parsing in a browser;
- provider authentication, billing, rate limits, or real model output;
- production build or deployment;
- key leakage through logs/errors.

## Known bug and risk backlog

| Severity | Item | Evidence | Suggested owner |
|---|---|---|---|
| Release blocker | Plan result can appear in the wrong project after a project switch | `handoff-markdown-plan-project-switch-race.md`; current `requestImplementationPlan` applies results to global `versions` | UI + BACKEND contract + QA regression |
| High | Projects, conversations, and plan versions are lost on reload | Only decisions/work/keys/settings survive; no localStorage entries for folders/chats/plans | PRODUCT + BACKEND + UI |
| High | Uncommitted plan flow has no live BYOK verification | No recorded live paid call; Ollama plan timed out at 105s | QA + BACKEND, with user permission |
| High | `.env.local` was committed in the first commit and later removed | `git show 25cd8dd`; removal in `418c6dd`; contents not read | MAIN + QA security review |
| Medium | `.next` is tracked even though ignored | `git status`; first commit included `.next` | MAIN + QA |
| Medium | Chat/compile server-key fallback conflicts with BYOK-only council | Route source inspection | BACKEND + PRODUCT |
| Medium | Legacy Google-only routes have no current caller | `/api/generate`, `/api/brainstorm`; no UI references | BACKEND + MAIN |
| Medium | Legacy free-tier limit modal is unreachable | `setIsLimitModalOpen(true)` not called | UI + QA |
| Medium | Build status is contradictory across docs | Older font-fetch failure vs newer successful build | QA |
| Medium | Dependencies use `latest` | `package.json` | MAIN + QA |
| Low | Node module-type warnings in tests | `MODULE_TYPELESS_PACKAGE_JSON` | BACKEND/QA |
| Low | No root README or repository AGENTS.md | File inventory | MAIN |
| Low | UI accessibility/contrast items remain | Screenshot review notes | UI + QA |

## Release gates

A release should not be called ready until each gate has an explicit result.

### Gate 1 — Source and working-tree review

- [ ] `git status` reviewed; intended changes identified.
- [ ] Unrelated edits preserved.
- [ ] `.next` not staged.
- [ ] No `.env.local` or key material in the diff.
- [ ] Plan work is separated from unrelated UI polish if possible.

### Gate 2 — Automated checks

- [ ] `npm test --silent` passes.
- [ ] New behavior has a regression test where practical.
- [ ] `npm run build --silent` passes, or the failure is documented with its cause.
- [ ] `npm run lint` is either working or explicitly documented as unavailable.

### Gate 3 — Functional verification

- [ ] Fresh room starts correctly.
- [ ] Single-role send uses the correct provider/model.
- [ ] Council partial failure preserves successful replies.
- [ ] Summary badge names the actual summarizer.
- [ ] Decision recording and handoff copy/download work.
- [ ] Plan generation works with zero decisions.
- [ ] Plan preview/download/refinement work.
- [ ] Project switch during a delayed plan response does not cross-contaminate.
- [ ] Reload behavior is either fixed or clearly disclosed.

### Gate 4 — Security and privacy

- [ ] No key in Git history changes introduced by this release.
- [ ] No key printed in logs, errors, docs, or test output.
- [ ] Provider keys remain browser-managed; no server persistence of keys.
- [ ] Historical `.env.local` exposure assessed; rotate if needed.
- [ ] Dependency changes reviewed.

### Gate 5 — Live provider verification

Requires the user’s real key and explicit permission. Record:

- [ ] provider and model;
- [ ] council round result and failure behavior;
- [ ] plan generation and refinement result;
- [ ] typed custom model ID;
- [ ] live model loading;
- [ ] observed timeout/error messages;
- [ ] anything not tested.

Do not turn a mocked run into a “live verification passed” claim.

### Gate 6 — Release and deployment

- [ ] Commit message scoped to the change.
- [ ] Push `main`.
- [ ] Vercel deployment status checked.
- [ ] Public site smoke-tested.
- [ ] `handoff/CURRENT_STATE.md` updated with actual verification.
- [ ] Known limitations stated in release notes.

## Suggested commands

```powershell
git status --short
git diff --check
npm test --silent
npm run build --silent
```

If `.next` must be restored after local runs:

```powershell
git checkout -- .next
```

Do not stage it.

## Performance checks

- Council can make up to 9 generation calls for four roles: four initial, four cross-examination, one decision. Four successful roles are the normal maximum.
- Council per-generation timeout is 20 seconds; the route allows 90 seconds overall.
- Plan generation allows 105 seconds and 12,000 output tokens; local Ollama has already timed out at 105 seconds with two models in prior notes.
- Large plans and long transcripts increase request size and latency.
- Browser localStorage quotas can fail; only some project data is persisted, and task/memory writes already catch quota errors.
- Chat prunes to the last 8 messages; council context is pruned to the last 6 messages with a per-message cap of 1,200 characters.

## Security checks

- Keys are stored in browser localStorage and sent to the app server per request. This is expected for BYOK but must never be logged or persisted server-side.
- `lib/council-validation.js` rejects missing/unsupported assignments without echoing keys; tests cover this.
- Review any new error path for accidental inclusion of request bodies or headers.
- The first commit included `.env.local`; later removal does not erase Git history. Treat any real credential as exposed until proven otherwise.
- `.next` artifacts and build logs should not be committed.

## Documentation checks

- Update `HANDOFF.md` when status, contracts, or verification change.
- Update the owning workstream doc.
- Keep `handoff/CURRENT_STATE.md` factual: separate “simulated,” “mocked,” and “live” results.
- Reconcile older statements such as 24 vs 26 tests.
- Do not add secrets or private user content to handoff docs.

## Next QA actions

1. Add a delayed-response regression test for the plan/project race.
2. Decide the browser-test approach (Playwright or a focused extracted helper test).
3. Run a fresh `npm run build` and record the result.
4. Run `npm run lint` only after confirming a valid config exists.
5. Create a release checklist issue for the first post-migration release.
6. Review Git history for the former `.env.local` and advise the user on rotation.
7. After user approval, run the live BYOK walkthrough and record evidence.

## Cross-workstream links

- Coordination: [MAIN_CONVERSATION.md](MAIN_CONVERSATION.md)
- Product acceptance: [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md)
- API contracts: [AI_BACKEND.md](AI_BACKEND.md)
- UI behavior: [UI_UX.md](UI_UX.md)

## Unknowns

- Whether a real production build currently passes.
- Whether Vercel is serving the latest commit.
- Whether any paid provider call has ever succeeded outside this repository history.
- Whether the historical `.env.local` contained a live credential.
