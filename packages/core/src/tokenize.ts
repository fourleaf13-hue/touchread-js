import type { TouchReadWord } from "./types";

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*|[^\s]/gu;

export function normalizeReadableText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function splitTextIntoWords(text: string): string[] {
  const normalized = normalizeReadableText(text);
  const matches = normalized.match(WORD_PATTERN) ?? [];
  const words: string[] = [];

  for (const token of matches) {
    const previous = words[words.length - 1];
    if (/^[.!?,:;]$/.test(token) && previous) {
      words[words.length - 1] = previous + token;
    } else {
      words.push(token);
    }
  }

  return words;
}

export function createWordsFromText(sentenceId: string, text: string): TouchReadWord[] {
  return splitTextIntoWords(text).map((word, index) => ({
    id: `${sentenceId}-w${index + 1}`,
    text: word
  }));
}

export function splitIntoSentences(text: string): string[] {
  const normalized = normalizeReadableText(text);
  if (!normalized) return [];

  const parts = normalized.match(/[^.!?。！？]+[.!?。！？]?/g) ?? [normalized];
  return parts.map((part) => part.trim()).filter(Boolean);
}
