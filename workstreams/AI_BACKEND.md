# AI & BACKEND — Model, API, and Infrastructure Workstream

> Context reconstructed from the repository on 2026-12-14. The original Codex conversation is unavailable; this is not a transcript.

## Workstream charter

This workstream owns:

- AI provider and model integrations.
- Backend architecture and API contracts.
- Request validation, timeouts, streaming, and error semantics.
- Agent/system infrastructure and persistence design.
- Server-side security and key handling.

It does **not** own final product priority or visual design. Coordinate with [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md) and [UI_UX.md](UI_UX.md).

## Read first

1. [HANDOFF.md](../HANDOFF.md) — shared architecture and status.
2. [workstreams/README.md](README.md) — operating rules.
3. `docs/council-api.md` — council contract.
4. Relevant route and library files only.

## Backend architecture

**Verified current shape:**

- Next.js App Router route handlers.
- Vercel AI SDK `generateText` for chat, council, and compile.
- Provider adapters for Google, Anthropic, OpenAI, DeepSeek, Groq, Mistral, Together AI, Moonshot/Kimi, xAI/Grok.
- OpenAI-compatible adapters for Perplexity, OpenRouter, and Ollama.
- Browser supplies BYOK keys per request.
- No database, ORM, auth layer, or shared server-side project store was found.
- Persistence is partly browser localStorage:
  - decisions per project
  - project memory/tasks per project
  - role assignments
  - provider keys
  - cached model catalogs
  - settings/usage
- Conversations, project names, and generated plan versions are not persisted.

## API surface

| Endpoint | Mode | Timeout | Response |
|---|---|---|---|
| `POST /api/chat` | Single-role chat | provider/SDK behavior | JSON `{ result, usage }` |
| `POST /api/council` | Two rounds + decision | 20s per generation; route `maxDuration = 90` | NDJSON stream: `reply`, `complete`, `error` |
| `POST /api/compile` | Implementation plan | 105s; route `maxDuration = 120` | JSON `{ result, usage }` or error |
| `POST /api/compile` | Legacy prompt compiler | provider/SDK behavior | JSON `{ result, usage }` |
| `POST /api/models` | Live model catalog | 12s upstream | JSON `{ provider, models, source: 'live' }` or 502 |
| `POST /api/generate` | Legacy Google-only specification | not verified | JSON `{ result }` |
| `POST /api/brainstorm` | Legacy Google idea helper | not verified | JSON `{ result }` |

### Council contract

Request:

```json
{
  "question": "string",
  "participants": [
    {
      "roleId": "atlas|mira|kai|noor",
      "provider": "supported-provider-id",
      "modelId": "string",
      "apiKey": "browser-supplied key or null for ollama"
    }
  ],
  "context": [{ "role": "user|assistant", "content": "string" }]
}
```

Validation (`lib/council-validation.js`):

- Question: 1–4,000 characters.
- Participants: 1–4.
- Known role IDs only; no duplicates.
- Provider must be in the allowlist.
- Model ID required, up to 200 characters.
- API key required for all providers except Ollama.
- Validation errors return 400 and never echo the key.

Behavior:

- Round 1: independent opinion from each participant, in parallel.
- Round 2: each successful role reads the initial views, challenges a point, states whether its position changed, and names evidence that would settle the question.
- Decision: Atlas summarizes if Atlas succeeded; otherwise the first successful role summarizes.
- Every generation uses `maxRetries: 0` and a 20-second `AbortSignal.timeout`.
- Request abort signal cancels work on client disconnect.
- Successful replies survive other-role failures.
- If no role succeeds, the stream emits an error and finishes.
- If only the decision fails, replies are preserved with `summary: null` and `summaryError`.

Response events:

```text
{"type":"reply","round":"initial","reply":{...}}
{"type":"reply","round":"cross","reply":{...}}
{"type":"complete","data":{"rounds":{...},"replies":[...],"failures":[...],"summary":"...","summaryUsage":{...},"summarizer":{...}}}
{"type":"error","error":"safe message"}
```

### Implementation-plan contract (uncommitted)

Request:

```json
{
  "kind": "implementation_plan",
  "provider": "supported-provider-id",
  "modelId": "string",
  "customApiKey": "browser-supplied key or null for ollama",
  "context": "project context string",
  "existingPlan": "required only for a revision",
  "refinement": "required only for a revision"
}
```

Behavior:

- Provider must be in `SUPPORTED_COUNCIL_PROVIDERS`.
- Model ID required.
- Key required for all providers except Ollama.
- Context required.
- A revision requires both the existing plan and non-empty refinement.
- Uses a fixed 11-section Markdown plan system prompt.
- `maxOutputTokens: 12000`.
- 105-second timeout; route `maxDuration = 120`.
- Output-limit truncation returns 502.
- Empty, content-filtered, or error finishes return 502.
- Missing key returns 401; invalid input returns 400; timeout returns 504.
- **No project ID, plan version ID, or task-candidate field exists yet.** This is a contract gap that contributes to the project-switch race and blocks stable plan-to-task references.

### Chat contract

Request includes conversation, provider, modelId, key, temperature, maxTokens, system nudge, intent mode, selected stack, and Red Team flag.

Important behavior and debt:

- Prunes conversation to the last 8 messages.
- Falls back to server environment keys when no user key is supplied:
  - `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `DEEPSEEK_API_KEY`, `XAI_API_KEY`, `GROQ_API_KEY`, `MISTRAL_API_KEY`, `TOGETHER_API_KEY`, `PERPLEXITY_API_KEY`, `KIMI_API_KEY`
- This fallback conflicts with the product’s BYOK-only direction for council and with the existing “keep keys out of deployment env” guidance.
- Uses `maxTokens`, while the plan path uses `maxOutputTokens`; confirm AI SDK v7 behavior before standardizing.

### Model catalog contract

- `POST /api/models` with `{ provider, apiKey }`.
- Perplexity has no model-list endpoint; built-in presets are used.
- OpenRouter and Ollama need no key for listing.
- Google filters to `generateContent`; Ollama reads `/api/tags`; Anthropic uses display names; OpenAI-compatible lists drop non-chat models.
- Results are deduplicated, sorted, and capped at 300.
- Browser caches successful results under `vibe_hatch_models_<provider>`.
- Provider keys are used only for the upstream call and are not stored server-side by this route.

## Completed backend work

- Provider adapter switch across chat, council, and compile.
- Council validation and prompt builders with unit tests.
- Per-role partial failure handling and summarizer identity.
- NDJSON streaming and cancellation.
- OpenRouter as first-class BYOK provider.
- Live model catalog endpoint and normalization.
- Dedicated implementation-plan mode (uncommitted).
- Deterministic Markdown handoff builder.
- Basic browser-local persistence for decisions and project work.

## Incomplete backend work

| Item | Why it matters | Evidence |
|---|---|---|
| Define a stable plan contract with project/version IDs | Prevents cross-project writes and supports plan-to-task references | No such fields in current plan request/response |
| Add task-candidate output or a separate proposal endpoint | Required for plan → approved task | Not present |
| Decide and design persistence | Projects/chats/plans are lost on reload | No database or server store |
| Consolidate or retire unused Google-only routes | Reduces surface area and security risk | No current client caller |
| Resolve server-key fallback policy | Chat/compile can use server keys while council cannot | Route implementations |
| Standardize output-token option | Chat and compile use different option names | `maxTokens` vs `maxOutputTokens` |
| Add route-level tests | Current tests cover pure helpers only | `tests/` inventory |
| Tune timeouts with real providers | 20s council calls may be tight; Ollama plan timed out at 105s | Existing handoff notes |
| Harden key/error logging | Keys must not leak through logs or errors | No leak found, but no automated check |

## Known backend risks

1. **No persistence contract** — any server persistence must keep BYOK keys browser-managed.
2. **Provider variability** — model catalogs include incompatible models; free-form IDs can fail at request time.
3. **Timeout mismatch** — council’s 20-second per-call deadline is short for reasoning models; plan’s 105-second deadline may still be short for local models.
4. **Output limits** — 12,000 plan tokens can truncate; the route detects `finishReason: 'length'` and returns an error.
5. **Error content** — error messages are truncated for failures, but provider errors should be reviewed for accidental sensitive content before logging.
6. **No server-side authorization** — there are no accounts; the app relies on browser-local state and request-supplied keys.

## Small code-quality observations

- `app/api/chat/route.js` and `app/api/council/route.js` use a shared conceptual adapter switch but duplicate provider setup.
- `app/api/compile/route.js` imports Together AI differently (`createTogetherAI`) than chat/council (`togetherai`). Verify adapter exports before refactoring.
- `@google/genai` is used only by legacy `generate` and `brainstorm` routes.
- Test warnings: `package.json` lacks `"type": "module"`, causing Node module-type warnings. Tests still pass.

## Recommended backend next actions

1. **Define the plan-result contract** with `projectId`, a client request ID or plan version ID, and a clear task-candidate representation.
2. **Support the race fix** by returning the initiating project/version identity with the result, even if the UI owns the final state guard.
3. **Write route-level tests** for:
   - plan request validation and error statuses;
   - cancellation/timeout behavior;
   - partial council streaming;
   - no-key rejection for council and plan;
   - model normalization edge cases already covered by pure tests.
4. **Design persistence** with an explicit “keys never server-side” invariant.
5. **Decide the route-retirement policy** for `generate` and `brainstorm`.
6. **Run live provider verification** only with user permission; record model, provider, result, and failure behavior.

Acceptance for the next backend milestone:

- The plan contract includes enough identity to prevent cross-project writes.
- The UI can associate a generated plan with a stable project version.
- Tests cover the contract and error paths.
- No key is logged, persisted server-side, or stored in Git.

## Cross-workstream links

- Product sequencing: [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md)
- Plan/task UI and race fix: [UI_UX.md](UI_UX.md)
- Release verification: [QA_RELEASES.md](QA_RELEASES.md)
- Coordination: [MAIN_CONVERSATION.md](MAIN_CONVERSATION.md)

## Unknowns

- Provider account entitlements, billing state, and rate limits are not recoverable from the repository.
- No record found of a successful live paid call for council or plan generation.
- The intended long-term persistence architecture is not specified beyond “server-side persistence” as a recommendation.
