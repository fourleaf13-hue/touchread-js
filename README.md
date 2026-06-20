# TouchRead.js

TouchRead.js is an open-source engine for creating tappable, word-synchronized read-aloud experiences from PDFs, scanned pages, worksheets, and children's picture books.

It helps developers, teachers, and small education teams build interactive reading tools with sentence-level playback, word-level pronunciation, synchronized highlighting, and a global slow-speed mode.

Live demo: <https://touchread-js-demo-reader-nnnt.vercel.app>

## Why this exists

Many read-aloud tools are closed, expensive, or limited to proprietary content. Teachers and parents often have PDFs, scanned pages, or self-made worksheets that cannot be turned into a precise tappable reading experience without heavy manual work.

TouchRead.js provides:

- A lightweight annotation format for interactive read-aloud pages
- Sentence-level and word-level tap targets
- Consistent TTS voice/rate settings for both sentence and word playback
- Word-by-word visual tracking while a sentence is spoken
- A global slow mode, defaulting to `0.7x`
- React components for building readers and annotation tools

## Current MVP scope

This repository starts with a developer-facing MVP:

- Manual page annotation format
- Word tokenization and fallback timing estimation
- Browser SpeechSynthesis TTS adapter
- Sentence playback and word playback using the same speech profile
- Word-level highlight tracking using speech boundary events where available, with a time-based fallback
- A React demo reader

OCR-assisted annotation, PDF rendering, and visual annotation editing are planned in later phases.

## Packages

```txt
touchread-js/
├── packages/
│   ├── core/          # annotation types, tokenization, timing, TTS controller
│   └── react-reader/  # React components and hook for tappable reading UI
├── apps/
│   └── demo-reader/   # Vite demo app
├── docs/              # product, architecture, annotation, and roadmap docs
└── examples/          # sample annotation data
```

## Quick start

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in your terminal.

## Example annotation

```ts
import type { TouchReadPage } from "@touchread/core";

export const page: TouchReadPage = {
  id: "page-001",
  width: 768,
  height: 1024,
  sentences: [
    {
      id: "s1",
      text: "We are camping in the backyard.",
      bbox: { x: 96, y: 240, width: 560, height: 56 },
      words: [
        { id: "w1", text: "We", bbox: { x: 96, y: 240, width: 48, height: 56 } },
        { id: "w2", text: "are", bbox: { x: 150, y: 240, width: 58, height: 56 } }
      ]
    }
  ]
};
```

## Design principles

1. **Same text, same pronunciation profile**  
   Sentence playback and word playback should use the same voice, language, speed, and pitch settings unless explicitly overridden.

2. **Child-visible feedback**  
   Every tap should produce a clear visual state: selected sentence, selected word, and active spoken word.

3. **Human-correctable AI**  
   OCR and AI-assisted segmentation are helpful, but teachers and parents must be able to correct text, sentence splits, and bounding boxes.

4. **Open annotation over closed content**  
   The project focuses on a reusable engine and annotation format rather than locking users into a proprietary book library.

## Roadmap

See [ROADMAP.md](./ROADMAP.md).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
