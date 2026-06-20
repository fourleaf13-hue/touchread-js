import type { TouchReadSentence, WordTiming } from "./types";

function estimateWeight(text: string): number {
  const clean = text.replace(/[^\p{L}\p{N}]/gu, "");
  return Math.max(1, Math.min(8, clean.length * 0.65));
}

export function estimateWordTimings(sentence: TouchReadSentence, rate = 1): WordTiming[] {
  const words = sentence.words.length > 0 ? sentence.words : [];
  const safeRate = Math.max(0.4, Math.min(2, rate));
  const totalWeight = words.reduce((sum, word) => sum + estimateWeight(word.text), 0) || 1;
  const baseDurationMs = Math.max(900, sentence.text.length * 58) / safeRate;
  let cursorMs = 0;

  return words.map((word) => {
    const durationMs = Math.max(180, (estimateWeight(word.text) / totalWeight) * baseDurationMs);
    const timing: WordTiming = {
      wordId: word.id,
      text: word.text,
      startMs: Math.round(cursorMs),
      endMs: Math.round(cursorMs + durationMs)
    };
    cursorMs += durationMs;
    return timing;
  });
}

export function findActiveWordId(timings: WordTiming[], elapsedMs: number): string | undefined {
  return timings.find((timing) => elapsedMs >= timing.startMs && elapsedMs < timing.endMs)?.wordId;
}

export function mapCharIndexToWordId(sentence: TouchReadSentence, charIndex: number): string | undefined {
  let searchFrom = 0;
  for (const word of sentence.words) {
    const index = sentence.text.indexOf(word.text.replace(/[.!?,:;]$/, ""), searchFrom);
    if (index === -1) continue;
    const end = index + word.text.length;
    if (charIndex >= index && charIndex <= end) {
      return word.id;
    }
    searchFrom = end;
  }
  return undefined;
}
