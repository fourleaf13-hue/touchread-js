# Product requirements — TouchRead.js MVP

## Target users

- Developers building children's reading tools
- Teachers preparing read-aloud materials
- Parents converting PDFs, worksheets, or scanned pages into tappable reading content
- Small education teams that cannot build a complete read-aloud engine from scratch

## MVP user stories

1. As a child, I can tap a sentence and hear that exact sentence.
2. As a child, I can tap a word and hear that exact word.
3. As a child, I can see which word is being spoken while a sentence is read aloud.
4. As a parent or teacher, I can enable slow mode so all sentence and word playback uses `0.7x` speed.
5. As a developer, I can load a JSON annotation and render an interactive page.

## Functional requirements

- The engine must distinguish separate sentences even when they appear in one paragraph.
- The engine must support sentence-level and word-level tap targets.
- The same speech profile must be used for sentence and word playback by default.
- Slow mode must apply globally to all playback.
- Playback state must expose the selected sentence, selected word, and active word.

## Non-goals for MVP

- Fully automatic OCR
- Full PDF authoring workflow
- Account system
- Cloud sync
- Proprietary book marketplace
