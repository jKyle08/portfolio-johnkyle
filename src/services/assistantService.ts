import { z } from 'zod';
import { assistantConfig, resolveValidatedActions } from '@/data/assistantConfig';
import { answerFromVerifiedKnowledge } from '@/data/knowledgeBase';
import type { AssistantAction, AssistantMessage } from '@/types/portfolio';

const AssistantResponseSchema = z.object({
  reply: z.string().min(1),
  actions: z.array(z.string()).optional(),
  provider: z.string().optional(),
  mode: z.enum(['ai', 'knowledge-fallback']).optional(),
});

export interface AssistantServiceResult {
  reply: string;
  actions: AssistantAction[];
  source: 'ai' | 'knowledge-fallback';
}

export async function sendAssistantMessage(
  message: string,
  history: AssistantMessage[]
): Promise<AssistantServiceResult> {
  const trimmed = message.trim().slice(0, assistantConfig.maxMessageLength);

  // Send only recent user turns (never assistant turns) as context to prevent
  // forged assistant-turn injection against the server-side LLM.
  const sanitizedHistory = history
    .filter((m): m is AssistantMessage & { role: 'user' } => m.role === 'user')
    .slice(-5)
    .map((m) => ({
      role: 'user' as const,
      content: m.content.slice(0, 500),
    }));

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(assistantConfig.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: trimmed,
        history: sanitizedHistory,
      }),
      signal: controller.signal,
    });

    window.clearTimeout(timeout);

    if (!response.ok) {
      if (response.status === 429) {
        return {
          reply:
            'Too many requests in a short period. Please wait a moment before sending another question to JK.',
          actions: [],
          source: 'knowledge-fallback',
        };
      }
      throw new Error(`Assistant endpoint returned ${response.status}`);
    }

    const json: unknown = await response.json();
    const parsed = AssistantResponseSchema.safeParse(json);
    if (!parsed.success) {
      throw new Error('Unexpected response format from assistant endpoint');
    }

    return {
      reply: parsed.data.reply,
      actions: resolveValidatedActions(parsed.data.actions),
      source: parsed.data.mode ?? 'ai',
    };
  } catch {
    window.clearTimeout(timeout);
    const fallback = answerFromVerifiedKnowledge(trimmed);
    return {
      reply: fallback.reply,
      actions: fallback.actions,
      source: 'knowledge-fallback',
    };
  }
}
