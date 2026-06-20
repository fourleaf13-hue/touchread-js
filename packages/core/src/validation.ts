import type { TouchReadPage } from "./types";

export type ValidationIssue = {
  path: string;
  message: string;
};

export function validateTouchReadPage(page: TouchReadPage): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!page.id) issues.push({ path: "id", message: "Page id is required." });
  if (page.width <= 0) issues.push({ path: "width", message: "Page width must be greater than 0." });
  if (page.height <= 0) issues.push({ path: "height", message: "Page height must be greater than 0." });

  page.sentences.forEach((sentence, sentenceIndex) => {
    const sentencePath = `sentences[${sentenceIndex}]`;
    if (!sentence.id) issues.push({ path: `${sentencePath}.id`, message: "Sentence id is required." });
    if (!sentence.text.trim()) issues.push({ path: `${sentencePath}.text`, message: "Sentence text is required." });
    if (sentence.words.length === 0) issues.push({ path: `${sentencePath}.words`, message: "At least one word is recommended for highlighting." });

    sentence.words.forEach((word, wordIndex) => {
      if (!word.text.trim()) {
        issues.push({ path: `${sentencePath}.words[${wordIndex}].text`, message: "Word text is required." });
      }
    });
  });

  return issues;
}
