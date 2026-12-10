import test from 'node:test';
import assert from 'node:assert/strict';
import { validateModelsRequest, normalizeProviderModels } from '../lib/provider-models.js';

test('validateModelsRequest rejects an unsupported provider', () => {
  assert.ok(validateModelsRequest({ provider: 'bogus', apiKey: 'sk-test' }).error);
});

test('validateModelsRequest explains Perplexity has no models endpoint', () => {
  const result = validateModelsRequest({ provider: 'perplexity', apiKey: 'pplx-test' });
  assert.ok(result.error.includes('Perplexity'));
});

test('validateModelsRequest requires a key for keyed providers but not OpenRouter/Ollama', () => {
  assert.ok(validateModelsRequest({ provider: 'openai', apiKey: null }).error);
  assert.equal(validateModelsRequest({ provider: 'openai', apiKey: 'sk-test' }).error, undefined);
  assert.equal(validateModelsRequest({ provider: 'openrouter', apiKey: null }).error, undefined);
  assert.equal(validateModelsRequest({ provider: 'ollama', apiKey: null }).error, undefined);
});

test('normalizeProviderModels handles OpenAI-style lists and drops non-chat models', () => {
  const models = normalizeProviderModels('openai', {
    data: [{ id: 'gpt-4o' }, { id: 'whisper-1' }, { id: 'text-embedding-3-small' }],
  });
  assert.deepEqual(models, [{ id: 'gpt-4o', name: 'gpt-4o' }]);
});

test('normalizeProviderModels uses Anthropic display names', () => {
  const models = normalizeProviderModels('anthropic', {
    data: [{ id: 'claude-x', display_name: 'Claude X' }],
  });
  assert.deepEqual(models, [{ id: 'claude-x', name: 'Claude X' }]);
});

test('normalizeProviderModels keeps only generateContent models for Google and strips the prefix', () => {
  const models = normalizeProviderModels('google', {
    models: [
      { name: 'models/gemini-2.0-flash', displayName: 'Gemini 2.0 Flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/embedding-001', supportedGenerationMethods: ['embedContent'] },
    ],
  });
  assert.deepEqual(models, [{ id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash' }]);
});

test('normalizeProviderModels handles Ollama tags and OpenRouter names', () => {
  assert.deepEqual(
    normalizeProviderModels('ollama', { models: [{ name: 'qwen2.5-coder:7b' }] }),
    [{ id: 'qwen2.5-coder:7b', name: 'qwen2.5-coder:7b' }],
  );
  assert.deepEqual(
    normalizeProviderModels('openrouter', { data: [{ id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini' }] }),
    [{ id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini' }],
  );
});
