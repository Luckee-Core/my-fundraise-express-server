import type Anthropic from '@anthropic-ai/sdk';
import { estimateCostUsd } from './estimate-cost-usd';
import { getModelConfig } from './model-config';

export type StructuredUsage = { input_tokens: number; output_tokens: number };

export type GenerateStructuredOptions = {
  /** Key in model-config (`investor_parse`, `investor_fit`, ...). */
  messageType: string;
  systemPrompt: string;
  userMessage: string;
  /** JSON schema (object root) passed as `output_config.format`. */
  schema: Record<string, unknown>;
};

export type GenerateStructuredResult<T> = {
  output: T | null;
  usage: StructuredUsage;
  model: string;
  costUsd: number;
  stopReason: string | null;
};

/**
 * Single-turn call with structured outputs (`output_config.format` json_schema).
 * The API constrains the reply to the schema, so callers don't strip fences or repair JSON.
 * Returns `output: null` when the model refused or ran out of tokens; callers record that as a failed exchange.
 */
export const generateStructured = async <T>(
  client: Anthropic,
  options: GenerateStructuredOptions,
): Promise<GenerateStructuredResult<T>> => {
  const config = getModelConfig(options.messageType);
  console.log('🤖 generateStructured', { messageType: options.messageType, model: config.model });

  const message = await client.messages.create({
    model: config.model,
    max_tokens: config.maxTokens,
    system: options.systemPrompt,
    messages: [{ role: 'user', content: options.userMessage }],
    ...(config.thinking === 'disabled' ? { thinking: { type: 'disabled' as const } } : {}),
    output_config: {
      ...(config.effort ? { effort: config.effort } : {}),
      format: { type: 'json_schema', schema: options.schema },
    },
  });

  const usage = { input_tokens: message.usage.input_tokens, output_tokens: message.usage.output_tokens };
  const text = message.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('');

  let output: T | null = null;
  if (message.stop_reason === 'end_turn' && text) {
    try {
      output = JSON.parse(text) as T;
    } catch (error) {
      console.error('❌ generateStructured: response was not valid JSON', error);
    }
  } else {
    console.error('❌ generateStructured: no usable output', { stopReason: message.stop_reason });
  }

  return {
    output,
    usage,
    model: config.model,
    costUsd: estimateCostUsd(config.model, usage),
    stopReason: message.stop_reason ?? null,
  };
};
