// Provider "list models" endpoints used to populate model pickers from the
// provider itself instead of a hardcoded list that goes stale as models
// are released/retired. Keys are BYOK: supplied by the browser per request,
// used only for this upstream call, never stored or logged server-side.

export const MODEL_ENDPOINTS = {
  anthropic: { url: 'https://api.anthropic.com/v1/models', auth: 'anthropic' },
  openai: { url: 'https://api.openai.com/v1/models', auth: 'bearer' },
  google: { url: 'https://generativelanguage.googleapis.com/v1beta/models', auth: 'google' },
  groq: { url: 'https://api.groq.com/openai/v1/models', auth: 'bearer' },
  deepseek: { url: 'https://api.deepseek.com/models', auth: 'bearer' },
  grok: { url: 'https://api.x.ai/v1/models', auth: 'bearer' },
  kimi: { url: 'https://api.moonshot.ai/v1/models', auth: 'bearer' },
  mistral: { url: 'https://api.mistral.ai/v1/models', auth: 'bearer' },
  together: { url: 'https://api.together.ai/v1/models', auth: 'bearer' },
  openrouter: { url: 'https://openrouter.ai/api/v1/models', auth: 'none' },
  ollama: { url: 'http://localhost:11434/api/tags', auth: 'none' },
};

const MAX_MODELS = 300;

// Non-chat models that show up in OpenAI-compatible list responses.
const NON_CHAT_PREFIXES = ['whisper-', 'tts-', 'dall-e', 'text-embedding', 'embedding-', 'omni-moderation'];

export function validateModelsRequest({ provider, apiKey } = {}) {
  if (provider === 'perplexity') {
    return { error: 'Perplexity does not offer a models endpoint. The built-in list is used.' };
  }
  const endpoint = MODEL_ENDPOINTS[provider];
  if (!endpoint) {
    return { error: 'Unsupported provider.' };
  }
  if (endpoint.auth !== 'none' && (typeof apiKey !== 'string' || !apiKey.trim())) {
    return { error: 'Add this provider\'s API key first, then load its live model list.' };
  }
  return { endpoint };
}

function sortAndCap(models) {
  const unique = new Map();
  for (const model of models) {
    if (model?.id && !unique.has(model.id)) unique.set(model.id, model);
  }
  return [...unique.values()]
    .sort((a, b) => a.id.localeCompare(b.id))
    .slice(0, MAX_MODELS);
}

export function normalizeProviderModels(provider, payload) {
  if (provider === 'google') {
    const models = (payload?.models || [])
      .filter((model) => (model.supportedGenerationMethods || []).includes('generateContent'))
      .map((model) => {
        const id = String(model.name || '').replace(/^models\//, '');
        return { id, name: model.displayName || id };
      });
    return sortAndCap(models);
  }

  if (provider === 'ollama') {
    const models = (payload?.models || []).map((model) => ({ id: model.name, name: model.name }));
    return sortAndCap(models);
  }

  if (provider === 'anthropic') {
    const models = (payload?.data || []).map((model) => ({
      id: model.id,
      name: model.display_name || model.id,
    }));
    return sortAndCap(models);
  }

  const models = (payload?.data || [])
    .filter((model) => model?.id && !NON_CHAT_PREFIXES.some((prefix) => String(model.id).startsWith(prefix)))
    .map((model) => ({ id: model.id, name: model.name || model.id }));
  return sortAndCap(models);
}
