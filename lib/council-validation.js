export const COUNCIL_ROLES = {
  atlas: { name: 'Atlas', title: 'Project Lead', focus: 'synthesize the most useful decision and next action' },
  mira: { name: 'Mira', title: 'Product Strategist', focus: 'protect user value, scope, and product clarity' },
  kai: { name: 'Kai', title: 'Technical Architect', focus: 'evaluate architecture, sequencing, and implementation trade-offs' },
  noor: { name: 'Noor', title: 'Critical Reviewer', focus: 'challenge assumptions, risks, and missing edge cases' },
};

export const SUPPORTED_COUNCIL_PROVIDERS = new Set([
  'anthropic', 'openai', 'deepseek', 'groq', 'mistral', 'together', 'kimi', 'grok',
  'perplexity', 'ollama', 'google', 'openrouter',
]);

const INVALID_ASSIGNMENTS_ERROR = 'One or more team assignments are invalid or missing an API key.';

export function validateCouncilRequest({ question, participants } = {}) {
  if (typeof question !== 'string' || !question.trim() || question.length > 4000) {
    return { error: 'A discussion question between 1 and 4,000 characters is required.' };
  }
  if (!Array.isArray(participants) || participants.length < 1 || participants.length > 4) {
    return { error: 'Choose between one and four connected team roles.' };
  }

  const seenRoleIds = new Set();
  const validParticipants = [];
  for (const participant of participants) {
    const role = participant && typeof participant === 'object' ? COUNCIL_ROLES[participant.roleId] : undefined;
    const modelId = typeof participant?.modelId === 'string' ? participant.modelId.trim() : '';
    const apiKey = typeof participant?.apiKey === 'string' ? participant.apiKey : null;
    if (!role || seenRoleIds.has(participant.roleId) || !SUPPORTED_COUNCIL_PROVIDERS.has(participant.provider) ||
      !modelId || modelId.length > 200 ||
      (participant.provider !== 'ollama' && (!apiKey || !apiKey.trim() || apiKey.length > 2000))) {
      return { error: INVALID_ASSIGNMENTS_ERROR };
    }
    seenRoleIds.add(participant.roleId);
    validParticipants.push({ ...participant, modelId, apiKey, role });
  }

  return { validParticipants };
}

export function buildCouncilContext(context) {
  if (!Array.isArray(context)) return '';
  return context.slice(-6).map((message) => {
    const safeMessage = message && typeof message === 'object' ? message : {};
    return `${safeMessage.role === 'user' ? 'Founder' : 'Team'}: ${String(safeMessage.content || '').slice(0, 1200)}`;
  }).join('\n');
}

export function buildCrossExaminationPrompt(question, initialReplies) {
  const positions = initialReplies.map((reply) => `${reply.name}'s initial view:\n${reply.content}`).join('\n\n');
  return `Founder question:\n${question.trim()}\n\nInitial council views:\n${positions}`;
}

export function buildCouncilDecisionPrompt(question, initialReplies, crossExaminationReplies) {
  const initialViews = initialReplies.map((reply) => `${reply.name}: ${reply.content}`).join('\n\n');
  const challenges = crossExaminationReplies.map((reply) => `${reply.name}: ${reply.content}`).join('\n\n');
  return `Founder question: ${question.trim()}\n\nRound 1 — initial views:\n${initialViews}\n\nRound 2 — cross-examination:\n${challenges || 'No cross-examination replies were available.'}`;
}
