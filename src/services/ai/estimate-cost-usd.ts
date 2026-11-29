import { getModelPricing } from './model-config';

/** Estimates the USD cost of one call from token usage and the model's list price. */
export const estimateCostUsd = (
  model: string,
  usage: { input_tokens: number; output_tokens: number },
): number => {
  const pricing = getModelPricing(model);
  if (!pricing) return 0;
  const cost =
    (usage.input_tokens * pricing.inputPerMTok + usage.output_tokens * pricing.outputPerMTok) / 1_000_000;
  return Math.round(cost * 10_000) / 10_000;
};
