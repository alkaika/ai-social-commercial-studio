import { WRITER_MODELS, normalizeWriterModel, type WriterModelId } from '@/config/pricing';

export const GATEWAY_MODELS = {
  // Writer. Muse Spark 1.3 (muse-spark-1.3) and its Contributor variant were
  // REMOVED 2026-12-12: deprecated by Meta on 2026-12-16. Muse Ember 1.1
  // takes the same request body as Spark — only the model ID changes.
  ember: 'muse-ember-1.1',
  sam: 'sam-3-1',
  voice: 'muse-voice-transcribe-1.0',
  image: 'muse-image-1.0',
} as const;

// Verified against https://dev.meta.ai/docs (2026-12-12):
// - Writer muse-ember-1.1: POST /v1/chat/completions (also Responses /
//   Messages). Standard mode ONLY (no Contributor variant) — $0.07 / $0.35 per
//   1M tokens, content NOT used to train Meta models. 1,048,576-token context.
//   (Free promo on Model API 2026-12-08 → 2026-12-15 11:59pm PT; the app's
//   cost estimate uses the regular rates, which apply from 12-16.)
// - Image: POST /v1/images/generations with model muse-image-1.0 ($0.01/image);
//   edits via POST /v1/images/edits with { images: [{ image_url }] } (NOT `image`).
// - Captions: Muse Voice Transcribe is SPEECH-TO-TEXT ONLY for auto-captions/QC.
//   POST /v1/asr/transcribe (multipart: request JSON + audio file). There is NO
//   text-to-speech endpoint — voice-over comes from meta.ai clips. $0.18/hour.
// - SAM 3.1: segmentation via Responses API POST /v1/responses, model sam-3-1.
// - Text/reasoning (script, organize, revision planning): Muse Ember 1.1.
//   Reasoning depth: muse-ember-1.1 supports reasoning_effort "minimal"…"max"
//   (default "max") per https://dev.meta.ai/docs/reasoning. We pin "xhigh" via
//   the top-level `reasoning_effort` on Chat Completions: deep enough for the
//   script word-count + sentence-end validation, with fewer billed reasoning
//   tokens (cost + latency) than "max". See reasoningEffortForWriter().
//   Video motion in this app comes from user-uploaded meta.ai clips or
//   Ken Burns.

// Single source of truth for writer reasoning depth.
// Chat Completions = top-level `reasoning_effort`; Responses API would be `reasoning.effort`.
export const WRITER_REASONING_EFFORT = 'xhigh' as const;

/** Pinned reasoning effort for the writer (muse-ember-1.1 supports up to "max"). */
export function reasoningEffortForWriter(_id: WriterModelId) {
  return WRITER_REASONING_EFFORT;
}

/** Gateway model id for a writer. Tolerates retired ids (stale tabs / old
 *  saved projects still carrying spark-*) by normalizing to the default. */
export function endpointModelForWriter(id: WriterModelId) {
  return WRITER_MODELS[normalizeWriterModel(id)].endpointModel;
}
