# TouchRead annotation format

A `.touchread.json` file describes how a static page becomes an interactive read-aloud page.

## Page

```ts
type TouchReadPage = {
  id: string;
  width: number;
  height: number;
  imageUrl?: string;
  language?: string;
  sentences: TouchReadSentence[];
};
```

## Sentence

```ts
type TouchReadSentence = {
  id: string;
  text: string;
  bbox: BoundingBox;
  words: TouchReadWord[];
};
```

## Word

```ts
type TouchReadWord = {
  id: string;
  text: string;
  bbox?: BoundingBox;
  startMs?: number;
  endMs?: number;
};
```

## Bounding box

```ts
type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};
```

All coordinates are relative to the original page coordinate system, not the rendered viewport. The React reader scales boxes automatically.
