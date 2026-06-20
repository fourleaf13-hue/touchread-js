export type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type TouchReadWord = {
  id: string;
  text: string;
  bbox?: BoundingBox;
  startMs?: number;
  endMs?: number;
};

export type TouchReadSentence = {
  id: string;
  text: string;
  bbox: BoundingBox;
  words: TouchReadWord[];
};

export type TouchReadPage = {
  id: string;
  width: number;
  height: number;
  imageUrl?: string;
  language?: string;
  sentences: TouchReadSentence[];
};

export type SpeechProfile = {
  lang: string;
  voiceURI?: string;
  rate: number;
  pitch: number;
  volume: number;
};

export type PlaybackMode = "sentence" | "word";

export type PlaybackState = {
  isPlaying: boolean;
  mode?: PlaybackMode;
  sentenceId?: string;
  wordId?: string;
  activeWordId?: string;
  activeWordIndex?: number;
};

export type WordTiming = {
  wordId: string;
  text: string;
  startMs: number;
  endMs: number;
};

export type BoundaryEventPayload = {
  charIndex: number;
  elapsedTimeMs: number;
};
