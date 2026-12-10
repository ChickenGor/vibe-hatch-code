import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createDeepSeek } from '@ai-sdk/deepseek';
import { createOpenAI } from '@ai-sdk/openai';
import { createGroq } from '@ai-sdk/groq';
import { createMistral } from '@ai-sdk/mistral';
import { togetherai } from '@ai-sdk/togetherai';
import { createMoonshotAI } from '@ai-sdk/moonshotai';
import { createXai } from '@ai-sdk/xai';

const ROLES = {
  atlas: { name: 'Atlas', title: 'Project Lead', focus: 'synthesize the most useful decision and next action' },
  mira: { name: 'Mira', title: 'Product Strategist', focus: 'protect user value, scope, and product clarity' },
  kai: { name: 'Kai', title: 'Technical Architect', focus: 'evaluate architecture, sequencing, and implementation trade-offs' },
  noor: { name: 'Noor', title: 'Critical Reviewer', focus: 'challenge assumptions, risks, and missing edge cases' },
};

function modelFor(provider, apiKey, modelId) {
  switch (provider) {
    case 'anthropic': return createAnthropic({ apiKey })(modelId);
    case 'openai': return createOpenAI({ apiKey })(modelId);
    case 'deepseek': return createDeepSeek({ apiKey })(modelId);
    case 'groq': return createGroq({ apiKey })(modelId);
    case 'mistral': return createMistral({ apiKey })(modelId);
    case 'together': return togetherai({ apiKey })(modelId);
    case 'kimi': return createMoonshotAI({ apiKey })(modelId);
    case 'grok': return createXai({ apiKey })(modelId);
    case 'perplexity': return createOpenAI({ name: 'perplexity', baseURL: 'https://api.perplexity.ai', apiKey })(modelId);
    case 'ollama': return createOpenAI({ name: 'ollama', baseURL: 'http://localhost:11434/v1', apiKey: 'ollama' })(modelId);
    case 'google': return createGoogleGenerativeAI({ apiKey })(modelId);
    default: throw new Error('Unsupported provider');
  }
}

export async function POST(request) {
  try {
    const { question, participants, context = [] } = await request.json();
    if (typeof question !== 'string' || !question.trim() || question.length > 4000) {
      return NextResponse.json({ error: 'A discussion question between 1 and 4,000 characters is required.' }, { status: 400 });
    }
    if (!Array.isArray(participants) || participants.length < 1 || participants.length > 4) {
      return NextResponse.json({ error: 'Choose between one and four connected team roles.' }, { status: 400 });
    }

    const validParticipants = participants.map((participant) => {
      const role = ROLES[participant.roleId];
      if (!role || typeof participant.provider !== 'string' || typeof participant.modelId !== 'string' ||
        (participant.provider !== 'ollama' && (!participant.apiKey || typeof participant.apiKey !== 'string'))) {
        throw new Error('One or more team assignments are invalid or missing an API key.');
      }
      return { ...participant, role };
    });

    const recentContext = Array.isArray(context)
      ? context.slice(-6).map((message) => `${message.role === 'user' ? 'Founder' : 'Team'}: ${String(message.content || '').slice(0, 1200)}`).join('\n')
      : '';

    const replies = await Promise.all(validParticipants.map(async (participant) => {
      const { text, usage } = await generateText({
        model: modelFor(participant.provider, participant.apiKey, participant.modelId),
        system: `You are ${participant.role.name}, the ${participant.role.title} in a software product council. Your job is to ${participant.role.focus}. Be concise and concrete. State your position, the most important trade-off, and one recommended next action.`,
        prompt: `Project context:\n${recentContext || 'No earlier context.'}\n\nFounder question:\n${question.trim()}`,
        temperature: 0.35,
        maxTokens: 500,
      });
      return { roleId: participant.roleId, name: participant.role.name, provider: participant.provider, modelId: participant.modelId, content: text, usage };
    }));

    const atlas = validParticipants.find((participant) => participant.roleId === 'atlas') || validParticipants[0];
    const { text: summary, usage: summaryUsage } = await generateText({
      model: modelFor(atlas.provider, atlas.apiKey, atlas.modelId),
      system: 'You are Atlas, a project lead. Synthesize the council responses into: Recommendation, Disagreement, and Next action. Do not invent consensus. Keep it under 180 words.',
      prompt: `Founder question: ${question.trim()}\n\nCouncil responses:\n${replies.map((reply) => `${reply.name}: ${reply.content}`).join('\n\n')}`,
      temperature: 0.2,
      maxTokens: 400,
    });

    return NextResponse.json({ replies, summary, summaryUsage });
  } catch (error) {
    console.error('Council round failed:', error.message);
    return NextResponse.json({ error: error.message || 'The council round could not be completed.' }, { status: 500 });
  }
}
