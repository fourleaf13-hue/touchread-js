# Contributing to TouchRead.js

Thank you for helping improve open read-aloud tools for children, teachers, parents, and education teams.

## Good first contributions

- Improve README clarity
- Add public-domain sample pages
- Improve word tokenization for punctuation edge cases
- Add language-specific tokenizers
- Improve visual states for child-friendly tap feedback
- Add tests for annotation validation

## Local development

```bash
npm install
npm run dev
```

## Design constraints

- Sentence playback and word playback must share the same speech profile by default.
- Slow mode should apply globally to both sentence and word playback.
- Tap feedback should be visible immediately, even before audio starts.
- OCR output should always remain editable by humans.

## Commit style

Use clear, descriptive commit messages, for example:

```txt
feat(core): add fallback word timing estimator
fix(reader): keep selected word highlighted during single word playback
docs: explain annotation schema
```
