# Vibe Hatch Code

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

