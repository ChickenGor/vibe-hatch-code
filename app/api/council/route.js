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
import { validateCouncilRequest, buildCouncilContext, buildCrossExaminationPrompt, buildCouncilDecisionPrompt } from '../../../lib/council-validation';

export const maxDuration = 90;

function boundedGeneration(options, requestSignal) {
  return generateText({
    ...options,
    maxRetries: 0,
    abortSignal: AbortSignal.any([requestSignal, AbortSignal.timeout(20_000)]),
  });
}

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
    case 'openrouter': return createOpenAI({ name: 'openrouter', baseURL: 'https://openrouter.ai/api/v1', apiKey })(modelId);
    case 'ollama': return createOpenAI({ name: 'ollama', baseURL: 'http://localhost:11434/v1', apiKey: 'ollama' })(modelId);
    case 'google': return createGoogleGenerativeAI({ apiKey })(modelId);
    default: throw new Error('Unsupported provider');
  }
}

export async function POST(request) {
  try {
    const { question, participants, context = [] } = await request.json();
    const validation = validateCouncilRequest({ question, participants });
    if (validation.error) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const validParticipants = validation.validParticipants;
    const recentContext = buildCouncilContext(context);

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const emit = (event) => { try { controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`)); } catch {} };
        const finish = (data) => { emit({ type: 'complete', data }); };
        try {

    const settled = await Promise.allSettled(validParticipants.map(async (participant) => {
      const { text, usage } = await boundedGeneration({
        model: modelFor(participant.provider, participant.apiKey, participant.modelId),
        system: `You are ${participant.role.name}, the ${participant.role.title} in a software product council. Your job is to ${participant.role.focus}. This is round 1: form an independent view before seeing the other roles. Be concise and concrete. State your position, the most important trade-off, and one recommended next action.`,
        prompt: `Project context:\n${recentContext || 'No earlier context.'}\n\nFounder question:\n${question.trim()}`,
        temperature: 0.35,
        maxOutputTokens: 350,
      }, request.signal);
      const reply = { roleId: participant.roleId, name: participant.role.name, provider: participant.provider, modelId: participant.modelId, content: text, usage };
      emit({ type: 'reply', round: 'initial', reply });
      return reply;
    }));

    const replies = [];
    const failures = [];
    settled.forEach((result, index) => {
      const participant = validParticipants[index];
      if (result.status === 'fulfilled') {
        replies.push(result.value);
      } else {
        const message = result.reason?.message || 'This role could not respond.';
        console.error(`Council role ${participant.role.name} failed:`, message);
        failures.push({
          roleId: participant.roleId,
          name: participant.role.name,
          provider: participant.provider,
          modelId: participant.modelId,
          error: String(message).slice(0, 300),
        });
      }
    });

    if (!replies.length) {
      finish({ error: 'No council roles could respond. Check provider access and credits.', failures });
      return;
    }

    const crossExaminationSettled = await Promise.allSettled(replies.map(async (reply) => {
      const participant = validParticipants.find((candidate) => candidate.roleId === reply.roleId);
      const { text, usage } = await boundedGeneration({
        model: modelFor(participant.provider, participant.apiKey, participant.modelId),
        system: `You are ${participant.role.name}, the ${participant.role.title} in a software product council. This is round 2: cross-examination. Read the other initial views. Name the strongest point you disagree with, explain why, and say whether your position changed. Do not agree politely without a reason. If there is no material disagreement, say exactly why. End with the one fact or experiment that would settle the remaining question.`,
        prompt: buildCrossExaminationPrompt(question, replies),
        temperature: 0.3,
        maxOutputTokens: 280,
      }, request.signal);
      const result = { roleId: participant.roleId, name: participant.role.name, provider: participant.provider, modelId: participant.modelId, content: text, usage };
      emit({ type: 'reply', round: 'cross', reply: result });
      return result;
    }));

    const crossExamination = [];
    crossExaminationSettled.forEach((result, index) => {
      const reply = replies[index];
      if (result.status === 'fulfilled') {
        crossExamination.push(result.value);
      } else {
        const message = result.reason?.message || 'This role could not complete cross-examination.';
        console.error(`Council cross-examination ${reply.name} failed:`, message);
        failures.push({ roleId: reply.roleId, name: reply.name, provider: reply.provider, modelId: reply.modelId, error: String(message).slice(0, 300), round: 'cross-examination' });
      }
    });

    const summarizerRoleId = replies.some((reply) => reply.roleId === 'atlas') ? 'atlas' : replies[0].roleId;
    const summarizer = validParticipants.find((participant) => participant.roleId === summarizerRoleId);
    const summarizerIdentity = {
      roleId: summarizer.roleId,
      provider: summarizer.provider,
      modelId: summarizer.modelId,
    };

    try {
      const { text: summary, usage: summaryUsage } = await boundedGeneration({
        model: modelFor(summarizer.provider, summarizer.apiKey, summarizer.modelId),
        system: 'You are Atlas, a project lead. Write the final council decision. Use these exact headings: Recommendation, Remaining dissent, Next action, Evidence that would change this decision. Do not invent consensus or hide disagreement. Keep it under 220 words.',
        prompt: buildCouncilDecisionPrompt(question, replies, crossExamination),
        temperature: 0.2,
        maxOutputTokens: 400,
      }, request.signal);
      finish({ rounds: { independent: replies, crossExamination }, replies, failures, summary, summaryUsage, summarizer: summarizerIdentity });
    } catch (error) {
      console.error('Council summary failed:', error.message);
      finish({
        rounds: { independent: replies, crossExamination },
        replies,
        failures,
        summary: null,
        summaryError: 'Replies were received, but the summary could not be generated.',
        summarizer: summarizerIdentity,
      });
    }
        } catch {
          emit({ type: 'error', error: 'The council connection failed. Completed replies are preserved.' });
        } finally {
          try { controller.close(); } catch {}
        }
      },
    });
    return new Response(stream, { headers: { 'Content-Type': 'application/x-ndjson', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' } });
  } catch (error) {
    console.error('Council round failed:', error.message);
    return NextResponse.json({ error: error.message || 'The council round could not be completed.' }, { status: 500 });
  }
}
