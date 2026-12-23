import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createDeepSeek } from '@ai-sdk/deepseek';
import { createXai } from '@ai-sdk/xai';
import { createOpenAI } from '@ai-sdk/openai';
import { createGroq } from '@ai-sdk/groq';
import { createMistral } from '@ai-sdk/mistral';
import { createTogetherAI } from '@ai-sdk/togetherai';
import { createMoonshotAI } from '@ai-sdk/moonshotai';
import { SUPPORTED_COUNCIL_PROVIDERS } from '../../../lib/council-validation';

export const maxDuration = 30;

function getModelInstance(provider, apiKey, modelId) {
  switch (provider) {
    case 'deepseek':
      return createDeepSeek({ apiKey })(modelId);
    case 'grok':
      return createXai({ apiKey })(modelId);
    case 'kimi':
      return createMoonshotAI({ apiKey })(modelId);
    case 'groq':
      return createGroq({ apiKey })(modelId);
    case 'mistral':
      return createMistral({ apiKey })(modelId);
    case 'perplexity':
      return createOpenAI({
        name: 'perplexity',
        baseURL: 'https://api.perplexity.ai',
        apiKey,
      }).chat(modelId);
    case 'openrouter':
      return createOpenAI({
        name: 'openrouter',
        baseURL: 'https://openrouter.ai/api/v1',
        apiKey,
      }).chat(modelId);
    case 'together':
      return createTogetherAI({ apiKey })(modelId);
    case 'ollama':
      return createOpenAI({
        name: 'ollama',
        baseURL: 'http://localhost:11434/v1',
        apiKey: 'ollama',
      }).chat(modelId);
    case 'anthropic':
      return createAnthropic({ apiKey })(modelId);
    case 'openai':
      return createOpenAI({ apiKey })(modelId);
    case 'google':
    default:
      return createGoogleGenerativeAI({ apiKey })(modelId);
  }
}

function friendlyFailure(error, timedOut) {
  if (timedOut) return 'The model did not respond within 15 seconds.';
  const message = String(error?.message || '');
  if (/401|invalid.*(key|api)|unauthorized|authentication/i.test(message)) {
    return 'The provider rejected this API key. Check the key in Connections.';
  }
  if (/403|permission|forbidden/i.test(message)) {
    return 'The provider denied access to this model. Check the account permissions.';
  }
  if (/404|not found|does not exist|unknown model/i.test(message)) {
    return 'The provider could not find this model ID. Choose another model or check the typed ID.';
  }
  if (/429|rate limit|quota|too many requests|resource exhausted/i.test(message)) {
    return 'The provider rate-limited this request or the quota is exhausted.';
  }
  if (/model.*(not supported|unsupported)|unsupported.*model/i.test(message)) {
    return 'This model is not supported by the selected provider.';
  }
  return 'The provider could not complete the test. Check the model assignment and connection.';
}

export async function POST(request) {
  try {
    const { provider, modelId, apiKey } = await request.json();
    if (!SUPPORTED_COUNCIL_PROVIDERS.has(provider)) {
      return NextResponse.json({ ok: false, error: 'Select a supported provider.' }, { status: 400 });
    }
    if (typeof modelId !== 'string' || !modelId.trim()) {
      return NextResponse.json({ ok: false, error: 'Select a model before testing.' }, { status: 400 });
    }
    if (provider !== 'ollama' && (typeof apiKey !== 'string' || !apiKey.trim())) {
      return NextResponse.json({ ok: false, error: 'Connect a provider key before testing this model.' }, { status: 400 });
    }

    const timeout = AbortSignal.timeout(15_000);
    const startedAt = Date.now();
    try {
      const result = await generateText({
        model: getModelInstance(provider, provider === 'ollama' ? 'ollama' : apiKey.trim(), modelId.trim()),
        prompt: 'Reply with the single word OK.',
        temperature: 0,
        maxOutputTokens: 16,
        maxRetries: 0,
        abortSignal: timeout,
      });
      if (!result.text?.trim()) {
        return NextResponse.json({ ok: false, error: 'The model returned an empty response.' });
      }
      return NextResponse.json({
        ok: true,
        latencyMs: Date.now() - startedAt,
        provider,
        modelId: modelId.trim(),
      });
    } catch (error) {
      return NextResponse.json({
        ok: false,
        latencyMs: Date.now() - startedAt,
        error: friendlyFailure(error, timeout.aborted),
      });
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'The health check request could not be read.' }, { status: 400 });
  }
}
