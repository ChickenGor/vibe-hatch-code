import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCouncilRequest, buildCouncilContext, buildCrossExaminationPrompt, buildCouncilDecisionPrompt } from '../lib/council-validation.js';

const openRouterParticipant = (overrides = {}) => ({
  roleId: 'mira',
  provider: 'openrouter',
  modelId: 'openai/gpt-4o-mini',
  apiKey: 'sk-or-test-key-value',
  ...overrides,
});

test('council validation rejects an empty question', () => {
  const result = validateCouncilRequest({ question: '   ', participants: [openRouterParticipant()] });
  assert.ok(result.error);
});

test('council validation rejects a round with no participants', () => {
  const result = validateCouncilRequest({ question: 'Ship it?', participants: [] });
  assert.ok(result.error);
});

test('council validation rejects an unknown role without echoing the API key', () => {
  const secret = 'sk-or-never-echo-this-key';
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [openRouterParticipant({ roleId: 'nobody', apiKey: secret })],
  });
  assert.ok(result.error);
  assert.ok(!JSON.stringify(result).includes(secret));
});

test('council validation rejects an unsupported provider without echoing the API key', () => {
  const secret = 'never-echo-this-key-either';
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [openRouterParticipant({ provider: 'not-a-provider', apiKey: secret })],
  });
  assert.ok(result.error);
  assert.ok(!JSON.stringify(result).includes(secret));
});

test('council validation is BYOK-only: OpenRouter without a key is rejected', () => {
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [openRouterParticipant({ apiKey: null })],
  });
  assert.ok(result.error);
});

test('council validation rejects an empty modelId', () => {
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [openRouterParticipant({ modelId: '  ' })],
  });
  assert.ok(result.error);
});

test('council validation rejects duplicate roles', () => {
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [
      openRouterParticipant({ roleId: 'noor' }),
      openRouterParticipant({ roleId: 'noor', modelId: 'google/gemini-2.5-flash' }),
    ],
  });
  assert.ok(result.error);
});

test('council validation accepts one OpenRouter key assigned to different models per role', () => {
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [
      openRouterParticipant({ roleId: 'atlas', modelId: 'anthropic/claude-3.5-sonnet' }),
      openRouterParticipant({ roleId: 'kai', modelId: 'deepseek/deepseek-chat' }),
    ],
  });
  assert.equal(result.error, undefined);
  assert.equal(result.validParticipants.length, 2);
  assert.equal(result.validParticipants[0].role.name, 'Atlas');
  assert.equal(result.validParticipants[1].modelId, 'deepseek/deepseek-chat');
});

test('council validation accepts Ollama without an API key', () => {
  const result = validateCouncilRequest({
    question: 'Ship it?',
    participants: [{ roleId: 'kai', provider: 'ollama', modelId: 'qwen2.5-coder:7b', apiKey: null }],
  });
  assert.equal(result.error, undefined);
});

test('buildCouncilContext labels founders and tolerates malformed messages', () => {
  const context = buildCouncilContext([
    { role: 'user', content: 'Hello' },
    null,
    { role: 'assistant', content: 'Hi' },
  ]);
  assert.ok(context.includes('Founder: Hello'));
  assert.ok(context.includes('Team: Hi'));
});

test('cross-examination prompt shares all independent positions', () => {
  const prompt = buildCrossExaminationPrompt('Which MVP should we ship?', [
    { name: 'Mira', content: 'Focus on the onboarding flow.' },
    { name: 'Kai', content: 'Start with the data model.' },
  ]);
  assert.ok(prompt.includes('Which MVP should we ship?'));
  assert.ok(prompt.includes("Mira's initial view"));
  assert.ok(prompt.includes('Start with the data model.'));
});

test('final decision prompt includes both discussion rounds', () => {
  const prompt = buildCouncilDecisionPrompt(
    'Should we build this?',
    [{ name: 'Atlas', content: 'Yes, if scope stays narrow.' }],
    [{ name: 'Noor', content: 'No, unless retention is proven.' }],
  );
  assert.ok(prompt.includes('Round 1 — initial views'));
  assert.ok(prompt.includes('Round 2 — cross-examination'));
  assert.ok(prompt.includes('retention is proven'));
});
