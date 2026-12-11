# Vibe Hatch Code

Updated: 11 December 2026.

## Current implementation update

This section supersedes older descriptions below where the council workflow differs.

### Council discussion

Ask council now runs two rounds. First, each connected role forms an independent opinion. Second, successful roles read the initial answers, challenge an argument, explain whether their position changed, and identify evidence that would settle the question. Atlas produces Recommendation, Remaining dissent, Next action, and Evidence that would change the decision.

Four successful participants normally require nine generation calls: four initial views, four challenges, and one decision. Partial failures are supported. The server returns the completed discussion together; the role activity card is a waiting indicator, not live provider completion telemetry. An optional third rebuttal round is not implemented.

### Current user experience

- Fresh rooms show decision-oriented starters: stress-test an idea, compare stacks, cut MVP scope, and identify risks. Selecting a starter fills the input without sending a request.
- Connections and Team roles are separate settings tabs. Role cards show colored avatars, responsibilities, provider, and assigned model.
- Individual messages use the selected role's provider, model, and key. The input displays that assignment.
- Council messages are labelled Initial view, Cross-examination, and Council decision.
- A final decision offers Record decision and Open build handoff. Recording still requires manual confirmation.
- Handoff export controls and the build action appear after a decision is saved. Opening the board alone does not generate a build plan.

### Architecture and storage

The project uses Next.js App Router, React, Tailwind CSS, and the Vercel AI SDK with provider adapters. Package versions include several `latest` dependencies, so pinning versions would improve reproducibility.

The main UI is `app/page.js`. API handlers include `app/api/chat/route.js`, `app/api/council/route.js`, and `app/api/models/route.js`. Council validation and prompt construction live in `lib/council-validation.js`; model normalization lives in `lib/provider-models.js`. Automated tests are under `tests/`.

Settings, keys, conversations, and decisions use browser-local state/localStorage. There is no shared account/database persistence described here. Clearing browser storage can remove saved information. Decisions use a shared browser storage key; full project-specific isolation needs improvement and verification.

Keys stored in localStorage are accessible to scripts running on the app origin. For a user-initiated request, the browser sends the selected key to the application server, which calls the provider. Browser-local storage does not mean the key never passes through the server. Never put keys in Git, documentation, or logs.

Saved-key indicators do not prove billing credits, model entitlement, or connectivity. Ollama needs no key, but a hosted Vercel server cannot reach Ollama on the user's localhost. Provider catalogs can include models incompatible with the application's request format. Perplexity needs fallback/manual model selection rather than the same live discovery mechanism used by other providers.

### Handoff capability

The Markdown handoff contains the project name, latest decision, recent discussion, implementation instructions, general acceptance criteria, and expected response format. Users copy or download it for OpenCode. The app does not execute OpenCode or automatically edit device files.

A fuller build specification remains future work: target user, explicit scope/non-goals, architecture rationale, ordered tasks with acceptance criteria, unresolved dissent, and assumptions that invalidate the plan. Its quality should be tested by giving an exported task to OpenCode and comparing the result against intent.

### Verification and limitations

The last recorded test run passed 26 Node tests covering validation, council prompt assembly, model normalization, and prompt/file helpers. These tests do not verify rendered layouts, paid-provider calls, or council decision quality. Production build attempts encountered a Google Fonts download error for Plus Jakarta Sans; a successful deployment build needs confirmation separately.

The council needs comparison against a single strong model and a self-critique baseline. More model calls do not guarantee better decisions. Security hardening, JSON backup/restore, consistent branding, remaining legacy quota text, reliable timeouts, and project-specific storage are outstanding review items.

### Next milestones

1. Verify a complete council request with valid user-owned keys, including partial failure.
2. Improve timeout handling and progress/error feedback from that test.
3. Evaluate 10–15 decision questions against single-model and self-critique baselines.
4. Build and validate a structured handoff with OpenCode.
5. Add project backup/restore and improve decision isolation.
6. Harden key handling and confirm a production deployment.

### Release and development handover

Repository: https://github.com/ChickenGor/vibe-hatch-code

Deployment used during development: https://vibe-hatch-code-five.vercel.app

Release workflow: local changes → commit → push main → Vercel deployment. `origin/main` is a locally cached reference; its state alone does not independently prove the latest GitHub or Vercel state.

Read this overview for product context and `handoff/` for continuation notes. Inspect Git status and recent commits before editing, preserve unrelated changes, and record actual verification results. Keep secrets out of handoff documents.

Vibe Hatch Code is a **bring-your-own-key (BYOK) AI project room**. It helps a founder turn a product idea, problem, or technical choice into a structured team discussion, a decision, and eventually a build handoff for a coding agent such as OpenCode.

The product is not meant to be a single chatbot. It is a small AI council where several specialised AI roles can disagree, challenge assumptions, and produce a better next step together.

## Product direction

The long-term direction is an **AI project team in a chat room**:

1. A user creates or selects a project room.
2. They connect their own model-provider API keys.
3. They assign models to four team roles.
4. They discuss an idea with one role, or ask the whole council for independent opinions.
5. Atlas summarizes the discussion into a recommendation and next action.
6. The user records decisions and creates a build handoff for OpenCode or another coding agent.

The desired feeling is that a small, capable product team is collaborating with the user—not that four anonymous model calls are happening in the background.

## The AI council

| Role | Responsibility | Best use |
|---|---|---|
| Atlas — Project Lead | Keeps discussion focused and turns opinions into decisions. | Final recommendations, priorities, next actions. |
| Mira — Product Strategist | Protects the user problem, scope, and product value. | User flows, MVP scope, positioning, feature trade-offs. |
| Kai — Technical Architect | Owns architecture and implementation sequencing. | Technical plans, stack choices, risks, build order. |
| Noor — Critical Reviewer | Challenges weak assumptions and missing edge cases. | Risks, quality review, counterarguments, testing concerns. |

Each role can use a different provider and model. Reusing the same model for several roles is supported and valid when a user only has one or two API keys.

## Two ways to talk to the AI team

### Reply to one role

Select Atlas, Mira, Kai, or Noor in the team room, then send a message. The reply is sent only to that role’s model assignment.

The chat input shows the active role and model, for example:

`Atlas · gpt-5.6-sol`

Models are changed only in **API Configuration → Team roles**. The team-room chat intentionally does not have a separate global model picker, because that would be confusing and could send a message through the wrong provider.

### Ask council

Use **Ask council** when a question deserves several independent perspectives. The app sends the current question to every connected role. Each role responds independently, then Atlas produces a short summary containing:

- Recommendation
- Disagreement
- Next action

This uses more requests and tokens than a single-role chat because every configured role is called.

## API configuration and privacy

Vibe Hatch Code is designed for BYOK:

- Users paste provider keys in **API Configuration → Connections**.
- Keys are stored in the user’s browser local storage on that device.
- Keys are not committed to GitHub and should not be placed in Vercel environment variables for this product model.
- The app only uses a key when the user starts a chat or council request.
- Model lists are loaded from a provider’s API when possible. Built-in lists are only a fallback.

Providers currently supported in the interface include Google Gemini, Anthropic Claude, OpenAI, Groq, DeepSeek, xAI Grok, Moonshot AI (Kimi), Mistral AI, Together AI, Perplexity, OpenRouter, and Ollama.

Important notes:

- A provider key being saved means the provider is **Ready**. It does not guarantee that the account has billing credits or permission for every model.
- A provider error such as `permission-denied` from xAI means the account needs credits or a different assigned model.
- Ollama can run locally for local development, but a Vercel deployment cannot directly reach a user’s `localhost` Ollama server.
- OpenRouter is useful when a user wants access to many model families through one key and one API format.

## Interface structure

### Left sidebar

- Active project room
- Team room and API Configuration navigation
- Project council roster, role, model, and status
- Project list, budget indicators, appearance, and project links

### Center workspace

- Project room header and warning banner
- New discussion screen for a fresh project idea
- Conversation screen after the first message
- Individual role replies and council results
- Build handoff action for a coding agent

### Right-side board

The Project Board is contextual, not permanently required. It is used for decisions, milestones, artifacts, and build handoffs. Keeping it closed by default preserves writing space in the team room.

### Responsive behavior

The app uses dynamic viewport height and separate scroll regions for the main workspace and sidebar. This avoids clipping the top of the conversation or hiding the top portion of the sidebar on shorter browser windows.

## Technical overview

- Framework: Next.js App Router
- Main UI: `app/page.js`
- Model catalog endpoint: `app/api/models/route.js`
- Council endpoint: `app/api/council/route.js`
- Provider model normalization: `lib/provider-models.js`
- Council request validation and context building: `lib/council-validation.js`
- Tests: `tests/`

The council endpoint calls role models in parallel. If one role fails, successful role replies can still be returned. Atlas normally summarizes the completed replies.

## Development workflow

1. Make and verify changes locally.
2. Run the targeted checks.
3. Commit changes in GitHub Desktop.
4. Push `main` to GitHub.
5. Vercel deploys automatically from GitHub.

Useful commands:

```powershell
npm test --silent
npm run build
```

In this development environment, `npm run build` may fail while fetching the Google-hosted Plus Jakarta Sans font. That is a network dependency issue, not necessarily an application-code failure.

## Current priorities

1. Keep the Team roles screen understandable for non-technical users.
2. Make the council loading and response experience feel alive and clear.
3. Verify live model loading with real user-owned keys and show useful provider-specific errors.
4. Improve the decision board and build handoff workflow.
5. Add durable, server-side project and conversation persistence only when the product needs multi-device use or sharing.

## Non-goals for now

- Hosting a shared application API key for all users
- Automatically spending user money without an explicit chat or council action
- Treating model names as permanent hardcoded truth
- Directly accessing a Vercel user’s local Ollama instance

