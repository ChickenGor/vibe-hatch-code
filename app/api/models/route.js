import { NextResponse } from 'next/server';
import { validateModelsRequest, normalizeProviderModels } from '../../../lib/provider-models';

function upstreamHeaders(auth, apiKey) {
  if (auth === 'bearer') return { Authorization: `Bearer ${apiKey}` };
  if (auth === 'anthropic') return { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' };
  if (auth === 'google') return { 'x-goog-api-key': apiKey };
  return {};
}

export async function POST(request) {
  try {
    const { provider, apiKey } = await request.json();
    const validation = validateModelsRequest({ provider, apiKey });
    if (validation.error) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { endpoint } = validation;

    const upstream = await fetch(endpoint.url, {
      headers: upstreamHeaders(endpoint.auth, apiKey),
      signal: AbortSignal.timeout(12000),
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { error: `The ${provider} model list request failed (${upstream.status}). Showing the built-in list instead.` },
        { status: 502 },
      );
    }

    const payload = await upstream.json();
    const models = normalizeProviderModels(provider, payload);
    if (!models.length) {
      return NextResponse.json(
        { error: `No models were returned for ${provider}. Showing the built-in list instead.` },
        { status: 502 },
      );
    }

    return NextResponse.json({ provider, models, source: 'live' });
  } catch (error) {
    console.error('Model list fetch failed:', error.message);
    return NextResponse.json(
      { error: 'Could not load the live model list. Showing the built-in list instead.' },
      { status: 502 },
    );
  }
}
