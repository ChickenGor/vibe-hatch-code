export function buildStructuredHandoff(project, decisions, messages, projectContext = '') {
  const latest = [...messages].reverse().find((message) => message.isSummary);
  const goal = messages.find((message) => message.role === 'user')?.content || 'Clarify the project goal with the founder.';
  const recorded = decisions.map((decision) => `- ${decision.title}`).join('\n') || '- No confirmed decision recorded.';
  return `# Implementation plan: ${project}

## Project memory and task board
${projectContext || 'No project memory or tasks recorded.'}

## Goal and target user
${goal}

Target user: confirm with the founder if not explicit in the goal above.

## Confirmed scope and decisions
${recorded}

## Non-goals
- Do not expand scope beyond the recorded decisions without confirmation.
- Treat missing requirements as open questions, not permission to invent features.

## Architecture and rationale
Inspect the existing repository and follow its established stack. Any proposed architecture change must explain its reason and trade-offs. Architecture choices are provisional unless included in the confirmed decisions.

## Council decision and unresolved dissent
${latest?.content || 'No council decision available. Clarify risks and disagreements before implementation.'}

## Ordered implementation tasks
1. Inspect the repository and identify the smallest deliverable supported by the confirmed scope.
   Acceptance: identify affected components and resolve requirements that block implementation.
2. Implement the agreed deliverable using existing project conventions.
   Acceptance: each recorded requirement has an observable behavior or a documented unresolved question.
3. Validate the result and address the council risks.
   Acceptance: run relevant tests/build checks, report actual results, and document any untested behavior.
4. Present the completed work for review.
   Acceptance: list changed files, remaining dissent, limitations, and any next action requiring founder input.

## Assumptions and invalidation checks
- Recorded decisions accurately represent the founder's intent; verify before expanding scope.
- Existing code and dependencies support the plan; revise if repository inspection disproves this.
- Unresolved dissent is not consensus and must remain visible in the implementation report.

## Open questions
- Which user and measurable outcome define success?
- What scope, integrations, data handling, and acceptance cases remain unspecified?

## Developer report
Report implemented behavior, changed files, verification evidence, remaining risks, and open questions.
`;
}
