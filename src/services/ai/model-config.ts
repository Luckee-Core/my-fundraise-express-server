/** AI model configuration per message type. */
export type ModelConfig = {
  model: string;
  maxTokens: number;
  /** Legacy single-turn callers only; Claude 5-family models reject non-default sampling params. */
  temperature?: number;
  /** `output_config.effort` for models that support it. */
  effort?: 'low' | 'medium' | 'high';
  /** Haiku 5.5 accepts `disabled` at effort high or below; Opus 5.5 is always adaptive (omit). */
  thinking?: 'disabled';
};

/** USD per million tokens (input, output). Prompts ≤ 100K tokens. */
export type ModelPricing = { inputPerMTok: number; outputPerMTok: number };

const HAIKU_4_5 = 'claude-haiku-4-5-20251001';
/** Cheapest current Claude model — bulk extraction. */
export const HAIKU_5_5 = 'claude-haiku-5-5';
/** Default model for judgment-heavy calls. */
export const OPUS_5_5 = 'claude-opus-5-5';

const CONFIGS: Record<string, ModelConfig> = {
  extract_investor_firm_profile: { model: HAIKU_4_5, temperature: 0.1, maxTokens: 4096 },
  extract_investor_contact_sheet: { model: HAIKU_4_5, temperature: 0.1, maxTokens: 8192 },
  pitch_deck_slide_studio: { model: HAIKU_4_5, temperature: 0.35, maxTokens: 4096 },
  investor_parse: { model: HAIKU_5_5, maxTokens: 16000, effort: 'low', thinking: 'disabled' },
  investor_fit: { model: OPUS_5_5, maxTokens: 8000, effort: 'low' },
};

const PRICING: Record<string, ModelPricing> = {
  [HAIKU_4_5]: { inputPerMTok: 1, outputPerMTok: 5 },
  [HAIKU_5_5]: { inputPerMTok: 0.1, outputPerMTok: 0.5 },
  [OPUS_5_5]: { inputPerMTok: 4, outputPerMTok: 20 },
};

/** Returns model config for a message type. */
export const getModelConfig = (messageType: string): ModelConfig => {
  const config = CONFIGS[messageType];
  if (!config) throw new Error(`Unknown message type: ${messageType}`);
  return config;
};

/** Returns per-token pricing for a model, or null when unknown (cost then reports 0). */
export const getModelPricing = (model: string): ModelPricing | null => PRICING[model] ?? null;
