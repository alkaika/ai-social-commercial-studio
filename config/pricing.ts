// Single source of truth for the writer model + its pricing.
// Facts verbatim from https://dev.meta.ai/docs/muse-ember and
// https://dev.meta.ai/docs/pricing-rate-limits (verified 2026-12-12).
//
// Muse Spark 1.3 (Standard + Contributor) REMOVED 2026-12-12 — Meta
// deprecates both on 2026-12-16. Muse Ember 1.1 is the writer: it accepts
// the same request body as Spark, costs less per token, and runs in
// Standard mode only (no Contributor variant exists), so customer content
// is never used to train Meta models.
export type WriterModelId = 'ember';

export const DEFAULT_WRITER: WriterModelId = 'ember';

export const WRITER_MODELS: Record<
  WriterModelId,
  {
    id: WriterModelId;
    label: string;
    endpointModel: string; // model id sent to the Meta gateway
    inputPerMTok: number;
    outputPerMTok: number;
    dataRights: string;
  }
> = {
  ember: {
    id: 'ember',
    label: 'Muse Ember 1.1',
    endpointModel: 'muse-ember-1.1',
    inputPerMTok: 0.07,
    outputPerMTok: 0.35,
    dataRights: 'Standard mode only — your content is not used to train Meta models',
  },
};

/** Factual writer table for the Writer step — official numbers, rendered verbatim. */
export const WRITER_FACT_ROWS: { feature: string; value: string }[] = [
  { feature: 'Input Token Cost', value: '$0.07 / million tokens' },
  { feature: 'Output Token Cost', value: '$0.35 / million tokens' },
  { feature: 'Data Training Rights', value: 'Standard mode only — your content is not used to train Meta models' },
];

/** Coerce any value to a valid writer id. Old saved projects and stale tabs
 *  may still carry the retired 'spark-standard' / 'spark-contributor' ids —
 *  those fall back to the default instead of breaking the request. */
export function normalizeWriterModel(id: unknown): WriterModelId {
  return typeof id === 'string' && Object.prototype.hasOwnProperty.call(WRITER_MODELS, id)
    ? (id as WriterModelId)
    : DEFAULT_WRITER;
}

/** Rough per-script token cost estimate. ~2.1k input + ~1.2k output tokens
 *  per 20s script. The model's private reasoning tokens (billed as output)
 *  are NOT included — see the Writer step copy. */
export function estimateScriptCost(model: WriterModelId, durationSec: number) {
  const m = WRITER_MODELS[model];
  const scale = durationSec / 20;
  const inTok = 2133 * scale;
  const outTok = 1200 * scale;
  return (inTok / 1e6) * m.inputPerMTok + (outTok / 1e6) * m.outputPerMTok;
}

export const fmtUSD = (n: number) =>
  n < 0.01 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`;
